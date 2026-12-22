({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"OWN_TINT":"Your bubbles","OWN_TINT_SUBTITLE":"The tint on the glass behind your own messages.","TINT_BLUE":"iMessage","TINT_GREEN":"SMS","TINT_NONE":"None","GLASS_STYLE":"Glass","GLASS_STYLE_SUBTITLE":"Regular glass frosts what's behind it; clear glass lets more show through.","GLASS_REGULAR":"Regular","GLASS_CLEAR":"Clear","TIGHT_GROUPS":"Tight grouping","TIGHT_GROUPS_SUBTITLE":"Back-to-back messages stack close together, with smaller corners where they meet.","CENTERED_TIMES":"Centered times","CENTERED_TIMES_SUBTITLE":"Hides each message's time and shows a centered time after a gap of an hour or more.","BIG_EMOJI":"Big emoji","BIG_EMOJI_SUBTITLE":"Messages of only emoji show without a bubble.","DM_NAMES":"Names in DMs","DM_NAMES_SUBTITLE":"Shows the other person's name and avatar in one-on-one DMs. iMessage hides them.","COPY_REPORT":"Copy layout report","COPY_REPORT_SUBTITLE":"Copies how the messages on screen are laid out, to paste to Claude if bubbles look wrong.","REPORT_COPIED":"Layout report copied","REPORT_FAILED":"Couldn't read the layout","FROST":"Frost","FROST_SUBTITLE":"How much the bubbles are backed so text reads over bright wallpapers.","FROST_SUBTLE":"Subtle","FROST_FROSTED":"Frosted","FROST_SOLID":"Solid"});
const messages = locales.messages;
locales.format;
const useMessages = locales.useMessages;const predicates = {};
let actions = {};
function __registerActions(next) {
	actions = next;
}
const defined = unbound.storage.define({
	"kind": "settings",
	"properties": {
		"ownTint": {
			"kind": "choice",
			"displayAs": "segmented",
			"title": "OWN_TINT",
			"subtitle": "OWN_TINT_SUBTITLE",
			"requiresRestart": true,
			"default": "blue",
			"options": [
				{
					"const": "blue",
					"title": "TINT_BLUE"
				},
				{
					"const": "green",
					"title": "TINT_GREEN"
				},
				{
					"const": "none",
					"title": "TINT_NONE"
				}
			]
		},
		"glassStyle": {
			"kind": "choice",
			"displayAs": "segmented",
			"title": "GLASS_STYLE",
			"subtitle": "GLASS_STYLE_SUBTITLE",
			"requiresRestart": true,
			"default": "regular",
			"options": [{
				"const": "regular",
				"title": "GLASS_REGULAR"
			}, {
				"const": "clear",
				"title": "GLASS_CLEAR"
			}]
		},
		"frost": {
			"kind": "choice",
			"displayAs": "segmented",
			"title": "FROST",
			"subtitle": "FROST_SUBTITLE",
			"requiresRestart": true,
			"default": "frosted",
			"options": [
				{
					"const": "subtle",
					"title": "FROST_SUBTLE"
				},
				{
					"const": "frosted",
					"title": "FROST_FROSTED"
				},
				{
					"const": "solid",
					"title": "FROST_SOLID"
				}
			]
		},
		"tightGroups": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "TIGHT_GROUPS",
			"subtitle": "TIGHT_GROUPS_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"centeredTimes": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "CENTERED_TIMES",
			"subtitle": "CENTERED_TIMES_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"bigEmoji": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "BIG_EMOJI",
			"subtitle": "BIG_EMOJI_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"dmNames": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "DM_NAMES",
			"subtitle": "DM_NAMES_SUBTITLE",
			"requiresRestart": true,
			"default": false
		},
		"copyReport": {
			"kind": "button",
			"displayAs": "button",
			"title": "COPY_REPORT",
			"subtitle": "COPY_REPORT_SUBTITLE",
			"action": "copyReport"
		}
	}
});
const settings = defined.values;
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
}/**
 * Works out, from a channel's loaded messages, everything the bubbles need to know that a message row can't tell on
 * its own: whose messages they are, where each run of messages starts and ends, which messages are only emoji, and
 * where a centered time goes.
 */ /** Discord's epoch, in milliseconds since 1970: snowflakes count from it. */ var DISCORD_EPOCH = 1420070400000;
/** A centered time shows above a message sent this long after the one before it. */ var TIME_GAP_MS = 60 * 60 * 1000;
/** Messages from one person within this long of the run's first message join its run, as in Discord. */ var RUN_WINDOW_MS = 7 * 60 * 1000;
/** Discord's message types that sit in a run: a plain message and a reply. */ var PLAIN = 0;
var REPLY = 19;
/** Discord draws a message of at most this many emoji large. */ var MAX_JUMBO = 30;
var DAYS = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
];
var MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
];
/**
 * @description Reads when a message was sent from its id.
 * @param id The message's snowflake.
 * @returns Milliseconds since 1970, or `undefined` for an id that is no snowflake.
 */ function snowflakeTime(id) {
    if (!/^\d{5,20}$/.test(id)) return undefined;
    return Number(BigInt(id) >> 22n) + DISCORD_EPOCH;
}
function clock(date) {
    var hours = date.getHours();
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
}
function dayStart(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}
/**
 * @description Writes a centered time the way Messages does: "Today 9:41 PM", "Yesterday 9:41 PM", the weekday within the last week, then the date.
 * @param time When the message was sent, in milliseconds since 1970.
 * @param now The current time, in milliseconds since 1970.
 * @returns The label.
 */ function timeLabel(time, now) {
    var date = new Date(time);
    var today = new Date(now);
    var days = Math.round((dayStart(today) - dayStart(date)) / 86400000);
    if (days <= 0) return `Today ${clock(date)}`;
    if (days === 1) return `Yesterday ${clock(date)}`;
    if (days < 7) return `${DAYS[date.getDay()]} ${clock(date)}`;
    var year = date.getFullYear() === today.getFullYear() ? '' : `, ${date.getFullYear()}`;
    return `${DAYS[date.getDay()].slice(0, 3)}, ${MONTHS[date.getMonth()]} ${date.getDate()}${year} at ${clock(date)}`;
}
var CUSTOM_EMOJI = /<a?:\w{1,32}:\d{5,20}>/g;
var KEYCAP = /[#*0-9]\uFE0F?\u20E3/g;
// Emoji below the astral planes, then any astral character (emoji, flags, skin tones), joiners and selectors.
var EMOJI = /[\u00A9\u00AE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299\u200D\uFE0E\uFE0F]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
var MODIFIER = /^[\u200D\uFE0E\uFE0F]$|^\uD83C[\uDFFB-\uDFFF]$|^\uD83C[\uDDE6-\uDDFF]$/;
/**
 * @description Tells whether a message's text is only emoji, which Discord draws large.
 * @param content The message's text.
 * @returns Whether it holds one to thirty emoji and nothing else but spaces.
 */ function isEmojiOnly(content) {
    if (!content?.trim()) return false;
    var count = 0;
    var flagHalves = 0;
    var rest = content.replace(CUSTOM_EMOJI, ()=>{
        count += 1;
        return '';
    }).replace(KEYCAP, ()=>{
        count += 1;
        return '';
    }).replace(EMOJI, (match)=>{
        // A flag is two regional letters; joiners, selectors and skin tones belong to the emoji before them.
        if (/^\uD83C[\uDDE6-\uDDFF]$/.test(match)) flagHalves += 1;
        else if (!MODIFIER.test(match)) count += 1;
        return '';
    });
    count += Math.ceil(flagHalves / 2);
    return rest.trim() === '' && count > 0 && count <= MAX_JUMBO;
}
function hasExtras(message) {
    return [
        message.attachments,
        message.embeds,
        message.stickerItems,
        message.sticker_items
    ].some((list)=>Array.isArray(list) && list.length > 0);
}
function startsRun(first, previous, message) {
    if (!first || !previous) return true;
    if (message.type === REPLY) return true;
    if ((message.type ?? PLAIN) !== PLAIN || (previous.type ?? PLAIN) !== PLAIN && previous.type !== REPLY) return true;
    if (first.author?.id !== message.author?.id) return true;
    var start = snowflakeTime(first.id);
    var time = snowflakeTime(message.id);
    return start === undefined || time === undefined || time - start > RUN_WINDOW_MS;
}
/**
 * @description Works out what the bubbles need for a channel's loaded messages.
 * @param messages The channel's messages, oldest first.
 * @param options Who the user is, whether the channel is a DM, and the settings that change what shows.
 * @returns The state to send to the UI thread.
 */ function conversationState(messages, param) {
    var selfId = param.selfId, dm = param.dm, dmNames = param.dmNames, centeredTimes = param.centeredTimes, bigEmoji = param.bigEmoji, now = param.now;
    var state = {
        dm,
        own: [],
        hiddenNames: [],
        runStarts: [],
        runEnds: [],
        emoji: [],
        times: {},
        reacted: [],
        stamps: {}
    };
    var lastOwn;
    var first;
    var previous;
    var previousTime;
    messages.forEach((message, index)=>{
        var mine = selfId !== undefined && message.author?.id === selfId;
        var time = snowflakeTime(message.id);
        var gap = time !== undefined && previousTime !== undefined && time - previousTime >= TIME_GAP_MS;
        var start = startsRun(first, previous, message) || gap;
        if (start) {
            first = message;
            state.runStarts.push(message.id);
            if (previous) state.runEnds.push(previous.id);
        }
        if (mine) {
            state.own.push(message.id);
            lastOwn = message;
        }
        // Tapbacks tuck onto media; on a text bubble they'd cover a one-line message, so they sit below it.
        if (message.reactions?.length && hasExtras(message)) state.reacted.push(message.id);
        if (time !== undefined) state.stamps[message.id] = clock(new Date(time));
        if (mine || dm && !dmNames) state.hiddenNames.push(message.id);
        if (bigEmoji && !hasExtras(message) && isEmojiOnly(message.content)) state.emoji.push(message.id);
        if (centeredTimes && gap) state.times[message.id] = timeLabel(time, now);
        if (index === messages.length - 1) state.runEnds.push(message.id);
        previous = message;
        if (time !== undefined) previousTime = time;
    });
    if (lastOwn) state.status = {
        id: lastOwn.id,
        text: deliveryText(lastOwn.state)
    };
    return state;
}
/**
 * @description What the label under your latest message says. Discord has no read receipts, so it never says "Read".
 */ function deliveryText(state) {
    if (state === 'SENDING') return 'Sending…';
    if (state === 'SEND_FAILED') return 'Not Delivered';
    return 'Delivered';
}function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];

    if (_i == null) return;

    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;

    try {
        for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally {
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally {
            if (_d) throw _e;
        }
    }

    return _arr;
}function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;

    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];

    return arr2;
}function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);

    var n = Object.prototype.toString.call(o).slice(8, -1);

    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}/**
 * Everything here runs on the UI thread, in hooks on Discord's message rows, so each row is styled in the same pass
 * that lays it out and never shows Discord's own look first.
 */ var STATE_KEY = '__abyssalIMessageBubbles';
