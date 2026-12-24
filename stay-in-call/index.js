({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
/** A timer in the shape of Discord's `Timeout` that never fires. */ var DEAD_TIMER = Object.freeze({
    start () {},
    stop () {},
    isStarted: ()=>false
});
function isTimer(value) {
    return Boolean(value) && typeof value === 'object' && typeof value.start === 'function' && typeof value.stop === 'function';
}
/**
 * @description Finds the idle timers a manager holds: `idleTimeout` (what Vencord stops on desktop), or failing that any
 * own field shaped like Discord's `Timeout`.
 * @param manager The idle manager instance.
 * @returns The names of the fields holding timers.
 */ function timerFields(manager) {
    var record = manager;
    if (isTimer(record.idleTimeout)) return [
        'idleTimeout'
    ];
    return Object.getOwnPropertyNames(manager).filter((key)=>isTimer(record[key]));
}
/**
 * @description Stops a manager's idle timers and swaps in ones that never fire, the way Vencord's patch returns before
 * `this.idleTimeout = new Timeout(...)`. Only this one object changes; nothing shared with other Discord code is touched.
 * @param manager The idle manager instance.
 * @returns The fields it replaced.
 */ function killTimers(manager) {
    var record = manager;
    var fields = timerFields(manager);
    for (var key of fields){
        try {
            record[key].stop();
        } catch (unused) {
        // Already stopped.
        }
        record[key] = DEAD_TIMER;
    }
    return fields;
}/** What the plugin found and changed, for the call report. */ var status = {
    found: 'not looked for yet',
    replaced: [],
    shape: ''
};
/** Lists an object's own fields and their types, for the call report. */ function describe(target) {
    var name = target.constructor?.name ?? '?';
    var keys = Object.getOwnPropertyNames(target).map((key)=>{
        var descriptor = Object.getOwnPropertyDescriptor(target, key);
        return `${key}:${descriptor?.get ? 'get' : typeof descriptor?.value}`;
    });
    return `[${name}] ${keys.slice(0, 40).join(' ')}`;
}
/**
 * @description Port of Vencord's DisableCallIdle for DM calls: Discord's CallIdleManager hangs up a DM call through its
 * idle timer a few minutes after you're left alone, so the timer is stopped and replaced with one that never fires.
 */ function disableCallIdle() {
    try {
        var module = unbound.metro.findByProps('CallIdleManager', {
            lazy: false
        });
        var handle = module?.CallIdleManager;
        var manager = unbound.metro.getLoadedModule(handle) ?? handle;
        if (!manager || typeof manager !== 'object') {
            status.found = manager ? `CallIdleManager is a ${typeof manager}, not an instance` : 'CallIdleManager not found in this Discord build';
            return;
        }
        status.shape = describe(manager);
        status.replaced = killTimers(manager);
        status.found = status.replaced.length ? 'CallIdleManager' : 'CallIdleManager, but it holds no idle timer';
    } catch (error) {
        status.found = `lookup failed: ${error}`;
    }
}/** Copies what the plugin found and changed, for pasting to Claude. */ function copyReport() {
    try {
        var report = [
            '# Stay In Call 2.0.0',
            `manager: ${status.found}`,
            `timers replaced: ${status.replaced.join(', ') || '-'}`,
            `fields: ${status.shape || '-'}`
        ].join('\n');
        unbound.metro.common.Clipboard.setString(report);
        unbound.toasts.success('REPORT_COPIED');
    } catch (error) {
        unbound.toasts.error('REPORT_FAILED', error);
    }
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyReport:copyReport});const locales = unbound.i18n.createLocales({"COPY_REPORT":"Copy call report","COPY_REPORT_SUBTITLE":"Copies what the plugin found and switched off, to paste to Claude if you still get kicked.","REPORT_COPIED":"Call report copied","REPORT_FAILED":"Couldn't build the call report"});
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
}function start() {
    disableCallIdle();
}
function stop() {
// The idle timer stays off until Discord restarts.
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})