({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"GLASS_STYLE":"Glass style","GLASS_STYLE_SUBTITLE":"Regular is frostier and easier to read. Clear is more see-through.","GLASS_REGULAR":"Regular","GLASS_CLEAR":"Clear","CONVERT_BLUR":"Glass blurs","CONVERT_BLUR_SUBTITLE":"Turns every blur Discord or other plugins draw (like Chat Bubbles) into Liquid Glass.","GLASS_CONTROLS":"Glass buttons, pills and panels","GLASS_CONTROLS_SUBTITLE":"Puts glass behind rounded controls: tab bar, search, buttons, server rail, channel panel.","GLASS_SHEETS":"Glass sheets and menus","GLASS_SHEETS_SUBTITLE":"Gives bottom sheets and long-press menus a glass background.","COPY_LAYOUT":"Copy layout for tuning","COPY_LAYOUT_SUBTITLE":"Copies Discord's on-screen view layout so you can paste it to Claude.","LAYOUT_COPIED":"Layout copied to clipboard","LAYOUT_FAILED":"Couldn't read the layout","NEEDS_IOS_26":"Liquid Glass needs iOS 26 or later"});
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
			"default": true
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
}var CONTROL_GLASS_TAG = 0x61a55;
/** Bigger than any control: a rounded view this wide is a screen-sized panel. */ var MAX_CONTROL_WIDTH = 520;
/** A view needs this much rounding, relative to its shorter side, to read as a pill, button or card. */ var MIN_ROUNDING = 0.2;
var _worklet_11893242141402_init_data = {
    code: "(function isGlassShape_workletsTs1(width,height,radius){const{MAX_CONTROL_WIDTH,MIN_ROUNDING}=this.__closure;const short=Math.min(width,height);return short>=24&&width<=MAX_CONTROL_WIDTH&&radius>=8&&radius>=short*MIN_ROUNDING;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
/** Whether a rounded view reads as a control or card that should be glass. */ var isGlassShape = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var isGlassShape = function isGlassShape(width, height, radius) {
        var short = Math.min(width, height);
        return short >= 24 && width <= MAX_CONTROL_WIDTH && radius >= 8 && radius >= short * MIN_ROUNDING;
    };
    isGlassShape.__closure = {
        MAX_CONTROL_WIDTH,
        MIN_ROUNDING
    };
    isGlassShape.__workletHash = 11893242141402;
    isGlassShape.__initData = _worklet_11893242141402_init_data;
    isGlassShape.__stackDetails = _e;
    return isGlassShape;
}();
var _worklet_5504654003954_init_data = {
    code: "(function sizeOf_workletsTs2(raw){var _ref,_boxed$value,_ref2,_rect$size$width,_rect$size,_ref3,_rect$size$height,_rect$size2;const boxed=raw;const rect=(_ref=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed)!==null&&_ref!==void 0?_ref:{};return{width:Number((_ref2=(_rect$size$width=(_rect$size=rect.size)===null||_rect$size===void 0?void 0:_rect$size.width)!==null&&_rect$size$width!==void 0?_rect$size$width:rect.width)!==null&&_ref2!==void 0?_ref2:0),height:Number((_ref3=(_rect$size$height=(_rect$size2=rect.size)===null||_rect$size2===void 0?void 0:_rect$size2.height)!==null&&_rect$size$height!==void 0?_rect$size$height:rect.height)!==null&&_ref3!==void 0?_ref3:0)};})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var sizeOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var sizeOf = function sizeOf(raw) {
        var boxed = raw;
        var rect = boxed?.value ?? boxed ?? {};
        return {
            width: Number(rect.size?.width ?? rect.width ?? 0),
            height: Number(rect.size?.height ?? rect.height ?? 0)
        };
    };
    sizeOf.__closure = {};
    sizeOf.__workletHash = 5504654003954;
    sizeOf.__initData = _worklet_5504654003954_init_data;
    sizeOf.__stackDetails = _e;
    return sizeOf;
}();
var _worklet_6593080065060_init_data = {
    code: "(function isBlurName_workletsTs3(name){return Boolean(name&&/Blur/i.test(name)&&!/Glass/i.test(name));})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var isBlurName = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var isBlurName = function isBlurName(name) {
        return Boolean(name && /Blur/i.test(name) && !/Glass/i.test(name));
    };
    isBlurName.__closure = {};
    isBlurName.__workletHash = 6593080065060;
    isBlurName.__initData = _worklet_6593080065060_init_data;
    isBlurName.__stackDetails = _e;
    return isBlurName;
}();
/**
 * @description Installs the glass hooks on the UI runtime, where they run inline on the main thread without waiting on
 * the JavaScript thread, so they can never stall Discord.
 * @param scope The plugin's UI scope.
 * @param style The UIGlassEffectStyle: 0 regular, 1 clear.
 * @param blur Swap every blur for glass.
 * @param controls Put glass behind rounded controls, cards and panels.
 */ var _worklet_13813298755453_init_data = {
    code: "(function installGlass_workletsTs4(scope,style,blur,controls){const{isBlurName,sizeOf,CONTROL_GLASS_TAG,isGlassShape}=this.__closure;const objc=scope.objc;const Glass=objc.getClass('UIGlassEffect');const EffectView=objc.getClass('UIVisualEffectView');if(!Glass||!EffectView)return;const glass=objc.call(Glass,'effectWithStyle:',style);if(!glass)return;if(blur){const swap=function({args:args,replaceObjectArgument:replaceObjectArgument}){try{const effect=args[0];if(effect&&isBlurName(objc.className(effect)))replaceObjectArgument(0,glass);}catch{}};objc.hook('UIVisualEffectView','setEffect:',{before:swap},{subclasses:true});objc.hook('UIVisualEffectView','initWithEffect:',{before:swap},{subclasses:true});}if(!controls)return;objc.hook('RCTViewComponentView','invalidateLayer',{after:function({self:self}){try{var _objc$invoke;if(objc.className(self)!=='RCTViewComponentView')return;const layer=objc.invoke(self,'layer',[]);if(!layer)return;const radius=Number((_objc$invoke=objc.invoke(layer,'cornerRadius',[]))!==null&&_objc$invoke!==void 0?_objc$invoke:0);const{width:width,height:height}=sizeOf(objc.invoke(self,'bounds',[]));const existing=objc.invoke(self,'viewWithTag:',[CONTROL_GLASS_TAG]);if(!isGlassShape(width,height,radius)){if(existing)objc.invoke(existing,'removeFromSuperview',[]);return;}let view=existing;if(!view){view=objc.invoke(objc.call(EffectView,'alloc'),'initWithEffect:',[glass]);if(!view)return;objc.invoke(view,'setTag:',[CONTROL_GLASS_TAG]);objc.invoke(view,'setUserInteractionEnabled:',[false]);objc.invoke(view,'setAutoresizingMask:',[18]);objc.invoke(view,'setClipsToBounds:',[true]);objc.invoke(self,'insertSubview:atIndex:',[view,0]);}objc.invoke(view,'setFrame:',[objc.struct('CGRect',{origin:{x:0,y:0},size:{width:width,height:height}})]);objc.invoke(objc.invoke(view,'layer',[]),'setCornerRadius:',[radius]);objc.invoke(layer,'setBackgroundColor:',[null]);}catch{}}});})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var installGlass = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var installGlass = function installGlass(scope, style, blur, controls) {
        var objc = scope.objc;
        var Glass = objc.getClass('UIGlassEffect');
        var EffectView = objc.getClass('UIVisualEffectView');
        if (!Glass || !EffectView) return;
        var glass = objc.call(Glass, 'effectWithStyle:', style);
        if (!glass) return;
        if (blur) {
            var swap = (param)=>{
                var args = param.args, replaceObjectArgument = param.replaceObjectArgument;
                try {
                    var effect = args[0];
                    if (effect && isBlurName(objc.className(effect))) replaceObjectArgument(0, glass);
                } catch (unused) {
                // A failed swap leaves Discord's blur, which is harmless.
                }
            };
            objc.hook('UIVisualEffectView', 'setEffect:', {
                before: swap
            }, {
                subclasses: true
            });
            objc.hook('UIVisualEffectView', 'initWithEffect:', {
                before: swap
            }, {
                subclasses: true
            });
        }
        if (!controls) return;
        objc.hook('RCTViewComponentView', 'invalidateLayer', {
            after: (param)=>{
                var self = param.self;
                try {
                    if (objc.className(self) !== 'RCTViewComponentView') return;
                    var layer = objc.invoke(self, 'layer', []);
                    if (!layer) return;
                    var radius = Number(objc.invoke(layer, 'cornerRadius', []) ?? 0);
                    var _sizeOf = sizeOf(objc.invoke(self, 'bounds', [])), width = _sizeOf.width, height = _sizeOf.height;
                    var existing = objc.invoke(self, 'viewWithTag:', [
                        CONTROL_GLASS_TAG
                    ]);
                    if (!isGlassShape(width, height, radius)) {
                        if (existing) objc.invoke(existing, 'removeFromSuperview', []);
                        return;
                    }
                    var view = existing;
                    if (!view) {
                        view = objc.invoke(objc.call(EffectView, 'alloc'), 'initWithEffect:', [
                            glass
                        ]);
                        if (!view) return;
                        objc.invoke(view, 'setTag:', [
                            CONTROL_GLASS_TAG
                        ]);
                        objc.invoke(view, 'setUserInteractionEnabled:', [
                            false
                        ]);
                        // Flexible width and height, so it follows the view's size.
                        objc.invoke(view, 'setAutoresizingMask:', [
                            18
                        ]);
                        objc.invoke(view, 'setClipsToBounds:', [
                            true
                        ]);
                        objc.invoke(self, 'insertSubview:atIndex:', [
                            view,
                            0
                        ]);
                    }
                    objc.invoke(view, 'setFrame:', [
                        objc.struct('CGRect', {
                            origin: {
                                x: 0,
                                y: 0
                            },
                            size: {
                                width,
                                height
                            }
                        })
                    ]);
                    objc.invoke(objc.invoke(view, 'layer', []), 'setCornerRadius:', [
                        radius
                    ]);
                    // The glass replaces the solid fill React Native just painted.
                    objc.invoke(layer, 'setBackgroundColor:', [
                        null
                    ]);
                } catch (unused) {
                // Leave the view as Discord drew it.
                }
            }
        });
    };
    installGlass.__closure = {
        isBlurName,
        sizeOf,
        CONTROL_GLASS_TAG,
        isGlassShape
    };
    installGlass.__workletHash = 13813298755453;
    installGlass.__initData = _worklet_13813298755453_init_data;
    installGlass.__stackDetails = _e;
    return installGlass;
}();/** UIGlassEffectStyle values. */ var GLASS_STYLE = {
    regular: 0,
    clear: 1
};
/** An effect worth turning into glass: any blur, not vibrancy or an existing glass effect. */ var isBlur = (name)=>Boolean(name && /Blur/i.test(name) && !/Glass/i.test(name));
var isHandle = (value)=>Boolean(value) && typeof value === 'object';
/**
 * @description Installs the glass hooks on the UI runtime and glasses what's already on screen.
 * @returns `false` before iOS 26, when there is no glass.
 */ async function startGlass$1(param, options) {
    var objc = param.objc, ui = param.ui;
    if (!objc.getClass('UIGlassEffect')) return false;
    ui.run(installGlass, ui.createScope(), GLASS_STYLE[options.style], options.blur, options.controls);
    if (options.blur) {
        var switched = await glassExisting(objc);
        logger.log(`Switched ${switched} on-screen blur views to glass.`);
    }
    return true;
}
/**
 * @description Makes one shared UIGlassEffect.
 * @returns The effect, or `undefined` before iOS 26.
 */ function makeGlass(objc, style) {
    var Glass = objc.getClass('UIGlassEffect');
    if (!Glass) return undefined;
    var effect = objc.call(Glass, 'effectWithStyle:', GLASS_STYLE[style]);
    return isHandle(effect) ? effect : undefined;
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
            target: {
                $nativeBatchResult: 0
            },
            selector: 'keyWindow',
            args: []
        }
    ]), 2), window = _ref[1];
    return isHandle(window) ? window : undefined;
}
/**
 * @description Re-applies glass to effect views that were already on screen before the hook went in.
 * @returns How many views were switched.
 */ async function glassExisting(objc) {
    var window = await keyWindow(objc);
    if (!window) return 0;
    var views = await objc.findViews(window, 'UIVisualEffectView', {
        maxDepth: 128,
        maxVisited: 8192,
        maxResults: 256
    });
    var switched = 0;
    for (var view of views){
        var _ref = _sliced_to_array(await objc.batch([
            {
                target: view,
                selector: 'effect',
                args: []
            }
        ]), 1), effect = _ref[0];
        if (!isHandle(effect) || !isBlur(objc.className(effect))) continue;
        // Setting the same blur again runs it through the swap hook.
        await objc.invokeAsync(view, 'setEffect:', [
            effect
        ]);
        switched += 1;
    }
    return switched;
}
/**
 * @description Describes what's on screen as compact text: the top of the view tree, then every effect view with its
 * parent chain, for tuning which views get glass.
 */ async function describeLayout(objc) {
    var window = await keyWindow(objc);
    if (!window) return 'no window';
    var lines = [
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
    lines.push('# effects');
    var effects = await objc.findViews(window, 'UIVisualEffectView', {
        maxDepth: 128,
        maxVisited: 8192,
        maxResults: 40,
        attachedOnly: true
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
}var ios=/*#__PURE__*/Object.freeze({__proto__:null,describeLayout:describeLayout,glassExisting:glassExisting,keyWindow:keyWindow,makeGlass:makeGlass,startGlass:startGlass$1});/** Liquid Glass; iOS only. */ var glass = unbound.native.definePlatform({
    ios
});/**
 * @description Swaps Discord's blurs and rounded controls for Liquid Glass, now and for everything drawn later.
 */ async function startGlass(native) {
    if (!settings.convertBlur && !settings.glassControls) return;
    try {
        var ok = await glass.startGlass(native, {
            style: settings.glassStyle,
            blur: settings.convertBlur,
            controls: settings.glassControls
        });
        if (!ok) unbound.toasts.warning('NEEDS_IOS_26');
    } catch (error) {
        logger.warn('Failed to start Liquid Glass:', error);
    }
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
}var __unboundSettingsActions=/*#__PURE__*/Object.freeze({__proto__:null,copyLayout:copyLayout});function start(context) {
    bridge.objc = context.native.objc;
    if (settings.glassSheets) patchSheets();
    void startGlass(context.native);
}
function stop() {
    bridge.objc = undefined;
    unbound.patcher.unpatchAll();
}
__registerActions(__unboundSettingsActions);
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})