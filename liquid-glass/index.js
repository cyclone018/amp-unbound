({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"GLASS_STYLE":"Glass style","GLASS_STYLE_SUBTITLE":"Regular is frostier and easier to read. Clear is more see-through.","GLASS_REGULAR":"Regular","GLASS_CLEAR":"Clear","CONVERT_BLUR":"Glass blurs","CONVERT_BLUR_SUBTITLE":"Turns every blur Discord or other plugins draw (like Chat Bubbles) into Liquid Glass.","GLASS_CONTROLS":"Glass buttons, pills and panels","GLASS_CONTROLS_SUBTITLE":"Puts glass behind rounded controls and cards: tab bar, search, buttons, pills. Skips icons, avatars and tall panels.","GLASS_SHEETS":"Glass sheets and menus","GLASS_SHEETS_SUBTITLE":"Gives bottom sheets and long-press menus a glass background, with lighter dimming behind them.","COPY_LAYOUT":"Copy layout for tuning","COPY_LAYOUT_SUBTITLE":"Copies Discord's on-screen view layout so you can paste it to Claude.","LAYOUT_COPIED":"Layout copied to clipboard","LAYOUT_FAILED":"Couldn't read the layout","NEEDS_IOS_26":"Liquid Glass needs iOS 26 or later","TINT":"Tint","TINT_SUBTITLE":"Shades the glass so it reads over any background, and follows your light or dark theme.","TINT_NONE":"None","TINT_LIGHT":"Light","TINT_MEDIUM":"Medium","TINT_STRONG":"Strong","COPY_MODULES":"Copy Discord module list","COPY_MODULES_SUBTITLE":"Copies the names of Discord parts this plugin may hide, to paste to Claude.","HIDE_CLUTTER":"Hide decoration","HIDE_CLUTTER_SUBTITLE":"Hides nameplate art and Boost Goal bars, for a plainer, Apple-like look.","COPY_LAYOUT_LATER":"Copy layout in 8 seconds","COPY_LAYOUT_LATER_SUBTITLE":"Gives you time to open the screen you want described before it copies.","LAYOUT_LATER":"Copying the layout in 8 seconds"});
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
		"tint": {
			"kind": "choice",
			"displayAs": "segmented",
			"title": "TINT",
			"subtitle": "TINT_SUBTITLE",
			"requiresRestart": true,
			"default": "medium",
			"options": [
				{
					"const": "none",
					"title": "TINT_NONE"
				},
				{
					"const": "light",
					"title": "TINT_LIGHT"
				},
				{
					"const": "medium",
					"title": "TINT_MEDIUM"
				},
				{
					"const": "strong",
					"title": "TINT_STRONG"
				}
			]
		},
		"convertBlur": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "CONVERT_BLUR",
			"subtitle": "CONVERT_BLUR_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"glassControls": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "GLASS_CONTROLS",
			"subtitle": "GLASS_CONTROLS_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"glassSheets": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "GLASS_SHEETS",
			"subtitle": "GLASS_SHEETS_SUBTITLE",
			"requiresRestart": true,
			"default": false
		},
		"hideClutter": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "HIDE_CLUTTER",
			"subtitle": "HIDE_CLUTTER_SUBTITLE",
			"requiresRestart": true,
			"default": true
		},
		"copyModules": {
			"kind": "button",
			"displayAs": "button",
			"title": "COPY_MODULES",
			"subtitle": "COPY_MODULES_SUBTITLE",
			"action": "copyModules"
		},
		"copyLayoutLater": {
			"kind": "button",
			"displayAs": "button",
			"title": "COPY_LAYOUT_LATER",
			"subtitle": "COPY_LAYOUT_LATER_SUBTITLE",
			"action": "copyLayoutLater"
		},
		"copyLayout": {
			"kind": "button",
			"displayAs": "button",
			"title": "COPY_LAYOUT",
			"subtitle": "COPY_LAYOUT_SUBTITLE",
			"action": "copyLayout"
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
}/** The bridge `start` received, for settings actions, which get no context of their own. */ var bridge = {};function _array_with_holes(arr) {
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
 * Which views become glass, and how round. Pure, so it runs on the UI thread inside hooks and in tests alike.
 */ /** Bigger than any control: a rounded view this wide is a screen-sized panel. */ var MAX_CONTROL_WIDTH = 520;
/** Taller than any control or card: a view this tall is a sheet or panel, whose content glass would hide. */ var MAX_CONTROL_HEIGHT = 260;
/** A view needs this much rounding, relative to its shorter side, to read as a pill, button or card. */ var MIN_ROUNDING = 0.2;
/** Square views up to this size are icons and avatars (profile avatars are 92 pt), which glass would ring with an edge. */ var MAX_ICON_SIZE = 128;
/** A view at least this wide that is only slightly rounded is a list row (channels, DMs, settings), not a control. */ var MIN_ROW_WIDTH = 250;
/** Rows round their corners by less than this share of their height; pills, buttons and fields round more. */ var ROW_ROUNDING$1 = 0.3;
/** Whether a rounded view reads as a control or card that should be glass. Icons, avatars and list rows never do. */ var _worklet_7358963294187_init_data = {
    code: "(function isGlassShape_shapeTs1(width,height,radius,keep=false){const{MAX_ICON_SIZE,MIN_ROW_WIDTH,ROW_ROUNDING,MAX_CONTROL_WIDTH,MAX_CONTROL_HEIGHT,MIN_ROUNDING}=this.__closure;const short=Math.min(width,height);const isIcon=Math.abs(width-height)<6&&width<=MAX_ICON_SIZE;const isRow=!keep&&width>=MIN_ROW_WIDTH&&radius<height*ROW_ROUNDING;return!isIcon&&!isRow&&short>=24&&width<=MAX_CONTROL_WIDTH&&height<=MAX_CONTROL_HEIGHT&&radius>=8&&radius>=short*MIN_ROUNDING;})",
    location: "src/native/ios/shape.ts",
    version: "3.19.4"
};
var isGlassShape = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var isGlassShape = function isGlassShape(width, height, radius) {
        var keep = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        var short = Math.min(width, height);
        var isIcon = Math.abs(width - height) < 6 && width <= MAX_ICON_SIZE;
        var isRow = !keep && width >= MIN_ROW_WIDTH && radius < height * ROW_ROUNDING$1;
        return !isIcon && !isRow && short >= 24 && width <= MAX_CONTROL_WIDTH && height <= MAX_CONTROL_HEIGHT && radius >= 8 && radius >= short * MIN_ROUNDING;
    };
    isGlassShape.__closure = {
        MAX_ICON_SIZE,
        MIN_ROW_WIDTH,
        ROW_ROUNDING: ROW_ROUNDING$1,
        MAX_CONTROL_WIDTH,
        MAX_CONTROL_HEIGHT,
        MIN_ROUNDING
    };
    isGlassShape.__workletHash = 7358963294187;
    isGlassShape.__initData = _worklet_7358963294187_init_data;
    isGlassShape.__stackDetails = _e;
    return isGlassShape;
}();
/** Small square buttons (members, search, +) up to this size become glass circles, as iOS draws them. */ var MIN_BUTTON = 24;
var MAX_BUTTON = 60;
/** Controls up to this tall and at least this much wider than tall become capsules. */ var MAX_CAPSULE_HEIGHT = 80;
var CAPSULE_RATIO = 1.6;
/** The bar with your avatar and name at the bottom of the server list: wide, a little taller than a row, rounded. */ var PANEL = {
    minWidth: 280,
    minHeight: 48,
    maxHeight: 80,
    minRadius: 12
};
/**
 * Filled, rounded cards inset from the screen's edges, such as settings groups and profile panels, of any height.
 * Full-width page backgrounds are wider and stay as they are.
 */ var CARD = {
    minWidth: 160,
    maxWidth: 390,
    minHeight: 40,
    minRadius: 10
};
/** Selection highlights in the channel and DM lists: as wide as the list, as tall as a row, slightly rounded. */ var ROW_HIGHLIGHT = {
    maxWidth: 340,
    minHeight: 28,
    maxHeight: 48,
    minRadius: 4
};
/**
 * @description Decides whether a view becomes glass and how round, the way iOS draws controls: small square buttons
 * become circles, short wide controls and search fields become capsules, larger cards keep their own rounding.
 * @returns The corner radius for the glass, or `undefined` when the view stays as it is.
 */ var _worklet_2945703188067_init_data = {
    code: "(function appleShape_shapeTs2(width,height,radius,{filled=false,search=false,keep=false}={}){const{MAX_CAPSULE_HEIGHT,CAPSULE_RATIO,MIN_BUTTON,MAX_BUTTON,MAX_CONTROL_WIDTH,PANEL,CARD,MIN_ROW_WIDTH,ROW_HIGHLIGHT,isGlassShape}=this.__closure;const square=Math.abs(width-height)<6;const capsule=height<=MAX_CAPSULE_HEIGHT&&width>=height*CAPSULE_RATIO;if(square&&filled&&width>=MIN_BUTTON&&width<=MAX_BUTTON)return width/2;if(search&&filled&&height>=MIN_BUTTON&&height<=MAX_BUTTON&&width<=MAX_CONTROL_WIDTH)return height/2;const panel=filled&&width>=PANEL.minWidth&&width<=MAX_CONTROL_WIDTH&&height>=PANEL.minHeight&&height<=PANEL.maxHeight&&radius>=PANEL.minRadius;const card=filled&&width>=CARD.minWidth&&width<=CARD.maxWidth&&height>=CARD.minHeight&&radius>=CARD.minRadius;const row=filled&&width>=MIN_ROW_WIDTH&&width<=ROW_HIGHLIGHT.maxWidth&&height>=ROW_HIGHLIGHT.minHeight&&height<=ROW_HIGHLIGHT.maxHeight&&radius>=ROW_HIGHLIGHT.minRadius&&radius<CARD.minRadius;const control=isGlassShape(width,height,radius,keep);if(!panel&&!card&&!row&&!control)return undefined;if(row)return height/2;return(panel||control)&&capsule?height/2:radius;})",
    location: "src/native/ios/shape.ts",
    version: "3.19.4"
};
var appleShape = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var appleShape = function appleShape(width, height, radius) {
        var _ref = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, _ref_filled = _ref.filled, filled = _ref_filled === void 0 ? false : _ref_filled, _ref_search = _ref.search, search = _ref_search === void 0 ? false : _ref_search, _ref_keep = _ref.keep, keep = _ref_keep === void 0 ? false : _ref_keep;
        var square = Math.abs(width - height) < 6;
        var capsule = height <= MAX_CAPSULE_HEIGHT && width >= height * CAPSULE_RATIO;
        if (square && filled && width >= MIN_BUTTON && width <= MAX_BUTTON) return width / 2;
        if (search && filled && height >= MIN_BUTTON && height <= MAX_BUTTON && width <= MAX_CONTROL_WIDTH) return height / 2;
        var panel = filled && width >= PANEL.minWidth && width <= MAX_CONTROL_WIDTH && height >= PANEL.minHeight && height <= PANEL.maxHeight && radius >= PANEL.minRadius;
        var card = filled && width >= CARD.minWidth && width <= CARD.maxWidth && height >= CARD.minHeight && radius >= CARD.minRadius;
        // A filled, slightly rounded row is a selection highlight (the open channel or DM): it becomes a glass capsule tinted
        // with its own fill, so it still shows over a dark background.
        var row = filled && width >= MIN_ROW_WIDTH && width <= ROW_HIGHLIGHT.maxWidth && height >= ROW_HIGHLIGHT.minHeight && height <= ROW_HIGHLIGHT.maxHeight && radius >= ROW_HIGHLIGHT.minRadius && radius < CARD.minRadius;
        var control = isGlassShape(width, height, radius, keep);
        if (!panel && !card && !row && !control) return undefined;
        // Controls, the profile bar and selection highlights become capsules; cards keep their rounded rectangle.
        if (row) return height / 2;
        return (panel || control) && capsule ? height / 2 : radius;
    };
    appleShape.__closure = {
        MAX_CAPSULE_HEIGHT,
        CAPSULE_RATIO,
        MIN_BUTTON,
        MAX_BUTTON,
        MAX_CONTROL_WIDTH,
        PANEL,
        CARD,
        MIN_ROW_WIDTH,
        ROW_HIGHLIGHT,
        isGlassShape
    };
    appleShape.__workletHash = 2945703188067;
    appleShape.__initData = _worklet_2945703188067_init_data;
    appleShape.__stackDetails = _e;
    return appleShape;
}();
/** Whether a filled view is a list row's selection highlight, which tracks its fill as the selection moves. */ var _worklet_16182544207474_init_data = {
    code: "(function isRowHighlight_shapeTs3(width,height,radius){const{MIN_ROW_WIDTH,ROW_HIGHLIGHT,CARD}=this.__closure;return width>=MIN_ROW_WIDTH&&width<=ROW_HIGHLIGHT.maxWidth&&height>=ROW_HIGHLIGHT.minHeight&&height<=ROW_HIGHLIGHT.maxHeight&&radius>=ROW_HIGHLIGHT.minRadius&&radius<CARD.minRadius;})",
    location: "src/native/ios/shape.ts",
    version: "3.19.4"
};
var isRowHighlight = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var isRowHighlight = function isRowHighlight(width, height, radius) {
        return width >= MIN_ROW_WIDTH && width <= ROW_HIGHLIGHT.maxWidth && height >= ROW_HIGHLIGHT.minHeight && height <= ROW_HIGHLIGHT.maxHeight && radius >= ROW_HIGHLIGHT.minRadius && radius < CARD.minRadius;
    };
    isRowHighlight.__closure = {
        MIN_ROW_WIDTH,
        ROW_HIGHLIGHT,
        CARD
    };
    isRowHighlight.__workletHash = 16182544207474;
    isRowHighlight.__initData = _worklet_16182544207474_init_data;
    isRowHighlight.__stackDetails = _e;
    return isRowHighlight;
}();
/** Whether a filled view is the bar with your avatar and name at the bottom of the server list (the You bar). */ var _worklet_2234389310112_init_data = {
    code: "(function isPanel_shapeTs4(width,height,radius){const{PANEL,MAX_CONTROL_WIDTH}=this.__closure;return width>=PANEL.minWidth&&width<=MAX_CONTROL_WIDTH&&height>=PANEL.minHeight&&height<=PANEL.maxHeight&&radius>=PANEL.minRadius;})",
    location: "src/native/ios/shape.ts",
    version: "3.19.4"
};
var isPanel = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var isPanel = function isPanel(width, height, radius) {
        return width >= PANEL.minWidth && width <= MAX_CONTROL_WIDTH && height >= PANEL.minHeight && height <= PANEL.maxHeight && radius >= PANEL.minRadius;
    };
    isPanel.__closure = {
        PANEL,
        MAX_CONTROL_WIDTH
    };
    isPanel.__workletHash = 2234389310112;
    isPanel.__initData = _worklet_2234389310112_init_data;
    isPanel.__stackDetails = _e;
    return isPanel;
}();/** UIGlassEffectStyle values. */ var GLASS_STYLE = {
    regular: 0,
    clear: 1
};
/** Tags the glass views the plugin adds behind controls, so a scan finds and removes them again. */ var CONTROL_GLASS_TAG = 0x61a55;
/** `UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight`. */ var FLEXIBLE_SIZE$1 = 18;
var SEARCH = {
    maxDepth: 128,
    maxVisited: 8192,
    maxResults: 256,
    attachedOnly: true
};
var MAX_BATCH = 64;
/** What the last scan did, for the layout report. */ var scanStats = {
    scans: 0,
    windows: 0,
    walked: 0,
    reactViews: 0,
    sampleSizes: [],
    qualifying: 0,
    added: 0,
    refreshed: 0,
    blursSwapped: 0,
    stage: 'not started',
    lastError: ''
};
/** An effect worth turning into glass: any blur, not vibrancy or an existing glass effect. */ var isBlur = (name)=>Boolean(name && /Blur/i.test(name) && !/Glass/i.test(name));
var isHandle = (value)=>Boolean(value) && typeof value === 'object';
/**
 * References this file made. Native handles are host objects that answer `in` checks for any key, so a reference is
 * recognised by identity, never by its shape.
 */ var refs = new WeakSet();
