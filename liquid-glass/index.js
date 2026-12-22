({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"GLASS_STYLE":"Glass style","GLASS_STYLE_SUBTITLE":"Regular is frostier and easier to read. Clear is more see-through.","GLASS_REGULAR":"Regular","GLASS_CLEAR":"Clear","CONVERT_BLUR":"Glass blurs","CONVERT_BLUR_SUBTITLE":"Turns every blur Discord or other plugins draw (like Chat Bubbles) into Liquid Glass.","GLASS_CONTROLS":"Glass buttons, pills and panels","GLASS_CONTROLS_SUBTITLE":"Puts glass behind rounded controls and cards: tab bar, search, buttons, pills. Skips icons, avatars and tall panels.","GLASS_SHEETS":"Glass sheets and menus","GLASS_SHEETS_SUBTITLE":"Experimental: gives bottom sheets a glass background. Can cover sheet content; off by default.","COPY_LAYOUT":"Copy layout for tuning","COPY_LAYOUT_SUBTITLE":"Copies Discord's on-screen view layout so you can paste it to Claude.","LAYOUT_COPIED":"Layout copied to clipboard","LAYOUT_FAILED":"Couldn't read the layout","NEEDS_IOS_26":"Liquid Glass needs iOS 26 or later","TINT":"Tint","TINT_SUBTITLE":"Shades the glass so it reads over any background, and follows your light or dark theme.","TINT_NONE":"None","TINT_LIGHT":"Light","TINT_MEDIUM":"Medium","TINT_STRONG":"Strong","COPY_MODULES":"Copy Discord module list","COPY_MODULES_SUBTITLE":"Copies the names of Discord parts this plugin may hide, to paste to Claude.","HIDE_CLUTTER":"Hide decoration","HIDE_CLUTTER_SUBTITLE":"Hides nameplate art and Boost Goal bars, for a plainer, Apple-like look.","COPY_LAYOUT_LATER":"Copy layout in 8 seconds","COPY_LAYOUT_LATER_SUBTITLE":"Gives you time to open the screen you want described before it copies.","LAYOUT_LATER":"Copying the layout in 8 seconds"});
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
}/** UIGlassEffectStyle values. */ var GLASS_STYLE = {
    regular: 0,
    clear: 1
};
/** Tags the glass views the plugin adds behind controls, so a scan finds and removes them again. */ var CONTROL_GLASS_TAG = 0x61a55;
/** Bigger than any control: a rounded view this wide is a screen-sized panel. */ var MAX_CONTROL_WIDTH = 520;
/** Taller than any control or card: a view this tall is a sheet or panel, whose content glass would hide. */ var MAX_CONTROL_HEIGHT = 260;
/** A view needs this much rounding, relative to its shorter side, to read as a pill, button or card. */ var MIN_ROUNDING = 0.2;
/** Square views up to this size are icons and avatars (profile avatars are 92 pt), which glass would ring with an edge. */ var MAX_ICON_SIZE = 128;
/** `UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight`. */ var FLEXIBLE_SIZE = 18;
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
/** The bridge returns an `NSArray` as a JS array or as a handle; this gives a JS array either way. */ function listOf(objc, value) {
    var list = Array.isArray(value) ? value : isHandle(value) ? objc.array(value) : [];
    return list.filter(isHandle);
}
/** Reads a `CGRect`'s size; the bridge may box the rect, and its `size`, in a `value`. */ function sizeOf(raw) {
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
/** A view at least this wide that is only slightly rounded is a list row (channels, DMs, settings), not a control. */ var MIN_ROW_WIDTH = 250;
/** Rows round their corners by less than this share of their height; pills, buttons and fields round more. */ var ROW_ROUNDING = 0.3;
/** Whether a rounded view reads as a control or card that should be glass. Icons, avatars and list rows never do. */ function isGlassShape(width, height, radius) {
    var keep = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
    var short = Math.min(width, height);
    var isIcon = Math.abs(width - height) < 6 && width <= MAX_ICON_SIZE;
    var isRow = !keep && width >= MIN_ROW_WIDTH && radius < height * ROW_ROUNDING;
    return !isIcon && !isRow && short >= 24 && width <= MAX_CONTROL_WIDTH && height <= MAX_CONTROL_HEIGHT && radius >= 8 && radius >= short * MIN_ROUNDING;
}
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
/**
 * @description Decides whether a view becomes glass and how round, the way iOS draws controls: small square buttons
 * become circles, short wide controls and search fields become capsules, larger cards keep their own rounding.
 * @returns The corner radius for the glass, or `undefined` when the view stays as it is.
 */ function appleShape(width, height, radius) {
    var _ref = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, _ref_filled = _ref.filled, filled = _ref_filled === void 0 ? false : _ref_filled, _ref_search = _ref.search, search = _ref_search === void 0 ? false : _ref_search, _ref_keep = _ref.keep, keep = _ref_keep === void 0 ? false : _ref_keep;
    var square = Math.abs(width - height) < 6;
    var capsule = height <= MAX_CAPSULE_HEIGHT && width >= height * CAPSULE_RATIO;
    if (square && filled && width >= MIN_BUTTON && width <= MAX_BUTTON) return width / 2;
    if (search && filled && height >= MIN_BUTTON && height <= MAX_BUTTON && width <= MAX_CONTROL_WIDTH) return height / 2;
    var panel = filled && width >= PANEL.minWidth && width <= MAX_CONTROL_WIDTH && height >= PANEL.minHeight && height <= PANEL.maxHeight && radius >= PANEL.minRadius;
    var card = filled && width >= CARD.minWidth && width <= CARD.maxWidth && height >= CARD.minHeight && radius >= CARD.minRadius;
    var control = isGlassShape(width, height, radius, keep);
    if (!panel && !card && true && !control) return undefined;
    // Controls and the profile bar become capsules; cards and selection highlights keep their rounded rectangle.
    return (panel || control) && capsule ? height / 2 : radius;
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
/** Most views one scan walks, so a huge screen can't make a scan slow. */ var MAX_WALK = 6000;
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
    return listOf(objc, windows);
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
                for (var child of listOf(objc, list)){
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
    while(frontier.length && nodes.length < MAX_WALK)await _loop();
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
function cornersFor(objc, radius) {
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
    var corners = cornersFor(objc, radius);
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
/** How much of a view's own fill colour its glass keeps: a blue button stays blue glass, a grey card grey glass. */ var FILL_TINT = 0.7;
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
                FILL_TINT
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
                FLEXIBLE_SIZE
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
            var _sizeOf = sizeOf(results[i * READS]), width = _sizeOf.width, height = _sizeOf.height;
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
                var _sizeOf = sizeOf(results[i * 5 + 2]), width = _sizeOf.width, height = _sizeOf.height;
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
            var _sizeOf = sizeOf(results[i * READS]), width = _sizeOf.width, height = _sizeOf.height;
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
}var ios=/*#__PURE__*/Object.freeze({__proto__:null,addGlassUnit:addGlassUnit,appleShape:appleShape,describeCandidates:describeCandidates,describeLayout:describeLayout,isGlassShape:isGlassShape,keyWindow:keyWindow,makeGlass:makeGlass,packUnits:packUnits,removeControlGlass:removeControlGlass,scanStats:scanStats,shapeSteps:shapeSteps,sizeOf:sizeOf,startGlass:startGlass$1,tintedGlassUnit:tintedGlassUnit});/** Liquid Glass; iOS only. */ var glass = unbound.native.definePlatform({
    ios
});var TINT = {
    none: 0,
    light: 0.15,
    medium: 0.3,
    strong: 0.5
};
var stopScans;
/**
 * @description Swaps Discord's blurs and rounded controls for Liquid Glass, now and for everything drawn later.
 */ function startGlass(native) {
    if (!settings.convertBlur && !settings.glassControls) {
        glass.scanStats.stage = 'off in settings';
        return;
    }
    var theme = unbound.flux.getStore('Theme').theme;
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
    await glass.removeControlGlass(native.objc).catch((error)=>{
        logger.warn('Failed to remove glass:', error);
    });
}var SHEET_RADIUS = 32;
/**
 * @description Gives Discord's bottom sheets (action sheets, long-press menus, profiles) a blurred background, which
 * the native hook turns into glass, by patching `BottomSheet` in `design/native.tsx` to pass `backgroundComponent`.
 */ function patchSheets() {
    var Design = unbound.metro.findByProps('BottomSheet', 'BackgroundBlurView');
    if (!Design) {
        logger.warn('Glass sheets skipped: Discord moved BottomSheet or BackgroundBlurView.');
        return;
    }
    var Blur = Design.BackgroundBlurView;
    function GlassSheetBackground(param) {
        var style = param.style;
        return /*#__PURE__*/ React.createElement(Blur, {
            style: [
                style,
                ReactNative.StyleSheet.absoluteFill,
                {
                    backgroundColor: 'transparent',
                    borderTopLeftRadius: SHEET_RADIUS,
                    borderTopRightRadius: SHEET_RADIUS,
                    overflow: 'hidden'
                }
            ]
        });
    }
    unbound.patcher.react.before(Design, 'BottomSheet', (param)=>{
        var props = param.props;
        var sheet = props;
        return {
            ...sheet,
            backgroundComponent: GlassSheetBackground,
            backgroundStyles: [
                sheet.backgroundStyles,
                {
                    backgroundColor: 'transparent'
                }
            ]
        };
    });
}
/** Discord modules that draw decoration an Apple-made app wouldn't have, by file path. */ var CLUTTER_MODULES = [
    // Nameplate art behind names in lists and member rows.
    'modules/collectibles/nameplates/native/Nameplate.tsx',
    // Nameplate art behind your name in the bar at the bottom of the server list.
    'modules/main_tabs_v2/native/you_bar/YouBarNameplate.tsx',
    // The Boost Goal bar at the top of a server's channel list.
    'modules/premium/powerups/native/GuildPowerupsProgressBar.tsx'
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
}/** Copies a description of what's on screen, for pasting to Claude to tune which views get glass. */ async function copyLayout() {
    var objc = bridge.objc;
    if (!objc) {
        unbound.toasts.warning('LAYOUT_FAILED');
        return;
    }
    try {
        var text = await glass.describeLayout(objc);
        var Clipboard = unbound.metro.common.Clipboard;
        Clipboard.setString(text);
        unbound.toasts.success('LAYOUT_COPIED');
    } catch (error) {
        unbound.toasts.error('LAYOUT_FAILED', error);
    }
}
/** Discord module paths that may draw the clutter this plugin can hide, for pasting to Claude. */ var CLUTTER = /progress_?bar|ProgressBar|guild_action|GuildAction|premium_progress|PremiumProgress|boost_?goal|BoostGoal|guild_boosting|GuildBoosting/i;
/** Copies the paths and export names of Discord modules that may draw clutter, for finding what to hide. */ async function copyModules() {
    try {
        var paths = [
            ...unbound.metro.data.filePaths.keys()
        ].filter((path)=>CLUTTER.test(path)).sort();
        var lines = [
            `# modules (${paths.length} of ${unbound.metro.data.filePaths.size})`
        ];
        for (var path of paths.slice(0, 400)){
            var names = '';
            try {
                var module = unbound.metro.findByFilePath(path, {
                    lazy: false
                });
                var keys = module && typeof module === 'object' ? Object.keys(module) : [];
                var type = typeof module === 'function' ? `fn ${module.name ?? ''}` : '';
                names = [
                    type,
                    ...keys
                ].filter(Boolean).slice(0, 12).join(', ');
            } catch (error) {
                names = `error: ${String(error)}`;
            }
            lines.push(`${path}: ${names}`);
        }
        var store = unbound.metro.findByFilePath('modules/guild_boosting/GuildBoostingProgressBarPersistedStore.tsx', {
            lazy: false
        });
        var methods = store?.default ? Object.getOwnPropertyNames(Object.getPrototypeOf(store.default)).join(', ') : 'missing';
        lines.push(`# GuildBoostingProgressBarPersistedStore: ${methods}`);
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
    if (settings.glassSheets) patchSheets();
    if (settings.hideClutter !== false) hideClutter();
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