({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
/** Methods every Discord manager shares that must keep working, or the manager can't be torn down. */ var KEEP = new Set([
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
/** Private calls: a one-on-one DM and a group DM. */ var PRIVATE = new Set([
    1,
    3
]);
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
        status.found = `CallIdleManager (${typeof manager === 'function' ? 'class' : 'instance'})`;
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
}
/**
 * @description Notes each time Discord leaves a private call, with where it came from, so a hang-up that still gets
 * through can be traced. It never blocks one, since hanging up yourself looks the same.
 * @returns A function that stops watching.
 */ function watchHangups() {
    return unbound.flux.onAction('VOICE_CHANNEL_SELECT', (action)=>{
        try {
            if (action.channelId) return;
            var voice = unbound.flux.getStore('SelectedChannel');
            var id = voice?.getVoiceChannelId?.();
            var channels = unbound.flux.getStore('Channel');
            var channel = id ? channels?.getChannel?.(id) : undefined;
            if (channel && channel.type !== undefined && !PRIVATE.has(channel.type)) return;
            var where = (new Error().stack ?? '').split('\n').slice(2, 8).map((line)=>line.trim()).join(' < ');
            status.hangups.unshift(`${new Date().toLocaleTimeString()} left call ${id ?? '?'}: ${where}`);
            status.hangups.length = Math.min(status.hangups.length, 5);
        } catch (unused) {
        // Only a note for the report.
        }
    });
}/** Copies what was switched off and the last few hang-ups, for pasting to Claude. */ function copyReport() {
    try {
        var report = [
            '# Stay In Call 1.0.0',
            `manager: ${status.found}`,
            `silenced methods: ${status.silenced.join(', ') || '-'}`,
            `silenced actions: ${status.actions.join(', ') || '-'}`,
            'recent hang-ups:',
            ...status.hangups.length ? status.hangups : [
                '-'
            ]
        ].join('\n');
        unbound.metro.common.Clipboard.setString(report);
        unbound.toasts.success('REPORT_COPIED');
    } catch (error) {
        unbound.toasts.error('REPORT_FAILED', error);
    }
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyReport:copyReport});const locales = unbound.i18n.createLocales({"COPY_REPORT":"Copy call report","COPY_REPORT_SUBTITLE":"Copies what the plugin switched off and any recent call hang-ups, to paste to Claude if you still get kicked.","REPORT_COPIED":"Call report copied","REPORT_FAILED":"Couldn't build the call report"});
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
}var unwatch;
function start() {
    disableIdleManager();
    unwatch = watchHangups();
}
function stop() {
    unwatch?.();
    unwatch = undefined;
    // The idle manager stays stopped until Discord restarts; its methods come back now.
    unbound.patcher.unpatchAll();
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})