function ref(index) {
    var value = {
        $nativeBatchResult: index
    };
    refs.add(value);
    return value;
}
var isRef = (value)=>typeof value === 'object' && value !== null && refs.has(value);
/** The bridge returns an `NSArray` as a JS array or as a handle; this gives a JS array either way. */ function listOf$1(objc, value) {
    var list = Array.isArray(value) ? value : isHandle(value) ? objc.array(value) : [];
    return list.filter(isHandle);
}
/** Reads a `CGRect`'s size; the bridge may box the rect, and its `size`, in a `value`. */ function sizeOf$1(raw) {
    var boxed = raw;
    var rect = boxed?.value ?? boxed ?? {};
    var size = rect.size?.value ?? rect.size;
    return {
        width: Number(size?.width ?? rect.width ?? 0),
        height: Number(size?.height ?? rect.height ?? 0)
    };
}
/** Effect views whose blur hides content on purpose: spoilers and sensitive media. Glass would show it. */ var PROTECTED_PARENTS = /Spoiler|Obscure|Sensitive|Explicit|NSFW/i;
function chunks(items, size) {
    var out = [];
    for(var i = 0; i < items.length; i += size)out.push(items.slice(i, i + size));
    return out;
}
/** Shifts a step's references by `offset`, for a unit placed `offset` steps into a batch. */ function shifted(step, offset) {
    var move = (value)=>isRef(value) ? ref(value.$nativeBatchResult + offset) : value;
    return {
        target: move(step.target),
        selector: step.selector,
        args: step.args.map(move)
    };
}
/** Packs units into batches of at most 64 steps, keeping each unit whole. */ function packUnits(units) {
    var _loop = function(unit) {
        if (current.length + unit.length > MAX_BATCH && current.length) {
            batches.push(current);
            current = [];
        }
        var offset = current.length;
        current.push(...unit.map((step)=>shifted(step, offset)));
    };
    var batches = [];
    var current = [];
    for (var unit of units)_loop(unit);
    if (current.length) batches.push(current);
    return batches;
}
/**
 * @description Makes one shared, tinted UIGlassEffect. The tint keeps glass from drawing fully clear over dark content.
 * @returns The effect, or `undefined` before iOS 26.
 */ function makeGlass(objc, options) {
    var Glass = objc.getClass('UIGlassEffect');
    var UIColor = objc.getClass('UIColor');
    if (!Glass || !UIColor) return undefined;
    var effect = objc.call(Glass, 'effectWithStyle:', GLASS_STYLE[options.style]);
    if (!isHandle(effect)) return undefined;
    if (options.tint > 0) {
        var tint = objc.call(UIColor, 'colorWithWhite:alpha:', options.light ? 1 : 0, options.tint);
        if (isHandle(tint)) objc.call(effect, 'setTintColor:', tint);
    }
    return effect;
}
/** @returns Discord's key window, or `undefined` before it exists. */ async function keyWindow(objc) {
    var UIApplication = objc.getClass('UIApplication');
    if (!UIApplication) return undefined;
    var _ref = _sliced_to_array(await objc.batch([
        {
            target: UIApplication,
            selector: 'sharedApplication',
            args: []
        },
        {
            target: ref(0),
            selector: 'keyWindow',
            args: []
        }
    ]), 2), window = _ref[1];
    return isHandle(window) ? window : undefined;
}
/** Subtrees the walk never enters: the native message list (Chat Bubbles' job), text, images and effect views. */ var SKIPPED = new Set([
    'DCDTableView',
    'NSKVONotifying_DCDTableView',
    'DCDMessageTableViewCell',
    'RCTParagraphComponentView',
    'RCTParagraphTextView',
    'RCTImageComponentView',
    'RCTUIImageViewAnimated',
    'UIImageView',
    'UIVisualEffectView',
    'UIDimmingView'
]);
/** Most views one scan walks, so a huge screen can't make a scan slow. */ var MAX_WALK$1 = 6000;
/** @returns Every window of Discord's, toasts and sheets included. */ async function allWindows(objc) {
    var UIApplication = objc.getClass('UIApplication');
    if (!UIApplication) return [];
    var _ref = _sliced_to_array(await objc.batch([
        {
            target: UIApplication,
            selector: 'sharedApplication',
            args: []
        },
        {
            target: ref(0),
            selector: 'windows',
            args: []
        }
    ]), 2), windows = _ref[1];
    return listOf$1(objc, windows);
}
/**
 * @description Walks the whole view tree breadth first, one batch of `subviews` calls per 64 views, and collects every
 * React Native view. Unlike `findViews`, it has no 256-result cap, so deep views like the message box are found.
 */ /** Native views whose rounded React Native containers always get glass, whatever their shape: the message box. */ var KEEP_ANCESTORS_OF = new Set([
    'DCDChatInputComponentView'
]);
/** How far up from such a view to look for its rounded container. */ var KEEP_DEPTH = 5;
async function reactViews(objc, roots) {
    var _loop = async function() {
        var _loop = async function(group) {
            var lists = await objc.batch(group.map((index)=>({
                    target: nodes[index].view,
                    selector: 'subviews',
                    args: []
                })));
            lists.forEach((list, i)=>{
                for (var child of listOf$1(objc, list)){
                    var name = objc.className(child);
                    if (!name) continue;
                    if (KEEP_ANCESTORS_OF.has(name)) {
                        var up = group[i];
                        for(var depth = 0; depth < KEEP_DEPTH && up >= 0; depth++){
                            var node = nodes[up];
                            if (node.name === 'RCTViewComponentView') keep.add(node.view);
                            up = node.parent;
                        }
                    }
                    if (SKIPPED.has(name)) continue;
                    nodes.push({
                        view: child,
                        parent: group[i],
                        name
                    });
                    next.push(nodes.length - 1);
                }
            });
        };
        var next = [];
        for (var group of chunks(frontier, MAX_BATCH))await _loop(group);
        frontier = next;
    };
    var nodes = roots.map((view)=>({
            view,
            parent: -1,
            name: ''
        }));
    var keep = new Set();
    var frontier = nodes.map((_, i)=>i);
    while(frontier.length && nodes.length < MAX_WALK$1)await _loop();
    scanStats.walked = nodes.length;
    return {
        views: nodes.filter((node)=>node.name === 'RCTViewComponentView').map((node)=>node.view),
        keep,
        all: nodes
    };
}
/** Swaps every on-screen blur for glass. */ async function glassBlurs(objc, window, glass) {
    var _loop = async function(group) {
        var results = await objc.batch(group.flatMap((view)=>[
                {
                    target: view,
                    selector: 'effect',
                    args: []
                },
                {
                    target: view,
                    selector: 'superview',
                    args: []
                }
            ]));
        var blurred = group.filter((_, i)=>{
            var effect = results[i * 2];
            var parent = results[i * 2 + 1];
            var parentName = isHandle(parent) ? objc.className(parent) : null;
            return isHandle(effect) && isBlur(objc.className(effect)) && !(parentName && PROTECTED_PARENTS.test(parentName));
        });
        if (blurred.length) {
            scanStats.blursSwapped += blurred.length;
            await objc.batch(blurred.map((view)=>({
                    target: view,
                    selector: 'setEffect:',
                    args: [
                        glass
                    ]
                })));
        }
    };
    var views = await objc.findViews(window, 'UIVisualEffectView', SEARCH);
    for (var group of chunks(views, MAX_BATCH / 2))await _loop(group);
}
/**
 * @description Glass ignores `layer.cornerRadius`; iOS 26 shapes it with `cornerConfiguration`. Builds one for a radius.
 * @returns The configuration, or `undefined` when this iOS has none.
 */ var cornerCache = new Map();
