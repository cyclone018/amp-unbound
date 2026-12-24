({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
/** How long you've been alone before a hang-up counts as Discord's idle timeout rather than you. */ var MIN_ALONE_MS = 60000;
/** A second hang-up this soon after a blocked one is you meaning it, so it goes through. */ var CONFIRM_MS = 15000;
/**
 * @description Decides whether to keep you in a call that's about to be left.
 * @param call What's known about the call when the hang-up arrives.
 * @returns Whether to drop the hang-up.
 */ function shouldBlock(call) {
    return call.private && call.alone && call.aloneForMs >= MIN_ALONE_MS && call.sinceBlockMs > CONFIRM_MS;
}/** Methods every Discord manager shares that must keep working, or the manager can't be torn down. */ var KEEP = new Set([
    'constructor',
    '_terminate'
]);
/**
 * @description Lists the methods on a manager (an instance or a class) to turn into no-ops: its own methods and those of
 * its class, but not the ones it inherits from plain objects.
 * @param target The manager instance or class.
 * @returns Pairs of the object that owns each method and the method's name.
 */ function methodsToSilence(target) {
    var found = [];
    var seen = new Set();
    var start = typeof target === 'function' ? target.prototype : target;
    // Walk the instance and up to two class levels (the idle manager and Discord's shared Manager base).
    var level = start;
    for(var depth = 0; level && level !== Object.prototype && depth < 3; depth++){
        for (var key of Object.getOwnPropertyNames(level)){
            if (KEEP.has(key) || seen.has(key)) continue;
            var descriptor = Object.getOwnPropertyDescriptor(level, key);
            if (descriptor && typeof descriptor.value === 'function') {
                seen.add(key);
                found.push({
                    owner: level,
                    key
                });
            }
        }
        level = Object.getPrototypeOf(level);
    }
    return found;
}
/**
 * @description Lists the handlers in a manager's `actions` map, which it subscribes to Flux with.
 * @param target The manager instance.
 * @returns The action types it listens for.
 */ function actionHandlers(target) {
    var actions = target.actions;
    if (!actions || typeof actions !== 'object') return [];
    return Object.keys(actions).filter((key)=>typeof actions[key] === 'function');
}/** What the plugin found and switched off, for the call report. */ var status = {
    found: 'not looked for yet',
    silenced: [],
    actions: [],
    hangups: []
};
/** Lists what an object holds at each level of its prototype chain, for the call report. */ function describe(target) {
    var levels = [];
    var level = target;
    for(var depth = 0; level && level !== Object.prototype && depth < 4; depth++){
        var name = level.constructor?.name ?? '?';
        var keys = Object.getOwnPropertyNames(level).map((key)=>{
            var value = Object.getOwnPropertyDescriptor(level, key);
            return `${key}:${value?.get ? 'get' : typeof value?.value}`;
        });
        levels.push(`[${name}] ${keys.slice(0, 30).join(' ')}`);
        level = Object.getPrototypeOf(level);
    }
    return levels.join(' | ');
}
/**
 * @description Switches off Discord's CallIdleManager, which hangs up a DM call a few minutes after everyone else leaves.
 * It stops listening first, then every one of its methods (including starting up again) does nothing.
 */ function disableIdleManager() {
    try {
        var module = unbound.metro.findByProps('CallIdleManager', {
            lazy: false
        });
        var manager = module?.CallIdleManager;
        if (!manager) {
            status.found = 'CallIdleManager not found in this Discord build';
            return;
        }
        status.found = `CallIdleManager (${typeof manager === 'function' ? 'class' : 'instance'}) ${describe(manager)}`;
        if (typeof manager === 'object') {
            try {
                manager._terminate?.();
            } catch (error) {
                status.found += `, stopping it threw: ${error}`;
            }
            var actions = manager.actions;
            for (var key of actionHandlers(manager)){
                unbound.patcher.instead(actions, key, ()=>undefined);
                status.actions.push(key);
            }
        }
        for (var ref of methodsToSilence(manager)){
            var owner = ref.owner, key1 = ref.key;
            unbound.patcher.instead(owner, key1, ()=>undefined);
            status.silenced.push(key1);
        }
    } catch (error) {
        status.found = `lookup failed: ${error}`;
    }
}/** Private calls: a one-on-one DM and a group DM. */ var PRIVATE = new Set([
    1,
    3
]);
function stores() {
    return {
        selected: unbound.flux.getStore('SelectedChannel'),
        channels: unbound.flux.getStore('Channel'),
        voice: unbound.flux.getStore('VoiceState'),
        users: unbound.flux.getStore('User')
    };
}
/** How many people other than you are in a voice channel, or undefined if it can't be read. */ function othersIn(s, id) {
    var states = s.voice?.getVoiceStatesForChannel?.(id);
    var me = s.users?.getCurrentUser?.()?.id;
    if (!states) return undefined;
    return Object.keys(states).filter((user)=>user !== me).length;
}
var aloneSince;
var lastBlock = 0;
/** Re-reads whether you're alone in your call, starting the clock when you become alone. */ function track() {
    try {
        var s = stores();
        var id = s.selected?.getVoiceChannelId?.();
        var others = id ? othersIn(s, id) : undefined;
        if (!id || others === undefined || others > 0) aloneSince = undefined;
        else aloneSince ??= Date.now();
    } catch (unused) {
    // Tracking only; nothing to undo.
    }
}
/**
 * @description Keeps you in a DM call when Discord tries to leave it after you've been alone for a while. Hanging up
 * yourself while alone takes a second tap, and a toast says so.
 * @returns A function that removes the guard.
 */ function guardCalls() {
    var offs = [
        unbound.flux.onAction('VOICE_STATE_UPDATES', ()=>track()),
        unbound.flux.onAction('RTC_CONNECTION_STATE', ()=>track()),
        unbound.flux.interceptAction('VOICE_CHANNEL_SELECT', (action)=>{
            // Switching to a call or channel starts the clock again once it has gone through.
            if (action.channelId) {
                aloneSince = undefined;
                setTimeout(track, 2000);
                return false;
            }
            var s = stores();
            var id = s.selected?.getVoiceChannelId?.();
            if (!id) return false;
            var type = s.channels?.getChannel?.(id)?.type;
            var others = othersIn(s, id);
            var now = Date.now();
            var call = {
                private: type !== undefined && PRIVATE.has(type),
                alone: others === 0,
                aloneForMs: aloneSince ? now - aloneSince : 0,
                sinceBlockMs: now - lastBlock
            };
            var block = shouldBlock(call);
            var where = (new Error().stack ?? '').split('\n').slice(2, 30).map((line)=>line.trim().replace(/\(address at .*?(:\d+:\d+)\)/, '$1')).join(' < ');
            status.hangups.unshift(`${new Date().toLocaleTimeString()} ${block ? 'BLOCKED' : 'allowed'} leave of ${id} (type ${type}, others ${others}, alone ${Math.round(call.aloneForMs / 1000)}s): ${where}`);
            status.hangups.length = Math.min(status.hangups.length, 6);
            if (block) {
                lastBlock = now;
                unbound.toasts.info('KEPT_IN_CALL');
                return true;
            }
            return false;
        })
    ];
    track();
    return ()=>offs.forEach((off)=>off());
}/** Copies what was switched off and the last few hang-ups, for pasting to Claude. */ function copyReport() {
    try {
        var report = [
            '# Stay In Call 1.1.0',
            `manager: ${status.found}`,
            `silenced methods: ${status.silenced.join(', ') || '-'}`,
            `silenced actions: ${status.actions.join(', ') || '-'}`,
            'recent leave attempts:',
            ...status.hangups.length ? status.hangups : [
                '-'
            ]
        ].join('\n');
        unbound.metro.common.Clipboard.setString(report);
        unbound.toasts.success('REPORT_COPIED');
    } catch (error) {
        unbound.toasts.error('REPORT_FAILED', error);
    }
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyReport:copyReport});const locales = unbound.i18n.createLocales({"COPY_REPORT":"Copy call report","COPY_REPORT_SUBTITLE":"Copies what the plugin switched off and any recent call hang-ups, to paste to Claude if you still get kicked.","REPORT_COPIED":"Call report copied","REPORT_FAILED":"Couldn't build the call report","KEPT_IN_CALL":"Kept you in the call. Tap hang up again to leave."});
const messages = locales.messages;
locales.format;
const useMessages = locales.useMessages;const predicates = {};
let actions = {};
function __registerActions(next) {
	actions = next;
}
const defined = unbound.storage.define({
	"kind": "settings",
	"properties": { "copyReport": {
		"kind": "button",
		"displayAs": "button",
		"title": "COPY_REPORT",
		"subtitle": "COPY_REPORT_SUBTITLE",
		"action": "copyReport"
	} }
});
defined.values;
defined.useSetting;
defined.reset;
function SettingsPanel() {
	return React.createElement(unbound.ui.SchemaPanel, {
		settings: defined,
		messages,
		useMessages,
		predicates,
		actions,
		pluginId: addon.id
	});
}var unguard;
function start() {
    disableIdleManager();
    unguard = guardCalls();
}
function stop() {
    unguard?.();
    unguard = undefined;
    unbound.patcher.unpatchAll();
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})