var CELL = 'DCDMessageTableViewCell';
/** The tags of the views this plugin adds. */ var BUBBLE_TAG = 0x1b5b1e;
var TIME_TAG = 0x1b5b1f;
var GLOW_TAG = 0x1b5b20;
var PILL_TAG = 0x1b5b21;
var CARD_TAG = 0x1b5b22;
var STATUS_TAG = 0x1b5b23;
var TYPING_TAG = 0x1b5b24;
var STAMP_TAG = 0x1b5b25;
/** A press shorter than this is a tap, which shows the message's time; a longer one is Discord's long-press menu. */ var TAP_MS = 350;
/** Room under your latest message for its "Delivered" label. */ var STATUS_ROOM = 16;
/** How far tapbacks tuck up onto the bubble's corner, and how much shorter that makes the row. */ var TUCK = 14;
/** How much a bubble shrinks while you press it, like in Messages. */ var PRESS_SCALE = 0.96;
/** Discord's mention gold, as channels from 0 to 1, and how strongly it tints and glows. */ var MENTION = [
    240 / 255,
    178 / 255,
    50 / 255
];
var MENTION_TINT = 0.3;
var MENTION_GLOW = 10;
/** Room added above and below every row, so bubbles keep their padding without touching. */ var ROW_PAD = 8;
/** Room added above a row for its centered time. */ var TIME_ROOM = 24;
/** Extra room above the first message of a run, so runs stand apart like in Messages. */ var RUN_GAP = 8;
/** The space kept between a bubble and the reply preview above it or the reactions below it. */ var ACCESSORY_GAP = 4;
/** Padding between a message's text and its bubble's edge. */ var H_PAD = 15;
var V_PAD = 10;
/** The narrowest and lowest a bubble gets. */ var MIN_WIDTH = 36;
/** The room between a right- or left-aligned bubble and the screen edge. */ var MARGIN = 10;
/** A bubble's corner radius, and the smaller one where it joins the next in a run. */ var RADIUS = 18;
var JOIN_RADIUS = 5;
var MAX_NODES = 320;
var MAX_DEPTH = 14;
/** What the plugin changed on a row, so it can put it back when Discord reuses the row. */ var _worklet_16703286034018_init_data = {
    code: "(function holder_bubblesTs1(){return globalThis;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var holder = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var holder = function holder() {
        return globalThis;
    };
    holder.__closure = {};
    holder.__workletHash = 16703286034018;
    holder.__initData = _worklet_16703286034018_init_data;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_7798094736893_init_data = {
    code: "(function unbox_bubblesTs2(raw){let value=raw;for(let step=0;step<3&&value&&value.value&&typeof value.value==='object';step++){value=value.value;}return value!==null&&value!==void 0?value:{};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var unbox = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var unbox = function unbox(raw) {
        var value = raw;
        for(var step = 0; step < 3 && value && value.value && typeof value.value === 'object'; step++){
            value = value.value;
        }
        return value ?? {};
    };
    unbox.__closure = {};
    unbox.__workletHash = 7798094736893;
    unbox.__initData = _worklet_7798094736893_init_data;
    unbox.__stackDetails = _e;
    return unbox;
}();
var _worklet_14553451859802_init_data = {
    code: "(function rectOf_bubblesTs3(raw){const{unbox}=this.__closure;var _origin$x,_origin$y,_size$width,_size$height;const rect=unbox(raw);const origin=unbox(rect.origin);const size=unbox(rect.size);return{x:Number((_origin$x=origin.x)!==null&&_origin$x!==void 0?_origin$x:0),y:Number((_origin$y=origin.y)!==null&&_origin$y!==void 0?_origin$y:0),width:Number((_size$width=size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var rectOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var rectOf = function rectOf(raw) {
        var rect = unbox(raw);
        var origin = unbox(rect.origin);
        var size = unbox(rect.size);
        return {
            x: Number(origin.x ?? 0),
            y: Number(origin.y ?? 0),
            width: Number(size.width ?? 0),
            height: Number(size.height ?? 0)
        };
    };
    rectOf.__closure = {
        unbox
    };
    rectOf.__workletHash = 14553451859802;
    rectOf.__initData = _worklet_14553451859802_init_data;
    rectOf.__stackDetails = _e;
    return rectOf;
}();
var _worklet_3625369348655_init_data = {
    code: "(function sizeOf_bubblesTs4(raw){const{unbox}=this.__closure;var _inner$width,_inner$height;const size=unbox(raw);const inner=size.size?unbox(size.size):size;return{width:Number((_inner$width=inner.width)!==null&&_inner$width!==void 0?_inner$width:0),height:Number((_inner$height=inner.height)!==null&&_inner$height!==void 0?_inner$height:0)};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var sizeOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var sizeOf = function sizeOf(raw) {
        var size = unbox(raw);
        var inner = size.size ? unbox(size.size) : size;
        return {
            width: Number(inner.width ?? 0),
            height: Number(inner.height ?? 0)
        };
    };
    sizeOf.__closure = {
        unbox
    };
    sizeOf.__workletHash = 3625369348655;
    sizeOf.__initData = _worklet_3625369348655_init_data;
    sizeOf.__stackDetails = _e;
    return sizeOf;
}();
var _worklet_5341887186841_init_data = {
    code: "(function note_bubblesTs5(state,error){const text=String(error);if(state.errors.length<12&&!state.errors.includes(text))state.errors.push(text);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var note = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var note = function note(state, error) {
        var text = String(error);
        if (state.errors.length < 12 && !state.errors.includes(text)) state.errors.push(text);
    };
    note.__closure = {};
    note.__workletHash = 5341887186841;
    note.__initData = _worklet_5341887186841_init_data;
    note.__stackDetails = _e;
    return note;
}();
var _worklet_17343091482702_init_data = {
    code: "(function ivar_bubblesTs6(objc,handle,name){try{var _ref;return(_ref=objc.getIvar(handle,name))!==null&&_ref!==void 0?_ref:null;}catch{return null;}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var ivar = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var ivar = function ivar(objc, handle, name) {
        try {
            return objc.getIvar(handle, name) ?? null;
        } catch (unused) {
            return null;
        }
    };
    ivar.__closure = {};
    ivar.__workletHash = 17343091482702;
    ivar.__initData = _worklet_17343091482702_init_data;
    ivar.__stackDetails = _e;
    return ivar;
}();
var _worklet_9942953239106_init_data = {
    code: "(function send_bubblesTs7(objc,handle,selector,...args){if(!handle||!objc.respondsTo(handle,selector))return undefined;return objc.call(handle,selector,...args);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var send = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var send = function send(objc, handle, selector) {
        for(var _len = arguments.length, args = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++){
            args[_key - 3] = arguments[_key];
        }
        if (!handle || !objc.respondsTo(handle, selector)) return undefined;
        return objc.call(handle, selector, ...args);
    };
    send.__closure = {};
    send.__workletHash = 9942953239106;
    send.__initData = _worklet_9942953239106_init_data;
    send.__stackDetails = _e;
    return send;
}();
var _worklet_170704940920_init_data = {
    code: "(function hashOf_bubblesTs8(objc,handle){return Number(objc.call(handle,'hash'));})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var hashOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var hashOf = function hashOf(objc, handle) {
        return Number(objc.call(handle, 'hash'));
    };
    hashOf.__closure = {};
    hashOf.__workletHash = 170704940920;
    hashOf.__initData = _worklet_170704940920_init_data;
    hashOf.__stackDetails = _e;
    return hashOf;
}();
var _worklet_9216022824354_init_data = {
    code: "(function listOf_bubblesTs9(objc,raw){if(!raw)return[];return Array.isArray(raw)?raw:objc.array(raw);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var listOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var listOf = function listOf(objc, raw) {
        if (!raw) return [];
        return Array.isArray(raw) ? raw : objc.array(raw);
    };
    listOf.__closure = {};
    listOf.__workletHash = 9216022824354;
    listOf.__initData = _worklet_9216022824354_init_data;
    listOf.__stackDetails = _e;
    return listOf;
}();
var _worklet_13691611183310_init_data = {
    code: "(function cgRect_bubblesTs10(objc,{x:x,y:y,width:width,height:height}){return objc.struct('CGRect',{origin:{x:x,y:y},size:{width:width,height:height}});})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var cgRect = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cgRect = function cgRect(objc, param) {
        var x = param.x, y = param.y, width = param.width, height = param.height;
        return objc.struct('CGRect', {
            origin: {
                x,
                y
            },
            size: {
                width,
                height
            }
        });
    };
    cgRect.__closure = {};
    cgRect.__workletHash = 13691611183310;
    cgRect.__initData = _worklet_13691611183310_init_data;
    cgRect.__stackDetails = _e;
    return cgRect;
}();
var _worklet_8020674093607_init_data = {
    code: "(function setBoundsOrigin_bubblesTs11(objc,view,x,y){const{rectOf,cgRect}=this.__closure;const bounds=rectOf(objc.call(view,'bounds'));if(Math.abs(bounds.x-x)<0.5&&Math.abs(bounds.y-y)<0.5)return;objc.call(view,'setBounds:',cgRect(objc,{...bounds,x:x,y:y}));})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var setBoundsOrigin = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var setBoundsOrigin = function setBoundsOrigin(objc, view, x, y) {
        var bounds = rectOf(objc.call(view, 'bounds'));
        if (Math.abs(bounds.x - x) < 0.5 && Math.abs(bounds.y - y) < 0.5) return;
        objc.call(view, 'setBounds:', cgRect(objc, {
            ...bounds,
            x,
            y
        }));
    };
    setBoundsOrigin.__closure = {
        rectOf,
        cgRect
    };
    setBoundsOrigin.__workletHash = 8020674093607;
    setBoundsOrigin.__initData = _worklet_8020674093607_init_data;
    setBoundsOrigin.__stackDetails = _e;
    return setBoundsOrigin;
}(); // UNKNOWN: an id comes back as a string, a number or an object such as an NSString or a Swift value.
var _worklet_16683249219000_init_data = {
    code: "(function idString_bubblesTs12(objc,value){const{send}=this.__closure;let text;if(typeof value==='string')text=value;else if(typeof value==='number'||typeof value==='bigint')text=String(value);else if(value&&typeof value==='object'){const described=send(objc,value,'description');if(typeof described==='string')text=described;}return text&&/^\\d{5,20}$/.test(text)?text:undefined;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var idString = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var idString = function idString(objc, value) {
        var text;
        if (typeof value === 'string') text = value;
        else if (typeof value === 'number' || typeof value === 'bigint') text = String(value);
        else if (value && typeof value === 'object') {
            var described = send(objc, value, 'description');
            if (typeof described === 'string') text = described;
        }
        return text && /^\d{5,20}$/.test(text) ? text : undefined;
    };
    idString.__closure = {
        send
    };
    idString.__workletHash = 16683249219000;
    idString.__initData = _worklet_16683249219000_init_data;
    idString.__stackDetails = _e;
    return idString;
}();
/** Reads the id of the message a row shows, and which path found it, for the layout report. */ var _worklet_11631540478469_init_data = {
    code: "(function messageIdOf_bubblesTs13(objc,cell){const{send,ivar,idString}=this.__closure;var _ref,_ref2,_objc$className;const model=(_ref=(_ref2=send(objc,cell,'viewModel'))!==null&&_ref2!==void 0?_ref2:ivar(objc,cell,'_viewModel'))!==null&&_ref!==void 0?_ref:ivar(objc,cell,'viewModel');if(!model)return{path:'no view model'};for(const selector of['messageId','messageID','id','identifier']){const id=idString(objc,send(objc,model,selector));if(id)return{id:id,path:\"viewModel.\"+selector};}for(const parent of['message','messageModel']){const message=send(objc,model,parent);for(const selector of['id','messageId','identifier']){const id=message?idString(objc,send(objc,message,selector)):undefined;if(id)return{id:id,path:\"viewModel.\"+parent+\".\"+selector};}}for(const name of['messageId','_messageId','id','_id']){const id=idString(objc,ivar(objc,model,name));if(id)return{id:id,path:\"viewModel ivar \"+name};}return{path:\"view model \"+((_objc$className=objc.className(model))!==null&&_objc$className!==void 0?_objc$className:'?')+\" has no id\"};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var messageIdOf = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var messageIdOf = function messageIdOf(objc, cell) {
        var model = send(objc, cell, 'viewModel') ?? ivar(objc, cell, '_viewModel') ?? ivar(objc, cell, 'viewModel');
        if (!model) return {
            path: 'no view model'
        };
        for (var selector of [
            'messageId',
            'messageID',
            'id',
            'identifier'
        ]){
            var id = idString(objc, send(objc, model, selector));
            if (id) return {
                id,
                path: `viewModel.${selector}`
            };
        }
        for (var parent of [
            'message',
            'messageModel'
        ]){
            var message = send(objc, model, parent);
            for (var selector1 of [
                'id',
                'messageId',
                'identifier'
            ]){
                var id1 = message ? idString(objc, send(objc, message, selector1)) : undefined;
                if (id1) return {
                    id: id1,
                    path: `viewModel.${parent}.${selector1}`
                };
            }
        }
        for (var name of [
            'messageId',
            '_messageId',
            'id',
            '_id'
        ]){
            var id2 = idString(objc, ivar(objc, model, name));
            if (id2) return {
                id: id2,
                path: `viewModel ivar ${name}`
            };
        }
        return {
            path: `view model ${objc.className(model) ?? '?'} has no id`
        };
    };
    messageIdOf.__closure = {
        send,
        ivar,
        idString
    };
    messageIdOf.__workletHash = 11631540478469;
    messageIdOf.__initData = _worklet_11631540478469_init_data;
    messageIdOf.__stackDetails = _e;
    return messageIdOf;
}();
var _worklet_2224273992969_init_data = {
    code: "(function touchedOf_bubblesTs14(state,objc,cell){const{hashOf}=this.__closure;const key=hashOf(objc,cell);let touched=state.touched.get(key);if(!touched){touched={};state.touched.set(key,touched);}return touched;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var touchedOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var touchedOf = function touchedOf(state, objc, cell) {
        var key = hashOf(objc, cell);
        var touched = state.touched.get(key);
        if (!touched) {
            touched = {};
            state.touched.set(key, touched);
        }
        return touched;
    };
    touchedOf.__closure = {
        hashOf
    };
    touchedOf.__workletHash = 2224273992969;
    touchedOf.__initData = _worklet_2224273992969_init_data;
    touchedOf.__stackDetails = _e;
    return touchedOf;
}(); // YogaKit spells this setter `setIncludedInLayout:`; some builds `setIsIncludedInLayout:`.
var _worklet_15910215742625_init_data = {
    code: "(function includeInLayout_bubblesTs15(objc,view,include){const{send}=this.__closure;const yoga=send(objc,view,'yoga');if(!yoga)return;if(objc.respondsTo(yoga,'setIncludedInLayout:'))objc.call(yoga,'setIncludedInLayout:',include);else if(objc.respondsTo(yoga,'setIsIncludedInLayout:'))objc.call(yoga,'setIsIncludedInLayout:',include);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var includeInLayout = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var includeInLayout = function includeInLayout(objc, view, include) {
        var yoga = send(objc, view, 'yoga');
        if (!yoga) return;
        if (objc.respondsTo(yoga, 'setIncludedInLayout:')) objc.call(yoga, 'setIncludedInLayout:', include);
        else if (objc.respondsTo(yoga, 'setIsIncludedInLayout:')) objc.call(yoga, 'setIsIncludedInLayout:', include);
    };
    includeInLayout.__closure = {
        send
    };
    includeInLayout.__workletHash = 15910215742625;
    includeInLayout.__initData = _worklet_15910215742625_init_data;
    includeInLayout.__stackDetails = _e;
    return includeInLayout;
}();
/** Hides a row's name row, or gives back one this plugin hid; `layout` also takes it out of Discord's layout. */ var _worklet_3247324556821_init_data = {
    code: "(function setNameHidden_bubblesTs16(objc,cell,touched,hide,layout){const{ivar,includeInLayout}=this.__closure;const header=ivar(objc,cell,'_messageHeaderView');if(!header)return;if(hide){if(Boolean(objc.call(header,'isHidden'))&&!touched.header)return;objc.call(header,'setAlpha:',0);touched.header=true;if(layout&&!touched.headerLayout){includeInLayout(objc,header,false);touched.headerLayout=true;}}else if(touched.header){objc.call(header,'setAlpha:',1);touched.header=false;if(touched.headerLayout){includeInLayout(objc,header,true);touched.headerLayout=false;}}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var setNameHidden = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var setNameHidden = function setNameHidden(objc, cell, touched, hide, layout) {
        var header = ivar(objc, cell, '_messageHeaderView');
        if (!header) return;
        if (hide) {
            // A row that continues a run has no name row: Discord hid it already.
            if (Boolean(objc.call(header, 'isHidden')) && !touched.header) return;
            objc.call(header, 'setAlpha:', 0);
            touched.header = true;
            if (layout && !touched.headerLayout) {
                includeInLayout(objc, header, false);
                touched.headerLayout = true;
            }
        } else if (touched.header) {
            objc.call(header, 'setAlpha:', 1);
            touched.header = false;
            if (touched.headerLayout) {
                includeInLayout(objc, header, true);
                touched.headerLayout = false;
            }
        }
    };
    setNameHidden.__closure = {
        ivar,
        includeInLayout
    };
    setNameHidden.__workletHash = 3247324556821;
    setNameHidden.__initData = _worklet_3247324556821_init_data;
    setNameHidden.__stackDetails = _e;
    return setNameHidden;
}();
var _worklet_195712735086_init_data = {
    code: "(function setAlpha_bubblesTs17(objc,view,touched,key,hide){if(!view)return;if(hide){objc.call(view,'setAlpha:',0);touched[key]=true;}else if(touched[key]){objc.call(view,'setAlpha:',1);touched[key]=false;}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var setAlpha = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var setAlpha = function setAlpha(objc, view, touched, key, hide) {
        if (!view) return;
        if (hide) {
            objc.call(view, 'setAlpha:', 0);
            touched[key] = true;
        } else if (touched[key]) {
            objc.call(view, 'setAlpha:', 1);
            touched[key] = false;
        }
    };
    setAlpha.__closure = {};
    setAlpha.__workletHash = 195712735086;
    setAlpha.__initData = _worklet_195712735086_init_data;
    setAlpha.__stackDetails = _e;
    return setAlpha;
}();
/** How much taller the plugin makes a row: its padding, and room for a centered time. */ var _worklet_11419536379346_init_data = {
    code: "(function extraHeight_bubblesTs18(state,id){const{TIME_ROOM,RUN_GAP,ROW_PAD,STATUS_ROOM,TUCK}=this.__closure;var _state$status;const time=id&&state.times.has(id)?TIME_ROOM:0;const run=!time&&id&&state.known&&state.runStarts.has(id)?RUN_GAP:0;const top=ROW_PAD+time+run;const status=id&&((_state$status=state.status)===null||_state$status===void 0?void 0:_state$status.id)===id?STATUS_ROOM:0;const tuck=id&&state.reacted.has(id)?TUCK:0;return{top:top,time:time+run,total:top+ROW_PAD+status-tuck};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var extraHeight = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var extraHeight = function extraHeight(state, id) {
        var time = id && state.times.has(id) ? TIME_ROOM : 0;
        // A centered time already sets a run apart.
        var run = !time && id && state.known && state.runStarts.has(id) ? RUN_GAP : 0;
        var top = ROW_PAD + time + run;
        var status = id && state.status?.id === id ? STATUS_ROOM : 0;
        var tuck = id && state.reacted.has(id) ? TUCK : 0;
        return {
            top,
            time: time + run,
            total: top + ROW_PAD + status - tuck
        };
    };
    extraHeight.__closure = {
        TIME_ROOM,
        RUN_GAP,
        ROW_PAD,
        STATUS_ROOM,
        TUCK
    };
    extraHeight.__workletHash = 11419536379346;
    extraHeight.__initData = _worklet_11419536379346_init_data;
    extraHeight.__stackDetails = _e;
    return extraHeight;
}();
/** How wide a text view's text draws, at most `limit`. */ var _worklet_8772052279863_init_data = {
    code: "(function textWidth_bubblesTs19(objc,view,limit){const{send,rectOf,unbox,listOf,sizeOf}=this.__closure;const manager=send(objc,view,'layoutManager');const container=send(objc,view,'textContainer');if(manager&&container){var _inset$left,_inset$right;send(objc,manager,'ensureLayoutForTextContainer:',container);const used=rectOf(send(objc,manager,'usedRectForTextContainer:',container));const inset=unbox(send(objc,view,'textContainerInset'));const width=used.width+Number((_inset$left=inset.left)!==null&&_inset$left!==void 0?_inset$left:0)+Number((_inset$right=inset.right)!==null&&_inset$right!==void 0?_inset$right:0);if(width>0)return Math.min(limit,Math.ceil(width));}const text=send(objc,view,'attributedText');if(text&&objc.respondsTo(text,'boundingRectWithSize:options:context:')){const bounds=rectOf(objc.call(text,'boundingRectWithSize:options:context:',objc.struct('CGSize',{width:limit,height:100000}),3,null));let chips=0;for(const child of listOf(objc,objc.call(view,'subviews'))){var _objc$className;const childName=(_objc$className=objc.className(child))!==null&&_objc$className!==void 0?_objc$className:'';if(/Chiplet|Tag|RoleIcon/.test(childName)&&!Boolean(objc.call(child,'isHidden'))){chips+=rectOf(objc.call(child,'frame')).width+4;}}if(bounds.width>0)return Math.min(limit,Math.ceil(bounds.width+chips));}if(objc.respondsTo(view,'sizeThatFits:')){const fitted=sizeOf(objc.call(view,'sizeThatFits:',objc.struct('CGSize',{width:limit,height:100000})));if(fitted.width>0)return Math.min(limit,Math.ceil(fitted.width));}return limit;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var textWidth = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var textWidth = function textWidth(objc, view, limit) {
        var manager = send(objc, view, 'layoutManager');
        var container = send(objc, view, 'textContainer');
        if (manager && container) {
            send(objc, manager, 'ensureLayoutForTextContainer:', container);
            var used = rectOf(send(objc, manager, 'usedRectForTextContainer:', container));
            var inset = unbox(send(objc, view, 'textContainerInset'));
            var width = used.width + Number(inset.left ?? 0) + Number(inset.right ?? 0);
            if (width > 0) return Math.min(limit, Math.ceil(width));
        }
        var text = send(objc, view, 'attributedText');
        if (text && objc.respondsTo(text, 'boundingRectWithSize:options:context:')) {
            var bounds = rectOf(objc.call(text, 'boundingRectWithSize:options:context:', objc.struct('CGSize', {
                width: limit,
                height: 100000
            }), 3, null));
            // Clan tags and role icons ride inside the text as their own views, so the string alone comes up short.
            var chips = 0;
            for (var child of listOf(objc, objc.call(view, 'subviews'))){
                var childName = objc.className(child) ?? '';
                if (/Chiplet|Tag|RoleIcon/.test(childName) && !Boolean(objc.call(child, 'isHidden'))) {
                    chips += rectOf(objc.call(child, 'frame')).width + 4;
                }
            }
            if (bounds.width > 0) return Math.min(limit, Math.ceil(bounds.width + chips));
        }
        if (objc.respondsTo(view, 'sizeThatFits:')) {
            var fitted = sizeOf(objc.call(view, 'sizeThatFits:', objc.struct('CGSize', {
                width: limit,
                height: 100000
            })));
            if (fitted.width > 0) return Math.min(limit, Math.ceil(fitted.width));
        }
        return limit;
    };
    textWidth.__closure = {
        send,
        rectOf,
        unbox,
        listOf,
        sizeOf
    };
    textWidth.__workletHash = 8772052279863;
    textWidth.__initData = _worklet_8772052279863_init_data;
    textWidth.__stackDetails = _e;
    return textWidth;
}();
var _worklet_3127214905374_init_data = {
    code: "(function isText_bubblesTs20(objc,view,name){const lower=name.toLowerCase();return(lower.includes('text')||lower.includes('label'))&&(objc.respondsTo(view,'attributedText')||objc.respondsTo(view,'layoutManager'));})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var isText = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var isText = function isText(objc, view, name) {
        var lower = name.toLowerCase();
        return (lower.includes('text') || lower.includes('label')) && (objc.respondsTo(view, 'attributedText') || objc.respondsTo(view, 'layoutManager'));
    };
    isText.__closure = {};
    isText.__workletHash = 3127214905374;
    isText.__initData = _worklet_3127214905374_init_data;
    isText.__stackDetails = _e;
    return isText;
}();
var _worklet_11782479074299_init_data = {
    code: "(function isMedia_bubblesTs21(name){const lower=name.toLowerCase();return['image','media','mosaic','video','gif','sticker','embed','attachment','player','thumbnail','poll','file'].some(function(word){return lower.includes(word);});})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var isMedia = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var isMedia = function isMedia(name) {
        var lower = name.toLowerCase();
        return [
            'image',
            'media',
            'mosaic',
            'video',
            'gif',
            'sticker',
            'embed',
            'attachment',
            'player',
            'thumbnail',
            'poll',
            'file'
        ].some((word)=>lower.includes(word));
    };
    isMedia.__closure = {};
    isMedia.__workletHash = 11782479074299;
    isMedia.__initData = _worklet_11782479074299_init_data;
    isMedia.__stackDetails = _e;
    return isMedia;
}();
var _worklet_6964064319572_init_data = {
    code: "(function union_bubblesTs22(a,b){if(!a)return b;const x=Math.min(a.x,b.x);const y=Math.min(a.y,b.y);return{x:x,y:y,width:Math.max(a.x+a.width,b.x+b.width)-x,height:Math.max(a.y+a.height,b.y+b.height)-y};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var union = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var union = function union(a, b) {
        if (!a) return b;
        var x = Math.min(a.x, b.x);
        var y = Math.min(a.y, b.y);
        return {
            x,
            y,
            width: Math.max(a.x + a.width, b.x + b.width) - x,
            height: Math.max(a.y + a.height, b.y + b.height) - y
        };
    };
    union.__closure = {};
    union.__workletHash = 6964064319572;
    union.__initData = _worklet_6964064319572_init_data;
    union.__stackDetails = _e;
    return union;
}();
/**
 * Finds where a row's message draws, in its content view's coordinates: its text, as wide as the text runs, and its
 * media. The name row, avatar, reply preview, time and reactions are left out.
 */ /** The reaction pills under a message: the children of its reactions row, past any single wrapping view. */ var _worklet_16893098466898_init_data = {
    code: "(function pillsOf_bubblesTs23(objc,reactions){const{listOf,PILL_TAG,rectOf}=this.__closure;let node=reactions;for(let step=0;step<4;step++){const children=listOf(objc,objc.call(node,'subviews')).filter(function(child){return!Boolean(objc.call(child,'isHidden'));});if(children.length!==1)break;node=children[0];}return listOf(objc,objc.call(node,'subviews')).filter(function(pill){if(Boolean(objc.call(pill,'isHidden'))||Number(objc.call(pill,'tag'))===PILL_TAG)return false;const frame=rectOf(objc.call(pill,'frame'));return frame.width>0&&frame.width<220&&frame.height>0;});})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var pillsOf = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var pillsOf = function pillsOf(objc, reactions) {
        var node = reactions;
        for(var step = 0; step < 4; step++){
            var children = listOf(objc, objc.call(node, 'subviews')).filter((child)=>!Boolean(objc.call(child, 'isHidden')));
            if (children.length !== 1) break;
            node = children[0];
        }
        return listOf(objc, objc.call(node, 'subviews')).filter((pill)=>{
            if (Boolean(objc.call(pill, 'isHidden')) || Number(objc.call(pill, 'tag')) === PILL_TAG) return false;
            var frame = rectOf(objc.call(pill, 'frame'));
            return frame.width > 0 && frame.width < 220 && frame.height > 0;
        });
    };
    pillsOf.__closure = {
        listOf,
        PILL_TAG,
        rectOf
    };
    pillsOf.__workletHash = 16893098466898;
    pillsOf.__initData = _worklet_16893098466898_init_data;
    pillsOf.__stackDetails = _e;
    return pillsOf;
}();
var _worklet_13818636588238_init_data = {
    code: "(function frameIn_bubblesTs24(objc,view,content){const{rectOf}=this.__closure;return rectOf(objc.call(view,'convertRect:toView:',objc.call(view,'bounds'),content));})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var frameIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var frameIn = function frameIn(objc, view, content) {
        return rectOf(objc.call(view, 'convertRect:toView:', objc.call(view, 'bounds'), content));
    };
    frameIn.__closure = {
        rectOf
    };
    frameIn.__workletHash = 13818636588238;
    frameIn.__initData = _worklet_13818636588238_init_data;
    frameIn.__stackDetails = _e;
    return frameIn;
}();
var _worklet_2589278261865_init_data = {
    code: "(function isPicture_bubblesTs25(name){const{isMedia}=this.__closure;const lower=name.toLowerCase();return isMedia(name)||lower.includes('thumbnail')||lower==='uiimageview';})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var isPicture = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var isPicture = function isPicture(name) {
        var lower = name.toLowerCase();
        return isMedia(name) || lower.includes('thumbnail') || lower === 'uiimageview';
    };
    isPicture.__closure = {
        isMedia
    };
    isPicture.__workletHash = 2589278261865;
    isPicture.__initData = _worklet_2589278261865_init_data;
    isPicture.__stackDetails = _e;
    return isPicture;
}();
/** Where a media view's pictures draw: its innermost picture views, which are as big as the picture, not the row. */ var _worklet_13285031726214_init_data = {
    code: "(function pictureRect_bubblesTs26(objc,media,content){const{listOf,rectOf,isPicture,union,frameIn}=this.__closure;let found;const stack=[media];for(let visited=0;stack.length&&visited<120;visited++){const view=stack.pop();const inner=listOf(objc,objc.call(view,'subviews')).filter(function(child){var _objc$className;if(Boolean(objc.call(child,'isHidden')))return false;const frame=rectOf(objc.call(child,'frame'));return frame.width>=40&&frame.height>=40&&isPicture((_objc$className=objc.className(child))!==null&&_objc$className!==void 0?_objc$className:'');});if(inner.length===0&&view!==media)found=union(found,frameIn(objc,view,content));stack.push(...inner);}return found!==null&&found!==void 0?found:frameIn(objc,media,content);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var pictureRect = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var pictureRect = function pictureRect(objc, media, content) {
        var found;
        var stack = [
            media
        ];
        for(var visited = 0; stack.length && visited < 120; visited++){
            var view = stack.pop();
            var inner = listOf(objc, objc.call(view, 'subviews')).filter((child)=>{
                if (Boolean(objc.call(child, 'isHidden'))) return false;
                var frame = rectOf(objc.call(child, 'frame'));
                return frame.width >= 40 && frame.height >= 40 && isPicture(objc.className(child) ?? '');
            });
            if (inner.length === 0 && view !== media) found = union(found, frameIn(objc, view, content));
            stack.push(...inner);
        }
        return found ?? frameIn(objc, media, content);
    };
    pictureRect.__closure = {
        listOf,
        rectOf,
        isPicture,
        union,
        frameIn
    };
    pictureRect.__workletHash = 13285031726214;
    pictureRect.__initData = _worklet_13285031726214_init_data;
    pictureRect.__stackDetails = _e;
    return pictureRect;
}();
/** The view holding a message's reaction pills, found from any one view inside it. */ var _worklet_1088845927214_init_data = {
    code: "(function reactionRow_bubblesTs27(objc,view){const{listOf}=this.__closure;let row=view;for(let step=0;step<4;step++){var _objc$className;const parent=objc.call(row,'superview');if(!parent)break;const name=((_objc$className=objc.className(parent))!==null&&_objc$className!==void 0?_objc$className:'').toLowerCase();const siblings=listOf(objc,objc.call(parent,'subviews'));const pills=siblings.filter(function(sibling){var _objc$className2;return((_objc$className2=objc.className(sibling))!==null&&_objc$className2!==void 0?_objc$className2:'').toLowerCase().includes('reaction');});if(name.includes('reaction')||pills.length>1||siblings.length>1&&pills.length===siblings.length){row=parent;}else{break;}}return row;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var reactionRow = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var reactionRow = function reactionRow(objc, view) {
        var row = view;
        for(var step = 0; step < 4; step++){
            var parent = objc.call(row, 'superview');
            if (!parent) break;
            var name = (objc.className(parent) ?? '').toLowerCase();
            var siblings = listOf(objc, objc.call(parent, 'subviews'));
            // A pill sits beside other pills of its kind; a row of reactions has "reaction" in its name.
            var pills = siblings.filter((sibling)=>(objc.className(sibling) ?? '').toLowerCase().includes('reaction'));
            if (name.includes('reaction') || pills.length > 1 || siblings.length > 1 && pills.length === siblings.length) {
                row = parent;
            } else {
                break;
            }
        }
        return row;
    };
    reactionRow.__closure = {
        listOf
    };
    reactionRow.__workletHash = 1088845927214;
    reactionRow.__initData = _worklet_1088845927214_init_data;
    reactionRow.__stackDetails = _e;
    return reactionRow;
}();
var _worklet_17337762473642_init_data = {
    code: "(function contentRect_bubblesTs28(objc,cell,content,within){const{ivar,hashOf,listOf,MAX_NODES,BUBBLE_TAG,GLOW_TAG,reactionRow,pillsOf,frameIn,union,isText,isMedia,textWidth,pictureRect,MAX_DEPTH}=this.__closure;const skip=new Set();if(!within){for(const name of['_messageHeaderView','_avatarWrapperView','_avatarView','_headerView','_timestampLabel','_decorationView']){const view=ivar(objc,cell,name);if(view)skip.add(hashOf(objc,view));}}const stack=listOf(objc,objc.call(within!==null&&within!==void 0?within:content,'subviews')).map(function(view){return{view:view,depth:0};});let found;let textRect;let reactions;let reactionsRect;let media;let mediaRect;let visited=0;while(stack.length&&visited<MAX_NODES){var _objc$className;const{view:view,depth:depth}=stack.pop();visited+=1;if(skip.has(hashOf(objc,view)))continue;const tag=Number(objc.call(view,'tag'));if(tag===BUBBLE_TAG||tag===GLOW_TAG)continue;if(Boolean(objc.call(view,'isHidden'))||Number(objc.call(view,'alpha'))<0.02)continue;const name=(_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'';if(name.includes('Spine')){objc.call(view,'setAlpha:',0);continue;}if(name.toLowerCase().includes('reaction')){if(!reactions){reactions=reactionRow(objc,view);for(const pill of pillsOf(objc,reactions)){const frame=frameIn(objc,pill,content);if(frame.width>0&&frame.height>0)reactionsRect=union(reactionsRect,frame);}reactionsRect??=frameIn(objc,reactions,content);}continue;}const avatar=within!==undefined&&name.toLowerCase().includes('avatarview');const text=isText(objc,view,name);if(text||isMedia(name)||avatar){const frame=frameIn(objc,view,content);if(frame.width<=0||frame.height<=0)continue;if(text){const drawn={...frame,width:textWidth(objc,view,frame.width)};textRect=union(textRect,drawn);found=union(found,drawn);}else if(avatar){found=union(found,frame);}else if(frame.width>=24&&frame.height>=24&&!media){media=view;mediaRect=pictureRect(objc,view,content);found=union(found,mediaRect);}continue;}if(depth<MAX_DEPTH){for(const child of listOf(objc,objc.call(view,'subviews')))stack.push({view:child,depth:depth+1});}}return{rect:found,text:Boolean(textRect),...(textRect?{textRect:textRect}:{}),...(media?{media:media,mediaRect:mediaRect}:{}),...(reactions?{reactions:reactions}:{}),...(reactionsRect?{reactionsRect:reactionsRect}:{})};})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var contentRect = function() {
    var _e = [
        new global.Error(),
        -16,
        -27
    ];
    var contentRect = function contentRect(objc, cell, content, within) {
        var skip = new Set();
        if (!within) {
            for (var name of [
                '_messageHeaderView',
                '_avatarWrapperView',
                '_avatarView',
                '_headerView',
                '_timestampLabel',
                '_decorationView'
            ]){
                var view = ivar(objc, cell, name);
                if (view) skip.add(hashOf(objc, view));
            }
        }
        var stack = listOf(objc, objc.call(within ?? content, 'subviews')).map((view)=>({
                view,
                depth: 0
            }));
        var found;
        var textRect;
        var reactions;
        var reactionsRect;
        var media;
        var mediaRect;
        var visited = 0;
        while(stack.length && visited < MAX_NODES){
            var _stack_pop = stack.pop(), view1 = _stack_pop.view, depth = _stack_pop.depth;
            visited += 1;
            if (skip.has(hashOf(objc, view1))) continue;
            var tag = Number(objc.call(view1, 'tag'));
            if (tag === BUBBLE_TAG || tag === GLOW_TAG) continue;
            if (Boolean(objc.call(view1, 'isHidden')) || Number(objc.call(view1, 'alpha')) < 0.02) continue;
            var name1 = objc.className(view1) ?? '';
            // The line down the side of a forwarded message (and a reply's) has no place beside a bubble.
            if (name1.includes('Spine')) {
                objc.call(view1, 'setAlpha:', 0);
                continue;
            }
            if (name1.toLowerCase().includes('reaction')) {
                if (!reactions) {
                    reactions = reactionRow(objc, view1);
                    for (var pill of pillsOf(objc, reactions)){
                        var frame = frameIn(objc, pill, content);
                        if (frame.width > 0 && frame.height > 0) reactionsRect = union(reactionsRect, frame);
                    }
                    reactionsRect ??= frameIn(objc, reactions, content);
                }
                continue;
            }
            // In a reply preview, its little avatar counts too, so the preview's left edge is the avatar's.
            var avatar = within !== undefined && name1.toLowerCase().includes('avatarview');
            var text = isText(objc, view1, name1);
            if (text || isMedia(name1) || avatar) {
                var frame1 = frameIn(objc, view1, content);
                if (frame1.width <= 0 || frame1.height <= 0) continue;
                if (text) {
                    var drawn = {
                        ...frame1,
                        width: textWidth(objc, view1, frame1.width)
                    };
                    textRect = union(textRect, drawn);
                    found = union(found, drawn);
                } else if (avatar) {
                    found = union(found, frame1);
                } else if (frame1.width >= 24 && frame1.height >= 24 && !media) {
                    media = view1;
                    mediaRect = pictureRect(objc, view1, content);
                    found = union(found, mediaRect);
                }
                continue;
            }
            if (depth < MAX_DEPTH) {
                for (var child of listOf(objc, objc.call(view1, 'subviews')))stack.push({
                    view: child,
                    depth: depth + 1
                });
            }
        }
        return {
            rect: found,
            text: Boolean(textRect),
            ...textRect ? {
                textRect
            } : {},
            ...media ? {
                media,
                mediaRect
            } : {},
            ...reactions ? {
                reactions
            } : {},
            ...reactionsRect ? {
                reactionsRect
            } : {}
        };
    };
    contentRect.__closure = {
        ivar,
        hashOf,
        listOf,
        MAX_NODES,
        BUBBLE_TAG,
        GLOW_TAG,
        reactionRow,
        pillsOf,
        frameIn,
        union,
        isText,
        isMedia,
        textWidth,
        pictureRect,
        MAX_DEPTH
    };
    contentRect.__workletHash = 17337762473642;
    contentRect.__initData = _worklet_17337762473642_init_data;
    contentRect.__stackDetails = _e;
    return contentRect;
}();
var _worklet_5739496143140_init_data = {
    code: "(function uiColor_bubblesTs29(objc,[red,green,blue],alpha){return objc.call(objc.getClass('UIColor'),'colorWithRed:green:blue:alpha:',red,green,blue,alpha);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var uiColor = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var uiColor = function uiColor(objc, param, alpha) {
        var _param = _sliced_to_array(param, 3), red = _param[0], green = _param[1], blue = _param[2];
        return objc.call(objc.getClass('UIColor'), 'colorWithRed:green:blue:alpha:', red, green, blue, alpha);
    };
    uiColor.__closure = {};
    uiColor.__workletHash = 5739496143140;
    uiColor.__initData = _worklet_5739496143140_init_data;
    uiColor.__stackDetails = _e;
    return uiColor;
}();
var _worklet_2455092197363_init_data = {
    code: "(function glassEffect_bubblesTs30(state,kind){const{uiColor,MENTION,MENTION_TINT,send}=this.__closure;var _options$frost,_options$ownTint$;if(kind in state.effects)return state.effects[kind];const{objc:objc,options:options}=state;const Glass=objc.getClass('UIGlassEffect');const frost=Math.min(1,Math.max(0,(_options$frost=options.frost)!==null&&_options$frost!==void 0?_options$frost:0));const backing=objc.call(objc.getClass('UIColor'),'systemBackgroundColor');const tint=kind==='own'&&options.ownTint?uiColor(objc,options.ownTint,Math.min(0.95,((_options$ownTint$=options.ownTint[3])!==null&&_options$ownTint$!==void 0?_options$ownTint$:0.55)+frost*0.35)):kind==='mention'?uiColor(objc,MENTION,MENTION_TINT+frost*0.25):frost>0&&kind!=='card'?objc.call(backing,'colorWithAlphaComponent:',frost*0.6):null;let effect;if(Glass){effect=objc.call(Glass,'effectWithStyle:',options.clear?1:0);if(effect&&tint)send(objc,effect,'setTintColor:',tint);}else{effect=objc.call(objc.getClass('UIBlurEffect'),'effectWithStyle:',6);}state.effects[kind]=effect;return effect;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var glassEffect = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var glassEffect = function glassEffect(state, kind) {
        if (kind in state.effects) return state.effects[kind];
        var objc = state.objc, options = state.options;
        var Glass = objc.getClass('UIGlassEffect');
        var frost = Math.min(1, Math.max(0, options.frost ?? 0));
        // Frost thickens your tint towards solid and backs everyone else's glass with the system background, which follows
        // light and dark mode, so text stays readable over a bright wallpaper.
        var backing = objc.call(objc.getClass('UIColor'), 'systemBackgroundColor');
        var tint = kind === 'own' && options.ownTint ? uiColor(objc, options.ownTint, Math.min(0.95, (options.ownTint[3] ?? 0.55) + frost * 0.35)) : kind === 'mention' ? uiColor(objc, MENTION, MENTION_TINT + frost * 0.25) : frost > 0 && kind !== 'card' ? objc.call(backing, 'colorWithAlphaComponent:', frost * 0.6) : null;
        var effect;
        if (Glass) {
            effect = objc.call(Glass, 'effectWithStyle:', options.clear ? 1 : 0);
            if (effect && tint) send(objc, effect, 'setTintColor:', tint);
        } else {
            // Before iOS 26 the bubble is a thin material.
            effect = objc.call(objc.getClass('UIBlurEffect'), 'effectWithStyle:', 6);
        }
        state.effects[kind] = effect;
        return effect;
    };
    glassEffect.__closure = {
        uiColor,
        MENTION,
        MENTION_TINT,
        send
    };
    glassEffect.__workletHash = 2455092197363;
    glassEffect.__initData = _worklet_2455092197363_init_data;
    glassEffect.__stackDetails = _e;
    return glassEffect;
}();
var _worklet_16555352830171_init_data = {
    code: "(function cornerRadius_bubblesTs31(objc,radius){const Radius=objc.getClass('UICornerRadius');return Radius?objc.call(Radius,'fixedRadius:',radius):null;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var cornerRadius = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cornerRadius = function cornerRadius(objc, radius) {
        var Radius = objc.getClass('UICornerRadius');
        return Radius ? objc.call(Radius, 'fixedRadius:', radius) : null;
    };
    cornerRadius.__closure = {};
    cornerRadius.__workletHash = 16555352830171;
    cornerRadius.__initData = _worklet_16555352830171_init_data;
    cornerRadius.__stackDetails = _e;
    return cornerRadius;
}();
/** Rounds a bubble, with smaller corners on the side where it joins the bubbles above and below it in a run. */ var _worklet_11138148090706_init_data = {
    code: "(function shapeBubble_bubblesTs32(state,bubble,touched,corners){const{cornerRadius,RADIUS,send}=this.__closure;const{objc:objc}=state;const key=corners.join(',');if(touched.corners===key)return;touched.corners=key;const Configuration=objc.getClass('UICornerConfiguration');if(Configuration&&objc.respondsTo(bubble,'setCornerConfiguration:')){const[topLeft,topRight,bottomLeft,bottomRight]=corners;const configuration=objc.respondsTo(Configuration,'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:')?objc.call(Configuration,'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:',cornerRadius(objc,topLeft),cornerRadius(objc,topRight),cornerRadius(objc,bottomLeft),cornerRadius(objc,bottomRight)):objc.call(Configuration,'configurationWithUniformRadius:',cornerRadius(objc,RADIUS));if(configuration)objc.call(bubble,'setCornerConfiguration:',configuration);}const layer=objc.call(bubble,'layer');if(layer){objc.call(layer,'setCornerRadius:',RADIUS);send(objc,layer,'setCornerCurve:','continuous');}objc.call(bubble,'setClipsToBounds:',true);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var shapeBubble = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var shapeBubble = function shapeBubble(state, bubble, touched, corners) {
        var objc = state.objc;
        var key = corners.join(',');
        if (touched.corners === key) return;
        touched.corners = key;
        var Configuration = objc.getClass('UICornerConfiguration');
        if (Configuration && objc.respondsTo(bubble, 'setCornerConfiguration:')) {
            var _corners = _sliced_to_array(corners, 4), topLeft = _corners[0], topRight = _corners[1], bottomLeft = _corners[2], bottomRight = _corners[3];
            var configuration = objc.respondsTo(Configuration, 'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:') ? objc.call(Configuration, 'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:', cornerRadius(objc, topLeft), cornerRadius(objc, topRight), cornerRadius(objc, bottomLeft), cornerRadius(objc, bottomRight)) : objc.call(Configuration, 'configurationWithUniformRadius:', cornerRadius(objc, RADIUS));
            if (configuration) objc.call(bubble, 'setCornerConfiguration:', configuration);
        }
        var layer = objc.call(bubble, 'layer');
        if (layer) {
            objc.call(layer, 'setCornerRadius:', RADIUS);
            send(objc, layer, 'setCornerCurve:', 'continuous');
        }
        objc.call(bubble, 'setClipsToBounds:', true);
    };
    shapeBubble.__closure = {
        cornerRadius,
        RADIUS,
        send
    };
    shapeBubble.__workletHash = 11138148090706;
    shapeBubble.__initData = _worklet_11138148090706_init_data;
    shapeBubble.__stackDetails = _e;
    return shapeBubble;
}();
var _worklet_10628067870782_init_data = {
    code: "(function bubbleOf_bubblesTs33(state,content){const{BUBBLE_TAG,glassEffect}=this.__closure;const{objc:objc}=state;const existing=objc.call(content,'viewWithTag:',BUBBLE_TAG);if(existing)return existing;const bubble=objc.create('UIVisualEffectView','initWithEffect:',[glassEffect(state,'other')]);objc.call(bubble,'setTag:',BUBBLE_TAG);objc.call(bubble,'setUserInteractionEnabled:',false);objc.call(content,'insertSubview:atIndex:',bubble,0);return bubble;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var bubbleOf = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var bubbleOf = function bubbleOf(state, content) {
        var objc = state.objc;
        var existing = objc.call(content, 'viewWithTag:', BUBBLE_TAG);
        if (existing) return existing;
        var bubble = objc.create('UIVisualEffectView', 'initWithEffect:', [
            glassEffect(state, 'other')
        ]);
        objc.call(bubble, 'setTag:', BUBBLE_TAG);
        objc.call(bubble, 'setUserInteractionEnabled:', false);
        objc.call(content, 'insertSubview:atIndex:', bubble, 0);
        return bubble;
    };
    bubbleOf.__closure = {
        BUBBLE_TAG,
        glassEffect
    };
    bubbleOf.__workletHash = 10628067870782;
    bubbleOf.__initData = _worklet_10628067870782_init_data;
    bubbleOf.__stackDetails = _e;
    return bubbleOf;
}();
var _worklet_9590189663075_init_data = {
    code: "(function timeLabelOf_bubblesTs34(objc,cell,create){const{TIME_TAG}=this.__closure;const existing=objc.call(cell,'viewWithTag:',TIME_TAG);if(existing||!create)return existing;const label=objc.alloc('UILabel');objc.call(label,'setTag:',TIME_TAG);objc.call(label,'setTextAlignment:',1);objc.call(label,'setFont:',objc.call(objc.getClass('UIFont'),'systemFontOfSize:weight:',11,0.23));objc.call(label,'setTextColor:',objc.call(objc.getClass('UIColor'),'secondaryLabelColor'));objc.call(label,'setUserInteractionEnabled:',false);objc.call(cell,'addSubview:',label);return label;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var timeLabelOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var timeLabelOf = function timeLabelOf(objc, cell, create) {
        var existing = objc.call(cell, 'viewWithTag:', TIME_TAG);
        if (existing || !create) return existing;
        var label = objc.alloc('UILabel');
        objc.call(label, 'setTag:', TIME_TAG);
        objc.call(label, 'setTextAlignment:', 1);
        objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont'), 'systemFontOfSize:weight:', 11, 0.23));
        objc.call(label, 'setTextColor:', objc.call(objc.getClass('UIColor'), 'secondaryLabelColor'));
        objc.call(label, 'setUserInteractionEnabled:', false);
        objc.call(cell, 'addSubview:', label);
        return label;
    };
    timeLabelOf.__closure = {
        TIME_TAG
    };
    timeLabelOf.__workletHash = 9590189663075;
    timeLabelOf.__initData = _worklet_9590189663075_init_data;
    timeLabelOf.__stackDetails = _e;
    return timeLabelOf;
}();
var _worklet_15213163194363_init_data = {
    code: "(function statusLabelOf_bubblesTs35(objc,cell,create){const{STATUS_TAG}=this.__closure;const existing=objc.call(cell,'viewWithTag:',STATUS_TAG);if(existing||!create)return existing;const label=objc.alloc('UILabel');objc.call(label,'setTag:',STATUS_TAG);objc.call(label,'setTextAlignment:',2);objc.call(label,'setFont:',objc.call(objc.getClass('UIFont'),'systemFontOfSize:weight:',11,0.23));objc.call(label,'setUserInteractionEnabled:',false);objc.call(cell,'addSubview:',label);return label;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var statusLabelOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var statusLabelOf = function statusLabelOf(objc, cell, create) {
        var existing = objc.call(cell, 'viewWithTag:', STATUS_TAG);
        if (existing || !create) return existing;
        var label = objc.alloc('UILabel');
        objc.call(label, 'setTag:', STATUS_TAG);
        objc.call(label, 'setTextAlignment:', 2);
        objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont'), 'systemFontOfSize:weight:', 11, 0.23));
        objc.call(label, 'setUserInteractionEnabled:', false);
        objc.call(cell, 'addSubview:', label);
        return label;
    };
    statusLabelOf.__closure = {
        STATUS_TAG
    };
    statusLabelOf.__workletHash = 15213163194363;
    statusLabelOf.__initData = _worklet_15213163194363_init_data;
    statusLabelOf.__stackDetails = _e;
    return statusLabelOf;
}();
/**
 * Shows a message's time beside its bubble, on the far side from its sender's edge, at `alpha` (0 hides it).
 */ var _worklet_10525480835249_init_data = {
    code: "(function showStamp_bubblesTs36(state,cell,alpha){const{messageIdOf,STAMP_TAG,BUBBLE_TAG,rectOf,cgRect}=this.__closure;const{objc:objc}=state;const{id:id}=messageIdOf(objc,cell);const text=id?state.stamps.get(id):undefined;let label=objc.call(cell,'viewWithTag:',STAMP_TAG);if(!text||alpha<=0.01){if(label)objc.call(label,'setAlpha:',0);return;}const content=objc.call(cell,'contentView');const bubble=content?objc.call(content,'viewWithTag:',BUBBLE_TAG):null;if(!content||!bubble||Boolean(objc.call(bubble,'isHidden')))return;if(!label){label=objc.alloc('UILabel');objc.call(label,'setTag:',STAMP_TAG);objc.call(label,'setFont:',objc.call(objc.getClass('UIFont'),'systemFontOfSize:weight:',11,0.23));objc.call(label,'setTextColor:',objc.call(objc.getClass('UIColor'),'secondaryLabelColor'));objc.call(label,'setUserInteractionEnabled:',false);objc.call(cell,'addSubview:',label);}const frame=rectOf(objc.call(bubble,'frame'));const offset=rectOf(objc.call(content,'bounds'));const own=state.own.has(id);const x=frame.x-offset.x;const y=frame.y-offset.y+frame.height/2-7;const width=64;objc.call(label,'setText:',text);objc.call(label,'setTextAlignment:',own?2:0);objc.call(label,'setFrame:',cgRect(objc,{x:own?x-width-6:x+frame.width+6,y:y,width:width,height:14}));objc.call(label,'setAlpha:',alpha);objc.call(cell,'bringSubviewToFront:',label);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var showStamp = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var showStamp = function showStamp(state, cell, alpha) {
        var objc = state.objc;
        var id = messageIdOf(objc, cell).id;
        var text = id ? state.stamps.get(id) : undefined;
        var label = objc.call(cell, 'viewWithTag:', STAMP_TAG);
        if (!text || alpha <= 0.01) {
            if (label) objc.call(label, 'setAlpha:', 0);
            return;
        }
        var content = objc.call(cell, 'contentView');
        var bubble = content ? objc.call(content, 'viewWithTag:', BUBBLE_TAG) : null;
        if (!content || !bubble || Boolean(objc.call(bubble, 'isHidden'))) return;
        if (!label) {
            label = objc.alloc('UILabel');
            objc.call(label, 'setTag:', STAMP_TAG);
            objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont'), 'systemFontOfSize:weight:', 11, 0.23));
            objc.call(label, 'setTextColor:', objc.call(objc.getClass('UIColor'), 'secondaryLabelColor'));
            objc.call(label, 'setUserInteractionEnabled:', false);
            objc.call(cell, 'addSubview:', label);
        }
        var frame = rectOf(objc.call(bubble, 'frame'));
        var offset = rectOf(objc.call(content, 'bounds'));
        var own = state.own.has(id);
        var x = frame.x - offset.x;
        var y = frame.y - offset.y + frame.height / 2 - 7;
        var width = 64;
        objc.call(label, 'setText:', text);
        objc.call(label, 'setTextAlignment:', own ? 2 : 0);
        objc.call(label, 'setFrame:', cgRect(objc, {
            x: own ? x - width - 6 : x + frame.width + 6,
            y,
            width,
            height: 14
        }));
        objc.call(label, 'setAlpha:', alpha);
        objc.call(cell, 'bringSubviewToFront:', label);
    };
    showStamp.__closure = {
        messageIdOf,
        STAMP_TAG,
        BUBBLE_TAG,
        rectOf,
        cgRect
    };
    showStamp.__workletHash = 10525480835249;
    showStamp.__initData = _worklet_10525480835249_init_data;
    showStamp.__stackDetails = _e;
    return showStamp;
}();
/** Tells whether a table row is one of Discord's date or "new messages" dividers, by its class name. */ var _worklet_1721352945549_init_data = {
    code: "(function isDivider_bubblesTs37(objc,view){const{CELL}=this.__closure;var _objc$className;const name=((_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'').toLowerCase();return name!==CELL.toLowerCase()&&(name.includes('divider')||name.includes('separator'))&&objc.respondsTo(view,'reuseIdentifier');})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var isDivider = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var isDivider = function isDivider(objc, view) {
        var name = (objc.className(view) ?? '').toLowerCase();
        return name !== CELL.toLowerCase() && (name.includes('divider') || name.includes('separator')) && objc.respondsTo(view, 'reuseIdentifier');
    };
    isDivider.__closure = {
        CELL
    };
    isDivider.__workletHash = 1721352945549;
    isDivider.__initData = _worklet_1721352945549_init_data;
    isDivider.__stackDetails = _e;
    return isDivider;
}();
/** Hooks a divider row's class once, so its rows size to nothing and draw nothing. */ var _worklet_14356887210590_init_data = {
    code: "(function collapseDividers_bubblesTs38(state,table){const{listOf,isDivider,note}=this.__closure;const{objc:objc}=state;for(const row of listOf(objc,objc.call(table,'subviews'))){if(!isDivider(objc,row))continue;const name=objc.className(row);objc.call(row,'setHidden:',true);if(state.dividers.has(name))continue;state.dividers.add(name);try{objc.hook(name,'sizeThatFits:',{replace:function(){return objc.struct('CGSize',{width:0,height:0.5});}});objc.hook(name,'layoutSubviews',{after:function({self:self}){objc.call(self,'setHidden:',true);}});}catch(error){note(state,error);}}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var collapseDividers = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var collapseDividers = function collapseDividers(state, table) {
        var objc = state.objc;
        for (var row of listOf(objc, objc.call(table, 'subviews'))){
            if (!isDivider(objc, row)) continue;
            var name = objc.className(row);
            objc.call(row, 'setHidden:', true);
            if (state.dividers.has(name)) continue;
            state.dividers.add(name);
            try {
                objc.hook(name, 'sizeThatFits:', {
                    replace: ()=>objc.struct('CGSize', {
                            width: 0,
                            height: 0.5
                        })
                });
                objc.hook(name, 'layoutSubviews', {
                    after: (param)=>{
                        var self = param.self;
                        objc.call(self, 'setHidden:', true);
                    }
                });
            } catch (error) {
                note(state, error);
            }
        }
    };
    collapseDividers.__closure = {
        listOf,
        isDivider,
        note
    };
    collapseDividers.__workletHash = 14356887210590;
    collapseDividers.__initData = _worklet_14356887210590_init_data;
    collapseDividers.__stackDetails = _e;
    return collapseDividers;
}();
/** Discord's mention highlight: a full-width view holding only the thin bar at its left edge. */ /**
 * Reads a colour's red, green, blue and alpha from its description ("UIExtendedSRGBColorSpace 0.3 0.4 0.9 0.3"), since
 * the bridge can't pass the pointers `getRed:green:blue:alpha:` wants. `undefined` for a pattern or unknown colour.
 */ var _worklet_6341703561481_init_data = {
    code: "(function rgbaOf_bubblesTs39(objc,color){if(!color)return undefined;try{var _values$;const numbers=String(objc.call(color,'description')).match(/-?\\d*\\.?\\d+(e-?\\d+)?/g);if(!numbers||numbers.length<2)return undefined;const values=numbers.slice(-4).map(Number);return values.length===4?values:[values[0],values[0],values[0],(_values$=values[1])!==null&&_values$!==void 0?_values$:1];}catch{return undefined;}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var rgbaOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var rgbaOf = function rgbaOf(objc, color) {
        if (!color) return undefined;
        try {
            var numbers = String(objc.call(color, 'description')).match(/-?\d*\.?\d+(e-?\d+)?/g);
            if (!numbers || numbers.length < 2) return undefined;
            var values = numbers.slice(-4).map(Number);
            // A grey colour describes itself as white and alpha only.
            return values.length === 4 ? values : [
                values[0],
                values[0],
                values[0],
                values[1] ?? 1
            ];
        } catch (unused) {
            return undefined;
        }
    };
    rgbaOf.__closure = {};
    rgbaOf.__workletHash = 6341703561481;
    rgbaOf.__initData = _worklet_6341703561481_init_data;
    rgbaOf.__stackDetails = _e;
    return rgbaOf;
}();
var _worklet_15393913900820_init_data = {
    code: "(function highlightOf_bubblesTs40(objc,content){const{rectOf,listOf,BUBBLE_TAG,GLOW_TAG}=this.__closure;const width=rectOf(objc.call(content,'bounds')).width;for(const view of listOf(objc,objc.call(content,'subviews'))){const tag=Number(objc.call(view,'tag'));if(tag===BUBBLE_TAG||tag===GLOW_TAG)continue;const children=listOf(objc,objc.call(view,'subviews'));if(children.length===1&&rectOf(objc.call(children[0],'frame')).width<=3&&rectOf(objc.call(view,'frame')).width>=width-1){return view;}}return undefined;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var highlightOf = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var highlightOf = function highlightOf(objc, content) {
        var width = rectOf(objc.call(content, 'bounds')).width;
        for (var view of listOf(objc, objc.call(content, 'subviews'))){
            var tag = Number(objc.call(view, 'tag'));
            if (tag === BUBBLE_TAG || tag === GLOW_TAG) continue;
            var children = listOf(objc, objc.call(view, 'subviews'));
            if (children.length === 1 && rectOf(objc.call(children[0], 'frame')).width <= 3 && rectOf(objc.call(view, 'frame')).width >= width - 1) {
                return view;
            }
        }
        return undefined;
    };
    highlightOf.__closure = {
        rectOf,
        listOf,
        BUBBLE_TAG,
        GLOW_TAG
    };
    highlightOf.__workletHash = 15393913900820;
    highlightOf.__initData = _worklet_15393913900820_init_data;
    highlightOf.__stackDetails = _e;
    return highlightOf;
}();
/** The soft glow behind a bubble that mentions you. */ var _worklet_12394085663886_init_data = {
    code: "(function paintGlow_bubblesTs41(objc,content,frame,radius,color){const{GLOW_TAG,send,MENTION_GLOW,uiColor,cgRect}=this.__closure;let glow=objc.call(content,'viewWithTag:',GLOW_TAG);if(!frame){if(glow)objc.call(glow,'setHidden:',true);return;}if(!glow){glow=objc.alloc('UIView');objc.call(glow,'setTag:',GLOW_TAG);objc.call(glow,'setUserInteractionEnabled:',false);objc.call(content,'insertSubview:atIndex:',glow,0);const layer=objc.call(glow,'layer');objc.call(layer,'setCornerRadius:',radius);send(objc,layer,'setCornerCurve:','continuous');objc.call(layer,'setShadowOpacity:',1);objc.call(layer,'setShadowRadius:',MENTION_GLOW);objc.call(layer,'setShadowOffset:',objc.struct('CGSize',{width:0,height:0}));}if(!color)return;objc.call(glow,'setBackgroundColor:',uiColor(objc,color,0.18));try{objc.call(objc.call(glow,'layer'),'setShadowColor:',objc.call(uiColor(objc,color,0.9),'CGColor'));}catch{}objc.call(glow,'setFrame:',cgRect(objc,frame));objc.call(glow,'setHidden:',false);try{const path=objc.call(objc.getClass('UIBezierPath'),'bezierPathWithRoundedRect:cornerRadius:',cgRect(objc,{x:0,y:0,width:frame.width,height:frame.height}),radius);objc.call(objc.call(glow,'layer'),'setShadowPath:',objc.call(path,'CGPath'));}catch{}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var paintGlow = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var paintGlow = function paintGlow(objc, content, frame, radius, color) {
        var glow = objc.call(content, 'viewWithTag:', GLOW_TAG);
        if (!frame) {
            if (glow) objc.call(glow, 'setHidden:', true);
            return;
        }
        if (!glow) {
            glow = objc.alloc('UIView');
            objc.call(glow, 'setTag:', GLOW_TAG);
            objc.call(glow, 'setUserInteractionEnabled:', false);
            objc.call(content, 'insertSubview:atIndex:', glow, 0);
            var layer = objc.call(glow, 'layer');
            objc.call(layer, 'setCornerRadius:', radius);
            send(objc, layer, 'setCornerCurve:', 'continuous');
            objc.call(layer, 'setShadowOpacity:', 1);
            objc.call(layer, 'setShadowRadius:', MENTION_GLOW);
            objc.call(layer, 'setShadowOffset:', objc.struct('CGSize', {
                width: 0,
                height: 0
            }));
        }
        // Mentions glow gold; replies and jumps glow in the colour Discord would have tinted them.
        if (!color) return;
        objc.call(glow, 'setBackgroundColor:', uiColor(objc, color, 0.18));
        try {
            objc.call(objc.call(glow, 'layer'), 'setShadowColor:', objc.call(uiColor(objc, color, 0.9), 'CGColor'));
        } catch (unused) {
        // Without a shadow color the tinted fill still marks the message.
        }
        objc.call(glow, 'setFrame:', cgRect(objc, frame));
        objc.call(glow, 'setHidden:', false);
        try {
            var path = objc.call(objc.getClass('UIBezierPath'), 'bezierPathWithRoundedRect:cornerRadius:', cgRect(objc, {
                x: 0,
                y: 0,
                width: frame.width,
                height: frame.height
            }), radius);
            objc.call(objc.call(glow, 'layer'), 'setShadowPath:', objc.call(path, 'CGPath'));
        } catch (unused) {
        // The glow then follows the fill's shape.
        }
    };
    paintGlow.__closure = {
        GLOW_TAG,
        send,
        MENTION_GLOW,
        uiColor,
        cgRect
    };
    paintGlow.__workletHash = 12394085663886;
    paintGlow.__initData = _worklet_12394085663886_init_data;
    paintGlow.__stackDetails = _e;
    return paintGlow;
}();
/** The view inside a reaction pill that Discord draws its box on: its `ReactionView`. */ var _worklet_10031977157070_init_data = {
    code: "(function reactionBoxOf_bubblesTs42(objc,pill){const{listOf,PILL_TAG}=this.__closure;const stack=listOf(objc,objc.call(pill,'subviews'));for(let step=0;step<12&&stack.length;step++){var _objc$className;const view=stack.shift();const name=(_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'';if(name.endsWith('.ReactionView'))return view;if(Number(objc.call(view,'tag'))!==PILL_TAG)stack.push(...listOf(objc,objc.call(view,'subviews')));}return undefined;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var reactionBoxOf = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var reactionBoxOf = function reactionBoxOf(objc, pill) {
        var stack = listOf(objc, objc.call(pill, 'subviews'));
        for(var step = 0; step < 12 && stack.length; step++){
            var view = stack.shift();
            var name = objc.className(view) ?? '';
            if (name.endsWith('.ReactionView')) return view;
            if (Number(objc.call(view, 'tag')) !== PILL_TAG) stack.push(...listOf(objc, objc.call(view, 'subviews')));
        }
        return undefined;
    };
    reactionBoxOf.__closure = {
        listOf,
        PILL_TAG
    };
    reactionBoxOf.__workletHash = 10031977157070;
    reactionBoxOf.__initData = _worklet_10031977157070_init_data;
    reactionBoxOf.__stackDetails = _e;
    return reactionBoxOf;
}();
/** Puts glass behind each reaction pill, in place of Discord's grey fill. */ var _worklet_4209321742733_init_data = {
    code: "(function glassPills_bubblesTs43(state,reactions){const{pillsOf,rectOf,listOf,PILL_TAG,glassEffect,cgRect,reactionBoxOf,hashOf,send}=this.__closure;const{objc:objc}=state;const clear=objc.call(objc.getClass('UIColor'),'clearColor');for(const pill of pillsOf(objc,reactions)){const bounds=rectOf(objc.call(pill,'bounds'));let glass=listOf(objc,objc.call(pill,'subviews')).find(function(child){return Number(objc.call(child,'tag'))===PILL_TAG;});if(!glass){glass=objc.create('UIVisualEffectView','initWithEffect:',[glassEffect(state,'other')]);objc.call(glass,'setTag:',PILL_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setClipsToBounds:',true);objc.call(pill,'insertSubview:atIndex:',glass,0);}objc.call(pill,'setBackgroundColor:',clear);objc.call(glass,'setFrame:',cgRect(objc,{...bounds,x:0,y:0}));const box=reactionBoxOf(objc,pill);const mine=Boolean(box&&state.mine.get(hashOf(objc,box)));const kind=mine?'own':'other';if(box){objc.call(box,'setBackgroundColor:',clear);objc.call(objc.call(box,'layer'),'setBorderWidth:',0);}const glassHash=hashOf(objc,glass);if(state.pillKinds.get(glassHash)!==kind){objc.call(glass,'setEffect:',glassEffect(state,kind));state.pillKinds.set(glassHash,kind);}const layer=objc.call(glass,'layer');objc.call(layer,'setCornerRadius:',bounds.height/2);send(objc,layer,'setCornerCurve:','continuous');}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var glassPills = function() {
    var _e = [
        new global.Error(),
        -10,
        -27
    ];
    var glassPills = function glassPills(state, reactions) {
        var objc = state.objc;
        var clear = objc.call(objc.getClass('UIColor'), 'clearColor');
        for (var pill of pillsOf(objc, reactions)){
            var bounds = rectOf(objc.call(pill, 'bounds'));
            var glass = listOf(objc, objc.call(pill, 'subviews')).find((child)=>Number(objc.call(child, 'tag')) === PILL_TAG);
            if (!glass) {
                glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                    glassEffect(state, 'other')
                ]);
                objc.call(glass, 'setTag:', PILL_TAG);
                objc.call(glass, 'setUserInteractionEnabled:', false);
                objc.call(glass, 'setClipsToBounds:', true);
                objc.call(pill, 'insertSubview:atIndex:', glass, 0);
            }
            objc.call(pill, 'setBackgroundColor:', clear);
            objc.call(glass, 'setFrame:', cgRect(objc, {
                ...bounds,
                x: 0,
                y: 0
            }));
            // Discord's own box around the emoji and count goes; a reaction that's yours gets blue glass instead.
            var box = reactionBoxOf(objc, pill);
            var mine = Boolean(box && state.mine.get(hashOf(objc, box)));
            var kind = mine ? 'own' : 'other';
            if (box) {
                objc.call(box, 'setBackgroundColor:', clear);
                objc.call(objc.call(box, 'layer'), 'setBorderWidth:', 0);
            }
            var glassHash = hashOf(objc, glass);
            if (state.pillKinds.get(glassHash) !== kind) {
                objc.call(glass, 'setEffect:', glassEffect(state, kind));
                state.pillKinds.set(glassHash, kind);
            }
            var layer = objc.call(glass, 'layer');
            objc.call(layer, 'setCornerRadius:', bounds.height / 2);
            send(objc, layer, 'setCornerCurve:', 'continuous');
        }
    };
    glassPills.__closure = {
        pillsOf,
        rectOf,
        listOf,
        PILL_TAG,
        glassEffect,
        cgRect,
        reactionBoxOf,
        hashOf,
        send
    };
    glassPills.__workletHash = 4209321742733;
    glassPills.__initData = _worklet_4209321742733_init_data;
    glassPills.__stackDetails = _e;
    return glassPills;
}();
/**
 * Keeps the avatar column in Discord's layout, which lays its text out for the column's width, and hides or shows it.
 * The row moves left instead, so the space it leaves never shows.
 */ var _worklet_6273157802281_init_data = {
    code: "(function showAvatarColumn_bubblesTs44(objc,cell,show){const{ivar,includeInLayout}=this.__closure;var _ivar;const column=(_ivar=ivar(objc,cell,'_avatarWrapperView'))!==null&&_ivar!==void 0?_ivar:ivar(objc,cell,'_avatarView');if(!column)return;includeInLayout(objc,column,true);objc.call(column,'setAlpha:',show?1:0);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var showAvatarColumn = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var showAvatarColumn = function showAvatarColumn(objc, cell, show) {
        var column = ivar(objc, cell, '_avatarWrapperView') ?? ivar(objc, cell, '_avatarView');
        if (!column) return;
        // 2.3.0 took the column out of the layout, which made text run wider than Discord laid it out; put it back.
        includeInLayout(objc, column, true);
        objc.call(column, 'setAlpha:', show ? 1 : 0);
    };
    showAvatarColumn.__closure = {
        ivar,
        includeInLayout
    };
    showAvatarColumn.__workletHash = 6273157802281;
    showAvatarColumn.__initData = _worklet_6273157802281_init_data;
    showAvatarColumn.__stackDetails = _e;
    return showAvatarColumn;
}();
/** Card-like media (polls, link embeds) that become glass cards in place of their solid fill. */ var _worklet_15619616431323_init_data = {
    code: "(function isCard_bubblesTs45(name){const lower=name.toLowerCase();return lower.includes('poll')||lower.includes('embed')||lower.includes('file');})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var isCard = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var isCard = function isCard(name) {
        var lower = name.toLowerCase();
        return lower.includes('poll') || lower.includes('embed') || lower.includes('file');
    };
    isCard.__closure = {};
    isCard.__workletHash = 15619616431323;
    isCard.__initData = _worklet_15619616431323_init_data;
    isCard.__stackDetails = _e;
    return isCard;
}();
/**
 * Turns a poll or embed into a glass card: the solid fill it and its full-size children paint gives way to glass,
 * with your own tint on your polls.
 */ var _worklet_7749504893191_init_data = {
    code: "(function glassCard_bubblesTs46(state,card,own){const{rectOf,listOf,CARD_TAG,glassEffect,cgRect,RADIUS,send}=this.__closure;const{objc:objc}=state;const clear=objc.call(objc.getClass('UIColor'),'clearColor');const bounds=rectOf(objc.call(card,'bounds'));let glass=listOf(objc,objc.call(card,'subviews')).find(function(child){return Number(objc.call(child,'tag'))===CARD_TAG;});if(!glass){glass=objc.create('UIVisualEffectView','initWithEffect:',[glassEffect(state,own?'own':'card')]);objc.call(glass,'setTag:',CARD_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setClipsToBounds:',true);objc.call(card,'insertSubview:atIndex:',glass,0);}objc.call(card,'setBackgroundColor:',clear);for(const child of listOf(objc,objc.call(card,'subviews'))){if(Number(objc.call(child,'tag'))===CARD_TAG)continue;const frame=rectOf(objc.call(child,'frame'));if(frame.width>=bounds.width-2&&frame.height>=bounds.height-2){objc.call(child,'setBackgroundColor:',clear);for(const inner of listOf(objc,objc.call(child,'subviews'))){const stripe=rectOf(objc.call(inner,'frame'));if(stripe.width>0&&stripe.width<=4&&stripe.height>=frame.height-2)objc.call(inner,'setAlpha:',0);}}}objc.call(glass,'setFrame:',cgRect(objc,{...bounds,x:0,y:0}));const layer=objc.call(glass,'layer');objc.call(layer,'setCornerRadius:',RADIUS);send(objc,layer,'setCornerCurve:','continuous');})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var glassCard = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var glassCard = function glassCard(state, card, own) {
        var objc = state.objc;
        var clear = objc.call(objc.getClass('UIColor'), 'clearColor');
        var bounds = rectOf(objc.call(card, 'bounds'));
        var glass = listOf(objc, objc.call(card, 'subviews')).find((child)=>Number(objc.call(child, 'tag')) === CARD_TAG);
        if (!glass) {
            // Cards take plain glass, without the bubbles' frosted backing, so they read as glass on a dark theme too.
            glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                glassEffect(state, own ? 'own' : 'card')
            ]);
            objc.call(glass, 'setTag:', CARD_TAG);
            objc.call(glass, 'setUserInteractionEnabled:', false);
            objc.call(glass, 'setClipsToBounds:', true);
            objc.call(card, 'insertSubview:atIndex:', glass, 0);
        }
        // The card's colour may be painted by the card itself or by a view just inside it.
        objc.call(card, 'setBackgroundColor:', clear);
        for (var child of listOf(objc, objc.call(card, 'subviews'))){
            if (Number(objc.call(child, 'tag')) === CARD_TAG) continue;
            var frame = rectOf(objc.call(child, 'frame'));
            if (frame.width >= bounds.width - 2 && frame.height >= bounds.height - 2) {
                objc.call(child, 'setBackgroundColor:', clear);
                // An embed's coloured stripe down its left edge, which reads as a stray line on glass.
                for (var inner of listOf(objc, objc.call(child, 'subviews'))){
                    var stripe = rectOf(objc.call(inner, 'frame'));
                    if (stripe.width > 0 && stripe.width <= 4 && stripe.height >= frame.height - 2) objc.call(inner, 'setAlpha:', 0);
                }
            }
        }
        objc.call(glass, 'setFrame:', cgRect(objc, {
            ...bounds,
            x: 0,
            y: 0
        }));
        var layer = objc.call(glass, 'layer');
        objc.call(layer, 'setCornerRadius:', RADIUS);
        send(objc, layer, 'setCornerCurve:', 'continuous');
    };
    glassCard.__closure = {
        rectOf,
        listOf,
        CARD_TAG,
        glassEffect,
        cgRect,
        RADIUS,
        send
    };
    glassCard.__workletHash = 7749504893191;
    glassCard.__initData = _worklet_7749504893191_init_data;
    glassCard.__stackDetails = _e;
    return glassCard;
}();
/** Hides the corner line that joins a reply preview to its message; in a bubble the preview sits inside it. */ var _worklet_13933638766108_init_data = {
    code: "(function hideSpine_bubblesTs47(objc,reply){const{listOf}=this.__closure;const stack=listOf(objc,objc.call(reply,'subviews'));for(let visited=0;stack.length&&visited<24;visited++){var _objc$className;const view=stack.pop();if(((_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'').includes('Spine')){objc.call(view,'setAlpha:',0);continue;}stack.push(...listOf(objc,objc.call(view,'subviews')));}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var hideSpine = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var hideSpine = function hideSpine(objc, reply) {
        var stack = listOf(objc, objc.call(reply, 'subviews'));
        for(var visited = 0; stack.length && visited < 24; visited++){
            var view = stack.pop();
            if ((objc.className(view) ?? '').includes('Spine')) {
                objc.call(view, 'setAlpha:', 0);
                continue;
            }
            stack.push(...listOf(objc, objc.call(view, 'subviews')));
        }
    };
    hideSpine.__closure = {
        listOf
    };
    hideSpine.__workletHash = 13933638766108;
    hideSpine.__initData = _worklet_13933638766108_init_data;
    hideSpine.__stackDetails = _e;
    return hideSpine;
}();
var _worklet_1256896048972_init_data = {
    code: "(function restoreHolders_bubblesTs48(objc,touched){const{setBoundsOrigin,rectOf}=this.__closure;for(const key of['reactions','mediaHolder']){const view=touched[key];if(view)setBoundsOrigin(objc,view,0,key==='reactions'?0:rectOf(objc.call(view,'bounds')).y);touched[key]=null;}if(touched.highlight)objc.call(touched.highlight,'setAlpha:',1);touched.highlight=null;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var restoreHolders = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var restoreHolders = function restoreHolders(objc, touched) {
        for (var key of [
            'reactions',
            'mediaHolder'
        ]){
            var view = touched[key];
            if (view) setBoundsOrigin(objc, view, 0, key === 'reactions' ? 0 : rectOf(objc.call(view, 'bounds')).y);
            touched[key] = null;
        }
        if (touched.highlight) objc.call(touched.highlight, 'setAlpha:', 1);
        touched.highlight = null;
    };
    restoreHolders.__closure = {
        setBoundsOrigin,
        rectOf
    };
    restoreHolders.__workletHash = 1256896048972;
    restoreHolders.__initData = _worklet_1256896048972_init_data;
    restoreHolders.__stackDetails = _e;
    return restoreHolders;
}();
/** Moves a view's children so a span of them drawn at `drawn` lands at `target`, measured back from where Discord put them. */ var _worklet_6329517853414_init_data = {
    code: "(function moveChildren_bubblesTs49(objc,view,drawnX,targetX,shift){const{rectOf,setBoundsOrigin}=this.__closure;const bounds=rectOf(objc.call(view,'bounds'));const original=drawnX+bounds.x;setBoundsOrigin(objc,view,Math.round(original+shift-targetX),bounds.y);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var moveChildren = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var moveChildren = function moveChildren(objc, view, drawnX, targetX, shift) {
        var bounds = rectOf(objc.call(view, 'bounds'));
        // `drawnX` was measured with the view's current offset; Discord's own spot is that plus the offset.
        var original = drawnX + bounds.x;
        setBoundsOrigin(objc, view, Math.round(original + shift - targetX), bounds.y);
    };
    moveChildren.__closure = {
        rectOf,
        setBoundsOrigin
    };
    moveChildren.__workletHash = 6329517853414;
    moveChildren.__initData = _worklet_6329517853414_init_data;
    moveChildren.__stackDetails = _e;
    return moveChildren;
}();
/** Styles one row after Discord lays it out. */ var _worklet_3737106258180_init_data = {
    code: "(function decorate_bubblesTs50(state,cell){const{touchedOf,messageIdOf,rectOf,extraHeight,setNameHidden,setAlpha,ivar,collapseDividers,restoreHolders,setBoundsOrigin,contentRect,bubbleOf,hideSpine,union,paintGlow,RADIUS,highlightOf,rgbaOf,MENTION,MARGIN,ACCESSORY_GAP,V_PAD,H_PAD,MIN_WIDTH,send,isCard,glassCard,moveChildren,TUCK,glassPills,glassEffect,JOIN_RADIUS,shapeBubble,cgRect,GLOW_TAG,TIME_ROOM,timeLabelOf,ROW_PAD,statusLabelOf,STATUS_ROOM,showStamp}=this.__closure;var _ivar,_ref,_ref2,_state$status;const{objc:objc,options:options}=state;const content=objc.call(cell,'contentView');if(!content)return;const touched=touchedOf(state,objc,cell);const{id:id}=messageIdOf(objc,cell);const own=Boolean(id&&state.own.has(id));const hideName=Boolean(id&&state.hiddenNames.has(id));const cellBounds=rectOf(objc.call(cell,'bounds'));const extra=touched.sized&&touched.sized.id===id?{top:touched.sized.top,time:touched.sized.time}:extraHeight(state,id);const tucked=touched.sized&&touched.sized.id===id?Boolean(touched.tucked):Boolean(id&&state.reacted.has(id));setNameHidden(objc,cell,touched,hideName,false);setAlpha(objc,ivar(objc,cell,'_timestampLabel'),touched,'time',options.centeredTimes);const avatarColumn=(_ivar=ivar(objc,cell,'_avatarWrapperView'))!==null&&_ivar!==void 0?_ivar:ivar(objc,cell,'_avatarView');if(avatarColumn)objc.call(avatarColumn,'setAlpha:',0);const table=objc.call(cell,'superview');if(table)collapseDividers(state,table);restoreHolders(objc,touched);const replyHolder=ivar(objc,cell,'_headerView');if(replyHolder&&touched.reply)setBoundsOrigin(objc,replyHolder,0,rectOf(objc.call(replyHolder,'bounds')).y);touched.reply=false;const measured=contentRect(objc,cell,content);const bubble=bubbleOf(state,content);const emoji=Boolean(id&&state.emoji.has(id));const reply=ivar(objc,cell,'_headerView');const header=ivar(objc,cell,'_messageHeaderView');const headerShown=Boolean(header&&!Boolean(objc.call(header,'isHidden')));const replyShown=Boolean(reply&&!Boolean(objc.call(reply,'isHidden')));const preview=reply&&replyShown?contentRect(objc,cell,content,reply).rect:undefined;const nameRect=header&&headerShown&&!hideName&&measured.textRect?contentRect(objc,cell,content,header).rect:undefined;if(reply&&replyShown)hideSpine(objc,reply);const textRect=measured.textRect&&nameRect?union(measured.textRect,nameRect):measured.textRect;const anchor=(_ref=textRect!==null&&textRect!==void 0?textRect:measured.mediaRect)!==null&&_ref!==void 0?_ref:measured.rect;if(!anchor||!bubble){if(bubble)objc.call(bubble,'setHidden:',true);paintGlow(objc,content,undefined,RADIUS,undefined);setBoundsOrigin(objc,content,0,-extra.top);touched.last=anchor?'no bubble view':'no content found';return;}const highlight=highlightOf(objc,content);const mentioned=Boolean(highlight&&!Boolean(objc.call(highlight,'isHidden'))&&Number(objc.call(highlight,'alpha'))>0.01);const tint=mentioned&&highlight?rgbaOf(objc,objc.call(highlight,'backgroundColor')):undefined;const glowColor=tint&&tint[3]>0.01?[tint[0],tint[1],tint[2]]:MENTION;if(mentioned&&highlight){objc.call(highlight,'setAlpha:',0);touched.highlight=highlight;}const gap=options.tight?1:3;const left=MARGIN;const right=cellBounds.width-MARGIN;let frame;const enclosed=Boolean(textRect&&measured.mediaRect&&measured.mediaRect.y>textRect.y&&measured.mediaRect.y+measured.mediaRect.height<=textRect.y+textRect.height+2);const wrapped=enclosed&&textRect&&measured.mediaRect?union(textRect,measured.mediaRect):textRect;if(textRect&&wrapped){const below=measured.reactionsRect?measured.reactionsRect.y-ACCESSORY_GAP:Number.POSITIVE_INFINITY;const mediaTop=!enclosed&&measured.mediaRect&&measured.mediaRect.y>textRect.y?measured.mediaRect.y-ACCESSORY_GAP:Number.POSITIVE_INFINITY;const above=preview?preview.y+preview.height+ACCESSORY_GAP:Number.NEGATIVE_INFINITY;const top=Math.max(textRect.y-V_PAD,-extra.top+extra.time+gap,Math.min(above,textRect.y-1));const bottom=Math.min(textRect.y+textRect.height+V_PAD,cellBounds.height-extra.top-gap,Math.max(Math.min(below,mediaTop),textRect.y+textRect.height+1));frame={x:wrapped.x-H_PAD,y:top,width:Math.max(MIN_WIDTH,wrapped.width+H_PAD*2),height:Math.max(0,bottom-top)};}const lead=(_ref2=frame!==null&&frame!==void 0?frame:measured.mediaRect)!==null&&_ref2!==void 0?_ref2:anchor;const shift=own?Math.round(right-(lead.x+lead.width)):Math.round(left-lead.x);setBoundsOrigin(objc,content,-shift,-extra.top);const inset=enclosed?H_PAD:0;const placedMedia=measured.mediaRect?{...measured.mediaRect,x:own?right-inset-measured.mediaRect.width:left+inset}:undefined;if(measured.media&&measured.mediaRect&&placedMedia){var _objc$className;const holder=objc.call(measured.media,'superview');const layer=objc.call(measured.media,'layer');objc.call(layer,'setCornerRadius:',RADIUS);send(objc,layer,'setCornerCurve:','continuous');objc.call(measured.media,'setClipsToBounds:',true);if(isCard((_objc$className=objc.className(measured.media))!==null&&_objc$className!==void 0?_objc$className:''))glassCard(state,measured.media,own);if(holder){moveChildren(objc,holder,measured.mediaRect.x,placedMedia.x,shift);touched.mediaHolder=holder;}}if(reply&&preview){const width=Math.min(preview.width,right-left);const target=own?right-width:left+(frame?H_PAD:0);moveChildren(objc,reply,preview.x,Math.max(left,target),shift);touched.reply=true;}if(measured.reactions&&measured.reactionsRect){const edge=tucked&&placedMedia?placedMedia:frame?{...frame,x:frame.x+shift}:placedMedia!==null&&placedMedia!==void 0?placedMedia:{...anchor,x:anchor.x+shift};const width=measured.reactionsRect.width;const target=tucked?own?Math.max(left,edge.x-6):Math.min(right-width,edge.x+edge.width-width+6):own?right-width:left;moveChildren(objc,measured.reactions,measured.reactionsRect.x,target,shift);setBoundsOrigin(objc,measured.reactions,rectOf(objc.call(measured.reactions,'bounds')).x,tucked?TUCK:0);objc.call(content,'bringSubviewToFront:',objc.call(measured.reactions,'superview'));touched.reactions=measured.reactions;glassPills(state,measured.reactions);}const kind=mentioned?'mention':own?'own':'other';if(touched.effect!==kind){objc.call(bubble,'setEffect:',glassEffect(state,kind));touched.effect=kind;}const start=headerShown||replyShown||!state.known||!id||state.runStarts.has(id);const end=!state.known||!id||state.runEnds.has(id);const join=options.tight?JOIN_RADIUS:RADIUS;const near=function(first){return first?RADIUS:join;};const corners=own?[RADIUS,near(start),RADIUS,near(end)]:[near(start),RADIUS,near(end),RADIUS];if(frame){shapeBubble(state,bubble,touched,corners);objc.call(bubble,'setFrame:',cgRect(objc,frame));}objc.call(bubble,'setHidden:',emoji||!frame);objc.call(content,'sendSubviewToBack:',bubble);paintGlow(objc,content,mentioned&&!emoji?frame!==null&&frame!==void 0?frame:measured.mediaRect:undefined,RADIUS,glowColor);const glow=objc.call(content,'viewWithTag:',GLOW_TAG);if(glow)objc.call(content,'sendSubviewToBack:',glow);const r=function(rect){return rect?Math.round(rect.x)+\",\"+Math.round(rect.y)+\" \"+Math.round(rect.width)+\"x\"+Math.round(rect.height):'-';};touched.last=\"text \"+r(textRect)+\" media \"+r(measured.mediaRect)+\" reply \"+r(preview)+\" reactions \"+r(measured.reactionsRect)+\" (\"+(measured.reactions?objc.className(measured.reactions):'-')+\") \\u2192 bubble \"+r(frame)+\", shift \"+shift;const text=id&&extra.time>=TIME_ROOM?state.times.get(id):undefined;const label=timeLabelOf(objc,cell,Boolean(text));if(label){objc.call(label,'setHidden:',!text);if(text){objc.call(label,'setText:',text);objc.call(label,'setFrame:',cgRect(objc,{x:0,y:ROW_PAD+5,width:cellBounds.width,height:14}));objc.call(cell,'bringSubviewToFront:',label);}}const status=id&&((_state$status=state.status)===null||_state$status===void 0?void 0:_state$status.id)===id?state.status.text:undefined;const statusLabel=statusLabelOf(objc,cell,Boolean(status));if(statusLabel){objc.call(statusLabel,'setHidden:',!status);if(status){const failed=status==='Not Delivered';objc.call(statusLabel,'setText:',status);objc.call(statusLabel,'setTextColor:',failed?objc.call(objc.getClass('UIColor'),'systemRedColor'):objc.call(objc.getClass('UIColor'),'secondaryLabelColor'));objc.call(statusLabel,'setFrame:',cgRect(objc,{x:MARGIN,y:cellBounds.height-STATUS_ROOM-ROW_PAD+2,width:cellBounds.width-MARGIN*2-4,height:13}));objc.call(cell,'bringSubviewToFront:',statusLabel);}}showStamp(state,cell,id&&id===state.revealed?1:0);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var decorate = function() {
    var _e = [
        new global.Error(),
        -42,
        -27
    ];
    var decorate = function decorate(state, cell) {
        var objc = state.objc, options = state.options;
        var content = objc.call(cell, 'contentView');
        if (!content) return;
        var touched = touchedOf(state, objc, cell);
        var id = messageIdOf(objc, cell).id;
        var own = Boolean(id && state.own.has(id));
        var hideName = Boolean(id && state.hiddenNames.has(id));
        var cellBounds = rectOf(objc.call(cell, 'bounds'));
        // The row lays out in the room it was sized with, even if what the channel says has changed since.
        var extra = touched.sized && touched.sized.id === id ? {
            top: touched.sized.top,
            time: touched.sized.time
        } : extraHeight(state, id);
        var tucked = touched.sized && touched.sized.id === id ? Boolean(touched.tucked) : Boolean(id && state.reacted.has(id));
        setNameHidden(objc, cell, touched, hideName, false);
        setAlpha(objc, ivar(objc, cell, '_timestampLabel'), touched, 'time', options.centeredTimes);
        var avatarColumn = ivar(objc, cell, '_avatarWrapperView') ?? ivar(objc, cell, '_avatarView');
        if (avatarColumn) objc.call(avatarColumn, 'setAlpha:', 0);
        var table = objc.call(cell, 'superview');
        if (table) collapseDividers(state, table);
        restoreHolders(objc, touched);
        // Measure the reply preview where Discord put it, so moving it never builds on the last move.
        var replyHolder = ivar(objc, cell, '_headerView');
        if (replyHolder && touched.reply) setBoundsOrigin(objc, replyHolder, 0, rectOf(objc.call(replyHolder, 'bounds')).y);
        touched.reply = false;
        var measured = contentRect(objc, cell, content);
        var bubble = bubbleOf(state, content);
        var emoji = Boolean(id && state.emoji.has(id));
        var reply = ivar(objc, cell, '_headerView');
        var header = ivar(objc, cell, '_messageHeaderView');
        var headerShown = Boolean(header && !Boolean(objc.call(header, 'isHidden')));
        var replyShown = Boolean(reply && !Boolean(objc.call(reply, 'isHidden')));
        var preview = reply && replyShown ? contentRect(objc, cell, content, reply).rect : undefined;
        // The name rides inside the bubble with the text; over a message of only media it stays a plain label above it.
        var nameRect = header && headerShown && !hideName && measured.textRect ? contentRect(objc, cell, content, header).rect : undefined;
        if (reply && replyShown) hideSpine(objc, reply);
        var textRect = measured.textRect && nameRect ? union(measured.textRect, nameRect) : measured.textRect;
        var anchor = textRect ?? measured.mediaRect ?? measured.rect;
        if (!anchor || !bubble) {
            if (bubble) objc.call(bubble, 'setHidden:', true);
            paintGlow(objc, content, undefined, RADIUS, undefined);
            setBoundsOrigin(objc, content, 0, -extra.top);
            touched.last = anchor ? 'no bubble view' : 'no content found';
            return;
        }
        var highlight = highlightOf(objc, content);
        var mentioned = Boolean(highlight && !Boolean(objc.call(highlight, 'isHidden')) && Number(objc.call(highlight, 'alpha')) > 0.01);
        // Read the tint Discord gave the row (gold for a mention, its own colour for a reply or jump) before hiding it.
        var tint = mentioned && highlight ? rgbaOf(objc, objc.call(highlight, 'backgroundColor')) : undefined;
        var glowColor = tint && tint[3] > 0.01 ? [
            tint[0],
            tint[1],
            tint[2]
        ] : MENTION;
        if (mentioned && highlight) {
            objc.call(highlight, 'setAlpha:', 0);
            touched.highlight = highlight;
        }
        var gap = options.tight ? 1 : 3;
        var left = MARGIN;
        var right = cellBounds.width - MARGIN;
        var frame;
        // A forward puts its embed between text above and text below: then the bubble wraps the embed too.
        var enclosed = Boolean(textRect && measured.mediaRect && measured.mediaRect.y > textRect.y && measured.mediaRect.y + measured.mediaRect.height <= textRect.y + textRect.height + 2);
        var wrapped = enclosed && textRect && measured.mediaRect ? union(textRect, measured.mediaRect) : textRect;
        // The bubble wraps the text and the name; media sits on its own beside it, like in Messages.
        if (textRect && wrapped) {
            var below = measured.reactionsRect ? measured.reactionsRect.y - ACCESSORY_GAP : Number.POSITIVE_INFINITY;
            var mediaTop = !enclosed && measured.mediaRect && measured.mediaRect.y > textRect.y ? measured.mediaRect.y - ACCESSORY_GAP : Number.POSITIVE_INFINITY;
            var above = preview ? preview.y + preview.height + ACCESSORY_GAP : Number.NEGATIVE_INFINITY;
            var top = Math.max(textRect.y - V_PAD, -extra.top + extra.time + gap, Math.min(above, textRect.y - 1));
            var bottom = Math.min(textRect.y + textRect.height + V_PAD, cellBounds.height - extra.top - gap, Math.max(Math.min(below, mediaTop), textRect.y + textRect.height + 1));
            frame = {
                x: wrapped.x - H_PAD,
                y: top,
                width: Math.max(MIN_WIDTH, wrapped.width + H_PAD * 2),
                height: Math.max(0, bottom - top)
            };
        }
        // Each row's content moves as one: yours to the right edge, everyone else's to the left.
        var lead = frame ?? measured.mediaRect ?? anchor;
        var shift = own ? Math.round(right - (lead.x + lead.width)) : Math.round(left - lead.x);
        setBoundsOrigin(objc, content, -shift, -extra.top);
        // Media lines up on its own: flush right under your bubble, flush left under theirs (inside it, in a forward).
        var inset = enclosed ? H_PAD : 0;
        var placedMedia = measured.mediaRect ? {
            ...measured.mediaRect,
            x: own ? right - inset - measured.mediaRect.width : left + inset
        } : undefined;
        if (measured.media && measured.mediaRect && placedMedia) {
            var holder = objc.call(measured.media, 'superview');
            var layer = objc.call(measured.media, 'layer');
            objc.call(layer, 'setCornerRadius:', RADIUS);
            send(objc, layer, 'setCornerCurve:', 'continuous');
            objc.call(measured.media, 'setClipsToBounds:', true);
            if (isCard(objc.className(measured.media) ?? '')) glassCard(state, measured.media, own);
            if (holder) {
                moveChildren(objc, holder, measured.mediaRect.x, placedMedia.x, shift);
                touched.mediaHolder = holder;
            }
        }
        // The reply preview sits above the bubble, along its left edge, or its right edge on your own replies.
        if (reply && preview) {
            var width = Math.min(preview.width, right - left);
            var target = own ? right - width : left + (frame ? H_PAD : 0);
            moveChildren(objc, reply, preview.x, Math.max(left, target), shift);
            touched.reply = true;
        }
        // Tapbacks tuck onto the bubble's bottom corner, like in Messages: under its left corner for yours, its right
        // corner for theirs.
        if (measured.reactions && measured.reactionsRect) {
            // Where the thing they tuck onto ends up: the picture on a media message, else the bubble.
            var edge = tucked && placedMedia ? placedMedia : frame ? {
                ...frame,
                x: frame.x + shift
            } : placedMedia ?? {
                ...anchor,
                x: anchor.x + shift
            };
            var width1 = measured.reactionsRect.width;
            var target1 = tucked ? own ? Math.max(left, edge.x - 6) : Math.min(right - width1, edge.x + edge.width - width1 + 6) : own ? right - width1 : left;
            moveChildren(objc, measured.reactions, measured.reactionsRect.x, target1, shift);
            setBoundsOrigin(objc, measured.reactions, rectOf(objc.call(measured.reactions, 'bounds')).x, tucked ? TUCK : 0);
            objc.call(content, 'bringSubviewToFront:', objc.call(measured.reactions, 'superview'));
            touched.reactions = measured.reactions;
            glassPills(state, measured.reactions);
        }
        var kind = mentioned ? 'mention' : own ? 'own' : 'other';
        if (touched.effect !== kind) {
            objc.call(bubble, 'setEffect:', glassEffect(state, kind));
            touched.effect = kind;
        }
        // A run starts where Discord shows a name or a reply; where it ends comes from the channel's messages.
        var start = headerShown || replyShown || !state.known || !id || state.runStarts.has(id);
        var end = !state.known || !id || state.runEnds.has(id);
        var join = options.tight ? JOIN_RADIUS : RADIUS;
        var near = (first)=>first ? RADIUS : join;
        // Corners in the order top left, top right, bottom left, bottom right; runs join on the sender's side.
        var corners = own ? [
            RADIUS,
            near(start),
            RADIUS,
            near(end)
        ] : [
            near(start),
            RADIUS,
            near(end),
            RADIUS
        ];
        if (frame) {
            shapeBubble(state, bubble, touched, corners);
            objc.call(bubble, 'setFrame:', cgRect(objc, frame));
        }
        objc.call(bubble, 'setHidden:', emoji || !frame);
        objc.call(content, 'sendSubviewToBack:', bubble);
        paintGlow(objc, content, mentioned && !emoji ? frame ?? measured.mediaRect : undefined, RADIUS, glowColor);
        var glow = objc.call(content, 'viewWithTag:', GLOW_TAG);
        if (glow) objc.call(content, 'sendSubviewToBack:', glow);
        var r = (rect)=>rect ? `${Math.round(rect.x)},${Math.round(rect.y)} ${Math.round(rect.width)}x${Math.round(rect.height)}` : '-';
        touched.last = `text ${r(textRect)} media ${r(measured.mediaRect)} reply ${r(preview)} reactions ${r(measured.reactionsRect)} (${measured.reactions ? objc.className(measured.reactions) : '-'}) → bubble ${r(frame)}, shift ${shift}`;
        var text = id && extra.time >= TIME_ROOM ? state.times.get(id) : undefined;
        var label = timeLabelOf(objc, cell, Boolean(text));
        if (label) {
            objc.call(label, 'setHidden:', !text);
            if (text) {
                objc.call(label, 'setText:', text);
                objc.call(label, 'setFrame:', cgRect(objc, {
                    x: 0,
                    y: ROW_PAD + 5,
                    width: cellBounds.width,
                    height: 14
                }));
                objc.call(cell, 'bringSubviewToFront:', label);
            }
        }
        // "Delivered" under your latest message, right-aligned under it, in the room the row was sized with.
        var status = id && state.status?.id === id ? state.status.text : undefined;
        var statusLabel = statusLabelOf(objc, cell, Boolean(status));
        if (statusLabel) {
            objc.call(statusLabel, 'setHidden:', !status);
            if (status) {
                var failed = status === 'Not Delivered';
                objc.call(statusLabel, 'setText:', status);
                objc.call(statusLabel, 'setTextColor:', failed ? objc.call(objc.getClass('UIColor'), 'systemRedColor') : objc.call(objc.getClass('UIColor'), 'secondaryLabelColor'));
                objc.call(statusLabel, 'setFrame:', cgRect(objc, {
                    x: MARGIN,
                    y: cellBounds.height - STATUS_ROOM - ROW_PAD + 2,
                    width: cellBounds.width - MARGIN * 2 - 4,
                    height: 13
                }));
                objc.call(cell, 'bringSubviewToFront:', statusLabel);
            }
        }
        showStamp(state, cell, id && id === state.revealed ? 1 : 0);
    };
    decorate.__closure = {
        touchedOf,
        messageIdOf,
        rectOf,
        extraHeight,
        setNameHidden,
        setAlpha,
        ivar,
        collapseDividers,
        restoreHolders,
        setBoundsOrigin,
        contentRect,
        bubbleOf,
        hideSpine,
        union,
        paintGlow,
        RADIUS,
        highlightOf,
        rgbaOf,
        MENTION,
        MARGIN,
        ACCESSORY_GAP,
        V_PAD,
        H_PAD,
        MIN_WIDTH,
        send,
        isCard,
        glassCard,
        moveChildren,
        TUCK,
        glassPills,
        glassEffect,
        JOIN_RADIUS,
        shapeBubble,
        cgRect,
        GLOW_TAG,
        TIME_ROOM,
        timeLabelOf,
        ROW_PAD,
        statusLabelOf,
        STATUS_ROOM,
        showStamp
    };
    decorate.__workletHash = 3737106258180;
    decorate.__initData = _worklet_3737106258180_init_data;
    decorate.__stackDetails = _e;
    return decorate;
}();
/** Puts back what the plugin changed on a row, before Discord reuses it for another message. */ var _worklet_16586368603429_init_data = {
    code: "(function reset_bubblesTs51(state,cell){const{touchedOf,setNameHidden,setAlpha,ivar,setBoundsOrigin,rectOf,restoreHolders,paintGlow,RADIUS,BUBBLE_TAG,timeLabelOf,statusLabelOf,STAMP_TAG}=this.__closure;const{objc:objc}=state;const touched=touchedOf(state,objc,cell);const content=objc.call(cell,'contentView');setNameHidden(objc,cell,touched,false,false);setAlpha(objc,ivar(objc,cell,'_timestampLabel'),touched,'time',false);const reply=ivar(objc,cell,'_headerView');if(reply&&touched.reply)setBoundsOrigin(objc,reply,0,rectOf(objc.call(reply,'bounds')).y);touched.reply=false;restoreHolders(objc,touched);if(content){setBoundsOrigin(objc,content,0,0);paintGlow(objc,content,undefined,RADIUS,undefined);const bubble=objc.call(content,'viewWithTag:',BUBBLE_TAG);if(bubble)objc.call(bubble,'setHidden:',true);}const label=timeLabelOf(objc,cell,false);if(label)objc.call(label,'setHidden:',true);const statusLabel=statusLabelOf(objc,cell,false);if(statusLabel)objc.call(statusLabel,'setHidden:',true);const stamp=objc.call(cell,'viewWithTag:',STAMP_TAG);if(stamp)objc.call(stamp,'setAlpha:',0);})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var reset = function() {
    var _e = [
        new global.Error(),
        -14,
        -27
    ];
    var reset = function reset(state, cell) {
        var objc = state.objc;
        var touched = touchedOf(state, objc, cell);
        var content = objc.call(cell, 'contentView');
        setNameHidden(objc, cell, touched, false, false);
        setAlpha(objc, ivar(objc, cell, '_timestampLabel'), touched, 'time', false);
        var reply = ivar(objc, cell, '_headerView');
        if (reply && touched.reply) setBoundsOrigin(objc, reply, 0, rectOf(objc.call(reply, 'bounds')).y);
        touched.reply = false;
        restoreHolders(objc, touched);
        if (content) {
            setBoundsOrigin(objc, content, 0, 0);
            paintGlow(objc, content, undefined, RADIUS, undefined);
            var bubble = objc.call(content, 'viewWithTag:', BUBBLE_TAG);
            if (bubble) objc.call(bubble, 'setHidden:', true);
        }
        var label = timeLabelOf(objc, cell, false);
        if (label) objc.call(label, 'setHidden:', true);
        var statusLabel = statusLabelOf(objc, cell, false);
        if (statusLabel) objc.call(statusLabel, 'setHidden:', true);
        var stamp = objc.call(cell, 'viewWithTag:', STAMP_TAG);
        if (stamp) objc.call(stamp, 'setAlpha:', 0);
    };
    reset.__closure = {
        touchedOf,
        setNameHidden,
        setAlpha,
        ivar,
        setBoundsOrigin,
        rectOf,
        restoreHolders,
        paintGlow,
        RADIUS,
        BUBBLE_TAG,
        timeLabelOf,
        statusLabelOf,
        STAMP_TAG
    };
    reset.__workletHash = 16586368603429;
    reset.__initData = _worklet_16586368603429_init_data;
    reset.__stackDetails = _e;
    return reset;
}();
var _worklet_2751297908444_init_data = {
    code: "(function visibleCells_bubblesTs52(objc){const{listOf,CELL}=this.__closure;const app=objc.call(objc.getClass('UIApplication'),'sharedApplication');const stack=listOf(objc,objc.call(app,'windows'));const cells=[];let visited=0;while(stack.length&&visited<6000){const view=stack.pop();visited+=1;if(objc.className(view)===CELL){cells.push(view);continue;}for(const child of listOf(objc,objc.call(view,'subviews')))stack.push(child);}return cells;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var visibleCells = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var visibleCells = function visibleCells(objc) {
        var app = objc.call(objc.getClass('UIApplication'), 'sharedApplication');
        var stack = listOf(objc, objc.call(app, 'windows'));
        var cells = [];
        var visited = 0;
        while(stack.length && visited < 6000){
            var view = stack.pop();
            visited += 1;
            if (objc.className(view) === CELL) {
                cells.push(view);
                continue;
            }
            for (var child of listOf(objc, objc.call(view, 'subviews')))stack.push(child);
        }
        return cells;
    };
    visibleCells.__closure = {
        listOf,
        CELL
    };
    visibleCells.__workletHash = 2751297908444;
    visibleCells.__initData = _worklet_2751297908444_init_data;
    visibleCells.__stackDetails = _e;
    return visibleCells;
}();
/**
 * @description Hooks Discord's message rows so each one is sized and styled as an iMessage bubble.
 * @param scope The UI scope whose hooks go when the plugin stops.
 * @param options The settings that shape the bubbles.
 */ var _worklet_15349807281263_init_data = {
    code: "(function installBubbles_bubblesTs53(scope,options){const{holder,STATE_KEY,CELL,messageIdOf,touchedOf,extraHeight,setNameHidden,showAvatarColumn,note,sizeOf,decorate,reset,unbox,rgbaOf,hashOf,PRESS_SCALE,TAP_MS,visibleCells,showStamp,rectOf}=this.__closure;const objc=scope.objc;if(!objc)return;const state={objc:objc,options:options,known:false,dm:false,own:new Set(),hiddenNames:new Set(),runStarts:new Set(),runEnds:new Set(),emoji:new Set(),times:new Map(),reacted:new Set(),stamps:new Map(),mine:new Map(),pillKinds:new Map(),swipe:{},touched:new Map(),effects:{},dividers:new Set(),errors:[]};holder()[STATE_KEY]=state;objc.hook(CELL,'sizeThatFits:',{replace:function({self:self,args:args,original:original}){let extra=0;try{const{id:id}=messageIdOf(objc,self);const touched=touchedOf(state,objc,self);const room=extraHeight(state,id);setNameHidden(objc,self,touched,Boolean(id&&state.hiddenNames.has(id)),true);showAvatarColumn(objc,self,false);touched.sized={id:id,top:room.top,time:room.time};touched.tucked=Boolean(id&&state.reacted.has(id));extra=room.total;}catch(error){note(state,error);}const size=sizeOf(original(...args));return objc.struct('CGSize',{width:size.width,height:size.height+extra});}});objc.hook(CELL,'layoutSubviews',{after:function({self:self}){try{decorate(state,self);}catch(error){note(state,error);try{touchedOf(state,objc,self).last=\"error: \"+String(error);}catch{}}}});objc.hook(CELL,'prepareForReuse',{after:function({self:self}){try{reset(state,self);}catch(error){note(state,error);}}});const optionalHook=function(cls,selector,handlers){try{objc.hook(cls,selector,handlers);}catch(error){note(state,cls+\" \"+selector+\": \"+String(error));}};const counts={};const seen=function(key,value){var _counts$key;counts[key]=((_counts$key=counts[key])!==null&&_counts$key!==void 0?_counts$key:0)+1;state.swipe[key]=counts[key]+\"\\xD7 last \"+(value===undefined?'-':JSON.stringify(unbox(value)));};const reactionView='DiscordChatComponentsSwift.ReactionView';if(objc.getClass(reactionView)){optionalHook(reactionView,'setBackgroundColor:',{replace:function({self:self,args:args,original:original}){try{const rgba=rgbaOf(objc,args[0]);state.mine.set(hashOf(objc,self),Boolean(rgba&&rgba[3]>0.05&&rgba[2]>rgba[0]+0.15));}catch(error){note(state,error);}return original(objc.call(objc.getClass('UIColor'),'clearColor'));}});}const press=function({self:self,args:args}){try{const content=objc.call(self,'contentView');const scale=args[0]?PRESS_SCALE:1;if(content)objc.call(content,'setTransform:',objc.struct('CGAffineTransform',{a:scale,b:0,c:0,d:scale,tx:0,ty:0}));seen('press',args[0]);if(args[0]){state.pressedAt=Date.now();}else if(state.pressedAt!==undefined&&Date.now()-state.pressedAt<TAP_MS){const{id:id}=messageIdOf(objc,self);state.revealed=id&&state.revealed!==id?id:undefined;state.pressedAt=undefined;for(const cell of visibleCells(objc)){showStamp(state,cell,messageIdOf(objc,cell).id===state.revealed&&state.revealed?1:0);}}else{state.pressedAt=undefined;}}catch(error){note(state,error);}return undefined;};optionalHook(CELL,'setHighlighted:animated:',{replace:press});optionalHook(CELL,'setSelected:animated:',{replace:function(){return undefined;}});if(objc.getClass('DCDSwipeToReplyView')){optionalHook('DCDSwipeToReplyView','layoutSubviews',{after:function({self:self}){try{const content=objc.call(self,'superview');const cell=content?objc.call(content,'superview'):null;if(!content||!cell||objc.className(cell)!==CELL)return;const width=rectOf(objc.call(content,'bounds')).width;const frame=rectOf(objc.call(self,'frame'));const travelled=Math.max(width-frame.x,frame.width);const progress=Math.min(1,Math.max(0,travelled/60));seen('swipe',travelled);const{id:id}=messageIdOf(objc,cell);showStamp(state,cell,id&&id===state.revealed?1:progress);}catch(error){note(state,error);}}});}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var installBubbles = function() {
    var _e = [
        new global.Error(),
        -21,
        -27
    ];
    var installBubbles = function installBubbles(scope, options) {
        var objc = scope.objc;
        if (!objc) return;
        var state = {
            objc,
            options,
            known: false,
            dm: false,
            own: new Set(),
            hiddenNames: new Set(),
            runStarts: new Set(),
            runEnds: new Set(),
            emoji: new Set(),
            times: new Map(),
            reacted: new Set(),
            stamps: new Map(),
            mine: new Map(),
            pillKinds: new Map(),
            swipe: {},
            touched: new Map(),
            effects: {},
            dividers: new Set(),
            errors: []
        };
        holder()[STATE_KEY] = state;
        objc.hook(CELL, 'sizeThatFits:', {
            replace: (param)=>{
                var self = param.self, args = param.args, original = param.original;
                var extra = 0;
                try {
                    var id = messageIdOf(objc, self).id;
                    // The name row leaves Discord's layout before it sizes the row, so the row closes up where it was.
                    var touched = touchedOf(state, objc, self);
                    var room = extraHeight(state, id);
                    setNameHidden(objc, self, touched, Boolean(id && state.hiddenNames.has(id)), true);
                    showAvatarColumn(objc, self, false);
                    touched.sized = {
                        id,
                        top: room.top,
                        time: room.time
                    };
                    touched.tucked = Boolean(id && state.reacted.has(id));
                    extra = room.total;
                } catch (error) {
                    note(state, error);
                }
                var size = sizeOf(original(...args));
                return objc.struct('CGSize', {
                    width: size.width,
                    height: size.height + extra
                });
            }
        });
        objc.hook(CELL, 'layoutSubviews', {
            after: (param)=>{
                var self = param.self;
                try {
                    decorate(state, self);
                } catch (error) {
                    note(state, error);
                    try {
                        touchedOf(state, objc, self).last = `error: ${String(error)}`;
                    } catch (unused) {
                    // The report shows the error at the top instead.
                    }
                }
            }
        });
        objc.hook(CELL, 'prepareForReuse', {
            after: (param)=>{
                var self = param.self;
                try {
                    reset(state, self);
                } catch (error) {
                    note(state, error);
                }
            }
        });
        // Extras hook after the core layout hooks, each on its own: one Discord changed never stops the bubbles.
        var optionalHook = (cls, selector, handlers)=>{
            try {
                objc.hook(cls, selector, handlers);
            } catch (error) {
                note(state, `${cls} ${selector}: ${String(error)}`);
            }
        };
        var counts = {};
        var seen = (key, value)=>{
            counts[key] = (counts[key] ?? 0) + 1;
            state.swipe[key] = `${counts[key]}× last ${value === undefined ? '-' : JSON.stringify(unbox(value))}`;
        };
        // Discord gives a reaction you've added a blue fill; the fill never lands, and the pill gets blue glass instead.
        var reactionView = 'DiscordChatComponentsSwift.ReactionView';
        if (objc.getClass(reactionView)) {
            optionalHook(reactionView, 'setBackgroundColor:', {
                replace: (param)=>{
                    var self = param.self, args = param.args, original = param.original;
                    try {
                        var rgba = rgbaOf(objc, args[0]);
                        state.mine.set(hashOf(objc, self), Boolean(rgba && rgba[3] > 0.05 && rgba[2] > rgba[0] + 0.15));
                    } catch (error) {
                        note(state, error);
                    }
                    return original(objc.call(objc.getClass('UIColor'), 'clearColor'));
                }
            });
        }
        // Pressing a message shrinks it a little, like in Messages, instead of Discord's grey wash.
        var press = (param)=>{
            var self = param.self, args = param.args;
            try {
                var content = objc.call(self, 'contentView');
                var scale = args[0] ? PRESS_SCALE : 1;
                if (content) objc.call(content, 'setTransform:', objc.struct('CGAffineTransform', {
                    a: scale,
                    b: 0,
                    c: 0,
                    d: scale,
                    tx: 0,
                    ty: 0
                }));
                seen('press', args[0]);
                // A quick tap shows that message's time beside it; tapping it again, or another message, moves it on.
                if (args[0]) {
                    state.pressedAt = Date.now();
                } else if (state.pressedAt !== undefined && Date.now() - state.pressedAt < TAP_MS) {
                    var id = messageIdOf(objc, self).id;
                    state.revealed = id && state.revealed !== id ? id : undefined;
                    state.pressedAt = undefined;
                    for (var cell of visibleCells(objc)){
                        showStamp(state, cell, messageIdOf(objc, cell).id === state.revealed && state.revealed ? 1 : 0);
                    }
                } else {
                    state.pressedAt = undefined;
                }
            } catch (error) {
                note(state, error);
            }
            return undefined;
        };
        optionalHook(CELL, 'setHighlighted:animated:', {
            replace: press
        });
        // Selection has no look of its own either; it never toggles the time, or one tap would toggle it twice.
        optionalHook(CELL, 'setSelected:animated:', {
            replace: ()=>undefined
        });
        // Swiping a message left (Discord's swipe-to-reply) shows its time beside it as the swipe goes, like Messages.
        // The reply view sits just past the row's right edge and slides in as you swipe; how far it has come is the progress.
        if (objc.getClass('DCDSwipeToReplyView')) {
            optionalHook('DCDSwipeToReplyView', 'layoutSubviews', {
                after: (param)=>{
                    var self = param.self;
                    try {
                        var content = objc.call(self, 'superview');
                        var cell = content ? objc.call(content, 'superview') : null;
                        if (!content || !cell || objc.className(cell) !== CELL) return;
                        var width = rectOf(objc.call(content, 'bounds')).width;
                        var frame = rectOf(objc.call(self, 'frame'));
                        var travelled = Math.max(width - frame.x, frame.width);
                        var progress = Math.min(1, Math.max(0, travelled / 60));
                        seen('swipe', travelled);
                        var id = messageIdOf(objc, cell).id;
                        showStamp(state, cell, id && id === state.revealed ? 1 : progress);
                    } catch (error) {
                        note(state, error);
                    }
                }
            });
        }
    };
    installBubbles.__closure = {
        holder,
        STATE_KEY,
        CELL,
        messageIdOf,
        touchedOf,
        extraHeight,
        setNameHidden,
        showAvatarColumn,
        note,
        sizeOf,
        decorate,
        reset,
        unbox,
        rgbaOf,
        hashOf,
        PRESS_SCALE,
        TAP_MS,
        visibleCells,
        showStamp,
        rectOf
    };
    installBubbles.__workletHash = 15349807281263;
    installBubbles.__initData = _worklet_15349807281263_init_data;
    installBubbles.__stackDetails = _e;
    return installBubbles;
}();
/**
 * @description Hands the UI thread what the open channel's messages say, and lays the rows on screen out again.
 * @param conversation Whose messages are whose, where runs start and end, emoji-only messages and centered times.
 */ var _worklet_6736026670572_init_data = {
    code: "(function setConversation_bubblesTs54(conversation){const{holder,STATE_KEY,visibleCells,note}=this.__closure;var _conversation$status$,_conversation$status,_state$status$id,_state$status;const state=holder()[STATE_KEY];if(!state)return;const signature=[conversation.dm,conversation.own.join(),conversation.hiddenNames.join(),conversation.runStarts.join(),conversation.runEnds.join(),conversation.emoji.join(),Object.keys(conversation.times).join(),conversation.reacted.join(),conversation.status?conversation.status.id+\":\"+conversation.status.text:''].join('|');const resized=conversation.reacted.join()!==[...state.reacted].join()||((_conversation$status$=(_conversation$status=conversation.status)===null||_conversation$status===void 0?void 0:_conversation$status.id)!==null&&_conversation$status$!==void 0?_conversation$status$:'')!==((_state$status$id=(_state$status=state.status)===null||_state$status===void 0?void 0:_state$status.id)!==null&&_state$status$id!==void 0?_state$status$id:'');const changed=signature!==state.signature;state.signature=signature;state.known=true;state.dm=conversation.dm;state.own=new Set(conversation.own);state.hiddenNames=new Set(conversation.hiddenNames);state.runStarts=new Set(conversation.runStarts);state.runEnds=new Set(conversation.runEnds);state.emoji=new Set(conversation.emoji);state.times=new Map(Object.entries(conversation.times));state.reacted=new Set(conversation.reacted);state.stamps=new Map(Object.entries(conversation.stamps));state.status=conversation.status;if(!changed)return;try{const cells=visibleCells(state.objc);for(const cell of cells)state.objc.call(cell,'setNeedsLayout');const table=resized&&cells[0]?state.objc.call(cells[0],'superview'):null;if(table&&state.objc.respondsTo(table,'beginUpdates')){state.objc.call(table,'beginUpdates');state.objc.call(table,'endUpdates');}}catch(error){note(state,error);}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var setConversation = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var setConversation = function setConversation(conversation) {
        var state = holder()[STATE_KEY];
        if (!state) return;
        // Rows only need laying out again when something they show changed, not on every message.
        var signature = [
            conversation.dm,
            conversation.own.join(),
            conversation.hiddenNames.join(),
            conversation.runStarts.join(),
            conversation.runEnds.join(),
            conversation.emoji.join(),
            Object.keys(conversation.times).join(),
            conversation.reacted.join(),
            conversation.status ? `${conversation.status.id}:${conversation.status.text}` : ''
        ].join('|');
        var resized = conversation.reacted.join() !== [
            ...state.reacted
        ].join() || (conversation.status?.id ?? '') !== (state.status?.id ?? '');
        var changed = signature !== state.signature;
        state.signature = signature;
        state.known = true;
        state.dm = conversation.dm;
        state.own = new Set(conversation.own);
        state.hiddenNames = new Set(conversation.hiddenNames);
        state.runStarts = new Set(conversation.runStarts);
        state.runEnds = new Set(conversation.runEnds);
        state.emoji = new Set(conversation.emoji);
        state.times = new Map(Object.entries(conversation.times));
        state.reacted = new Set(conversation.reacted);
        state.stamps = new Map(Object.entries(conversation.stamps));
        state.status = conversation.status;
        if (!changed) return;
        try {
            var cells = visibleCells(state.objc);
            for (var cell of cells)state.objc.call(cell, 'setNeedsLayout');
            // A row that gains or loses its "Delivered" label or tucked tapbacks changes height; the table measures again.
            var table = resized && cells[0] ? state.objc.call(cells[0], 'superview') : null;
            if (table && state.objc.respondsTo(table, 'beginUpdates')) {
                state.objc.call(table, 'beginUpdates');
                state.objc.call(table, 'endUpdates');
            }
        } catch (error) {
            note(state, error);
        }
    };
    setConversation.__closure = {
        holder,
        STATE_KEY,
        visibleCells,
        note
    };
    setConversation.__workletHash = 6736026670572;
    setConversation.__initData = _worklet_6736026670572_init_data;
    setConversation.__stackDetails = _e;
    return setConversation;
}();
/** Size and spacing of the typing bubble, like the one Messages shows while someone types. */ var TYPING = {
    width: 58,
    height: 36,
    dot: 8,
    gap: 4,
    bottom: 10
};
/** Makes the glass bubble with three pulsing dots, once. */ var _worklet_10072022340191_init_data = {
    code: "(function makeTyping_bubblesTs55(state,container){const{glassEffect,TYPING_TAG,TYPING,send,cgRect,note}=this.__closure;const{objc:objc}=state;const effect=glassEffect(state,'other');if(!effect)return null;const bubble=objc.create('UIVisualEffectView','initWithEffect:',[effect]);const layer=objc.call(bubble,'layer');objc.call(bubble,'setTag:',TYPING_TAG);objc.call(bubble,'setUserInteractionEnabled:',false);objc.call(bubble,'setClipsToBounds:',true);objc.call(layer,'setCornerRadius:',TYPING.height/2);send(objc,layer,'setCornerCurve:','continuous');const content=objc.call(bubble,'contentView');const color=objc.call(objc.getClass('UIColor'),'secondaryLabelColor');const span=TYPING.dot*3+TYPING.gap*2;for(let index=0;index<3;index++){const dot=objc.alloc('UIView');const dotLayer=objc.call(dot,'layer');objc.call(dot,'setBackgroundColor:',color);objc.call(dotLayer,'setCornerRadius:',TYPING.dot/2);objc.call(dot,'setFrame:',cgRect(objc,{x:(TYPING.width-span)/2+index*(TYPING.dot+TYPING.gap),y:(TYPING.height-TYPING.dot)/2,width:TYPING.dot,height:TYPING.dot}));try{const pulse=objc.call(objc.getClass('CABasicAnimation'),'animationWithKeyPath:','opacity');const number=objc.getClass('NSNumber');objc.call(pulse,'setFromValue:',objc.call(number,'numberWithFloat:',1));objc.call(pulse,'setToValue:',objc.call(number,'numberWithFloat:',0.25));objc.call(pulse,'setDuration:',0.6);objc.call(pulse,'setAutoreverses:',true);objc.call(pulse,'setRepeatCount:',1e9);objc.call(pulse,'setTimeOffset:',index*0.2);objc.call(dotLayer,'addAnimation:forKey:',pulse,'typing');}catch(error){note(state,error);}objc.call(content,'addSubview:',dot);}objc.call(container,'addSubview:',bubble);return bubble;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var makeTyping = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var makeTyping = function makeTyping(state, container) {
        var objc = state.objc;
        var effect = glassEffect(state, 'other');
        if (!effect) return null;
        var bubble = objc.create('UIVisualEffectView', 'initWithEffect:', [
            effect
        ]);
        var layer = objc.call(bubble, 'layer');
        objc.call(bubble, 'setTag:', TYPING_TAG);
        objc.call(bubble, 'setUserInteractionEnabled:', false);
        objc.call(bubble, 'setClipsToBounds:', true);
        objc.call(layer, 'setCornerRadius:', TYPING.height / 2);
        send(objc, layer, 'setCornerCurve:', 'continuous');
        var content = objc.call(bubble, 'contentView');
        var color = objc.call(objc.getClass('UIColor'), 'secondaryLabelColor');
        var span = TYPING.dot * 3 + TYPING.gap * 2;
        for(var index = 0; index < 3; index++){
            var dot = objc.alloc('UIView');
            var dotLayer = objc.call(dot, 'layer');
            objc.call(dot, 'setBackgroundColor:', color);
            objc.call(dotLayer, 'setCornerRadius:', TYPING.dot / 2);
            objc.call(dot, 'setFrame:', cgRect(objc, {
                x: (TYPING.width - span) / 2 + index * (TYPING.dot + TYPING.gap),
                y: (TYPING.height - TYPING.dot) / 2,
                width: TYPING.dot,
                height: TYPING.dot
            }));
            try {
                var pulse = objc.call(objc.getClass('CABasicAnimation'), 'animationWithKeyPath:', 'opacity');
                var number = objc.getClass('NSNumber');
                objc.call(pulse, 'setFromValue:', objc.call(number, 'numberWithFloat:', 1));
                objc.call(pulse, 'setToValue:', objc.call(number, 'numberWithFloat:', 0.25));
                objc.call(pulse, 'setDuration:', 0.6);
                objc.call(pulse, 'setAutoreverses:', true);
                objc.call(pulse, 'setRepeatCount:', 1e9);
                objc.call(pulse, 'setTimeOffset:', index * 0.2);
                objc.call(dotLayer, 'addAnimation:forKey:', pulse, 'typing');
            } catch (error) {
                note(state, error);
            }
            objc.call(content, 'addSubview:', dot);
        }
        objc.call(container, 'addSubview:', bubble);
        return bubble;
    };
    makeTyping.__closure = {
        glassEffect,
        TYPING_TAG,
        TYPING,
        send,
        cgRect,
        note
    };
    makeTyping.__workletHash = 10072022340191;
    makeTyping.__initData = _worklet_10072022340191_init_data;
    makeTyping.__stackDetails = _e;
    return makeTyping;
}();
/**
 * @description Shows or hides the typing bubble at the bottom left of the chat, in place of Discord's typing text.
 * @param typing Whether anyone other than you is typing in the open channel.
 */ var _worklet_6867124489644_init_data = {
    code: "(function setTyping_bubblesTs56(typing){const{holder,STATE_KEY,visibleCells,TYPING_TAG,makeTyping,rectOf,unbox,send,cgRect,MARGIN,TYPING,note}=this.__closure;const state=holder()[STATE_KEY];if(!state)return;const{objc:objc}=state;try{var _inset$bottom;const cells=visibleCells(objc);const table=cells[0]?objc.call(cells[0],'superview'):null;const container=table?objc.call(table,'superview'):null;if(!container)return;let bubble=objc.call(container,'viewWithTag:',TYPING_TAG);if(!bubble&&typing)bubble=makeTyping(state,container);if(!bubble)return;const tableFrame=rectOf(objc.call(table,'frame'));const inset=unbox(send(objc,table,'adjustedContentInset'));const floor=tableFrame.y+tableFrame.height-Number((_inset$bottom=inset.bottom)!==null&&_inset$bottom!==void 0?_inset$bottom:0);objc.call(bubble,'setFrame:',cgRect(objc,{x:MARGIN,y:floor-TYPING.height-TYPING.bottom,width:TYPING.width,height:TYPING.height}));objc.call(bubble,'setHidden:',!typing);objc.call(container,'bringSubviewToFront:',bubble);state.typing=bubble;}catch(error){note(state,error);}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var setTyping = function() {
    var _e = [
        new global.Error(),
        -13,
        -27
    ];
    var setTyping = function setTyping(typing) {
        var state = holder()[STATE_KEY];
        if (!state) return;
        var objc = state.objc;
        try {
            var cells = visibleCells(objc);
            var table = cells[0] ? objc.call(cells[0], 'superview') : null;
            var container = table ? objc.call(table, 'superview') : null;
            if (!container) return;
            var bubble = objc.call(container, 'viewWithTag:', TYPING_TAG);
            if (!bubble && typing) bubble = makeTyping(state, container);
            if (!bubble) return;
            // The chat runs on under the message bar, so sit just above where its last message ends, not at the very bottom.
            var tableFrame = rectOf(objc.call(table, 'frame'));
            var inset = unbox(send(objc, table, 'adjustedContentInset'));
            var floor = tableFrame.y + tableFrame.height - Number(inset.bottom ?? 0);
            objc.call(bubble, 'setFrame:', cgRect(objc, {
                x: MARGIN,
                y: floor - TYPING.height - TYPING.bottom,
                width: TYPING.width,
                height: TYPING.height
            }));
            objc.call(bubble, 'setHidden:', !typing);
            objc.call(container, 'bringSubviewToFront:', bubble);
            state.typing = bubble;
        } catch (error) {
            note(state, error);
        }
    };
    setTyping.__closure = {
        holder,
        STATE_KEY,
        visibleCells,
        TYPING_TAG,
        makeTyping,
        rectOf,
        unbox,
        send,
        cgRect,
        MARGIN,
        TYPING,
        note
    };
    setTyping.__workletHash = 6867124489644;
    setTyping.__initData = _worklet_6867124489644_init_data;
    setTyping.__stackDetails = _e;
    return setTyping;
}();
/**
 * @description Gives every row on screen back Discord's own look, when the plugin stops.
 */ var _worklet_7008881244636_init_data = {
    code: "(function removeBubbles_bubblesTs57(){const{holder,STATE_KEY,visibleCells,reset,showAvatarColumn,BUBBLE_TAG,note}=this.__closure;const state=holder()[STATE_KEY];if(!state)return;if(state.typing)state.objc.call(state.typing,'removeFromSuperview');for(const cell of visibleCells(state.objc)){try{reset(state,cell);showAvatarColumn(state.objc,cell,true);const content=state.objc.call(cell,'contentView');const bubble=content?state.objc.call(content,'viewWithTag:',BUBBLE_TAG):null;if(bubble)state.objc.call(bubble,'removeFromSuperview');}catch(error){note(state,error);}}holder()[STATE_KEY]=undefined;})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var removeBubbles = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var removeBubbles = function removeBubbles() {
        var state = holder()[STATE_KEY];
        if (!state) return;
        if (state.typing) state.objc.call(state.typing, 'removeFromSuperview');
        for (var cell of visibleCells(state.objc)){
            try {
                reset(state, cell);
                showAvatarColumn(state.objc, cell, true);
                var content = state.objc.call(cell, 'contentView');
                var bubble = content ? state.objc.call(content, 'viewWithTag:', BUBBLE_TAG) : null;
                if (bubble) state.objc.call(bubble, 'removeFromSuperview');
            } catch (error) {
                note(state, error);
            }
        }
        holder()[STATE_KEY] = undefined;
    };
    removeBubbles.__closure = {
        holder,
        STATE_KEY,
        visibleCells,
        reset,
        showAvatarColumn,
        BUBBLE_TAG,
        note
    };
    removeBubbles.__workletHash = 7008881244636;
    removeBubbles.__initData = _worklet_7008881244636_init_data;
    removeBubbles.__stackDetails = _e;
    return removeBubbles;
}();
var _worklet_1867176106797_init_data = {
    code: "(function describeTree_bubblesTs58(objc,root,lines){const{rectOf,listOf}=this.__closure;const stack=[{view:root,depth:0}];let count=0;while(stack.length&&count<140){var _objc$className;const{view:view,depth:depth}=stack.pop();const frame=rectOf(objc.call(view,'frame'));const hidden=Boolean(objc.call(view,'isHidden'));const alpha=Number(objc.call(view,'alpha'));const name=(_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'?';const flags=[hidden?'hidden':'',alpha<1?\"alpha \"+alpha.toFixed(2):'',objc.respondsTo(view,'layoutManager')?'layoutManager':'',objc.respondsTo(view,'attributedText')?'attributedText':''].filter(Boolean).join(' ');count+=1;lines.push(\"\"+'  '.repeat(depth+1)+name+\" \"+Math.round(frame.x)+\",\"+Math.round(frame.y)+\" \"+Math.round(frame.width)+\"x\"+Math.round(frame.height)+(flags?\" [\"+flags+\"]\":''));if(depth<12){const children=listOf(objc,objc.call(view,'subviews'));for(let index=children.length-1;index>=0;index--)stack.push({view:children[index],depth:depth+1});}}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var describeTree = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var describeTree = function describeTree(objc, root, lines) {
        var stack = [
            {
                view: root,
                depth: 0
            }
        ];
        var count = 0;
        while(stack.length && count < 140){
            var _stack_pop = stack.pop(), view = _stack_pop.view, depth = _stack_pop.depth;
            var frame = rectOf(objc.call(view, 'frame'));
            var hidden = Boolean(objc.call(view, 'isHidden'));
            var alpha = Number(objc.call(view, 'alpha'));
            var name = objc.className(view) ?? '?';
            var flags = [
                hidden ? 'hidden' : '',
                alpha < 1 ? `alpha ${alpha.toFixed(2)}` : '',
                objc.respondsTo(view, 'layoutManager') ? 'layoutManager' : '',
                objc.respondsTo(view, 'attributedText') ? 'attributedText' : ''
            ].filter(Boolean).join(' ');
            count += 1;
            lines.push(`${'  '.repeat(depth + 1)}${name} ${Math.round(frame.x)},${Math.round(frame.y)} ${Math.round(frame.width)}x${Math.round(frame.height)}${flags ? ` [${flags}]` : ''}`);
            if (depth < 12) {
                var children = listOf(objc, objc.call(view, 'subviews'));
                for(var index = children.length - 1; index >= 0; index--)stack.push({
                    view: children[index],
                    depth: depth + 1
                });
            }
        }
    };
    describeTree.__closure = {
        rectOf,
        listOf
    };
    describeTree.__workletHash = 1867176106797;
    describeTree.__initData = _worklet_1867176106797_init_data;
    describeTree.__stackDetails = _e;
    return describeTree;
}();
/**
 * @description Describes the message rows on screen, for pasting to Claude when bubbles look wrong. Message text is left out.
 * @returns The report.
 */ var _worklet_4129908410678_init_data = {
    code: "(function describeBubblesUnsafe_bubblesTs59(){const{holder,STATE_KEY,visibleCells,listOf,messageIdOf,hashOf,ivar,send,rectOf,describeTree}=this.__closure;const state=holder()[STATE_KEY];if(!state)return'iMessage Bubbles is not running on this thread.';const{objc:objc}=state;const lines=['# iMessage Bubbles 2.8.1',\"known \"+state.known+\" dm \"+state.dm+\" own \"+state.own.size+\" hiddenNames \"+state.hiddenNames.size+\" runs \"+state.runStarts.size+\"/\"+state.runEnds.size+\" emoji \"+state.emoji.size+\" times \"+state.times.size,\"glass \"+Boolean(objc.getClass('UIGlassEffect'))+\" corners \"+Boolean(objc.getClass('UICornerConfiguration')),\"status \"+(state.status?state.status.text+\" on \"+state.status.id:'none')+\" reacted \"+state.reacted.size+\" mine \"+[...state.mine.values()].filter(Boolean).length+\"/\"+state.mine.size+\" typing \"+(state.typing?'made':'none'),...Object.entries(state.swipe).map(function([key,value]){return\"diag \"+key+\": \"+value;}),...state.errors.map(function(error){return\"error: \"+error;})];const cells=visibleCells(objc).slice(0,8);const table=cells[0]?objc.call(cells[0],'superview'):null;if(table){const kinds=[...new Set(listOf(objc,objc.call(table,'subviews')).map(function(view){var _objc$className;return(_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'?';}))];lines.push(\"table \"+objc.className(table)+\" rows: \"+kinds.join(', '),\"collapsed dividers: \"+([...state.dividers].join(', ')||'none'));}for(const cell of cells){var _touched$last;const{id:id,path:path}=messageIdOf(objc,cell);const touched=state.touched.get(hashOf(objc,cell));const header=ivar(objc,cell,'_messageHeaderView');const content=objc.call(cell,'contentView');const model=send(objc,cell,'viewModel');lines.push('',\"## row \"+Math.round(rectOf(objc.call(cell,'frame')).y)+\" (\"+path+\")\",\"own \"+Boolean(id&&state.own.has(id))+\" hideName \"+Boolean(id&&state.hiddenNames.has(id))+\" start \"+Boolean(id&&state.runStarts.has(id))+\" end \"+Boolean(id&&state.runEnds.has(id))+\" header \"+(header?Boolean(objc.call(header,'isHidden'))?'hidden':'shown':'none'),\"viewModel \"+(model?objc.className(model):'none')+(model?\" id selectors: \"+(['messageId','messageID','id','identifier','message'].filter(function(selector){return objc.respondsTo(model,selector);}).join(', ')||'none'):''),\"last: \"+((_touched$last=touched===null||touched===void 0?void 0:touched.last)!==null&&_touched$last!==void 0?_touched$last:'not styled'));if(content)describeTree(objc,content,lines);}return lines.join('\\n');})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var describeBubblesUnsafe = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var describeBubblesUnsafe = function describeBubblesUnsafe() {
        var _loop = function(cell) {
            var _messageIdOf = messageIdOf(objc, cell), id = _messageIdOf.id, path = _messageIdOf.path;
            var touched = state.touched.get(hashOf(objc, cell));
            var header = ivar(objc, cell, '_messageHeaderView');
            var content = objc.call(cell, 'contentView');
            var model = send(objc, cell, 'viewModel');
            lines.push('', `## row ${Math.round(rectOf(objc.call(cell, 'frame')).y)} (${path})`, `own ${Boolean(id && state.own.has(id))} hideName ${Boolean(id && state.hiddenNames.has(id))} start ${Boolean(id && state.runStarts.has(id))} end ${Boolean(id && state.runEnds.has(id))} header ${header ? Boolean(objc.call(header, 'isHidden')) ? 'hidden' : 'shown' : 'none'}`, `viewModel ${model ? objc.className(model) : 'none'}${model ? ` id selectors: ${[
                'messageId',
                'messageID',
                'id',
                'identifier',
                'message'
            ].filter((selector)=>objc.respondsTo(model, selector)).join(', ') || 'none'}` : ''}`, `last: ${touched?.last ?? 'not styled'}`);
            if (content) describeTree(objc, content, lines);
        };
        var state = holder()[STATE_KEY];
        if (!state) return 'iMessage Bubbles is not running on this thread.';
        var objc = state.objc;
        var lines = [
            '# iMessage Bubbles 2.8.1',
            `known ${state.known} dm ${state.dm} own ${state.own.size} hiddenNames ${state.hiddenNames.size} runs ${state.runStarts.size}/${state.runEnds.size} emoji ${state.emoji.size} times ${state.times.size}`,
            `glass ${Boolean(objc.getClass('UIGlassEffect'))} corners ${Boolean(objc.getClass('UICornerConfiguration'))}`,
            `status ${state.status ? `${state.status.text} on ${state.status.id}` : 'none'} reacted ${state.reacted.size} mine ${[
                ...state.mine.values()
            ].filter(Boolean).length}/${state.mine.size} typing ${state.typing ? 'made' : 'none'}`,
            ...Object.entries(state.swipe).map((param)=>{
                var _param = _sliced_to_array(param, 2), key = _param[0], value = _param[1];
                return `diag ${key}: ${value}`;
            }),
            ...state.errors.map((error)=>`error: ${error}`)
        ];
        var cells = visibleCells(objc).slice(0, 8);
        var table = cells[0] ? objc.call(cells[0], 'superview') : null;
        if (table) {
            var kinds = [
                ...new Set(listOf(objc, objc.call(table, 'subviews')).map((view)=>objc.className(view) ?? '?'))
            ];
            lines.push(`table ${objc.className(table)} rows: ${kinds.join(', ')}`, `collapsed dividers: ${[
                ...state.dividers
            ].join(', ') || 'none'}`);
        }
        for (var cell of cells)_loop(cell);
        return lines.join('\n');
    };
    describeBubblesUnsafe.__closure = {
        holder,
        STATE_KEY,
        visibleCells,
        listOf,
        messageIdOf,
        hashOf,
        ivar,
        send,
        rectOf,
        describeTree
    };
    describeBubblesUnsafe.__workletHash = 4129908410678;
    describeBubblesUnsafe.__initData = _worklet_4129908410678_init_data;
    describeBubblesUnsafe.__stackDetails = _e;
    return describeBubblesUnsafe;
}();
var _worklet_9393972428486_init_data = {
    code: "(function describeBubbles_bubblesTs60(){const{describeBubblesUnsafe}=this.__closure;try{return describeBubblesUnsafe();}catch(error){return\"native report failed: \"+String(error);}})",
    location: "src/native/ios/bubbles.ts",
    version: "3.19.4"
};
var describeBubbles = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var describeBubbles = function describeBubbles() {
        try {
            return describeBubblesUnsafe();
        } catch (error) {
            return `native report failed: ${String(error)}`;
        }
    };
    describeBubbles.__closure = {
        describeBubblesUnsafe
    };
    describeBubbles.__workletHash = 9393972428486;
    describeBubbles.__initData = _worklet_9393972428486_init_data;
    describeBubbles.__stackDetails = _e;
    return describeBubbles;
}();
var bubbles$1 = {
    describeBubbles,
    installBubbles,
    removeBubbles,
    setConversation,
    setTyping
};var ios=/*#__PURE__*/Object.freeze({__proto__:null,default:bubbles$1,describeBubbles:describeBubbles,installBubbles:installBubbles,removeBubbles:removeBubbles,setConversation:setConversation,setTyping:setTyping});/** The message bubbles; iOS only. */ var bubbles = unbound.native.definePlatform({
    ios
});var MessageStore = unbound.flux.getStore('Message');
var SelectedChannelStore = unbound.flux.getStore('SelectedChannel');
var ChannelStore = unbound.flux.getStore('Channel');
var UserStore = unbound.flux.getStore('User');
var TypingStore = unbound.flux.getStore('Typing');
/** Discord's one-on-one DM channel type. */ var DM_CHANNEL = 1;
/** How long a burst of store changes is waited out before the rows are told, in milliseconds. */ var SETTLE_MS = 60;
/** How strongly each Frost choice backs the glass. */ var FROST = {
    subtle: 0,
    frosted: 0.6,
    solid: 1
};
var TINTS = {
    blue: [
        10 / 255,
        132 / 255,
        1,
        0.55
    ],
    green: [
        48 / 255,
        209 / 255,
        88 / 255,
        0.55
    ],
    none: null
};
var native;
var scope;
var timer;
var lastMessages;
var lastChannel;
var lastTyping = false;
/** Shows the typing bubble while anyone but you types in the open channel. */ function pushTyping() {
    if (!native) return;
    var channelId = SelectedChannelStore.getChannelId?.();
    var selfId = UserStore.getCurrentUser?.()?.id;
    var typing = channelId ? Object.keys(TypingStore.getTypingUsers?.(channelId) ?? {}).some((userId)=>userId !== selfId) : false;
    if (typing === lastTyping) return;
    lastTyping = typing;
    native.ui.run(bubbles.setTyping, typing);
}
function push() {
    var force = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
    timer = undefined;
    if (!native) return;
    var channelId = SelectedChannelStore.getChannelId?.();
    var messages = channelId ? MessageStore.getMessages?.(channelId) : undefined;
    if (!force && messages === lastMessages && channelId === lastChannel) return;
    lastMessages = messages;
    lastChannel = channelId;
    var state = conversationState(messages?.toArray?.() ?? [], {
        selfId: UserStore.getCurrentUser?.()?.id,
        dm: Boolean(channelId && ChannelStore.getChannel?.(channelId)?.type === DM_CHANNEL),
        dmNames: settings.dmNames === true,
        centeredTimes: settings.centeredTimes !== false,
        bigEmoji: settings.bigEmoji !== false,
        now: Date.now()
    });
    native.ui.run(bubbles.setConversation, state);
}
function schedule() {
    timer ??= setTimeout(push, SETTLE_MS);
}
function pushAll() {
    push(true);
}
/**
 * @description Starts the bubbles: hooks the message rows on the UI thread and keeps them told about the open channel.
 * @param bridge The plugin's native bridge.
 */ function startBubbles(bridge) {
    if (!bridge.objc) return;
    native = bridge;
    var ui = bridge.ui.createScope();
    scope = ui;
    bridge.ui.run(bubbles.installBubbles, ui, {
        ownTint: TINTS[String(settings.ownTint)] ?? TINTS.blue,
        clear: settings.glassStyle === 'clear',
        frost: FROST[String(settings.frost ?? 'frosted')] ?? FROST.frosted,
        tight: settings.tightGroups !== false,
        centeredTimes: settings.centeredTimes !== false
    });
    MessageStore.addChangeListener?.(schedule);
    SelectedChannelStore.addChangeListener?.(schedule);
    TypingStore.addChangeListener?.(pushTyping);
    SelectedChannelStore.addChangeListener?.(pushTyping);
    pushAll();
}
/**
 * @description Stops the bubbles and gives the rows on screen back Discord's look.
 */ function stopBubbles() {
    MessageStore.removeChangeListener?.(schedule);
    SelectedChannelStore.removeChangeListener?.(schedule);
    TypingStore.removeChangeListener?.(pushTyping);
    SelectedChannelStore.removeChangeListener?.(pushTyping);
    lastTyping = false;
    if (timer) clearTimeout(timer);
    timer = undefined;
    lastMessages = undefined;
    lastChannel = undefined;
    if (native) native.ui.run(bubbles.removeBubbles);
    scope?.dispose();
    scope = undefined;
    native = undefined;
}
/**
 * @description Reads how the rows on screen are laid out.
 * @returns The report, or `undefined` while the bubbles aren't running.
 */ async function bubbleReport() {
    if (!native) return undefined;
    return native.ui.call(bubbles.describeBubbles);
}
/** What the JS side knows about the open conversation, which needs no trip to the UI thread. */ function conversationReport() {
    var channelId = SelectedChannelStore.getChannelId?.();
    var messages = channelId ? MessageStore.getMessages?.(channelId)?.toArray?.() ?? [] : [];
    return [
        '# iMessage Bubbles (JS)',
        `running ${native !== undefined ? "yes" : "no"} channel ${channelId ?? 'none'} messages ${messages.length}`,
        `settings tint ${String(settings.ownTint ?? 'blue')} tight ${String(settings.tightGroups !== false)} times ${String(settings.centeredTimes !== false)} emoji ${String(settings.bigEmoji !== false)}`
    ].join('\n');
}/**
 * Undoes the Android-only font scale that iMessage Bubbles 2.5.0 and 2.5.1 wrote, which iOS ignores but Discord keeps.
 */ function undoAndroidFontScale() {
    try {
        var actions = unbound.metro.findByFilePath('modules/a11y/AccessibilityActionCreators.tsx', {
            lazy: false
        });
        var store = unbound.metro.findByFilePath('modules/user_settings/appearance/native/FontScaleStore.tsx', {
            lazy: false
        })?.useFontScaleStore;
        var state = store?.getState?.();
        if (state?.isClassicChatFontScaleEnabled === true || state?.fontScale !== 1) {
            store?.setState?.({
                persistedFontScale: 1,
                persistedIsClassicChatFontScaleEnabled: false,
                fontScale: 1,
                isClassicChatFontScaleEnabled: false
            });
            actions?.setFontSize?.(16);
        }
    } catch (unused) {
    // Nothing to undo on builds without these modules.
    }
}/** Copies how the message rows on screen are laid out, for pasting to Claude when bubbles look wrong. */ async function copyReport() {
    try {
        // A report from the UI thread can stall while Discord is busy; after 3 s the JS side's report goes out alone.
        var timeout = new Promise((resolve)=>setTimeout(()=>resolve(undefined), 3000));
        var native = await Promise.race([
            bubbleReport().catch((error)=>`native report failed: ${error}`),
            timeout
        ]);
        var report = [
            conversationReport(),
            native ?? 'native report: timed out'
        ].join('\n\n');
        if (!report) {
            unbound.toasts.warning('REPORT_FAILED');
            return;
        }
        unbound.metro.common.Clipboard.setString(report);
        unbound.toasts.success('REPORT_COPIED');
    } catch (error) {
        unbound.toasts.error('REPORT_FAILED', error);
    }
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyReport:copyReport});/** Discord's "… is typing" line under the chat, which the typing bubble replaces. */ var TYPING_INDICATOR = /TypingIndicator|TypingUsers/;
/** Patches a component export to render nothing, whether it is a plain function or wrapped in `memo`/`forwardRef`. */ function silence(owner, key) {
    var value = owner[key];
    if (typeof value === 'function') {
        unbound.patcher.react.instead(owner, key, ()=>null);
        return true;
    }
    if (value && typeof value === 'object') {
        if (typeof value.type === 'function' || value.type && typeof value.type === 'object') return silence(value, 'type');
        if (typeof value.render === 'function') return silence(value, 'render');
    }
    return false;
}
function hideTypingText() {
    var paths = [
        ...unbound.metro.data.filePaths.keys()
    ].filter((path)=>TYPING_INDICATOR.test(path) && path.includes('native'));
    for (var path of paths){
        try {
            var module = unbound.metro.findByFilePath(path, {
                lazy: false
            });
            if (!module) continue;
            if (!silence(module, 'default')) {
                for (var key of Object.keys(module))silence(module, key);
            }
        } catch (error) {
            logger.warn('Typing text left as is:', path, error);
        }
    }
}
function start(context) {
    undoAndroidFontScale();
    hideTypingText();
    startBubbles(context.native);
}
function stop() {
    stopBubbles();
    unbound.patcher.unpatchAll();
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})