function cornersFor$1(objc, radius) {
    var key = Math.round(radius * 2) / 2;
    if (!cornerCache.has(key)) cornerCache.set(key, makeCorners(objc, key));
    return cornerCache.get(key);
}
function makeCorners(objc, radius) {
    var Radius = objc.getClass('UICornerRadius');
    var Configuration = objc.getClass('UICornerConfiguration');
    if (!Radius || !Configuration) return undefined;
    var fixed = objc.call(Radius, 'fixedRadius:', radius);
    if (!isHandle(fixed)) return undefined;
    var configuration = objc.call(Configuration, 'configurationWithUniformRadius:', fixed);
    return isHandle(configuration) ? configuration : undefined;
}
/** The steps that give glass its shape: the corner configuration glass reads, and the layer radius as a fallback. */ function shapeSteps(objc, target, radius) {
    var corners = cornersFor$1(objc, radius);
    var at = (index)=>ref(index);
    // The glass view's own layer is rounded and clipped too, since a parent that doesn't clip would show square glass.
    var steps = (base)=>[
            {
                target,
                selector: 'layer',
                args: []
            },
            {
                target: at(base),
                selector: 'setCornerRadius:',
                args: [
                    radius
                ]
            },
            {
                target: at(base),
                selector: 'setCornerCurve:',
                args: [
                    'continuous'
                ]
            },
            {
                target: at(base),
                selector: 'setMasksToBounds:',
                args: [
                    true
                ]
            },
            ...corners ? [
                {
                    target,
                    selector: 'setCornerConfiguration:',
                    args: [
                        corners
                    ]
                }
            ] : []
        ];
    return steps(SHAPE_BASE);
}
/** Placeholder index `shapeSteps` uses for its own layer step; `placeShape` rewrites it to the real position. */ var SHAPE_BASE = -1;
/** Puts shape steps at `index` in a unit, pointing their layer references at the step that reads the layer. */ function placeShape(shape, index) {
    return shape.map((step)=>({
            target: isRef(step.target) && step.target.$nativeBatchResult === SHAPE_BASE ? ref(index) : step.target,
            selector: step.selector,
            args: step.args
        }));
}
/** How much of a view's own fill colour its glass keeps: a blue button stays blue glass, a grey card grey glass. */ var FILL_TINT$1 = 0.7;
/**
 * @description The steps that put new glass tinted with the view's own fill behind it, so coloured buttons keep their
 * colour as glass.
 */ function tintedGlassUnit(Glass, UIColor, style, fill, EffectView, view, layer, frame, shape, radius) {
    var TINT_STEPS = 4;
    // The glass argument points back at the effect made in step 0 once the unit's own steps move past the tint steps.
    var body = addGlassUnit(EffectView, view, layer, ref(-TINT_STEPS), frame, shape, radius).map((step)=>shifted(step, TINT_STEPS));
    return [
        {
            target: Glass,
            selector: 'effectWithStyle:',
            args: [
                style
            ]
        },
        {
            target: UIColor,
            selector: 'colorWithCGColor:',
            args: [
                fill
            ]
        },
        {
            target: ref(1),
            selector: 'colorWithAlphaComponent:',
            args: [
                FILL_TINT$1
            ]
        },
        {
            target: ref(0),
            selector: 'setTintColor:',
            args: [
                ref(2)
            ]
        },
        ...body
    ];
}
/** The steps that put new glass behind a view. */ function addGlassUnit(EffectView, view, layer, glass, frame) {
    var shape = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : [], radius = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0;
    return [
        {
            target: EffectView,
            selector: 'alloc',
            args: []
        },
        {
            target: ref(0),
            selector: 'initWithEffect:',
            args: [
                glass
            ]
        },
        {
            target: ref(1),
            selector: 'setTag:',
            args: [
                CONTROL_GLASS_TAG
            ]
        },
        {
            target: ref(1),
            selector: 'setUserInteractionEnabled:',
            args: [
                false
            ]
        },
        {
            target: ref(1),
            selector: 'setAutoresizingMask:',
            args: [
                FLEXIBLE_SIZE$1
            ]
        },
        {
            target: ref(1),
            selector: 'setClipsToBounds:',
            args: [
                true
            ]
        },
        {
            target: ref(1),
            selector: 'setFrame:',
            args: [
                frame
            ]
        },
        ...placeShape(shape, 7),
        {
            target: view,
            selector: 'insertSubview:atIndex:',
            args: [
                ref(1),
                0
            ]
        },
        // The glass replaces the solid fill React Native painted, and the view takes the glass's rounding.
        {
            target: layer,
            selector: 'setBackgroundColor:',
            args: [
                null
            ]
        },
        ...radius > 0 ? [
            {
                target: layer,
                selector: 'setCornerRadius:',
                args: [
                    radius
                ]
            }
        ] : []
    ];
}
/** Puts glass behind rounded controls and panels across every window, and takes it off views that stopped qualifying. */ async function glassControls(objc, glass, style) {
    var _loop = async function(group) {
        var results = await objc.batch(group.flatMap((view, i)=>[
                {
                    target: view,
                    selector: 'bounds',
                    args: []
                },
                {
                    target: view,
                    selector: 'layer',
                    args: []
                },
                {
                    target: ref(i * READS + 1),
                    selector: 'cornerRadius',
                    args: []
                },
                {
                    target: ref(i * READS + 1),
                    selector: 'backgroundColor',
                    args: []
                },
                {
                    target: view,
                    selector: 'viewWithTag:',
                    args: [
                        CONTROL_GLASS_TAG
                    ]
                },
                {
                    target: view,
                    selector: 'accessibilityLabel',
                    args: []
                }
            ]));
        group.forEach((view, i)=>{
            var _sizeOf = sizeOf$1(results[i * READS]), width = _sizeOf.width, height = _sizeOf.height;
            var layer = results[i * READS + 1];
            var radius = Number(results[i * READS + 2] ?? 0);
            // A view that has glass had its fill cleared by it, so it still counts as filled.
            var filled = Boolean(results[i * READS + 3]) || isHandle(results[i * READS + 4]);
            var label = results[i * READS + 5];
            var search = typeof label === 'string' && /search/i.test(label);
            if (scanStats.sampleSizes.length < 6 && radius > 0) {
                scanStats.sampleSizes.push(`${Math.round(width)}x${Math.round(height)} r${Math.round(radius)} raw=${JSON.stringify(results[i * 3]).slice(0, 80)}`);
            }
            var shaped = isHandle(layer) ? appleShape(width, height, radius, {
                filled,
                search,
                keep: keep.has(view)
            }) : undefined;
            if (isHandle(layer) && shaped !== undefined) {
                qualifying.push({
                    view,
                    layer,
                    width,
                    height,
                    radius: shaped,
                    fill: results[i * READS + 3]
                });
            }
        });
    }, _loop1 = async function(group1) {
        var existing = await objc.batch(group1.map((param)=>{
            var view = param.view;
            return {
                target: view,
                selector: 'viewWithTag:',
                args: [
                    CONTROL_GLASS_TAG
                ]
            };
        }));
        var units = group1.map((param, i)=>{
            var view = param.view, layer = param.layer, width = param.width, height = param.height, radius = param.radius, fill = param.fill;
            var glassView = existing[i];
            var frame = objc.struct('CGRect', {
                origin: {
                    x: 0,
                    y: 0
                },
                size: {
                    width,
                    height
                }
            });
            return isHandle(glassView) ? [
                // React Native may have mounted children below it, or painted its fill again, since.
                {
                    target: view,
                    selector: 'sendSubviewToBack:',
                    args: [
                        glassView
                    ]
                },
                {
                    target: glassView,
                    selector: 'setFrame:',
                    args: [
                        frame
                    ]
                },
                ...placeShape(shapeSteps(objc, glassView, radius), 2),
                {
                    target: layer,
                    selector: 'setBackgroundColor:',
                    args: [
                        null
                    ]
                },
                {
                    target: layer,
                    selector: 'setCornerRadius:',
                    args: [
                        radius
                    ]
                }
            ] : Glass && UIColor && isHandle(fill) ? tintedGlassUnit(Glass, UIColor, style, fill, EffectView, view, layer, frame, shapeSteps(objc, ref(1), radius), radius) : addGlassUnit(EffectView, view, layer, glass, frame, shapeSteps(objc, ref(1), radius), radius);
        });
        for (var batch of packUnits(units))await objc.batch(batch);
        var added = units.filter((unit)=>unit.some((step)=>step.selector === 'alloc')).length;
        scanStats.added += added;
        scanStats.refreshed += units.length - added;
    };
    var EffectView = objc.getClass('UIVisualEffectView');
    var Glass = objc.getClass('UIGlassEffect');
    var UIColor = objc.getClass('UIColor');
    if (!EffectView) return;
    scanStats.stage = 'windows';
    var windows = await allWindows(objc);
    scanStats.windows = windows.length;
    scanStats.stage = 'walk';
    var _ref = await reactViews(objc, windows), views = _ref.views, keep = _ref.keep;
    scanStats.reactViews = views.length;
    scanStats.sampleSizes = [];
    scanStats.stage = 'measure';
    var qualifying = [];
    // Six reads per view: its bounds, its layer, the layer's radius and fill, whether it already has glass, and its label.
    var READS = 6;
    for (var group of chunks(views, Math.floor(MAX_BATCH / READS)))await _loop(group);
    scanStats.qualifying = qualifying.length;
    scanStats.stage = 'apply';
    for (var group1 of chunks(qualifying, MAX_BATCH))await _loop1(group1);
    scanStats.stage = 'done';
}
/**
 * @description Asks React Native to repaint views' own backgrounds, which the glass had replaced, so a view that loses
 * its glass doesn't stay see-through.
 */ async function repaintHosts(objc, hosts) {
    var views = hosts.filter((host)=>objc.respondsTo(host, 'invalidateLayer'));
    for (var group of chunks(views, MAX_BATCH)){
        await objc.batch(group.map((view)=>({
                target: view,
                selector: 'invalidateLayer',
                args: []
            })));
    }
}
/** Removes glass from views that no longer qualify, such as views React Native recycled for something else. */ async function pruneGlass(objc) {
    for (var window of (await allWindows(objc))){
        var _loop = async function(group) {
            var results = await objc.batch(group.flatMap((view, i)=>[
                    {
                        target: view,
                        selector: 'tag',
                        args: []
                    },
                    {
                        target: view,
                        selector: 'superview',
                        args: []
                    },
                    {
                        target: ref(i * 5 + 1),
                        selector: 'bounds',
                        args: []
                    },
                    {
                        target: ref(i * 5 + 1),
                        selector: 'layer',
                        args: []
                    },
                    {
                        target: ref(i * 5 + 3),
                        selector: 'cornerRadius',
                        args: []
                    }
                ]));
            var staleIndexes = group.map((_, i)=>i).filter((i)=>{
                if (Number(results[i * 5]) !== CONTROL_GLASS_TAG) return false;
                var _sizeOf = sizeOf$1(results[i * 5 + 2]), width = _sizeOf.width, height = _sizeOf.height;
                // The lenient rule: the scan decides rows itself, so only glass whose host stopped being a rounded control goes.
                // A host that has glass lost its fill to it, so it counts as filled.
                return appleShape(width, height, Number(results[i * 5 + 4] ?? 0), {
                    filled: true,
                    keep: true
                }) === undefined;
            });
            if (staleIndexes.length) {
                await objc.batch(staleIndexes.map((i)=>({
                        target: group[i],
                        selector: 'removeFromSuperview',
                        args: []
                    })));
                await repaintHosts(objc, staleIndexes.map((i)=>results[i * 5 + 1]).filter(isHandle));
            }
        };
        var views = await objc.findViews(window, 'UIVisualEffectView', SEARCH);
        for (var group of chunks(views, Math.floor(MAX_BATCH / 5)))await _loop(group);
    }
}
/** Takes the plugin's glass views back out. */ async function removeControlGlass(objc) {
    var _loop = async function(group) {
        var results = await objc.batch(group.flatMap((view)=>[
                {
                    target: view,
                    selector: 'tag',
                    args: []
                },
                {
                    target: view,
                    selector: 'superview',
                    args: []
                }
            ]));
        var ours = group.map((_, i)=>i).filter((i)=>Number(results[i * 2]) === CONTROL_GLASS_TAG);
        if (ours.length) {
            await objc.batch(ours.map((i)=>({
                    target: group[i],
                    selector: 'removeFromSuperview',
                    args: []
                })));
            await repaintHosts(objc, ours.map((i)=>results[i * 2 + 1]).filter(isHandle));
        }
    };
    var views = (await Promise.all((await allWindows(objc)).map((w)=>objc.findViews(w, 'UIVisualEffectView', SEARCH)))).flat();
    for (var group of chunks(views, MAX_BATCH / 2))await _loop(group);
}
/**
 * @description Glasses what's on screen now and every 2 seconds after. Everything runs as asynchronous main-thread
 * calls, with no hooks, so it can never stall Discord.
 * @returns A function that stops the scans, or `undefined` before iOS 26.
 */ function startGlass$1(param, options) {
    var objc = param.objc;
    var glass = makeGlass(objc, options);
    if (!glass) return undefined;
    var busy = false;
    var stopped = false;
    async function scan() {
        if (busy || stopped) return;
        busy = true;
        scanStats.scans += 1;
        try {
            if (!glass) return;
            if (options.blur) {
                for (var window of (await allWindows(objc)))await glassBlurs(objc, window, glass);
            }
            if (options.controls) {
                await glassControls(objc, glass, GLASS_STYLE[options.style]);
                await pruneGlass(objc);
            }
        } catch (error) {
            scanStats.lastError = `${scanStats.stage}: ${error instanceof Error ? error.message : String(error)}`;
            logger.warn('Failed to scan for glass:', error);
        } finally{
            busy = false;
        }
    }
    void scan();
    var timer = setInterval(()=>void scan(), 2000);
    return ()=>{
        stopped = true;
        clearInterval(timer);
    };
}
/** Reports whether the GlassOptIn tweak loaded and what Discord's design opt-out reads as now. */ function describeTweak(objc) {
    var lines = [
        '# tweak',
        `GlassOptIn loaded: ${objc.getClass('GlassOptInLoaded') ? 'yes' : 'no'}`
    ];
    try {
        var NSBundle = objc.getClass('NSBundle');
        var main = NSBundle ? objc.call(NSBundle, 'mainBundle') : null;
        if (isHandle(main)) {
            var key = 'UIDesignRequiresCompatibility';
            var read = (label, value)=>{
                try {
                    lines.push(`${label}: ${JSON.stringify(value())}`);
                } catch (error) {
                    lines.push(`${label}: failed (${error instanceof Error ? error.message : String(error)})`);
                }
            };
            read('bundle', ()=>objc.call(main, 'bundleIdentifier'));
            read('path', ()=>objc.call(main, 'bundlePath'));
            read('objectForInfoDictionaryKey', ()=>objc.call(main, 'objectForInfoDictionaryKey:', key));
            // The bridge hands an NSDictionary back as a plain object.
            read('infoDictionary[key]', ()=>{
                var info = objc.call(main, 'infoDictionary');
                return info ? info[key] : null;
            });
        }
    } catch (error) {
        lines.push(`tweak check failed: ${error instanceof Error ? error.message : String(error)}`);
    }
    return lines;
}
/**
 * @description Lists the rounded or large views on screen, of every class, with their size, rounding, fill and
 * whether they get glass, largest first, for finding why something stays solid.
 */ async function describeCandidates(objc) {
    var _loop = async function(group) {
        var results = await objc.batch(group.flatMap((node, i)=>[
                {
                    target: node.view,
                    selector: 'bounds',
                    args: []
                },
                {
                    target: node.view,
                    selector: 'layer',
                    args: []
                },
                {
                    target: ref(i * READS + 1),
                    selector: 'cornerRadius',
                    args: []
                },
                {
                    target: ref(i * READS + 1),
                    selector: 'backgroundColor',
                    args: []
                },
                {
                    target: node.view,
                    selector: 'viewWithTag:',
                    args: [
                        CONTROL_GLASS_TAG
                    ]
                }
            ]));
        group.forEach((node, i)=>{
            var _sizeOf = sizeOf$1(results[i * READS]), width = _sizeOf.width, height = _sizeOf.height;
            var radius = Number(results[i * READS + 2] ?? 0);
            var filled = Boolean(results[i * READS + 3]);
            var glassed = isHandle(results[i * READS + 4]);
            var big = width >= 300 && height >= 200;
            if (width < 24 || height < 24 || radius < 6 && !big) return;
            var shape = node.name === 'RCTViewComponentView' ? appleShape(width, height, radius, {
                filled: filled || glassed,
                keep: keep.has(node.view)
            }) : undefined;
            var parent = all[node.parent]?.name ?? '';
            rows.push({
                area: width * height,
                line: `${node.name} < ${parent} ${Math.round(width)}x${Math.round(height)} r${Math.round(radius)}${filled ? ' fill' : ''}${glassed ? ' GLASS' : ''} → ${shape === undefined ? 'skip' : `glass r${Math.round(shape)}`}`
            });
        });
    };
    var _ref = await reactViews(objc, await allWindows(objc)), all = _ref.all, keep = _ref.keep;
    var READS = 5;
    var rows = [];
    var nodes = all.filter((node)=>node.name && !node.name.startsWith('_'));
    for (var group of chunks(nodes, Math.floor(MAX_BATCH / READS)))await _loop(group);
    return [
        '# candidates',
        ...rows.sort((a, b)=>b.area - a.area).slice(0, 120).map((row)=>row.line)
    ];
}
/**
 * @description Describes what's on screen as compact text: the top of the view tree, then every effect view with its
 * parent chain, for tuning which views get glass.
 */ async function describeLayout(objc) {
    var window = await keyWindow(objc);
    if (!window) return 'no window';
    var lines = [
        '# scan',
        `version: ${addon.version}`,
        ...Object.entries(scanStats).map((param)=>{
            var _param = _sliced_to_array(param, 2), key = _param[0], value = _param[1];
            return `${key}: ${Array.isArray(value) ? value.join(' | ') : String(value)}`;
        }),
        ...describeTweak(objc),
        '# tree'
    ];
    var nodes = await objc.snapshot(window, {
        maxDepth: 12,
        maxNodes: 256
    });
    for (var node of nodes){
        if (!node.visible) continue;
        var _node_frame = node.frame, x = _node_frame.x, y = _node_frame.y, width = _node_frame.width, height = _node_frame.height;
        var label = node.text ? ` "${node.text.slice(0, 30)}"` : '';
        lines.push(`${' '.repeat(node.depth)}${node.className} ${Math.round(x)},${Math.round(y)} ${Math.round(width)}x${Math.round(height)}${label}`);
    }
    lines.push(...await describeCandidates(objc));
    lines.push('# effects');
    var effects = await objc.findViews(window, 'UIVisualEffectView', {
        ...SEARCH,
        maxResults: 40
    });
    for (var view of effects){
        var chain = await objc.findViews(view, 'UIView', {
            direction: 'ancestors',
            maxDepth: 8,
            maxResults: 8
        });
        var _ref = _sliced_to_array(await objc.batch([
            {
                target: view,
                selector: 'effect',
                args: []
            }
        ]), 1), effect = _ref[0];
        var names = chain.map((v)=>objc.className(v)).join(' < ');
        lines.push(`${objc.className(view)} [${isHandle(effect) ? objc.className(effect) : 'none'}] < ${names}`);
    }
    return lines.join('\n');
}var ios$1=/*#__PURE__*/Object.freeze({__proto__:null,addGlassUnit:addGlassUnit,appleShape:appleShape,describeCandidates:describeCandidates,describeLayout:describeLayout,isGlassShape:isGlassShape,keyWindow:keyWindow,makeGlass:makeGlass,packUnits:packUnits,removeControlGlass:removeControlGlass,scanStats:scanStats,shapeSteps:shapeSteps,sizeOf:sizeOf$1,startGlass:startGlass$1,tintedGlassUnit:tintedGlassUnit});/** Liquid Glass; iOS only. */ var glass = unbound.native.definePlatform({
    ios: ios$1
});/**
 * Liquid Glass applied as Discord draws, on the UI thread: each React Native view is styled the moment React Native
 * finishes updating it, and each blur when it appears, so nothing polls the screen and nothing flickers.
 */ var STATE_KEY = '__abyssalLiquidGlassLive';
/** The tag on the glass views the plugin adds; the same tag the one-off cleanup looks for. */ var GLASS_TAG = 0x61a55;
/** `UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight`. */ var FLEXIBLE_SIZE = 18;
/** How much of a view's own fill its glass keeps, so a blue button stays blue glass. */ var FILL_TINT = 0.7;
/** Selection highlights take only a hint of their grey, so they read as glass rather than Discord's box. */ var HIGHLIGHT_TINT = 0.25;
/** Views less rounded than this never get glass, so most views are passed over after two cheap reads. */ var MIN_RADIUS = 6;
/** Rows round by less than this share of their height; only those need the chat-box check. */ var ROW_ROUNDING = 0.3;
var PROTECTED = [
    'spoiler',
    'obscure',
    'sensitive',
    'explicit',
    'nsfw'
];
/** The message box: its wide, square-cornered wrappers still get glass. */ var CHAT_INPUT = 'DCDChatInputComponentView';
/** The one pass over what is already on screen stops after this many views; hooks cover the rest as Discord redraws. */ var MAX_WALK = 12000;
/** Discord's chat list holds no React Native views, only thousands of native ones; the pass skips it. */ var SKIP_SUBTREES = [
    'DCDTableView',
    'DCDMessageTableViewCell'
];
var _worklet_9303218309849_init_data = {
    code: "(function holder_liveTs1(){return globalThis;})",
    location: "src/native/ios/live.ts",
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
    holder.__workletHash = 9303218309849;
    holder.__initData = _worklet_9303218309849_init_data;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_14236720197444_init_data = {
    code: "(function sizeOf_liveTs2(raw){var _value$size,_size$width,_size$height;let value=raw;for(let step=0;step<3&&value&&value.value&&typeof value.value==='object';step++)value=value.value;let size=(_value$size=value===null||value===void 0?void 0:value.size)!==null&&_value$size!==void 0?_value$size:value;for(let step=0;step<3&&size&&size.value&&typeof size.value==='object';step++)size=size.value;return{width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var sizeOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var sizeOf = function sizeOf(raw) {
        var value = raw;
        for(var step = 0; step < 3 && value && value.value && typeof value.value === 'object'; step++)value = value.value;
        var size = value?.size ?? value;
        for(var step1 = 0; step1 < 3 && size && size.value && typeof size.value === 'object'; step1++)size = size.value;
        return {
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    sizeOf.__closure = {};
    sizeOf.__workletHash = 14236720197444;
    sizeOf.__initData = _worklet_14236720197444_init_data;
    sizeOf.__stackDetails = _e;
    return sizeOf;
}();
var _worklet_16596214973190_init_data = {
    code: "(function note_liveTs3(state,error){const text=String(error);if(state.errors.length<10&&!state.errors.includes(text))state.errors.push(text);})",
    location: "src/native/ios/live.ts",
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
        if (state.errors.length < 10 && !state.errors.includes(text)) state.errors.push(text);
    };
    note.__closure = {};
    note.__workletHash = 16596214973190;
    note.__initData = _worklet_16596214973190_init_data;
    note.__stackDetails = _e;
    return note;
}();
var _worklet_6590271096116_init_data = {
    code: "(function listOf_liveTs4(objc,raw){if(!raw)return[];return Array.isArray(raw)?raw:objc.array(raw);})",
    location: "src/native/ios/live.ts",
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
    listOf.__workletHash = 6590271096116;
    listOf.__initData = _worklet_6590271096116_init_data;
    listOf.__stackDetails = _e;
    return listOf;
}();
var _worklet_8078710935598_init_data = {
    code: "(function hashOf_liveTs5(objc,view){return Number(objc.call(view,'hash'));})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var hashOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var hashOf = function hashOf(objc, view) {
        return Number(objc.call(view, 'hash'));
    };
    hashOf.__closure = {};
    hashOf.__workletHash = 8078710935598;
    hashOf.__initData = _worklet_8078710935598_init_data;
    hashOf.__stackDetails = _e;
    return hashOf;
}();
var _worklet_6267285089296_init_data = {
    code: "(function plainGlass_liveTs6(state){if(state.plain)return state.plain;const{objc:objc,options:options}=state;const Glass=objc.getClass('UIGlassEffect');if(!Glass)return null;const effect=objc.call(Glass,'effectWithStyle:',options.style);if(effect&&options.tint>0){const tint=objc.call(objc.getClass('UIColor'),'colorWithWhite:alpha:',options.light?1:0,options.tint);objc.call(effect,'setTintColor:',tint);}state.plain=effect;return effect;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var plainGlass = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var plainGlass = function plainGlass(state) {
        if (state.plain) return state.plain;
        var objc = state.objc, options = state.options;
        var Glass = objc.getClass('UIGlassEffect');
        if (!Glass) return null;
        var effect = objc.call(Glass, 'effectWithStyle:', options.style);
        if (effect && options.tint > 0) {
            var tint = objc.call(objc.getClass('UIColor'), 'colorWithWhite:alpha:', options.light ? 1 : 0, options.tint);
            objc.call(effect, 'setTintColor:', tint);
        }
        state.plain = effect;
        return effect;
    };
    plainGlass.__closure = {};
    plainGlass.__workletHash = 6267285089296;
    plainGlass.__initData = _worklet_6267285089296_init_data;
    plainGlass.__stackDetails = _e;
    return plainGlass;
}();
/** Glass tinted with a view's own fill, so coloured buttons keep their colour. */ var _worklet_4487331092346_init_data = {
    code: "(function tintedGlass_liveTs7(state,fill,alpha){const{objc:objc,options:options}=state;const Glass=objc.getClass('UIGlassEffect');if(!Glass)return null;const effect=objc.call(Glass,'effectWithStyle:',options.style);const color=objc.call(objc.getClass('UIColor'),'colorWithCGColor:',fill);if(effect&&color)objc.call(effect,'setTintColor:',objc.call(color,'colorWithAlphaComponent:',alpha));return effect;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var tintedGlass = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var tintedGlass = function tintedGlass(state, fill, alpha) {
        var objc = state.objc, options = state.options;
        var Glass = objc.getClass('UIGlassEffect');
        if (!Glass) return null;
        var effect = objc.call(Glass, 'effectWithStyle:', options.style);
        var color = objc.call(objc.getClass('UIColor'), 'colorWithCGColor:', fill);
        if (effect && color) objc.call(effect, 'setTintColor:', objc.call(color, 'colorWithAlphaComponent:', alpha));
        return effect;
    };
    tintedGlass.__closure = {};
    tintedGlass.__workletHash = 4487331092346;
    tintedGlass.__initData = _worklet_4487331092346_init_data;
    tintedGlass.__stackDetails = _e;
    return tintedGlass;
}();
/** How opaque a dialog's backing is, so its text reads over anything behind it. */ var DIALOG_BACKING = 0.85;
/** Whether a view sits in an alert or modal dialog, rather than a page or a sheet. */ var _worklet_16931858265105_init_data = {
    code: "(function inDialog_liveTs8(objc,view){let level=objc.call(view,'superview');for(let depth=0;level&&depth<16;depth++){var _objc$className;const name=((_objc$className=objc.className(level))!==null&&_objc$className!==void 0?_objc$className:'').toLowerCase();if(name.includes('modal')||name.includes('alert')||name.includes('dialog'))return true;level=objc.call(level,'superview');}return false;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var inDialog = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var inDialog = function inDialog(objc, view) {
        var level = objc.call(view, 'superview');
        for(var depth = 0; level && depth < 16; depth++){
            var name = (objc.className(level) ?? '').toLowerCase();
            if (name.includes('modal') || name.includes('alert') || name.includes('dialog')) return true;
            level = objc.call(level, 'superview');
        }
        return false;
    };
    inDialog.__closure = {};
    inDialog.__workletHash = 16931858265105;
    inDialog.__initData = _worklet_16931858265105_init_data;
    inDialog.__stackDetails = _e;
    return inDialog;
}();
/** Glass backed with the system background, as iOS draws alerts: a dialog's text stays readable. */ var _worklet_3997696956445_init_data = {
    code: "(function dialogGlass_liveTs9(state){const{DIALOG_BACKING}=this.__closure;const{objc:objc,options:options}=state;const Glass=objc.getClass('UIGlassEffect');if(!Glass)return null;const effect=objc.call(Glass,'effectWithStyle:',options.style);const backing=objc.call(objc.getClass('UIColor'),'systemBackgroundColor');if(effect)objc.call(effect,'setTintColor:',objc.call(backing,'colorWithAlphaComponent:',DIALOG_BACKING));return effect;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var dialogGlass = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var dialogGlass = function dialogGlass(state) {
        var objc = state.objc, options = state.options;
        var Glass = objc.getClass('UIGlassEffect');
        if (!Glass) return null;
        var effect = objc.call(Glass, 'effectWithStyle:', options.style);
        var backing = objc.call(objc.getClass('UIColor'), 'systemBackgroundColor');
        if (effect) objc.call(effect, 'setTintColor:', objc.call(backing, 'colorWithAlphaComponent:', DIALOG_BACKING));
        return effect;
    };
    dialogGlass.__closure = {
        DIALOG_BACKING
    };
    dialogGlass.__workletHash = 3997696956445;
    dialogGlass.__initData = _worklet_3997696956445_init_data;
    dialogGlass.__stackDetails = _e;
    return dialogGlass;
}();
var _worklet_11916994321866_init_data = {
    code: "(function cornersFor_liveTs10(state,radius){const key=Math.round(radius*2)/2;if(state.corners.has(key))return state.corners.get(key);const{objc:objc}=state;const Radius=objc.getClass('UICornerRadius');const Configuration=objc.getClass('UICornerConfiguration');const fixed=Radius?objc.call(Radius,'fixedRadius:',key):null;const corners=Configuration&&fixed?objc.call(Configuration,'configurationWithUniformRadius:',fixed):null;state.corners.set(key,corners);return corners;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var cornersFor = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cornersFor = function cornersFor(state, radius) {
        var key = Math.round(radius * 2) / 2;
        if (state.corners.has(key)) return state.corners.get(key);
        var objc = state.objc;
        var Radius = objc.getClass('UICornerRadius');
        var Configuration = objc.getClass('UICornerConfiguration');
        var fixed = Radius ? objc.call(Radius, 'fixedRadius:', key) : null;
        var corners = Configuration && fixed ? objc.call(Configuration, 'configurationWithUniformRadius:', fixed) : null;
        state.corners.set(key, corners);
        return corners;
    };
    cornersFor.__closure = {};
    cornersFor.__workletHash = 11916994321866;
    cornersFor.__initData = _worklet_11916994321866_init_data;
    cornersFor.__stackDetails = _e;
    return cornersFor;
}();
/** The glass view this plugin put directly inside a view, if any. */ var _worklet_13228631233549_init_data = {
    code: "(function glassOf_liveTs11(objc,view){const{GLASS_TAG,hashOf}=this.__closure;const found=objc.call(view,'viewWithTag:',GLASS_TAG);if(!found)return null;const parent=objc.call(found,'superview');return parent&&hashOf(objc,parent)===hashOf(objc,view)?found:null;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var glassOf = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var glassOf = function glassOf(objc, view) {
        var found = objc.call(view, 'viewWithTag:', GLASS_TAG);
        if (!found) return null;
        var parent = objc.call(found, 'superview');
        return parent && hashOf(objc, parent) === hashOf(objc, view) ? found : null;
    };
    glassOf.__closure = {
        GLASS_TAG,
        hashOf
    };
    glassOf.__workletHash = 13228631233549;
    glassOf.__initData = _worklet_13228631233549_init_data;
    glassOf.__stackDetails = _e;
    return glassOf;
}();
/** Whether a wide, square-cornered view wraps the message box, which keeps its glass. */ var _worklet_4215254742037_init_data = {
    code: "(function wrapsChatInput_liveTs12(objc,view){const{CHAT_INPUT,listOf}=this.__closure;const stack=[{view:view,depth:0}];for(let visited=0;stack.length&&visited<60;visited++){const next=stack.pop();if(objc.className(next.view)===CHAT_INPUT)return true;if(next.depth>=5)continue;for(const child of listOf(objc,objc.call(next.view,'subviews')))stack.push({view:child,depth:next.depth+1});}return false;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var wrapsChatInput = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var wrapsChatInput = function wrapsChatInput(objc, view) {
        var stack = [
            {
                view,
                depth: 0
            }
        ];
        for(var visited = 0; stack.length && visited < 60; visited++){
            var next = stack.pop();
            if (objc.className(next.view) === CHAT_INPUT) return true;
            if (next.depth >= 5) continue;
            for (var child of listOf(objc, objc.call(next.view, 'subviews')))stack.push({
                view: child,
                depth: next.depth + 1
            });
        }
        return false;
    };
    wrapsChatInput.__closure = {
        CHAT_INPUT,
        listOf
    };
    wrapsChatInput.__workletHash = 4215254742037;
    wrapsChatInput.__initData = _worklet_4215254742037_init_data;
    wrapsChatInput.__stackDetails = _e;
    return wrapsChatInput;
}();
var _worklet_1220983118271_init_data = {
    code: "(function removeGlass_liveTs13(state,view,glass){const{hashOf}=this.__closure;const{objc:objc}=state;if(glass)objc.call(glass,'removeFromSuperview');state.glassed.delete(hashOf(objc,view));if(objc.respondsTo(view,'invalidateLayer'))objc.call(view,'invalidateLayer');})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var removeGlass = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var removeGlass = function removeGlass(state, view, glass) {
        var objc = state.objc;
        if (glass) objc.call(glass, 'removeFromSuperview');
        state.glassed.delete(hashOf(objc, view));
        // The glass had replaced the view's own fill; React Native paints it again.
        if (objc.respondsTo(view, 'invalidateLayer')) objc.call(view, 'invalidateLayer');
    };
    removeGlass.__closure = {
        hashOf
    };
    removeGlass.__workletHash = 1220983118271;
    removeGlass.__initData = _worklet_1220983118271_init_data;
    removeGlass.__stackDetails = _e;
    return removeGlass;
}();
/** Bottom sheets and menus: the screen's width, taller than any control, with rounded top corners. */ var SHEET = {
    minWidth: 380,
    minHeight: 150,
    minRadius: 10
};
/** The dimming behind sheets covers the whole screen. */ var BACKDROP_MIN_HEIGHT = 800;
var _worklet_5974490001943_init_data = {
    code: "(function isSheet_liveTs14(width,height,radius){const{SHEET}=this.__closure;return width>=SHEET.minWidth&&height>=SHEET.minHeight&&radius>=SHEET.minRadius;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var isSheet = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var isSheet = function isSheet(width, height, radius) {
        return width >= SHEET.minWidth && height >= SHEET.minHeight && radius >= SHEET.minRadius;
    };
    isSheet.__closure = {
        SHEET
    };
    isSheet.__workletHash = 5974490001943;
    isSheet.__initData = _worklet_5974490001943_init_data;
    isSheet.__stackDetails = _e;
    return isSheet;
}();
/** A barely-there copy of a fill, which keeps telling a selection highlight apart from one that lost its fill. */ var _worklet_16313214642644_init_data = {
    code: "(function faintTrace_liveTs15(objc,fill){const color=objc.call(objc.getClass('UIColor'),'colorWithCGColor:',fill);return objc.call(objc.call(color,'colorWithAlphaComponent:',0.01),'CGColor');})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var faintTrace = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var faintTrace = function faintTrace(objc, fill) {
        var color = objc.call(objc.getClass('UIColor'), 'colorWithCGColor:', fill);
        return objc.call(objc.call(color, 'colorWithAlphaComponent:', 0.01), 'CGColor');
    };
    faintTrace.__closure = {};
    faintTrace.__workletHash = 16313214642644;
    faintTrace.__initData = _worklet_16313214642644_init_data;
    faintTrace.__stackDetails = _e;
    return faintTrace;
}();
/** The alpha of a layer's fill, 0 when it has none. */ var _worklet_10210579219338_init_data = {
    code: "(function fillAlpha_liveTs16(objc,fill){if(!fill)return 0;return Number(objc.call(objc.call(objc.getClass('CIColor'),'colorWithCGColor:',fill),'alpha'));})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var fillAlpha = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var fillAlpha = function fillAlpha(objc, fill) {
        if (!fill) return 0;
        return Number(objc.call(objc.call(objc.getClass('CIColor'), 'colorWithCGColor:', fill), 'alpha'));
    };
    fillAlpha.__closure = {};
    fillAlpha.__workletHash = 10210579219338;
    fillAlpha.__initData = _worklet_10210579219338_init_data;
    fillAlpha.__stackDetails = _e;
    return fillAlpha;
}();
/** How dark the dimming behind a sheet ends up: Discord's is close to opaque, which hides the glass. */ var BACKDROP_ALPHA = 0.3;
/**
 * Lightens the dimming layer behind sheets: a filled view as big as the screen inside the full-window overlay that
 * sheets are shown in. Its fill becomes a light black; the fade Discord animates on its opacity still plays.
 */ var _worklet_17401978659232_init_data = {
    code: "(function lightenBackdropView_liveTs17(state,view,width,height){const{SHEET,BACKDROP_MIN_HEIGHT,sizeOf,fillAlpha,BACKDROP_ALPHA}=this.__closure;const{objc:objc}=state;if(width<SHEET.minWidth||height<BACKDROP_MIN_HEIGHT)return false;const screen=objc.call(objc.getClass('UIScreen'),'mainScreen');if(height<sizeOf(objc.call(screen,'bounds')).height-1)return false;const layer=objc.call(view,'layer');const alpha=fillAlpha(objc,objc.call(layer,'backgroundColor'));if(alpha<0.05||Math.abs(alpha-BACKDROP_ALPHA)<0.01)return alpha>0;let node=objc.call(view,'superview');for(let depth=0;node&&depth<6;depth++){if(objc.className(node)==='RNSFullWindowOverlayContainer'){objc.call(layer,'setBackgroundColor:',objc.call(objc.call(objc.getClass('UIColor'),'colorWithWhite:alpha:',0,BACKDROP_ALPHA),'CGColor'));state.backdrops+=1;return true;}node=objc.call(node,'superview');}return false;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var lightenBackdropView = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var lightenBackdropView = function lightenBackdropView(state, view, width, height) {
        var objc = state.objc;
        if (width < SHEET.minWidth || height < BACKDROP_MIN_HEIGHT) return false;
        // Exactly the screen's height: the sheet's own fill is a little shorter, and must stay glass.
        var screen = objc.call(objc.getClass('UIScreen'), 'mainScreen');
        if (height < sizeOf(objc.call(screen, 'bounds')).height - 1) return false;
        var layer = objc.call(view, 'layer');
        var alpha = fillAlpha(objc, objc.call(layer, 'backgroundColor'));
        // A backdrop Discord has faded out (or one already lightened) stays as it is; painting a cleared one leaves a dim
        // layer over the whole app.
        if (alpha < 0.05 || Math.abs(alpha - BACKDROP_ALPHA) < 0.01) return alpha > 0;
        var node = objc.call(view, 'superview');
        for(var depth = 0; node && depth < 6; depth++){
            if (objc.className(node) === 'RNSFullWindowOverlayContainer') {
                objc.call(layer, 'setBackgroundColor:', objc.call(objc.call(objc.getClass('UIColor'), 'colorWithWhite:alpha:', 0, BACKDROP_ALPHA), 'CGColor'));
                state.backdrops += 1;
                return true;
            }
            node = objc.call(node, 'superview');
        }
        return false;
    };
    lightenBackdropView.__closure = {
        SHEET,
        BACKDROP_MIN_HEIGHT,
        sizeOf,
        fillAlpha,
        BACKDROP_ALPHA
    };
    lightenBackdropView.__workletHash = 17401978659232;
    lightenBackdropView.__initData = _worklet_17401978659232_init_data;
    lightenBackdropView.__stackDetails = _e;
    return lightenBackdropView;
}();
/**
 * Lightens the dimming next to a sheet that just got glass: the screen-sized filled views in the same full-window
 * overlay, a few levels down. Discord animates the dimming in, so it isn't filled yet when React Native mounts it.
 */ var _worklet_5179634675247_init_data = {
    code: "(function lightenNearbyBackdrops_liveTs18(state,sheet){const{listOf,sizeOf,SHEET,BACKDROP_MIN_HEIGHT,lightenBackdropView}=this.__closure;const{objc:objc}=state;let overlay=objc.call(sheet,'superview');for(let depth=0;overlay&&depth<8&&objc.className(overlay)!=='RNSFullWindowOverlayContainer';depth++){overlay=objc.call(overlay,'superview');}if(!overlay||objc.className(overlay)!=='RNSFullWindowOverlayContainer')return;const queue=[{view:overlay,depth:0}];while(queue.length){const{view:view,depth:depth}=queue.shift();for(const child of listOf(objc,objc.call(view,'subviews'))){const{width:width,height:height}=sizeOf(objc.call(child,'bounds'));if(width>=SHEET.minWidth&&height>=BACKDROP_MIN_HEIGHT){lightenBackdropView(state,child,width,height);if(depth<3)queue.push({view:child,depth:depth+1});}}}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var lightenNearbyBackdrops = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var lightenNearbyBackdrops = function lightenNearbyBackdrops(state, sheet) {
        var objc = state.objc;
        var overlay = objc.call(sheet, 'superview');
        for(var depth = 0; overlay && depth < 8 && objc.className(overlay) !== 'RNSFullWindowOverlayContainer'; depth++){
            overlay = objc.call(overlay, 'superview');
        }
        if (!overlay || objc.className(overlay) !== 'RNSFullWindowOverlayContainer') return;
        var queue = [
            {
                view: overlay,
                depth: 0
            }
        ];
        while(queue.length){
            var _queue_shift = queue.shift(), view = _queue_shift.view, depth1 = _queue_shift.depth;
            for (var child of listOf(objc, objc.call(view, 'subviews'))){
                var _sizeOf = sizeOf(objc.call(child, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
                if (width >= SHEET.minWidth && height >= BACKDROP_MIN_HEIGHT) {
                    lightenBackdropView(state, child, width, height);
                    if (depth1 < 3) queue.push({
                        view: child,
                        depth: depth1 + 1
                    });
                }
            }
        }
    };
    lightenNearbyBackdrops.__closure = {
        listOf,
        sizeOf,
        SHEET,
        BACKDROP_MIN_HEIGHT,
        lightenBackdropView
    };
    lightenNearbyBackdrops.__workletHash = 5179634675247;
    lightenNearbyBackdrops.__initData = _worklet_5179634675247_init_data;
    lightenNearbyBackdrops.__stackDetails = _e;
    return lightenNearbyBackdrops;
}();
/**
 * A bottom sheet paints its fill on a square view that a rounded parent of the same size clips. That fill becomes
 * plain glass, rounded like the parent, so the sheet shows what's behind it.
 */ var _worklet_16996921062678_init_data = {
    code: "(function styleClippedSheet_liveTs19(state,view){const{sizeOf,SHEET,lightenBackdropView,hashOf,glassOf,fillAlpha,removeGlass,plainGlass,GLASS_TAG,FLEXIBLE_SIZE,faintTrace,lightenNearbyBackdrops}=this.__closure;const{objc:objc}=state;const{width:width,height:height}=sizeOf(objc.call(view,'bounds'));if(width<SHEET.minWidth||height<SHEET.minHeight)return false;if(lightenBackdropView(state,view,width,height))return true;const layer=objc.call(view,'layer');const hash=hashOf(objc,view);let glass=glassOf(objc,view);const fill=objc.call(layer,'backgroundColor');if(state.sheets.has(hash)){if(fillAlpha(objc,fill)<0.005){if(glass)removeGlass(state,view,glass);state.sheets.delete(hash);return true;}}else{var _objc$call;if(fillAlpha(objc,fill)<0.05)return false;const parent=objc.call(view,'superview');if(!parent)return false;const parentRadius=Number((_objc$call=objc.call(parent,'valueForKeyPath:','layer.cornerRadius'))!==null&&_objc$call!==void 0?_objc$call:0);const{width:parentWidth,height:parentHeight}=sizeOf(objc.call(parent,'bounds'));if(parentRadius<SHEET.minRadius||Math.abs(parentWidth-width)>1||parentHeight<SHEET.minHeight)return false;const effect=plainGlass(state);if(!effect)return false;glass=objc.create('UIVisualEffectView','initWithEffect:',[effect]);objc.call(glass,'setTag:',GLASS_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setAutoresizingMask:',FLEXIBLE_SIZE);objc.call(view,'insertSubview:atIndex:',glass,0);state.sheets.add(hash);state.styled+=1;}if(glass){objc.call(glass,'setFrame:',objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}}));objc.call(view,'sendSubviewToBack:',glass);}objc.call(layer,'setBackgroundColor:',faintTrace(objc,fill));lightenNearbyBackdrops(state,view);return true;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var styleClippedSheet = function() {
    var _e = [
        new global.Error(),
        -13,
        -27
    ];
    var styleClippedSheet = function styleClippedSheet(state, view) {
        var objc = state.objc;
        var _sizeOf = sizeOf(objc.call(view, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
        if (width < SHEET.minWidth || height < SHEET.minHeight) return false;
        if (lightenBackdropView(state, view, width, height)) return true;
        var layer = objc.call(view, 'layer');
        var hash = hashOf(objc, view);
        var glass = glassOf(objc, view);
        var fill = objc.call(layer, 'backgroundColor');
        if (state.sheets.has(hash)) {
            // The fill is left as a faint trace, so a repaint shows: none or clear means Discord emptied the view (the call
            // screen shrinking to its floating window does), and the glass goes with it.
            if (fillAlpha(objc, fill) < 0.005) {
                if (glass) removeGlass(state, view, glass);
                state.sheets.delete(hash);
                return true;
            }
        } else {
            if (fillAlpha(objc, fill) < 0.05) return false;
            var parent = objc.call(view, 'superview');
            if (!parent) return false;
            var parentRadius = Number(objc.call(parent, 'valueForKeyPath:', 'layer.cornerRadius') ?? 0);
            var _sizeOf1 = sizeOf(objc.call(parent, 'bounds')), parentWidth = _sizeOf1.width, parentHeight = _sizeOf1.height;
            // The parent may be taller (a sheet that scrolls) or shorter (a docked panel's frame); same width is what counts.
            if (parentRadius < SHEET.minRadius || Math.abs(parentWidth - width) > 1 || parentHeight < SHEET.minHeight) return false;
            var effect = plainGlass(state);
            if (!effect) return false;
            glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                effect
            ]);
            objc.call(glass, 'setTag:', GLASS_TAG);
            objc.call(glass, 'setUserInteractionEnabled:', false);
            objc.call(glass, 'setAutoresizingMask:', FLEXIBLE_SIZE);
            objc.call(view, 'insertSubview:atIndex:', glass, 0);
            state.sheets.add(hash);
            state.styled += 1;
        }
        if (glass) {
            objc.call(glass, 'setFrame:', objc.struct('CGRect', {
                origin: {
                    x: 0,
                    y: 0
                },
                size: {
                    width,
                    height
                }
            }));
            objc.call(view, 'sendSubviewToBack:', glass);
        }
        objc.call(layer, 'setBackgroundColor:', faintTrace(objc, fill));
        lightenNearbyBackdrops(state, view);
        return true;
    };
    styleClippedSheet.__closure = {
        sizeOf,
        SHEET,
        lightenBackdropView,
        hashOf,
        glassOf,
        fillAlpha,
        removeGlass,
        plainGlass,
        GLASS_TAG,
        FLEXIBLE_SIZE,
        faintTrace,
        lightenNearbyBackdrops
    };
    styleClippedSheet.__workletHash = 16996921062678;
    styleClippedSheet.__initData = _worklet_16996921062678_init_data;
    styleClippedSheet.__stackDetails = _e;
    return styleClippedSheet;
}();
/** Discord's own blur, a React Native view holding a custom-intensity blur (the voice panel, bars and menus). */ var DCD_BLUR = 'DCDVisualEffectViewComponentView';
/**
 * Swaps Discord's custom-intensity blur for plain glass: the blur hides and glass fills the view instead. Discord
 * drives that blur's strength with an animator, so changing its effect in place doesn't hold.
 */ /** Taller Discord blurs than this cover the screen rather than a panel. */ var BLUR_MAX_HEIGHT = 300;
var _worklet_12557649514841_init_data = {
    code: "(function styleDiscordBlur_liveTs20(state,view){const{sizeOf,glassOf,BLUR_MAX_HEIGHT,listOf,hashOf,GLASS_TAG,inDialog,dialogGlass,plainGlass,FLEXIBLE_SIZE}=this.__closure;var _objc$call;if(!state.options.blur)return;const{objc:objc}=state;const{width:width,height:height}=sizeOf(objc.call(view,'bounds'));let glass=glassOf(objc,view);if(height>BLUR_MAX_HEIGHT){if(glass)objc.call(glass,'removeFromSuperview');for(const child of listOf(objc,objc.call(view,'subviews'))){const hash=hashOf(objc,child);if(state.hiddenBlurs.has(hash)){objc.call(child,'setHidden:',false);state.hiddenBlurs.delete(hash);}}return;}for(const child of listOf(objc,objc.call(view,'subviews'))){var _objc$className;if(Number(objc.call(child,'tag'))!==GLASS_TAG&&((_objc$className=objc.className(child))!==null&&_objc$className!==void 0?_objc$className:'').includes('VisualEffect')){if(!Boolean(objc.call(child,'isHidden')))state.hiddenBlurs.add(hashOf(objc,child));objc.call(child,'setHidden:',true);}}if(!glass){const dialog=height>=100&&inDialog(objc,view);const effect=dialog?dialogGlass(state):plainGlass(state);if(!effect)return;glass=objc.create('UIVisualEffectView','initWithEffect:',[effect]);objc.call(glass,'setTag:',GLASS_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setAutoresizingMask:',FLEXIBLE_SIZE);objc.call(view,'insertSubview:atIndex:',glass,0);state.blurs+=1;if(dialog)state.dialogs+=1;}objc.call(glass,'setFrame:',objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}}));const radius=Number((_objc$call=objc.call(view,'valueForKeyPath:','layer.cornerRadius'))!==null&&_objc$call!==void 0?_objc$call:0);const glassLayer=objc.call(glass,'layer');objc.call(glassLayer,'setCornerRadius:',radius);objc.call(glassLayer,'setCornerCurve:','continuous');objc.call(glass,'setClipsToBounds:',radius>0);})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var styleDiscordBlur = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var styleDiscordBlur = function styleDiscordBlur(state, view) {
        if (!state.options.blur) return;
        var objc = state.objc;
        var _sizeOf = sizeOf(objc.call(view, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
        var glass = glassOf(objc, view);
        // A screen-sized blur (behind the call screen, a modal) is one Discord fades in and out by intensity; glass can't
        // follow that fade and stays stuck over the app, so those keep Discord's own blur.
        if (height > BLUR_MAX_HEIGHT) {
            if (glass) objc.call(glass, 'removeFromSuperview');
            // Only a blur this plugin hid comes back. Discord hides its own full-screen blurs when it isn't using them, and
            // showing one of those frosts the whole app.
            for (var child of listOf(objc, objc.call(view, 'subviews'))){
                var hash = hashOf(objc, child);
                if (state.hiddenBlurs.has(hash)) {
                    objc.call(child, 'setHidden:', false);
                    state.hiddenBlurs.delete(hash);
                }
            }
            return;
        }
        for (var child1 of listOf(objc, objc.call(view, 'subviews'))){
            // Only the blur hides; anything React Native mounted inside stays.
            if (Number(objc.call(child1, 'tag')) !== GLASS_TAG && (objc.className(child1) ?? '').includes('VisualEffect')) {
                if (!Boolean(objc.call(child1, 'isHidden'))) state.hiddenBlurs.add(hashOf(objc, child1));
                objc.call(child1, 'setHidden:', true);
            }
        }
        if (!glass) {
            var dialog = height >= 100 && inDialog(objc, view);
            var effect = dialog ? dialogGlass(state) : plainGlass(state);
            if (!effect) return;
            glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                effect
            ]);
            objc.call(glass, 'setTag:', GLASS_TAG);
            objc.call(glass, 'setUserInteractionEnabled:', false);
            objc.call(glass, 'setAutoresizingMask:', FLEXIBLE_SIZE);
            objc.call(view, 'insertSubview:atIndex:', glass, 0);
            state.blurs += 1;
            if (dialog) state.dialogs += 1;
        }
        objc.call(glass, 'setFrame:', objc.struct('CGRect', {
            origin: {
                x: 0,
                y: 0
            },
            size: {
                width,
                height
            }
        }));
        var radius = Number(objc.call(view, 'valueForKeyPath:', 'layer.cornerRadius') ?? 0);
        var glassLayer = objc.call(glass, 'layer');
        objc.call(glassLayer, 'setCornerRadius:', radius);
        objc.call(glassLayer, 'setCornerCurve:', 'continuous');
        objc.call(glass, 'setClipsToBounds:', radius > 0);
    };
    styleDiscordBlur.__closure = {
        sizeOf,
        glassOf,
        BLUR_MAX_HEIGHT,
        listOf,
        hashOf,
        GLASS_TAG,
        inDialog,
        dialogGlass,
        plainGlass,
        FLEXIBLE_SIZE
    };
    styleDiscordBlur.__workletHash = 12557649514841;
    styleDiscordBlur.__initData = _worklet_12557649514841_init_data;
    styleDiscordBlur.__stackDetails = _e;
    return styleDiscordBlur;
}();
/** Gives one React Native view glass, takes it away, or leaves it, after React Native has finished updating it. */ var _worklet_8539677153891_init_data = {
    code: "(function styleView_liveTs21(state,view){const{hashOf,DCD_BLUR,styleDiscordBlur,MIN_RADIUS,styleClippedSheet,sizeOf,glassOf,removeGlass,faintTrace,isRowHighlight,isPanel,isSheet,ROW_ROUNDING,wrapsChatInput,appleShape,inDialog,dialogGlass,tintedGlass,HIGHLIGHT_TINT,FILL_TINT,plainGlass,GLASS_TAG,FLEXIBLE_SIZE,cornersFor,fillAlpha,note}=this.__closure;if(state.busy||!state.options.controls)return;state.busy=true;try{var _objc$call;const{objc:objc}=state;const radius=Number((_objc$call=objc.call(view,'valueForKeyPath:','layer.cornerRadius'))!==null&&_objc$call!==void 0?_objc$call:0);const had=state.glassed.has(hashOf(objc,view));if(objc.className(view)===DCD_BLUR){styleDiscordBlur(state,view);return;}if(radius<MIN_RADIUS&&!had){if(state.options.sheets)styleClippedSheet(state,view);return;}const layer=objc.call(view,'layer');if(!layer)return;const{width:width,height:height}=sizeOf(objc.call(view,'bounds'));const fill=objc.call(layer,'backgroundColor');let glass=had?glassOf(objc,view):null;const hash=hashOf(objc,view);if(state.rows.has(hash)){const alpha=fill?Number(objc.call(objc.call(objc.getClass('CIColor'),'colorWithCGColor:',fill),'alpha')):0;if(!fill||alpha<0.005){removeGlass(state,view,glass);state.rows.delete(hash);}else{objc.call(layer,'setBackgroundColor:',faintTrace(objc,fill));}return;}const highlight=Boolean(fill)&&!had&&(isRowHighlight(width,height,radius)||isPanel(width,height,radius));const sheet=Boolean(state.options.sheets)&&(Boolean(fill)||had)&&isSheet(width,height,radius);const rowLike=width>=height*2&&radius<height*ROW_ROUNDING;const label=rowLike?objc.call(view,'accessibilityLabel'):null;const search=typeof label==='string'&&label.toLowerCase().includes('search');const keep=rowLike&&!search&&wrapsChatInput(objc,view);const shape=sheet?radius:appleShape(width,height,radius,{filled:Boolean(fill)||Boolean(glass),search:search,keep:keep});if(shape===undefined){if(had)removeGlass(state,view,glass);return;}if(!glass){const dialog=!highlight&&!sheet&&height>=100&&inDialog(objc,view);const effect=dialog?dialogGlass(state):fill&&!sheet?tintedGlass(state,fill,highlight?HIGHLIGHT_TINT:FILL_TINT):plainGlass(state);if(dialog)state.dialogs+=1;if(!effect)return;glass=objc.create('UIVisualEffectView','initWithEffect:',[effect]);objc.call(glass,'setTag:',GLASS_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setAutoresizingMask:',FLEXIBLE_SIZE);objc.call(glass,'setClipsToBounds:',true);objc.call(view,'insertSubview:atIndex:',glass,0);state.glassed.add(hashOf(objc,view));state.styled+=1;}else{objc.call(view,'sendSubviewToBack:',glass);}objc.call(glass,'setFrame:',objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}}));const glassLayer=objc.call(glass,'layer');objc.call(glassLayer,'setCornerRadius:',shape);objc.call(glassLayer,'setCornerCurve:','continuous');if(highlight){objc.call(glassLayer,'setBorderWidth:',0.75);objc.call(glassLayer,'setBorderColor:',objc.call(objc.call(objc.getClass('UIColor'),'colorWithWhite:alpha:',1,0.18),'CGColor'));}const corners=cornersFor(state,shape);if(corners&&objc.respondsTo(glass,'setCornerConfiguration:'))objc.call(glass,'setCornerConfiguration:',corners);if(fill&&fillAlpha(objc,fill)>=0.005){objc.call(layer,'setBackgroundColor:',faintTrace(objc,fill));state.rows.add(hash);}else{objc.call(layer,'setBackgroundColor:',null);}objc.call(layer,'setCornerRadius:',shape);}catch(error){note(state,error);}finally{state.busy=false;}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var styleView = function() {
    var _e = [
        new global.Error(),
        -27,
        -27
    ];
    var styleView = function styleView(state, view) {
        if (state.busy || !state.options.controls) return;
        state.busy = true;
        try {
            var objc = state.objc;
            // Read through key paths, which return plain numbers: most views stop here without holding a native handle.
            var radius = Number(objc.call(view, 'valueForKeyPath:', 'layer.cornerRadius') ?? 0);
            var had = state.glassed.has(hashOf(objc, view));
            if (objc.className(view) === DCD_BLUR) {
                styleDiscordBlur(state, view);
                return;
            }
            if (radius < MIN_RADIUS && !had) {
                if (state.options.sheets) styleClippedSheet(state, view);
                return;
            }
            var layer = objc.call(view, 'layer');
            if (!layer) return;
            var _sizeOf = sizeOf(objc.call(view, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
            var fill = objc.call(layer, 'backgroundColor');
            var glass = had ? glassOf(objc, view) : null;
            var hash = hashOf(objc, view);
            // A selection highlight that lost its fill (the selection moved on) loses its glass too.
            if (state.rows.has(hash)) {
                // A clear fill is no fill: the selection moved on.
                var alpha = fill ? Number(objc.call(objc.call(objc.getClass('CIColor'), 'colorWithCGColor:', fill), 'alpha')) : 0;
                if (!fill || alpha < 0.005) {
                    removeGlass(state, view, glass);
                    state.rows.delete(hash);
                } else {
                    // React Native repainted its fill (the chat bar and You bar do on every update): it goes back to a trace,
                    // or the solid fill would show under the glass.
                    objc.call(layer, 'setBackgroundColor:', faintTrace(objc, fill));
                }
                return;
            }
            // Selection highlights and the You bar take only a hint of Discord's grey, and a bright rim, so they read as glass.
            var highlight = Boolean(fill) && !had && (isRowHighlight(width, height, radius) || isPanel(width, height, radius));
            // A bottom sheet's background: as wide as the screen, tall, filled and rounded at the top.
            var sheet = Boolean(state.options.sheets) && (Boolean(fill) || had) && isSheet(width, height, radius);
            var rowLike = width >= height * 2 && radius < height * ROW_ROUNDING;
            var label = rowLike ? objc.call(view, 'accessibilityLabel') : null;
            var search = typeof label === 'string' && label.toLowerCase().includes('search');
            var keep = rowLike && !search && wrapsChatInput(objc, view);
            var shape = sheet ? radius : appleShape(width, height, radius, {
                filled: Boolean(fill) || Boolean(glass),
                search,
                keep
            });
            if (shape === undefined) {
                if (had) removeGlass(state, view, glass);
                return;
            }
            if (!glass) {
                var dialog = !highlight && !sheet && height >= 100 && inDialog(objc, view);
                var effect = dialog ? dialogGlass(state) : fill && !sheet ? tintedGlass(state, fill, highlight ? HIGHLIGHT_TINT : FILL_TINT) : plainGlass(state);
                if (dialog) state.dialogs += 1;
                if (!effect) return;
                glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                    effect
                ]);
                objc.call(glass, 'setTag:', GLASS_TAG);
                objc.call(glass, 'setUserInteractionEnabled:', false);
                objc.call(glass, 'setAutoresizingMask:', FLEXIBLE_SIZE);
                objc.call(glass, 'setClipsToBounds:', true);
                objc.call(view, 'insertSubview:atIndex:', glass, 0);
                state.glassed.add(hashOf(objc, view));
                state.styled += 1;
            } else {
                // React Native may have mounted children below it since.
                objc.call(view, 'sendSubviewToBack:', glass);
            }
            objc.call(glass, 'setFrame:', objc.struct('CGRect', {
                origin: {
                    x: 0,
                    y: 0
                },
                size: {
                    width,
                    height
                }
            }));
            var glassLayer = objc.call(glass, 'layer');
            objc.call(glassLayer, 'setCornerRadius:', shape);
            objc.call(glassLayer, 'setCornerCurve:', 'continuous');
            // A thin bright rim, like the edge of iOS 26's selection glass.
            if (highlight) {
                objc.call(glassLayer, 'setBorderWidth:', 0.75);
                objc.call(glassLayer, 'setBorderColor:', objc.call(objc.call(objc.getClass('UIColor'), 'colorWithWhite:alpha:', 1, 0.18), 'CGColor'));
            }
            var corners = cornersFor(state, shape);
            if (corners && objc.respondsTo(glass, 'setCornerConfiguration:')) objc.call(glass, 'setCornerConfiguration:', corners);
            // The glass replaces the fill React Native painted, and the view takes the glass's rounding. A selection
            // highlight keeps a trace of its fill, so it can tell when React Native takes the fill away again.
            // Every glassed view keeps a trace now: when Discord empties a view (the call screen turning into its floating
            // window), its glass goes too instead of staying over the app.
            if (fill && fillAlpha(objc, fill) >= 0.005) {
                objc.call(layer, 'setBackgroundColor:', faintTrace(objc, fill));
                state.rows.add(hash);
            } else {
                objc.call(layer, 'setBackgroundColor:', null);
            }
            objc.call(layer, 'setCornerRadius:', shape);
        } catch (error) {
            note(state, error);
        } finally{
            state.busy = false;
        }
    };
    styleView.__closure = {
        hashOf,
        DCD_BLUR,
        styleDiscordBlur,
        MIN_RADIUS,
        styleClippedSheet,
        sizeOf,
        glassOf,
        removeGlass,
        faintTrace,
        isRowHighlight,
        isPanel,
        isSheet,
        ROW_ROUNDING,
        wrapsChatInput,
        appleShape,
        inDialog,
        dialogGlass,
        tintedGlass,
        HIGHLIGHT_TINT,
        FILL_TINT,
        plainGlass,
        GLASS_TAG,
        FLEXIBLE_SIZE,
        cornersFor,
        fillAlpha,
        note
    };
    styleView.__workletHash = 8539677153891;
    styleView.__initData = _worklet_8539677153891_init_data;
    styleView.__stackDetails = _e;
    return styleView;
}();
/** Turns a blur into glass once it is on screen, unless it hides a spoiler or sensitive media. */ var _worklet_13472553579176_init_data = {
    code: "(function convertBlur_liveTs22(state,view){const{GLASS_TAG,PROTECTED,plainGlass,note}=this.__closure;if(!state.options.blur)return;try{var _objc$className,_objc$className2;const{objc:objc}=state;if(Number(objc.call(view,'tag'))===GLASS_TAG||!objc.call(view,'window'))return;const effect=objc.call(view,'effect');if(!effect||!((_objc$className=objc.className(effect))!==null&&_objc$className!==void 0?_objc$className:'').includes('Blur'))return;const parent=objc.call(view,'superview');const parentName=(parent?(_objc$className2=objc.className(parent))!==null&&_objc$className2!==void 0?_objc$className2:'':'').toLowerCase();if(PROTECTED.some(function(word){return parentName.includes(word);}))return;const glass=plainGlass(state);if(glass){objc.call(view,'setEffect:',glass);state.blurs+=1;}}catch(error){note(state,error);}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var convertBlur = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var convertBlur = function convertBlur(state, view) {
        if (!state.options.blur) return;
        try {
            var objc = state.objc;
            if (Number(objc.call(view, 'tag')) === GLASS_TAG || !objc.call(view, 'window')) return;
            var effect = objc.call(view, 'effect');
            if (!effect || !(objc.className(effect) ?? '').includes('Blur')) return;
            var parent = objc.call(view, 'superview');
            var parentName = (parent ? objc.className(parent) ?? '' : '').toLowerCase();
            if (PROTECTED.some((word)=>parentName.includes(word))) return;
            var glass = plainGlass(state);
            if (glass) {
                objc.call(view, 'setEffect:', glass);
                state.blurs += 1;
            }
        } catch (error) {
            note(state, error);
        }
    };
    convertBlur.__closure = {
        GLASS_TAG,
        PROTECTED,
        plainGlass,
        note
    };
    convertBlur.__workletHash = 13472553579176;
    convertBlur.__initData = _worklet_13472553579176_init_data;
    convertBlur.__stackDetails = _e;
    return convertBlur;
}();
/**
 * Profile cards are big rounded gradients (`RNLinearGradient`). Glass blurs what is behind it, so over an opaque
 * gradient it would only show the gradient: the gradient goes clear and the glass takes its first colour as a tint.
 */ var CARD_GRADIENT = {
    minWidth: 280,
    minHeight: 280,
    minRadius: 16
};
var _worklet_15390921623770_init_data = {
    code: "(function styleGradient_liveTs23(state,view){const{CARD_GRADIENT,sizeOf,glassOf,listOf,tintedGlass,FILL_TINT,plainGlass,GLASS_TAG,FLEXIBLE_SIZE,cornersFor,note}=this.__closure;if(state.busy||!state.options.controls)return;state.busy=true;try{var _objc$call;const{objc:objc}=state;const radius=Number((_objc$call=objc.call(view,'valueForKeyPath:','layer.cornerRadius'))!==null&&_objc$call!==void 0?_objc$call:0);if(radius<CARD_GRADIENT.minRadius)return;const{width:width,height:height}=sizeOf(objc.call(view,'bounds'));if(width<CARD_GRADIENT.minWidth||height<CARD_GRADIENT.minHeight)return;let glass=glassOf(objc,view);const layer=objc.call(view,'layer');const colors=objc.respondsTo(layer,'colors')?listOf(objc,objc.call(layer,'colors')):[];if(!glass){const effect=colors[0]?tintedGlass(state,colors[0],FILL_TINT):plainGlass(state);if(!effect)return;glass=objc.create('UIVisualEffectView','initWithEffect:',[effect]);objc.call(glass,'setTag:',GLASS_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setAutoresizingMask:',FLEXIBLE_SIZE);objc.call(glass,'setClipsToBounds:',true);objc.call(view,'insertSubview:atIndex:',glass,0);state.styled+=1;}else if(colors.length&&glass){}if(colors.length)objc.call(layer,'setColors:',null);objc.call(glass,'setFrame:',objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}}));const glassLayer=objc.call(glass,'layer');objc.call(glassLayer,'setCornerRadius:',radius);objc.call(glassLayer,'setCornerCurve:','continuous');const corners=cornersFor(state,radius);if(corners&&objc.respondsTo(glass,'setCornerConfiguration:'))objc.call(glass,'setCornerConfiguration:',corners);}catch(error){note(state,error);}finally{state.busy=false;}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var styleGradient = function() {
    var _e = [
        new global.Error(),
        -12,
        -27
    ];
    var styleGradient = function styleGradient(state, view) {
        if (state.busy || !state.options.controls) return;
        state.busy = true;
        try {
            var objc = state.objc;
            var radius = Number(objc.call(view, 'valueForKeyPath:', 'layer.cornerRadius') ?? 0);
            if (radius < CARD_GRADIENT.minRadius) return;
            var _sizeOf = sizeOf(objc.call(view, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
            if (width < CARD_GRADIENT.minWidth || height < CARD_GRADIENT.minHeight) return;
            var glass = glassOf(objc, view);
            var layer = objc.call(view, 'layer');
            var colors = objc.respondsTo(layer, 'colors') ? listOf(objc, objc.call(layer, 'colors')) : [];
            if (!glass) {
                var effect = colors[0] ? tintedGlass(state, colors[0], FILL_TINT) : plainGlass(state);
                if (!effect) return;
                glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                    effect
                ]);
                objc.call(glass, 'setTag:', GLASS_TAG);
                objc.call(glass, 'setUserInteractionEnabled:', false);
                objc.call(glass, 'setAutoresizingMask:', FLEXIBLE_SIZE);
                objc.call(glass, 'setClipsToBounds:', true);
                objc.call(view, 'insertSubview:atIndex:', glass, 0);
                state.styled += 1;
            } else if (colors.length && glass) {
            // React Native drew the gradient again; the glass keeps its tint.
            }
            // The gradient goes clear, so the glass shows what is behind the card.
            if (colors.length) objc.call(layer, 'setColors:', null);
            objc.call(glass, 'setFrame:', objc.struct('CGRect', {
                origin: {
                    x: 0,
                    y: 0
                },
                size: {
                    width,
                    height
                }
            }));
            var glassLayer = objc.call(glass, 'layer');
            objc.call(glassLayer, 'setCornerRadius:', radius);
            objc.call(glassLayer, 'setCornerCurve:', 'continuous');
            var corners = cornersFor(state, radius);
            if (corners && objc.respondsTo(glass, 'setCornerConfiguration:')) objc.call(glass, 'setCornerConfiguration:', corners);
        } catch (error) {
            note(state, error);
        } finally{
            state.busy = false;
        }
    };
    styleGradient.__closure = {
        CARD_GRADIENT,
        sizeOf,
        glassOf,
        listOf,
        tintedGlass,
        FILL_TINT,
        plainGlass,
        GLASS_TAG,
        FLEXIBLE_SIZE,
        cornersFor,
        note
    };
    styleGradient.__workletHash = 15390921623770;
    styleGradient.__initData = _worklet_15390921623770_init_data;
    styleGradient.__stackDetails = _e;
    return styleGradient;
}();
/** Discord's native clipping view, which rounds the rail's server icons, folders and its Messages button. */ var CLIP_VIEW = 'DiscordSwift.ClipView';
/** Square clip views in this size range are rail icons; iOS draws app icons and buttons this size as circles. */ var RAIL_ICON = {
    min: 32,
    max: 64
};
/** Turns the rail's rounded-square icons and buttons (Messages, the selected server, folders) into circles. */ /** Whether a clip view shows a picture that fills it: its own layer contents, or an image view as big as it is. */ var _worklet_5743865297661_init_data = {
    code: "(function hasPicture_liveTs24(objc,view,width){const{listOf,GLASS_TAG,sizeOf}=this.__closure;if(objc.call(objc.call(view,'layer'),'contents'))return true;const stack=listOf(objc,objc.call(view,'subviews'));for(let visited=0;stack.length&&visited<12;visited++){var _objc$className;const child=stack.pop();if(Number(objc.call(child,'tag'))===GLASS_TAG)continue;const name=(_objc$className=objc.className(child))!==null&&_objc$className!==void 0?_objc$className:'';if(name.includes('Image')&&sizeOf(objc.call(child,'bounds')).width>=width-4)return true;stack.push(...listOf(objc,objc.call(child,'subviews')));}return false;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var hasPicture = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var hasPicture = function hasPicture(objc, view, width) {
        if (objc.call(objc.call(view, 'layer'), 'contents')) return true;
        var stack = listOf(objc, objc.call(view, 'subviews'));
        for(var visited = 0; stack.length && visited < 12; visited++){
            var child = stack.pop();
            if (Number(objc.call(child, 'tag')) === GLASS_TAG) continue;
            var name = objc.className(child) ?? '';
            if (name.includes('Image') && sizeOf(objc.call(child, 'bounds')).width >= width - 4) return true;
            stack.push(...listOf(objc, objc.call(child, 'subviews')));
        }
        return false;
    };
    hasPicture.__closure = {
        listOf,
        GLASS_TAG,
        sizeOf
    };
    hasPicture.__workletHash = 5743865297661;
    hasPicture.__initData = _worklet_5743865297661_init_data;
    hasPicture.__stackDetails = _e;
    return hasPicture;
}();
var _worklet_14491029294965_init_data = {
    code: "(function roundClip_liveTs25(state,view){const{sizeOf,RAIL_ICON,hasPicture,glassOf,plainGlass,GLASS_TAG,FLEXIBLE_SIZE,note}=this.__closure;const{objc:objc}=state;try{const{width:width,height:height}=sizeOf(objc.call(view,'bounds'));if(Math.abs(width-height)>=2||width<RAIL_ICON.min||width>RAIL_ICON.max)return;const layer=objc.call(view,'layer');const circle=width/2;const picture=hasPicture(objc,view,width);const stuck=glassOf(objc,view);if(picture&&stuck)objc.call(stuck,'removeFromSuperview');if(Math.abs(Number(objc.call(view,'valueForKeyPath:','layer.cornerRadius'))-circle)<0.5)return;objc.call(layer,'setCornerRadius:',circle);objc.call(view,'setClipsToBounds:',true);state.circles+=1;if(picture)return;const parent=objc.call(view,'superview');if(glassOf(objc,view)||parent&&glassOf(objc,parent))return;const effect=plainGlass(state);if(!effect)return;const glass=objc.create('UIVisualEffectView','initWithEffect:',[effect]);objc.call(glass,'setTag:',GLASS_TAG);objc.call(glass,'setUserInteractionEnabled:',false);objc.call(glass,'setAutoresizingMask:',FLEXIBLE_SIZE);objc.call(glass,'setFrame:',objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}}));objc.call(view,'insertSubview:atIndex:',glass,0);}catch(error){note(state,error);}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var roundClip = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var roundClip = function roundClip(state, view) {
        var objc = state.objc;
        try {
            var _sizeOf = sizeOf(objc.call(view, 'bounds')), width = _sizeOf.width, height = _sizeOf.height;
            if (Math.abs(width - height) >= 2 || width < RAIL_ICON.min || width > RAIL_ICON.max) return;
            var layer = objc.call(view, 'layer');
            var circle = width / 2;
            // A picture that fills the circle (an avatar, a server icon) is drawn by the view itself or a full-size child; glass
            // added there sits over it and blurs it, so only icon buttons get glass.
            var picture = hasPicture(objc, view, width);
            var stuck = glassOf(objc, view);
            if (picture && stuck) objc.call(stuck, 'removeFromSuperview');
            if (Math.abs(Number(objc.call(view, 'valueForKeyPath:', 'layer.cornerRadius')) - circle) < 0.5) return;
            objc.call(layer, 'setCornerRadius:', circle);
            objc.call(view, 'setClipsToBounds:', true);
            state.circles += 1;
            if (picture) return;
            // Buttons with only an icon (Messages, Friends) get a glass circle behind it, like the server icons' glass.
            var parent = objc.call(view, 'superview');
            if (glassOf(objc, view) || parent && glassOf(objc, parent)) return;
            var effect = plainGlass(state);
            if (!effect) return;
            var glass = objc.create('UIVisualEffectView', 'initWithEffect:', [
                effect
            ]);
            objc.call(glass, 'setTag:', GLASS_TAG);
            objc.call(glass, 'setUserInteractionEnabled:', false);
            objc.call(glass, 'setAutoresizingMask:', FLEXIBLE_SIZE);
            objc.call(glass, 'setFrame:', objc.struct('CGRect', {
                origin: {
                    x: 0,
                    y: 0
                },
                size: {
                    width,
                    height
                }
            }));
            objc.call(view, 'insertSubview:atIndex:', glass, 0);
        } catch (error) {
            note(state, error);
        }
    };
    roundClip.__closure = {
        sizeOf,
        RAIL_ICON,
        hasPicture,
        glassOf,
        plainGlass,
        GLASS_TAG,
        FLEXIBLE_SIZE,
        note
    };
    roundClip.__workletHash = 14491029294965;
    roundClip.__initData = _worklet_14491029294965_init_data;
    roundClip.__stackDetails = _e;
    return roundClip;
}();
var _worklet_17548428569289_init_data = {
    code: "(function walk_liveTs26(state,visit){const{listOf,MAX_WALK,SKIP_SUBTREES}=this.__closure;const{objc:objc}=state;const app=objc.call(objc.getClass('UIApplication'),'sharedApplication');const stack=listOf(objc,objc.call(app,'windows'));for(let visited=0;stack.length&&visited<MAX_WALK;visited++){var _objc$className;const view=stack.pop();const name=(_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'';visit(view,name);if(!SKIP_SUBTREES.includes(name))stack.push(...listOf(objc,objc.call(view,'subviews')));}})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var walk = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var walk = function walk(state, visit) {
        var objc = state.objc;
        var app = objc.call(objc.getClass('UIApplication'), 'sharedApplication');
        var stack = listOf(objc, objc.call(app, 'windows'));
        for(var visited = 0; stack.length && visited < MAX_WALK; visited++){
            var view = stack.pop();
            var name = objc.className(view) ?? '';
            visit(view, name);
            if (!SKIP_SUBTREES.includes(name)) stack.push(...listOf(objc, objc.call(view, 'subviews')));
        }
    };
    walk.__closure = {
        listOf,
        MAX_WALK,
        SKIP_SUBTREES
    };
    walk.__workletHash = 17548428569289;
    walk.__initData = _worklet_17548428569289_init_data;
    walk.__stackDetails = _e;
    return walk;
}();
/**
 * @description Hooks React Native's views and blurs so they turn to glass as Discord draws them, then styles what is
 * already on screen once.
 * @param scope The UI scope whose hooks go when the plugin stops.
 * @param options The glass style and what to apply it to.
 */ var _worklet_1696231581577_init_data = {
    code: "(function installLiveGlass_liveTs27(scope,options){const{holder,STATE_KEY,styleView,hashOf,removeGlass,glassOf,note,styleGradient,CLIP_VIEW,roundClip,convertBlur,walk,DCD_BLUR,styleDiscordBlur}=this.__closure;const objc=scope.objc;if(!objc||!objc.getClass('UIGlassEffect'))return;const state={objc:objc,options:options,plain:null,corners:new Map(),glassed:new Set(),rows:new Set(),sheets:new Set(),backdrops:0,busy:false,styled:0,blurs:0,circles:0,dialogs:0,hiddenBlurs:new Set(),errors:[]};holder()[STATE_KEY]=state;if(options.controls){objc.hook('RCTViewComponentView','finalizeUpdates:',{after:function({self:self}){return styleView(state,self);}});objc.hook('RCTViewComponentView','prepareForRecycle',{after:function({self:self}){try{const hash=hashOf(objc,self);if(state.glassed.has(hash))removeGlass(state,self,glassOf(objc,self));if(state.sheets.delete(hash))removeGlass(state,self,glassOf(objc,self));}catch(error){note(state,error);}}});}if(options.controls&&objc.getClass('RNLinearGradient')){objc.hook('RNLinearGradient','layoutSubviews',{after:function({self:self}){return styleGradient(state,self);}});}if(options.controls&&objc.getClass(CLIP_VIEW)){objc.hook(CLIP_VIEW,'layoutSubviews',{after:function({self:self}){return roundClip(state,self);}});}if(options.blur){objc.hook('UIVisualEffectView','didMoveToWindow',{after:function({self:self}){return convertBlur(state,self);}});}walk(state,function(view,name){if(name==='RCTViewComponentView')styleView(state,view);else if(name==='RNLinearGradient')styleGradient(state,view);else if(name==='UIVisualEffectView')convertBlur(state,view);else if(name===CLIP_VIEW&&options.controls)roundClip(state,view);else if(name===DCD_BLUR)styleDiscordBlur(state,view);});})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var installLiveGlass = function() {
    var _e = [
        new global.Error(),
        -15,
        -27
    ];
    var installLiveGlass = function installLiveGlass(scope, options) {
        var objc = scope.objc;
        if (!objc || !objc.getClass('UIGlassEffect')) return;
        var state = {
            objc,
            options,
            plain: null,
            corners: new Map(),
            glassed: new Set(),
            rows: new Set(),
            sheets: new Set(),
            backdrops: 0,
            busy: false,
            styled: 0,
            blurs: 0,
            circles: 0,
            dialogs: 0,
            hiddenBlurs: new Set(),
            errors: []
        };
        holder()[STATE_KEY] = state;
        if (options.controls) {
            objc.hook('RCTViewComponentView', 'finalizeUpdates:', {
                after: (param)=>{
                    var self = param.self;
                    return styleView(state, self);
                }
            });
            objc.hook('RCTViewComponentView', 'prepareForRecycle', {
                after: (param)=>{
                    var self = param.self;
                    try {
                        var hash = hashOf(objc, self);
                        if (state.glassed.has(hash)) removeGlass(state, self, glassOf(objc, self));
                        // A sheet's fill view may come back as something else; its glass goes with it.
                        if (state.sheets.delete(hash)) removeGlass(state, self, glassOf(objc, self));
                    } catch (error) {
                        note(state, error);
                    }
                }
            });
        }
        if (options.controls && objc.getClass('RNLinearGradient')) {
            objc.hook('RNLinearGradient', 'layoutSubviews', {
                after: (param)=>{
                    var self = param.self;
                    return styleGradient(state, self);
                }
            });
        }
        if (options.controls && objc.getClass(CLIP_VIEW)) {
            objc.hook(CLIP_VIEW, 'layoutSubviews', {
                after: (param)=>{
                    var self = param.self;
                    return roundClip(state, self);
                }
            });
        }
        if (options.blur) {
            objc.hook('UIVisualEffectView', 'didMoveToWindow', {
                after: (param)=>{
                    var self = param.self;
                    return convertBlur(state, self);
                }
            });
        }
        walk(state, (view, name)=>{
            if (name === 'RCTViewComponentView') styleView(state, view);
            else if (name === 'RNLinearGradient') styleGradient(state, view);
            else if (name === 'UIVisualEffectView') convertBlur(state, view);
            else if (name === CLIP_VIEW && options.controls) roundClip(state, view);
            else if (name === DCD_BLUR) styleDiscordBlur(state, view);
        });
    };
    installLiveGlass.__closure = {
        holder,
        STATE_KEY,
        styleView,
        hashOf,
        removeGlass,
        glassOf,
        note,
        styleGradient,
        CLIP_VIEW,
        roundClip,
        convertBlur,
        walk,
        DCD_BLUR,
        styleDiscordBlur
    };
    installLiveGlass.__workletHash = 1696231581577;
    installLiveGlass.__initData = _worklet_1696231581577_init_data;
    installLiveGlass.__stackDetails = _e;
    return installLiveGlass;
}();
/**
 * @description Takes every glass view this plugin added back out, when it stops.
 */ var _worklet_11296176573867_init_data = {
    code: "(function removeLiveGlass_liveTs28(){const{holder,STATE_KEY,walk,GLASS_TAG}=this.__closure;const state=holder()[STATE_KEY];if(!state)return;const{objc:objc}=state;walk(state,function(view){if(Number(objc.call(view,'tag'))!==GLASS_TAG)return;const parent=objc.call(view,'superview');objc.call(view,'removeFromSuperview');if(parent&&objc.respondsTo(parent,'invalidateLayer'))objc.call(parent,'invalidateLayer');});holder()[STATE_KEY]=undefined;})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var removeLiveGlass = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var removeLiveGlass = function removeLiveGlass() {
        var state = holder()[STATE_KEY];
        if (!state) return;
        var objc = state.objc;
        walk(state, (view)=>{
            if (Number(objc.call(view, 'tag')) !== GLASS_TAG) return;
            var parent = objc.call(view, 'superview');
            objc.call(view, 'removeFromSuperview');
            if (parent && objc.respondsTo(parent, 'invalidateLayer')) objc.call(parent, 'invalidateLayer');
        });
        holder()[STATE_KEY] = undefined;
    };
    removeLiveGlass.__closure = {
        holder,
        STATE_KEY,
        walk,
        GLASS_TAG
    };
    removeLiveGlass.__workletHash = 11296176573867;
    removeLiveGlass.__initData = _worklet_11296176573867_init_data;
    removeLiveGlass.__stackDetails = _e;
    return removeLiveGlass;
}();
/**
 * @description Reports what the live glass has done, for the layout report.
 */ var _worklet_12904997333897_init_data = {
    code: "(function describeLiveGlass_liveTs29(){const{holder,STATE_KEY}=this.__closure;const state=holder()[STATE_KEY];if(!state)return'live glass: not running';return[\"live glass: styled \"+state.styled+\", with glass now \"+state.glassed.size+\", blurs \"+state.blurs+\", circles \"+state.circles+\", dialogs \"+state.dialogs+\", sheets \"+state.sheets.size+\", backdrops \"+state.backdrops,...state.errors.map(function(error){return\"live error: \"+error;})].join('\\n');})",
    location: "src/native/ios/live.ts",
    version: "3.19.4"
};
var describeLiveGlass = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var describeLiveGlass = function describeLiveGlass() {
        var state = holder()[STATE_KEY];
        if (!state) return 'live glass: not running';
        return [
            `live glass: styled ${state.styled}, with glass now ${state.glassed.size}, blurs ${state.blurs}, circles ${state.circles}, dialogs ${state.dialogs}, sheets ${state.sheets.size}, backdrops ${state.backdrops}`,
            ...state.errors.map((error)=>`live error: ${error}`)
        ].join('\n');
    };
    describeLiveGlass.__closure = {
        holder,
        STATE_KEY
    };
    describeLiveGlass.__workletHash = 12904997333897;
    describeLiveGlass.__initData = _worklet_12904997333897_init_data;
    describeLiveGlass.__stackDetails = _e;
    return describeLiveGlass;
}();
var live$1 = {
    describeLiveGlass,
    installLiveGlass,
    removeLiveGlass
};var ios=/*#__PURE__*/Object.freeze({__proto__:null,default:live$1,describeLiveGlass:describeLiveGlass,installLiveGlass:installLiveGlass,removeLiveGlass:removeLiveGlass});/** Liquid Glass applied as Discord draws; iOS only. */ var live = unbound.native.definePlatform({
    ios
});var TINT = {
    none: 0,
    light: 0.15,
    medium: 0.3,
    strong: 0.5
};
var stopScans;
var scope;
/**
 * @description Swaps Discord's blurs and rounded controls for Liquid Glass, now and for everything drawn later.
 */ function startGlass(native) {
    if (!settings.convertBlur && !settings.glassControls) {
        glass.scanStats.stage = 'off in settings';
        return;
    }
    var theme = unbound.flux.getStore('Theme').theme;
    // Applied as Discord draws, from hooks on the UI thread: no scanning, so nothing slows down or flickers.
    if (native.ui && native.objc?.getClass('UIGlassEffect')) {
        var ui = native.ui.createScope();
        scope = ui;
        bridge.ui = native.ui;
        native.ui.run(live.installLiveGlass, ui, {
            style: settings.glassStyle === 'clear' ? 1 : 0,
            tint: TINT[settings.tint],
            light: theme === 'light',
            blur: settings.convertBlur,
            controls: settings.glassControls,
            sheets: settings.glassSheets === true
        });
        glass.scanStats.stage = 'live';
        return;
    }
    stopScans = glass.startGlass(native, {
        style: settings.glassStyle,
        tint: TINT[settings.tint],
        light: theme === 'light',
        blur: settings.convertBlur,
        controls: settings.glassControls
    });
    if (!stopScans) {
        glass.scanStats.stage = 'no UIGlassEffect';
        unbound.toasts.warning('NEEDS_IOS_26');
    }
}
/** Stops the scans and takes the plugin's glass back out. */ async function stopGlass(native) {
    stopScans?.();
    stopScans = undefined;
    if (scope) {
        native.ui.run(live.removeLiveGlass);
        scope.dispose();
        scope = undefined;
        bridge.ui = undefined;
        return;
    }
    await glass.removeControlGlass(native.objc).catch((error)=>{
        logger.warn('Failed to remove glass:', error);
    });
}/** Discord modules that draw decoration an Apple-made app wouldn't have, by file path. */ var CLUTTER_MODULES = [
    // Nameplate art behind names in lists and member rows.
    'modules/collectibles/nameplates/native/Nameplate.tsx',
    // Nameplate art behind your name in the bar at the bottom of the server list.
    'modules/main_tabs_v2/native/you_bar/YouBarNameplate.tsx',
    // The Boost Goal bar at the top of a server's channel list.
    'modules/premium/powerups/native/GuildPowerupsProgressBar.tsx',
    // The thin divider lines between channel list sections, which hiding the Boost Goal bar left doubled up.
    'modules/channel_list_v2/native/components/Divider.tsx'
];
/**
 * @description Hides decoration such as nameplate art, by making the components that draw it render nothing.
 * @returns How many of them were found.
 */ function hideClutter() {
    var hidden = 0;
    for (var path of CLUTTER_MODULES){
        var module = unbound.metro.findByFilePath(path, {
            lazy: false
        });
        if (!module || typeof module.default !== 'function') {
            logger.warn(`Clutter not hidden: Discord moved ${path}.`);
            continue;
        }
        unbound.patcher.react.instead(module, 'default', ()=>null);
        hidden += 1;
    }
    return hidden;
}
/** Discord's dimming layer behind bottom sheets and long-press menus. */ var BACKDROP = 'design/components/Sheet/native/BottomSheetBackdrop.native.tsx';
/** How much of Discord's dimming stays, so the glass sheet shows the chat behind it. */ var BACKDROP_OPACITY = 0.45;
/**
 * @description Lightens the dimming behind sheets by wrapping Discord's backdrop in a see-through layer. The layer
 * scales the backdrop's own fade, and taps still reach it, so tapping outside still closes the sheet.
 * @returns Whether the backdrop was found.
 */ function lightenBackdrop() {
    var module = unbound.metro.findByFilePath(BACKDROP, {
        lazy: false
    });
    var key = module && (typeof module.default === 'function' ? 'default' : Object.keys(module).find((name)=>typeof module[name] === 'function'));
    if (!module || !key) {
        logger.warn('Lighter dimming skipped: Discord moved its sheet backdrop.');
        return false;
    }
    unbound.patcher.react.after(module, key, (param)=>{
        var result = param.result;
        return /*#__PURE__*/ React.createElement(ReactNative.View, {
            pointerEvents: "box-none",
            style: [
                ReactNative.StyleSheet.absoluteFill,
                {
                    opacity: BACKDROP_OPACITY
                }
            ]
        }, result);
    });
    return true;
}/** Copies a description of what's on screen, for pasting to Claude to tune which views get glass. */ async function copyLayout() {
    var objc = bridge.objc;
    if (!objc) {
        unbound.toasts.warning('LAYOUT_FAILED');
        return;
    }
    try {
        var liveReport = bridge.ui ? String(await bridge.ui.call(live.describeLiveGlass)) : 'live glass: off';
        var text = `${liveReport}\n${await glass.describeLayout(objc)}`;
        var Clipboard = unbound.metro.common.Clipboard;
        Clipboard.setString(text);
        unbound.toasts.success('LAYOUT_COPIED');
    } catch (error) {
        unbound.toasts.error('LAYOUT_FAILED', error);
    }
}
/** Discord module paths worth knowing about: clutter, typing text, sheets, menus, pickers, rows and highlights. */ var LOOK_FOR = /progress_?bar|ProgressBar|boost_?goal|BoostGoal|typing|Typing|ActionSheet|action_sheet|ContextMenu|context_menu|LongPress|long_press|ExpressionPicker|expression_picker|EmojiPicker|emoji_picker|BottomSheet|bottom_sheet|TableRow|FormRow|SettingsRow|highlight|Highlight/;
/** Copies the paths of those Discord modules, for pasting to Claude. Paths only: loading them all stalls Discord. */ async function copyModules() {
    try {
        var paths = [
            ...unbound.metro.data.filePaths.keys()
        ].filter((path)=>LOOK_FOR.test(path)).sort();
        var lines = [
            `# modules (${paths.length} of ${unbound.metro.data.filePaths.size})`,
            ...paths.slice(0, 800)
        ];
        unbound.metro.common.Clipboard.setString(lines.join('\n'));
        unbound.toasts.success('LAYOUT_COPIED');
    } catch (error) {
        unbound.toasts.error('LAYOUT_FAILED', error);
    }
}
/** How long the delayed copy waits, so there is time to open the screen to describe. */ var LAYOUT_DELAY_MS = 8000;
/** Copies the layout a few seconds from now, after you've closed settings and opened the screen to describe. */ async function copyLayoutLater() {
    unbound.toasts.success('LAYOUT_LATER');
    await new Promise((resolve)=>setTimeout(resolve, LAYOUT_DELAY_MS));
    await copyLayout();
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyLayout:copyLayout,copyLayoutLater:copyLayoutLater,copyModules:copyModules});var native;
function start(context) {
    native = context.native;
    bridge.objc = context.native.objc;
    if (settings.hideClutter !== false) hideClutter();
    if (settings.glassSheets) lightenBackdrop();
    startGlass(context.native);
}
async function stop() {
    unbound.patcher.unpatchAll();
    if (native) await stopGlass(native);
    native = undefined;
    bridge.objc = undefined;
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})