({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
/** A chat row, as far as the check reads it. */ /**
 * @description Lists the messages a chat's rows show more than once, as a broken row rebuild leaves them.
 * @param rows The rows Discord holds for the open chat.
 * @returns Each duplicated message id, once.
 */ function duplicatedMessages(rows) {
    var seen = new Set();
    var duplicated = new Set();
    for (var row of rows){
        var id = row.message?.id;
        if (typeof id !== 'string') {
            continue;
        }
        if (seen.has(id)) {
            duplicated.add(id);
        }
        seen.add(id);
    }
    return [
        ...duplicated
    ];
}var lastRows;
/**
 * @description Remembers the rows Discord's `ChatManager` last built for the open chat, through `getPreviousRows`, so
 * {@link chatRowsSelfTest} can check them. The plugin's patcher removes the patch when it stops.
 */ function trackChatRows() {
    lastRows = undefined;
    unbound.metro.onModuleLoaded(unbound.metro.filters.byName('ChatManager'), (ChatManager)=>{
        var prototype = ChatManager?.prototype;
        if (!prototype || !('getPreviousRows' in prototype)) return;
        unbound.patcher.after(prototype, 'getPreviousRows', (param)=>{
            var result = param.result;
            if (Array.isArray(result)) {
                lastRows = result;
            }
        });
    });
}
/**
 * @description Builds a self-test, for plugins that change how Discord rebuilds chat rows, that fails when the open
 * chat shows a message twice, as Discord 353's changed rebuild did with Client Side Block.
 * @returns `ok` when no message repeats, or when no chat was built since the plugin started.
 */ function chatRowsSelfTest() {
    if (!lastRows) {
        return {
            ok: true,
            detail: 'no chat rows built yet'
        };
    }
    var duplicated = duplicatedMessages(lastRows);
    return duplicated.length ? {
        ok: false,
        detail: `${duplicated.length} messages shown twice, such as ${duplicated[0]}`
    } : {
        ok: true,
        detail: `${lastRows.length} chat rows, none repeated`
    };
}/**
 * @description Checks that the loader offers every native capability a feature uses, since a missing bridge is a stand-in whose methods throw.
 * @param native The bridge from `context.native`.
 * @param capabilities The capabilities to check, usually `context.capabilities`.
 * @param feature The feature that needs them, named in the warning; `Plugin` when omitted.
 * @returns `true` when every capability is available, otherwise `false` after one warning naming the missing ones.
 */ function ensureCapabilities(native, capabilities) {
    var feature = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 'Plugin';
    var missing = capabilities.filter((capability)=>!native.capabilities.includes(capability));
    if (missing.length) {
        logger.warn(`${feature} skipped: native capabilities not available: ${missing.join(', ')}.`);
    }
    return !missing.length;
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
}var DISPOSED_CODE = 'NATIVE_PLUGIN_SCOPE_DISPOSED';
var RELEASED_HANDLE = 'The Java handle is unavailable';
/**
 * @description Whether an error only means native work was cut short: the plugin's native scope was disposed, an async call was cancelled, or a view was released mid-call.
 * @param error The caught error.
 * @returns True when the error is a cancellation rather than a failure worth logging.
 */ function isCancellation(error) {
    if (!(error instanceof Error)) {
        return false;
    }
    return Reflect.get(error, 'code') === DISPOSED_CODE || error.message.includes(RELEASED_HANDLE);
}var _worklet_2263025329338_init_data = {
    code: "(function javaInt_javaValuesTs1(value){return{type:'int',value:Math.trunc(value)};})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
/**
 * @description Tags a number as a Java `int`.
 * @param value The number.
 * @returns The tagged value.
 */ var javaInt = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaInt = function javaInt(value) {
        return {
            type: 'int',
            value: Math.trunc(value)
        };
    };
    javaInt.__closure = {};
    javaInt.__workletHash = 2263025329338;
    javaInt.__initData = _worklet_2263025329338_init_data;
    javaInt.__stackDetails = _e;
    return javaInt;
}();
/**
 * @description Tags a number as a Java `float`.
 * @param value The number.
 * @returns The tagged value.
 */ var _worklet_8121477871160_init_data = {
    code: "(function javaFloat_javaValuesTs2(value){return{type:'float',value:value};})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaFloat = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaFloat = function javaFloat(value) {
        return {
            type: 'float',
            value
        };
    };
    javaFloat.__closure = {};
    javaFloat.__workletHash = 8121477871160;
    javaFloat.__initData = _worklet_8121477871160_init_data;
    javaFloat.__stackDetails = _e;
    return javaFloat;
}();
/**
 * @description Tags a string as a Java `String`.
 * @param value The string.
 * @returns The tagged value.
 */ var _worklet_11191888447481_init_data = {
    code: "(function javaString_javaValuesTs3(value){return{type:'string',value:value};})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaString = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaString = function javaString(value) {
        return {
            type: 'string',
            value
        };
    };
    javaString.__closure = {};
    javaString.__workletHash = 11191888447481;
    javaString.__initData = _worklet_11191888447481_init_data;
    javaString.__stackDetails = _e;
    return javaString;
}();
/**
 * @description Tags a boolean as a Java `boolean`.
 * @returns The tagged value.
 */ var _worklet_1342959336638_init_data = {
    code: "(function javaBoolean_javaValuesTs4(value){return{type:'boolean',value:value};})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaBoolean = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaBoolean = function javaBoolean(value) {
        return {
            type: 'boolean',
            value
        };
    };
    javaBoolean.__closure = {};
    javaBoolean.__workletHash = 1342959336638;
    javaBoolean.__initData = _worklet_1342959336638_init_data;
    javaBoolean.__stackDetails = _e;
    return javaBoolean;
}();
/**
 * @description Tells whether a Java result is an object handle.
 * @param value The result.
 * @returns `true` for a handle, which can be passed back as a target or argument.
 */ var _worklet_17394186031080_init_data = {
    code: "(function isJavaHandle_javaValuesTs5(value){return(value===null||value===void 0?void 0:value.type)==='handle';})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var isJavaHandle = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var isJavaHandle = function isJavaHandle(value) {
        return value?.type === 'handle';
    };
    isJavaHandle.__closure = {};
    isJavaHandle.__workletHash = 17394186031080;
    isJavaHandle.__initData = _worklet_17394186031080_init_data;
    isJavaHandle.__stackDetails = _e;
    return isJavaHandle;
}();
/**
 * @description Reads a Java result as an object reference.
 * @param value The result.
 * @returns The handle, or `null` for Java `null` and non-object results.
 */ var _worklet_5677124862982_init_data = {
    code: "(function javaReference_javaValuesTs6(value){const{isJavaHandle}=this.__closure;return isJavaHandle(value)?value:null;})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaReference = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var javaReference = function javaReference(value) {
        return isJavaHandle(value) ? value : null;
    };
    javaReference.__closure = {
        isJavaHandle
    };
    javaReference.__workletHash = 5677124862982;
    javaReference.__initData = _worklet_5677124862982_init_data;
    javaReference.__stackDetails = _e;
    return javaReference;
}();
/**
 * @description Reads a Java result as a string.
 * @param value The result.
 * @returns The string, or `undefined` when the result is not a `String` or `char`.
 */ var _worklet_12795511355502_init_data = {
    code: "(function javaText_javaValuesTs7(value){return(value===null||value===void 0?void 0:value.type)==='string'||(value===null||value===void 0?void 0:value.type)==='char'?value.value:undefined;})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaText = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaText = function javaText(value) {
        return value?.type === 'string' || value?.type === 'char' ? value.value : undefined;
    };
    javaText.__closure = {};
    javaText.__workletHash = 12795511355502;
    javaText.__initData = _worklet_12795511355502_init_data;
    javaText.__stackDetails = _e;
    return javaText;
}();
/**
 * @description Reads a Java result as a boolean.
 * @param value The result.
 * @returns `true` only for a Java `true`.
 */ var _worklet_6171958180473_init_data = {
    code: "(function javaFlag_javaValuesTs8(value){return(value===null||value===void 0?void 0:value.type)==='boolean'&&value.value;})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaFlag = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaFlag = function javaFlag(value) {
        return value?.type === 'boolean' && value.value;
    };
    javaFlag.__closure = {};
    javaFlag.__workletHash = 6171958180473;
    javaFlag.__initData = _worklet_6171958180473_init_data;
    javaFlag.__stackDetails = _e;
    return javaFlag;
}();
/**
 * @description Reads a Java result as a number.
 * @param value The result.
 * @returns The number, or `undefined` when the result is not numeric.
 */ var _worklet_8397601156836_init_data = {
    code: "(function javaNumber_javaValuesTs9(value){switch(value===null||value===void 0?void 0:value.type){case'byte':case'short':case'int':case'long':case'float':case'double':return value.value;default:return undefined;}})",
    location: "src/shared/native/android/java-values.ts",
    version: "3.19.4"
};
var javaNumber = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var javaNumber = function javaNumber(value) {
        switch(value?.type){
            case 'byte':
            case 'short':
            case 'int':
            case 'long':
            case 'float':
            case 'double':
                return value.value;
            default:
                return undefined;
        }
    };
    javaNumber.__closure = {};
    javaNumber.__workletHash = 8397601156836;
    javaNumber.__initData = _worklet_8397601156836_init_data;
    javaNumber.__stackDetails = _e;
    return javaNumber;
}();var BATCH_STEPS = 64;
var VIEW_SEARCH = {
    maxDepth: 128,
    maxVisited: 8192,
    maxResults: 256
};
/**
 * @description Reads the display density from a view's `Resources`.
 * @param java The plugin's Java bridge.
 * @param resources The view's `Resources`, or `null` when it has none.
 * @returns Physical pixels per density-independent pixel, or `1` when it cannot be read.
 */ function resourceDensity(java, resources) {
    var metrics = resources ? javaReference(java.invoke(resources, 'getDisplayMetrics', [])) : null;
    return metrics ? javaNumber(java.getField(metrics, 'density')) ?? 1 : 1;
}
/**
 * @description Reads the activity the loader's `ActivityTracker` saw resume last.
 * @param java The plugin's Java bridge.
 * @returns The activity, or `null` while no activity is resumed.
 */ function currentActivity(java) {
    var tracker = javaReference(java.getField(java.getClass('app.unbound.android.ActivityTracker'), 'INSTANCE'));
    return tracker ? javaReference(java.invoke(tracker, 'currentActivity', [])) : null;
}
/**
 * @description Reads Discord's Application, which exists from launch even while no activity is showing.
 * @param java The plugin's Java bridge.
 * @returns The Application, or `null` when Android has not created it yet.
 */ function currentApplication(java) {
    var tracker = javaReference(java.getField(java.getClass('app.unbound.android.ActivityTracker'), 'INSTANCE'));
    var tracked = tracker ? javaReference(java.invoke(tracker, 'application', [])) : null;
    return tracked ?? javaReference(java.invoke(java.getClass('android.app.ActivityThread'), 'currentApplication', []));
}
/**
 * @description Reads the decor view of the activity the loader saw resume last.
 * @param java The plugin's Java bridge.
 * @returns The decor view, or `null` while no activity is resumed.
 */ function currentDecorView(java) {
    var activity = currentActivity(java);
    var window = activity ? javaReference(java.invoke(activity, 'getWindow', [])) : null;
    return window ? javaReference(java.invoke(window, 'getDecorView', [])) : null;
}
/**
 * @description Runs Java operations on the main thread in batches the bridge accepts.
 * @param java The plugin's Java bridge.
 * @param operations The operations.
 * @returns Each operation's result, in order.
 */ async function runOnMain(java, operations) {
    var results = [];
    for(var start = 0; start < operations.length; start += BATCH_STEPS){
        var chunk = operations.slice(start, start + BATCH_STEPS);
        results.push(...await java.batchAsync(chunk));
    }
    return results;
}
/**
 * @description Finds the attached views of a class under a root, for views bound before a plugin's hooks were installed. The search runs on the main thread in one call.
 * @param java The plugin's Java bridge.
 * @param root The view to search under.
 * @param className The view class, such as `com.discord.chat.presentation.message.MessageView`.
 * @returns Each matching view, in tree order.
 */ async function findViewsOfClass(java, root, className) {
    var found = await java.findViews(root, className, VIEW_SEARCH);
    return found.map((view)=>javaReference(view)).filter((view)=>!!view);
}// One bridge per plugin, so one cache serves it.
var known = new Map();
/**
 * @description Describes a Java class once and reuses the description, since a class does not change while Discord runs.
 * @param java The Java bridge.
 * @param name The class name.
 * @returns The class's declared constructors, methods and fields.
 */ function describeJavaClass(java, name) {
    var cached = known.get(name);
    if (cached) {
        return cached;
    }
    var description = java.describe(name);
    known.set(name, description);
    return description;
}var messageBind = {
	owner: "com.discord.chat.presentation.message.MessageView",
	member: "method",
	"static": false,
	firstParameter: "com.discord.chat.bridge.Message",
	pick: "most-parameters"
};
var messageTagBind = {
	owner: "com.discord.chat.presentation.message.MessageTagView",
	member: "method",
	"static": false,
	firstParameter: "java.lang.String",
	pick: "most-parameters"
};
var messageId$1 = {
	owner: "com.discord.chat.presentation.message.MessageView",
	member: "field",
	"static": false,
	type: "java.lang.String",
	pick: "only"
};
var draweeTextBuilder = {
	owner: "com.facebook.drawee.span.SimpleDraweeSpanTextView",
	member: "method",
	name: "setDraweeSpanStringBuilder",
	parameterCount: 1,
	pick: "only"
};
var blockBackgroundSpan = {
	"implements": "android.text.style.LineBackgroundSpan",
	member: "constructor",
	parameters: [
		"int",
		"int",
		"int",
		"int",
		"int",
		"int",
		"int"
	],
	pick: "only"
};
var reactionEmoji = {
	"extends": "android.widget.LinearLayout",
	withFields: [
		"java.lang.Integer",
		"java.lang.Boolean"
	],
	member: "field",
	"static": false,
	type: "java.lang.String",
	pick: "only"
};
var shapes = {
	messageBind: messageBind,
	messageTagBind: messageTagBind,
	messageId: messageId$1,
	draweeTextBuilder: draweeTextBuilder,
	blockBackgroundSpan: blockBackgroundSpan,
	reactionEmoji: reactionEmoji
};var DISCORD_SHAPES = shapes;
var LOADER_ONLY_KEYS = [
    'ownerShape',
    'parameterOf',
    'typeAssignableTo',
    'returnsAssignableFrom',
    'count'
];
function shapeOf(name, member) {
    var shape = DISCORD_SHAPES[name];
    var loaderOnly = LOADER_ONLY_KEYS.filter((key)=>key in shape);
    if (loaderOnly.length > 0) {
        throw new Error(`The Discord shape ${name} uses ${loaderOnly.join(', ')}, which only the Android loader applies.`);
    }
    if (shape.member !== member) {
        throw new Error(`The Discord shape ${name} describes a ${shape.member}, not a ${member}.`);
    }
    return shape;
}
function ownerOf(name, className) {
    var owner = DISCORD_SHAPES[name].owner;
    if (!owner) {
        throw new Error(`The Discord shape ${name} needs the class to look in.`);
    }
    return owner;
}
function matchesParameters(shape, parameters) {
    if (shape.firstParameter !== undefined && parameters[0] !== shape.firstParameter) {
        return false;
    }
    if (shape.parameterCount !== undefined && parameters.length !== shape.parameterCount) {
        return false;
    }
    return shape.parameters === undefined || shape.parameters.length === parameters.length && shape.parameters.every((parameter, index)=>parameter === parameters[index]);
}
function matchesMember(shape, member) {
    return (shape.name === undefined || member.name === shape.name) && (shape.static === undefined || member.static === shape.static);
}
function pick(shape, matches, parameters) {
    var longest = Math.max(0, ...matches.map((match)=>parameters(match).length));
    var picked = shape.pick === 'most-parameters' ? matches.filter((match)=>parameters(match).length === longest) : matches;
    return picked.length === 1 ? picked[0] : null;
}
/**
 * @description Finds the method a Discord shape describes, for code that cannot name an obfuscated method. The compat scan checks the same shape against each Discord build.
 * @param java The Java bridge.
 * @param name The shape's name in `discord-shapes.json`.
 * @param className The class to look in, when the shape has no owner of its own.
 * @returns The method, or `null` when no method or several fit the shape.
 */ function shapeMethod(java, name, className) {
    var shape = shapeOf(name, 'method');
    var matches = describeJavaClass(java, ownerOf(name)).methods.filter((method)=>matchesMember(shape, method) && matchesParameters(shape, method.parameters));
    return pick(shape, matches, (method)=>method.parameters);
}
/**
 * @description Finds the field a Discord shape describes, for code that cannot name an obfuscated field. The compat scan checks the same shape against each Discord build.
 * @param java The Java bridge.
 * @param name The shape's name in `discord-shapes.json`.
 * @param className The class to look in, when the shape has no owner of its own.
 * @returns The field, or `null` when no field or several fit the shape.
 */ function shapeField(java, name, className) {
    var shape = shapeOf(name, 'field');
    var matches = describeJavaClass(java, ownerOf(name)).fields.filter((field)=>matchesMember(shape, field) && (shape.type === undefined || field.type === shape.type));
    return pick(shape, matches, ()=>[]);
}var MESSAGE_VIEW = 'com.discord.chat.presentation.message.MessageView';
/**
 * @description Finds the method a `MessageView` binds a message with. Discord obfuscates its name and most parameter types, but on every build it takes the message first and has the most parameters.
 * @returns The method's name and parameter types, ready to hook.
 */ function messageBindMethod(java) {
    var method = shapeMethod(java, 'messageBind');
    if (!method) {
        throw new Error('This Discord build has no single MessageView method that binds a message.');
    }
    return method;
}
/**
 * @description Names the field holding the id of the message a `MessageView` shows, its only `String` field.
 * @returns The field name.
 */ function messageIdField(java) {
    var field = shapeField(java, 'messageId');
    if (!field) {
        throw new Error('MessageView has no single text field, so its message id is ambiguous.');
    }
    return field.name;
}var _worklet_144431285012_init_data = {
    code: "(function reportWorkletError_reportWorkletErrorTs1(plugin,error){if(Reflect.get(Object(error),'code')==='NATIVE_PLUGIN_SCOPE_DISPOSED'){return;}console.error(\"[\"+plugin+\"] \"+String(error));})",
    location: "src/shared/native/report-worklet-error.ts",
    version: "3.19.4"
};
/**
 * @description Logs an error a UI worklet caught, unless it only means the plugin's UI scope was disposed while the
 * worklet ran, which happens whenever a plugin stops mid-layout. Runs on the UI thread.
 * @param plugin The plugin's name, prefixed to the line.
 * @param error The caught error.
 */ var reportWorkletError = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var reportWorkletError = function reportWorkletError(plugin, error) {
        if (Reflect.get(Object(error), 'code') === 'NATIVE_PLUGIN_SCOPE_DISPOSED') {
            return;
        }
        console.error(`[${plugin}] ${String(error)}`);
    };
    reportWorkletError.__closure = {};
    reportWorkletError.__workletHash = 144431285012;
    reportWorkletError.__initData = _worklet_144431285012_init_data;
    reportWorkletError.__stackDetails = _e;
    return reportWorkletError;
}();var STATE_KEY$4 = '__unboundChatBubblesBlur';
/** How many ancestors of the chat list are searched for the chat background's image. */ var SEARCH_DEPTH$1 = 16;
/** The largest radius RenderScript blurs by, in pixels. */ var MAX_RADIUS = 25;
/** The least the backdrop shrinks by: the blur hides the lost detail, and a small bitmap is cheap to blur and to sample. */ var MIN_FACTOR = 4;
/** How long to wait before looking for a backdrop again after finding none, or one still loading. */ var RETRY_MS = 1000;
/** `View.onScrollChanged`'s parameters, which a list calls after each scroll step. */ var SCROLL_PARAMETERS = [
    'int',
    'int',
    'int',
    'int'
];
/** The chat background, blurred and shrunk, and where the chat list sits on it. */ var _worklet_13559237829466_init_data = {
    code: "(function holder_uiBlurTs1(){return globalThis;})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var holder$3 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var holder = function holder() {
        return globalThis;
    };
    holder.__closure = {};
    holder.__workletHash = 13559237829466;
    holder.__initData = _worklet_13559237829466_init_data;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_13944517382759_init_data = {
    code: "(function keyOf_uiBlurTs2(view){return'value'in view?String(view.value):'';})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var keyOf$2 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var keyOf = function keyOf(view) {
        return 'value' in view ? String(view.value) : '';
    };
    keyOf.__closure = {};
    keyOf.__workletHash = 13944517382759;
    keyOf.__initData = _worklet_13944517382759_init_data;
    keyOf.__stackDetails = _e;
    return keyOf;
}();
var _worklet_16723750323906_init_data = {
    code: "(function number_uiBlurTs3(java,view,name){const{javaNumber}=this.__closure;var _javaNumber;return(_javaNumber=javaNumber(java.invoke(view,name,[])))!==null&&_javaNumber!==void 0?_javaNumber:0;})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var number = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var number = function number(java, view, name) {
        return javaNumber(java.invoke(view, name, [])) ?? 0;
    };
    number.__closure = {
        javaNumber
    };
    number.__workletHash = 16723750323906;
    number.__initData = _worklet_16723750323906_init_data;
    number.__stackDetails = _e;
    return number;
}();
var _worklet_8745099485_init_data = {
    code: "(function parentOf_uiBlurTs4(java,view){const{javaReference}=this.__closure;return javaReference(java.invoke(view,'getParent',[]));})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var parentOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var parentOf = function parentOf(java, view) {
        return javaReference(java.invoke(view, 'getParent', []));
    };
    parentOf.__closure = {
        javaReference
    };
    parentOf.__workletHash = 8745099485;
    parentOf.__initData = _worklet_8745099485_init_data;
    parentOf.__stackDetails = _e;
    return parentOf;
}(); // The chat background is an image drawn under the chat, a sibling before the list's ancestor in a frame that covers it.
var _worklet_12362581417947_init_data = {
    code: "(function findBackdrop_uiBlurTs5(java,list){const{number,SEARCH_DEPTH,parentOf,javaFlag,javaInt,javaReference,keyOf}=this.__closure;const width=number(java,list,'getWidth');const height=number(java,list,'getHeight');const chain=[list];for(let depth=0;depth<SEARCH_DEPTH;depth++){const child=chain[chain.length-1];const parent=parentOf(java,child);if(!parent||!javaFlag(java.respondsTo(parent,'getChildAt',[javaInt(0)])))return;const count=number(java,parent,'getChildCount');for(let index=0;index<count;index++){const sibling=javaReference(java.invoke(parent,'getChildAt',[javaInt(index)]));if(!sibling||keyOf(sibling)===keyOf(child))break;if(javaFlag(java.respondsTo(sibling,'getImageMatrix',[]))&&number(java,sibling,'getWidth')>=width&&number(java,sibling,'getHeight')>=height){return{image:sibling,chain:chain.reverse()};}}chain.push(parent);}})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var findBackdrop = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var findBackdrop = function findBackdrop(java, list) {
        var width = number(java, list, 'getWidth');
        var height = number(java, list, 'getHeight');
        var chain = [
            list
        ];
        for(var depth = 0; depth < SEARCH_DEPTH$1; depth++){
            var child = chain[chain.length - 1];
            var parent = parentOf(java, child);
            if (!parent || !javaFlag(java.respondsTo(parent, 'getChildAt', [
                javaInt(0)
            ]))) return;
            var count = number(java, parent, 'getChildCount');
            for(var index = 0; index < count; index++){
                var sibling = javaReference(java.invoke(parent, 'getChildAt', [
                    javaInt(index)
                ]));
                if (!sibling || keyOf$2(sibling) === keyOf$2(child)) break;
                if (javaFlag(java.respondsTo(sibling, 'getImageMatrix', [])) && number(java, sibling, 'getWidth') >= width && number(java, sibling, 'getHeight') >= height) {
                    return {
                        image: sibling,
                        chain: chain.reverse()
                    };
                }
            }
            chain.push(parent);
        }
    };
    findBackdrop.__closure = {
        number,
        SEARCH_DEPTH: SEARCH_DEPTH$1,
        parentOf,
        javaFlag,
        javaInt,
        javaReference,
        keyOf: keyOf$2
    };
    findBackdrop.__workletHash = 12362581417947;
    findBackdrop.__initData = _worklet_12362581417947_init_data;
    findBackdrop.__stackDetails = _e;
    return findBackdrop;
}(); // The chat colour sits over the image, see-through by the background's opacity, on the views between it and the list.
var _worklet_12591707615999_init_data = {
    code: "(function drawTint_uiBlurTs6(java,canvas,chain,image){const{number,javaReference,javaFloat}=this.__closure;let x=-number(java,image,'getX');let y=-number(java,image,'getY');for(const view of chain){x+=number(java,view,'getX');y+=number(java,view,'getY');const background=javaReference(java.invoke(view,'getBackground',[]));if(!background)continue;java.invoke(canvas,'save',[]);java.invoke(canvas,'translate',[javaFloat(x),javaFloat(y)]);java.invoke(background,'draw',[canvas]);java.invoke(canvas,'restore',[]);}return{x:x,y:y};})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var drawTint = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var drawTint = function drawTint(java, canvas, chain, image) {
        var x = -number(java, image, 'getX');
        var y = -number(java, image, 'getY');
        for (var view of chain){
            x += number(java, view, 'getX');
            y += number(java, view, 'getY');
            var background = javaReference(java.invoke(view, 'getBackground', []));
            if (!background) continue;
            java.invoke(canvas, 'save', []);
            java.invoke(canvas, 'translate', [
                javaFloat(x),
                javaFloat(y)
            ]);
            java.invoke(background, 'draw', [
                canvas
            ]);
            java.invoke(canvas, 'restore', []);
        }
        return {
            x,
            y
        };
    };
    drawTint.__closure = {
        number,
        javaReference,
        javaFloat
    };
    drawTint.__workletHash = 12591707615999;
    drawTint.__initData = _worklet_12591707615999_init_data;
    drawTint.__stackDetails = _e;
    return drawTint;
}();
var _worklet_10153774509136_init_data = {
    code: "(function blurBitmap_uiBlurTs7(java,bitmap,radius){const{javaReference,javaFloat,MAX_RADIUS}=this.__closure;const context=javaReference(java.invoke(java.getField(java.getClass('app.unbound.android.ActivityTracker'),'INSTANCE'),'currentActivity',[]));if(!context)return;const RenderScript=java.getClass('android.renderscript.RenderScript');const script=javaReference(java.invoke(RenderScript,'create',[context]));if(!script)return;const Allocation=java.getClass('android.renderscript.Allocation');const input=javaReference(java.invoke(Allocation,'createFromBitmap',[script,bitmap]));const output=input&&javaReference(java.invoke(Allocation,'createTyped',[script,java.invoke(input,'getType',[])]));const element=java.invoke(java.getClass('android.renderscript.Element'),'U8_4',[script]);const blur=javaReference(java.invoke(java.getClass('android.renderscript.ScriptIntrinsicBlur'),'create',[script,element]));if(input&&output&&blur){java.invoke(blur,'setRadius',[javaFloat(Math.max(0.1,Math.min(MAX_RADIUS,radius)))]);java.invoke(blur,'setInput',[input]);java.invoke(blur,'forEach',[output]);java.invoke(output,'copyTo',[bitmap]);}java.invoke(script,'destroy',[]);})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var blurBitmap = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var blurBitmap = function blurBitmap(java, bitmap, radius) {
        var context = javaReference(java.invoke(java.getField(java.getClass('app.unbound.android.ActivityTracker'), 'INSTANCE'), 'currentActivity', []));
        if (!context) return;
        var RenderScript = java.getClass('android.renderscript.RenderScript');
        var script = javaReference(java.invoke(RenderScript, 'create', [
            context
        ]));
        if (!script) return;
        var Allocation = java.getClass('android.renderscript.Allocation');
        var input = javaReference(java.invoke(Allocation, 'createFromBitmap', [
            script,
            bitmap
        ]));
        var output = input && javaReference(java.invoke(Allocation, 'createTyped', [
            script,
            java.invoke(input, 'getType', [])
        ]));
        var element = java.invoke(java.getClass('android.renderscript.Element'), 'U8_4', [
            script
        ]);
        var blur = javaReference(java.invoke(java.getClass('android.renderscript.ScriptIntrinsicBlur'), 'create', [
            script,
            element
        ]));
        if (input && output && blur) {
            java.invoke(blur, 'setRadius', [
                javaFloat(Math.max(0.1, Math.min(MAX_RADIUS, radius)))
            ]);
            java.invoke(blur, 'setInput', [
                input
            ]);
            java.invoke(blur, 'forEach', [
                output
            ]);
            java.invoke(output, 'copyTo', [
                bitmap
            ]);
        }
        java.invoke(script, 'destroy', []);
    };
    blurBitmap.__closure = {
        javaReference,
        javaFloat,
        MAX_RADIUS
    };
    blurBitmap.__workletHash = 10153774509136;
    blurBitmap.__initData = _worklet_10153774509136_init_data;
    blurBitmap.__stackDetails = _e;
    return blurBitmap;
}(); // Draws the chat background, and the chat colour over it, into a small bitmap, and blurs it; `undefined` while the image is still loading.
var _worklet_1906389621825_init_data = {
    code: "(function captureBackdrop_uiBlurTs8(java,list,radius){const{findBackdrop,MIN_FACTOR,MAX_RADIUS,number,javaReference,javaInt,javaFloat,javaNumber,drawTint,blurBitmap}=this.__closure;const found=findBackdrop(java,list);if(!found)return;const{image:image,chain:chain}=found;const factor=Math.max(MIN_FACTOR,Math.ceil(radius/MAX_RADIUS));const width=Math.ceil(number(java,image,'getWidth')/factor);const height=Math.ceil(number(java,image,'getHeight')/factor);const config=java.getField(java.getClass('android.graphics.Bitmap$Config'),'ARGB_8888');const bitmap=javaReference(java.invoke(java.getClass('android.graphics.Bitmap'),'createBitmap',[javaInt(width),javaInt(height),config]));if(!bitmap)return;const canvas=java.construct('android.graphics.Canvas',[bitmap]);java.invoke(canvas,'scale',[javaFloat(1/factor),javaFloat(1/factor)]);java.invoke(image,'draw',[canvas]);const middle=javaNumber(java.invoke(bitmap,'getPixel',[javaInt(width>>1),javaInt(height>>1)]));if(!middle||middle>>>24===0)return;const offset=drawTint(java,canvas,chain,image);blurBitmap(java,bitmap,radius/factor);return{radius:radius,factor:factor,bitmap:bitmap,offset:offset,height:number(java,list,'getHeight')};})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var captureBackdrop = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var captureBackdrop = function captureBackdrop(java, list, radius) {
        var found = findBackdrop(java, list);
        if (!found) return;
        var image = found.image, chain = found.chain;
        var factor = Math.max(MIN_FACTOR, Math.ceil(radius / MAX_RADIUS));
        var width = Math.ceil(number(java, image, 'getWidth') / factor);
        var height = Math.ceil(number(java, image, 'getHeight') / factor);
        var config = java.getField(java.getClass('android.graphics.Bitmap$Config'), 'ARGB_8888');
        var bitmap = javaReference(java.invoke(java.getClass('android.graphics.Bitmap'), 'createBitmap', [
            javaInt(width),
            javaInt(height),
            config
        ]));
        if (!bitmap) return;
        var canvas = java.construct('android.graphics.Canvas', [
            bitmap
        ]);
        java.invoke(canvas, 'scale', [
            javaFloat(1 / factor),
            javaFloat(1 / factor)
        ]);
        java.invoke(image, 'draw', [
            canvas
        ]);
        // An image still loading draws nothing.
        var middle = javaNumber(java.invoke(bitmap, 'getPixel', [
            javaInt(width >> 1),
            javaInt(height >> 1)
        ]));
        if (!middle || middle >>> 24 === 0) return;
        var offset = drawTint(java, canvas, chain, image);
        blurBitmap(java, bitmap, radius / factor);
        return {
            radius,
            factor,
            bitmap,
            offset,
            height: number(java, list, 'getHeight')
        };
    };
    captureBackdrop.__closure = {
        findBackdrop,
        MIN_FACTOR,
        MAX_RADIUS,
        number,
        javaReference,
        javaInt,
        javaFloat,
        javaNumber,
        drawTint,
        blurBitmap
    };
    captureBackdrop.__workletHash = 1906389621825;
    captureBackdrop.__initData = _worklet_1906389621825_init_data;
    captureBackdrop.__stackDetails = _e;
    return captureBackdrop;
}();
var _worklet_1883847558426_init_data = {
    code: "(function current_uiBlurTs9(java){const{holder,STATE_KEY}=this.__closure;const state=holder()[STATE_KEY];if(state)return state;const created={java:java,list:null,backdrop:null,missed:0,generation:0,rows:new Map()};holder()[STATE_KEY]=created;return created;})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var current = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var current = function current(java) {
        var state = holder$3()[STATE_KEY$4];
        if (state) return state;
        var created = {
            java,
            list: null,
            backdrop: null,
            missed: 0,
            generation: 0,
            rows: new Map()
        };
        holder$3()[STATE_KEY$4] = created;
        return created;
    };
    current.__closure = {
        holder: holder$3,
        STATE_KEY: STATE_KEY$4
    };
    current.__workletHash = 1883847558426;
    current.__initData = _worklet_1883847558426_init_data;
    current.__stackDetails = _e;
    return current;
}(); // The list's rows move without redrawing; each blur's shader moves the other way so the backdrop stays put. Each scroll
// step runs this for every row on screen, so it makes four calls: scaling about a pivot also moves the shader.
var _worklet_4915455789128_init_data = {
    code: "(function place_uiBlurTs10(state,blurred){const{number,javaFloat}=this.__closure;const{java:java,backdrop:backdrop}=state;if(!backdrop)return;const{factor:factor,offset:offset}=backdrop;const y=offset.y+number(java,blurred.row,'getY');const x=offset.x+blurred.x;const pivot=function(position){return javaFloat(position/(factor-1));};java.invoke(blurred.matrix,'setScale',[javaFloat(factor),javaFloat(factor),pivot(x),pivot(y)]);java.invoke(blurred.shader,'setLocalMatrix',[blurred.matrix]);java.invoke(blurred.view,'invalidate',[]);})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var place = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var place = function place(state, blurred) {
        var java = state.java, backdrop = state.backdrop;
        if (!backdrop) return;
        var factor = backdrop.factor, offset = backdrop.offset;
        var y = offset.y + number(java, blurred.row, 'getY');
        var x = offset.x + blurred.x;
        // Scaling by k about p maps s to k * s + p * (1 - k), which is k * s - position when p = position / (k - 1).
        var pivot = (position)=>javaFloat(position / (factor - 1));
        java.invoke(blurred.matrix, 'setScale', [
            javaFloat(factor),
            javaFloat(factor),
            pivot(x),
            pivot(y)
        ]);
        java.invoke(blurred.shader, 'setLocalMatrix', [
            blurred.matrix
        ]);
        java.invoke(blurred.view, 'invalidate', []);
    };
    place.__closure = {
        number,
        javaFloat
    };
    place.__workletHash = 4915455789128;
    place.__initData = _worklet_4915455789128_init_data;
    place.__stackDetails = _e;
    return place;
}();
/**
 * @description Blurs the chat background behind a list, again for a new list, radius or list height, and at most once a second while it finds none.
 * @param java The UI scope's Java bridge.
 * @param list The chat list.
 * @param radius The blur radius in pixels.
 * @returns A number that changes with each blurred background, or `undefined` without a chat background, or while its image loads.
 */ var _worklet_14465949565525_init_data = {
    code: "(function prepareBlur_uiBlurTs11(java,list,radius){const{current,keyOf,number,RETRY_MS,captureBackdrop}=this.__closure;var _captureBackdrop;const state=current(java);const fresh=state.backdrop&&state.list&&keyOf(state.list)===keyOf(list)&&state.backdrop.radius===radius&&state.backdrop.height===number(java,list,'getHeight');if(fresh)return state.generation;if(Date.now()-state.missed<RETRY_MS&&state.list&&keyOf(state.list)===keyOf(list))return;state.list=list;state.backdrop=(_captureBackdrop=captureBackdrop(java,list,radius))!==null&&_captureBackdrop!==void 0?_captureBackdrop:null;state.rows.clear();if(!state.backdrop){state.missed=Date.now();return;}return++state.generation;})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var prepareBlur = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var prepareBlur = function prepareBlur(java, list, radius) {
        var state = current(java);
        var fresh = state.backdrop && state.list && keyOf$2(state.list) === keyOf$2(list) && state.backdrop.radius === radius && state.backdrop.height === number(java, list, 'getHeight');
        if (fresh) return state.generation;
        if (Date.now() - state.missed < RETRY_MS && state.list && keyOf$2(state.list) === keyOf$2(list)) return;
        state.list = list;
        state.backdrop = captureBackdrop(java, list, radius) ?? null;
        state.rows.clear();
        if (!state.backdrop) {
            state.missed = Date.now();
            return;
        }
        return ++state.generation;
    };
    prepareBlur.__closure = {
        current,
        keyOf: keyOf$2,
        number,
        RETRY_MS,
        captureBackdrop
    };
    prepareBlur.__workletHash = 14465949565525;
    prepareBlur.__initData = _worklet_14465949565525_init_data;
    prepareBlur.__stackDetails = _e;
    return prepareBlur;
}();
/**
 * @description Makes a shader that paints the blurred chat background from `prepareBlur`, for one bubble.
 * @param java The UI scope's Java bridge.
 * @returns The shader, or `undefined` when no background is blurred.
 */ var _worklet_8318531332225_init_data = {
    code: "(function blurShader_uiBlurTs12(java){const{current}=this.__closure;const backdrop=current(java).backdrop;if(!backdrop)return;const clamp=java.getField(java.getClass('android.graphics.Shader$TileMode'),'CLAMP');return java.construct('android.graphics.BitmapShader',[backdrop.bitmap,clamp,clamp]);})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var blurShader = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var blurShader = function blurShader(java) {
        var backdrop = current(java).backdrop;
        if (!backdrop) return;
        var clamp = java.getField(java.getClass('android.graphics.Shader$TileMode'), 'CLAMP');
        return java.construct('android.graphics.BitmapShader', [
            backdrop.bitmap,
            clamp,
            clamp
        ]);
    };
    blurShader.__closure = {
        current
    };
    blurShader.__workletHash = 8318531332225;
    blurShader.__initData = _worklet_8318531332225_init_data;
    blurShader.__stackDetails = _e;
    return blurShader;
}();
/**
 * @description Keeps a row's blur lined up with the chat background as the list scrolls, or stops when the row shows no blur.
 * @param java The UI scope's Java bridge.
 * @param row The message row.
 * @param view The view the row's bubble is the background of.
 * @param shader The bubble's blur shader, or `undefined` when it has none.
 */ var _worklet_9618664463043_init_data = {
    code: "(function trackBlur_uiBlurTs13(java,row,view,shader){const{current,keyOf,number,place}=this.__closure;var _tracked$matrix;const state=current(java);if(!shader||!view){state.rows.delete(keyOf(row));return;}const tracked=state.rows.get(keyOf(row));const blurred={row:row,view:view,shader:shader,matrix:(_tracked$matrix=tracked===null||tracked===void 0?void 0:tracked.matrix)!==null&&_tracked$matrix!==void 0?_tracked$matrix:java.construct('android.graphics.Matrix',[]),x:number(java,row,'getX')};state.rows.set(keyOf(row),blurred);place(state,blurred);})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var trackBlur = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var trackBlur = function trackBlur(java, row, view, shader) {
        var state = current(java);
        if (!shader || !view) {
            state.rows.delete(keyOf$2(row));
            return;
        }
        var tracked = state.rows.get(keyOf$2(row));
        var blurred = {
            row,
            view,
            shader,
            matrix: tracked?.matrix ?? java.construct('android.graphics.Matrix', []),
            x: number(java, row, 'getX')
        };
        state.rows.set(keyOf$2(row), blurred);
        place(state, blurred);
    };
    trackBlur.__closure = {
        current,
        keyOf: keyOf$2,
        number,
        place
    };
    trackBlur.__workletHash = 9618664463043;
    trackBlur.__initData = _worklet_9618664463043_init_data;
    trackBlur.__stackDetails = _e;
    return trackBlur;
}();
/**
 * @description Moves every blur with its row each time the chat list scrolls.
 * @param hooks The UI scope's Java hooks bridge.
 * @param java The UI scope's Java bridge.
 */ var _worklet_15937646707517_init_data = {
    code: "(function installBlurScroll_uiBlurTs14(hooks,java){const{holder,STATE_KEY,current,SCROLL_PARAMETERS,javaReference,keyOf,place,reportWorkletError}=this.__closure;holder()[STATE_KEY]=undefined;const state=current(java);hooks.hook('android.view.View','onScrollChanged',SCROLL_PARAMETERS,{notify:'after',payload:{arguments:[]}},function(event){const list=javaReference(event.self);if(!state.rows.size||!list||!state.list||keyOf(list)!==keyOf(state.list))return;try{for(const blurred of state.rows.values())place(state,blurred);}catch(error){reportWorkletError('Chat Bubbles',error);}});})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var installBlurScroll = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var installBlurScroll = function installBlurScroll(hooks, java) {
        // A reloaded plugin gets a new scope, whose bridge replaces the old one.
        holder$3()[STATE_KEY$4] = undefined;
        var state = current(java);
        hooks.hook('android.view.View', 'onScrollChanged', SCROLL_PARAMETERS, {
            notify: 'after',
            payload: {
                arguments: []
            }
        }, (event)=>{
            var list = javaReference(event.self);
            if (!state.rows.size || !list || !state.list || keyOf$2(list) !== keyOf$2(state.list)) return;
            try {
                for (var blurred of state.rows.values())place(state, blurred);
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        });
    };
    installBlurScroll.__closure = {
        holder: holder$3,
        STATE_KEY: STATE_KEY$4,
        current,
        SCROLL_PARAMETERS,
        javaReference,
        keyOf: keyOf$2,
        place,
        reportWorkletError
    };
    installBlurScroll.__workletHash = 15937646707517;
    installBlurScroll.__initData = _worklet_15937646707517_init_data;
    installBlurScroll.__stackDetails = _e;
    return installBlurScroll;
}();
/**
 * @description Forgets the blurred background and every row's blur, when the bubbles stop or their look changes.
 */ var _worklet_12694883844177_init_data = {
    code: "(function forgetBlurs_uiBlurTs15(){const{holder,STATE_KEY}=this.__closure;const state=holder()[STATE_KEY];if(!state)return;state.backdrop=null;state.list=null;state.missed=0;state.rows.clear();})",
    location: "src/native/android/ui-blur.ts",
    version: "3.19.4"
};
var forgetBlurs = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var forgetBlurs = function forgetBlurs() {
        var state = holder$3()[STATE_KEY$4];
        if (!state) return;
        state.backdrop = null;
        state.list = null;
        state.missed = 0;
        state.rows.clear();
    };
    forgetBlurs.__closure = {
        holder: holder$3,
        STATE_KEY: STATE_KEY$4
    };
    forgetBlurs.__workletHash = 12694883844177;
    forgetBlurs.__initData = _worklet_12694883844177_init_data;
    forgetBlurs.__stackDetails = _e;
    return forgetBlurs;
}();/** The bubble's fill, outline and quote box, sized to the row it was measured in, in pixels. */ var TOP_LEFT = 0x33;
/** Opaque black, so a shader paints at full strength. */ var OPAQUE = 0xff000000 | 0;
var _worklet_7084881075346_init_data = {
    code: "(function pathShape_uiDrawableTs1(java,data,width,height){const{javaReference,javaString,javaFloat}=this.__closure;const parser=java.getClass('android.util.PathParser');const path=javaReference(java.invoke(parser,'createPathFromPathData',[javaString(data)]));if(!path)return;const shape=java.construct('android.graphics.drawable.shapes.PathShape',[path,javaFloat(width),javaFloat(height)]);return java.construct('android.graphics.drawable.ShapeDrawable',[shape]);})",
    location: "src/native/android/ui-drawable.ts",
    version: "3.19.4"
};
var pathShape = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var pathShape = function pathShape(java, data, width, height) {
        var parser = java.getClass('android.util.PathParser');
        var path = javaReference(java.invoke(parser, 'createPathFromPathData', [
            javaString(data)
        ]));
        if (!path) return;
        var shape = java.construct('android.graphics.drawable.shapes.PathShape', [
            path,
            javaFloat(width),
            javaFloat(height)
        ]);
        return java.construct('android.graphics.drawable.ShapeDrawable', [
            shape
        ]);
    };
    pathShape.__closure = {
        javaReference,
        javaString,
        javaFloat
    };
    pathShape.__workletHash = 7084881075346;
    pathShape.__initData = _worklet_7084881075346_init_data;
    pathShape.__stackDetails = _e;
    return pathShape;
}();
var _worklet_12277291206822_init_data = {
    code: "(function paintOf_uiDrawableTs2(java,drawable){const{javaReference}=this.__closure;const paint=javaReference(java.invoke(drawable,'getPaint',[]));if(paint)java.invoke(paint,'setAntiAlias',[{type:'boolean',value:true}]);return paint;})",
    location: "src/native/android/ui-drawable.ts",
    version: "3.19.4"
};
var paintOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var paintOf = function paintOf(java, drawable) {
        var paint = javaReference(java.invoke(drawable, 'getPaint', []));
        if (paint) java.invoke(paint, 'setAntiAlias', [
            {
                type: 'boolean',
                value: true
            }
        ]);
        return paint;
    };
    paintOf.__closure = {
        javaReference
    };
    paintOf.__workletHash = 12277291206822;
    paintOf.__initData = _worklet_12277291206822_init_data;
    paintOf.__stackDetails = _e;
    return paintOf;
}();
/**
 * @description Builds a bubble as a `LayerDrawable` for a row's background: the blurred chat background in its path, its path filled, an outline inside its edge, and a quote box, each pinned to the row's top left so a taller row never stretches them.
 * @param java The UI scope's Java bridge.
 * @param drawing The bubble's paths, colors and size in pixels.
 * @param layerId The id the fill layer gets, so the bubble can be told apart from Discord's backgrounds.
 * @returns The drawable, or `undefined` when its path could not be parsed.
 */ var _worklet_11732358164410_init_data = {
    code: "(function bubbleDrawable_uiDrawableTs3(java,drawing,layerId){const{pathShape,paintOf,javaInt,OPAQUE,javaFloat,TOP_LEFT}=this.__closure;const{width:width,height:height}=drawing;const fill=pathShape(java,drawing.fill,width,height);if(!fill)return;const fillPaint=paintOf(java,fill);if(fillPaint&&drawing.backdrop){const over=java.getField(java.getClass('android.graphics.PorterDuff$Mode'),'SRC_OVER');java.invoke(fillPaint,'setColor',[javaInt(OPAQUE)]);java.invoke(fillPaint,'setShader',[drawing.backdrop]);java.invoke(fillPaint,'setColorFilter',[java.construct('android.graphics.PorterDuffColorFilter',[javaInt(drawing.color),over])]);}else if(fillPaint){java.invoke(fillPaint,'setColor',[javaInt(drawing.color)]);}const layers=[fill];const sizes=[{x:0,y:0,width:width,height:height}];const quote=drawing.quote;if(quote){const box=java.construct('android.graphics.drawable.GradientDrawable',[]);java.invoke(box,'setColor',[javaInt(quote.color)]);java.invoke(box,'setCornerRadius',[javaFloat(quote.radius)]);layers.push(box);sizes.push(quote.box);}const outline=drawing.outline&&pathShape(java,drawing.outline.path,width,height);if(outline&&drawing.outline){const paint=paintOf(java,outline);const stroke=java.getField(java.getClass('android.graphics.Paint$Style'),'STROKE');if(paint){java.invoke(paint,'setStyle',[stroke]);java.invoke(paint,'setStrokeWidth',[javaFloat(drawing.outline.width)]);java.invoke(paint,'setColor',[javaInt(drawing.outline.color)]);}layers.push(outline);sizes.push({x:0,y:0,width:width,height:height});}const bubble=java.construct('android.graphics.drawable.LayerDrawable',[{type:'array',componentType:'android.graphics.drawable.Drawable',value:layers}]);sizes.forEach(function(size,index){java.invoke(bubble,'setLayerGravity',[javaInt(index),javaInt(TOP_LEFT)]);java.invoke(bubble,'setLayerInsetLeft',[javaInt(index),javaInt(Math.round(size.x))]);java.invoke(bubble,'setLayerInsetTop',[javaInt(index),javaInt(Math.round(size.y))]);java.invoke(bubble,'setLayerSize',[javaInt(index),javaInt(Math.round(size.width)),javaInt(Math.round(size.height))]);});java.invoke(bubble,'setId',[javaInt(0),javaInt(layerId)]);java.invoke(bubble,'setPadding',[javaInt(0),javaInt(0),javaInt(0),javaInt(0)]);return bubble;})",
    location: "src/native/android/ui-drawable.ts",
    version: "3.19.4"
};
var bubbleDrawable$1 = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var bubbleDrawable = function bubbleDrawable(java, drawing, layerId) {
        var width = drawing.width, height = drawing.height;
        var fill = pathShape(java, drawing.fill, width, height);
        if (!fill) return;
        var fillPaint = paintOf(java, fill);
        if (fillPaint && drawing.backdrop) {
            // One pass paints the blurred background with the bubble's color over it, as the color filter lays the color over what the shader draws.
            var over = java.getField(java.getClass('android.graphics.PorterDuff$Mode'), 'SRC_OVER');
            java.invoke(fillPaint, 'setColor', [
                javaInt(OPAQUE)
            ]);
            java.invoke(fillPaint, 'setShader', [
                drawing.backdrop
            ]);
            java.invoke(fillPaint, 'setColorFilter', [
                java.construct('android.graphics.PorterDuffColorFilter', [
                    javaInt(drawing.color),
                    over
                ])
            ]);
        } else if (fillPaint) {
            java.invoke(fillPaint, 'setColor', [
                javaInt(drawing.color)
            ]);
        }
        var layers = [
            fill
        ];
        var sizes = [
            {
                x: 0,
                y: 0,
                width,
                height
            }
        ];
        var quote = drawing.quote;
        if (quote) {
            var box = java.construct('android.graphics.drawable.GradientDrawable', []);
            java.invoke(box, 'setColor', [
                javaInt(quote.color)
            ]);
            java.invoke(box, 'setCornerRadius', [
                javaFloat(quote.radius)
            ]);
            layers.push(box);
            sizes.push(quote.box);
        }
        var outline = drawing.outline && pathShape(java, drawing.outline.path, width, height);
        if (outline && drawing.outline) {
            var paint = paintOf(java, outline);
            var stroke = java.getField(java.getClass('android.graphics.Paint$Style'), 'STROKE');
            if (paint) {
                java.invoke(paint, 'setStyle', [
                    stroke
                ]);
                java.invoke(paint, 'setStrokeWidth', [
                    javaFloat(drawing.outline.width)
                ]);
                java.invoke(paint, 'setColor', [
                    javaInt(drawing.outline.color)
                ]);
            }
            layers.push(outline);
            sizes.push({
                x: 0,
                y: 0,
                width,
                height
            });
        }
        var bubble = java.construct('android.graphics.drawable.LayerDrawable', [
            {
                type: 'array',
                componentType: 'android.graphics.drawable.Drawable',
                value: layers
            }
        ]);
        sizes.forEach((size, index)=>{
            java.invoke(bubble, 'setLayerGravity', [
                javaInt(index),
                javaInt(TOP_LEFT)
            ]);
            java.invoke(bubble, 'setLayerInsetLeft', [
                javaInt(index),
                javaInt(Math.round(size.x))
            ]);
            java.invoke(bubble, 'setLayerInsetTop', [
                javaInt(index),
                javaInt(Math.round(size.y))
            ]);
            java.invoke(bubble, 'setLayerSize', [
                javaInt(index),
                javaInt(Math.round(size.width)),
                javaInt(Math.round(size.height))
            ]);
        });
        java.invoke(bubble, 'setId', [
            javaInt(0),
            javaInt(layerId)
        ]);
        java.invoke(bubble, 'setPadding', [
            javaInt(0),
            javaInt(0),
            javaInt(0),
            javaInt(0)
        ]);
        return bubble;
    };
    bubbleDrawable.__closure = {
        pathShape,
        paintOf,
        javaInt,
        OPAQUE,
        javaFloat,
        TOP_LEFT
    };
    bubbleDrawable.__workletHash = 11732358164410;
    bubbleDrawable.__initData = _worklet_11732358164410_init_data;
    bubbleDrawable.__stackDetails = _e;
    return bubbleDrawable;
}();var VISIBLE$3 = 0;
var GONE$1 = 8;
var NO_ACCESSIBILITY$1 = 2;
var CENTER_VERTICAL = 16;
/** The reply icon's drawable, 0 when Discord has none, its view id, and its size and gap before the preview's avatar, in pixels. */ /** A reply preview drawn as its own bubble: its ARGB color, radius and padding around the avatar and text, in pixels. */ /** A reply preview's views: the preview, its spine, the views before its text, starting with its avatar, and its text. */ var _worklet_8704168084576_init_data = {
    code: "(function findView_uiReplyIconTs1(java,parent,id){const{javaReference,javaInt}=this.__closure;return javaReference(java.invoke(parent,'findViewById',[javaInt(id)]));})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var findView = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var findView = function findView(java, parent, id) {
        return javaReference(java.invoke(parent, 'findViewById', [
            javaInt(id)
        ]));
    };
    findView.__closure = {
        javaReference,
        javaInt
    };
    findView.__workletHash = 8704168084576;
    findView.__initData = _worklet_8704168084576_init_data;
    findView.__stackDetails = _e;
    return findView;
}();
var _worklet_16246869036563_init_data = {
    code: "(function isInstance_uiReplyIconTs2(java,className,view){const{javaFlag}=this.__closure;return javaFlag(java.invoke(java.getClass(className),'isInstance',[view]));})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var isInstance = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var isInstance = function isInstance(java, className, view) {
        return javaFlag(java.invoke(java.getClass(className), 'isInstance', [
            view
        ]));
    };
    isInstance.__closure = {
        javaFlag
    };
    isInstance.__workletHash = 16246869036563;
    isInstance.__initData = _worklet_16246869036563_init_data;
    isInstance.__stackDetails = _e;
    return isInstance;
}();
var _worklet_5990108217901_init_data = {
    code: "(function addBeforeLeading_uiReplyIconTs3(java,{size:size,gap:gap},preview,leading,icon){const{javaInt,CENTER_VERTICAL,javaBoolean}=this.__closure;const params=java.construct('android.widget.LinearLayout$LayoutParams',[javaInt(size),javaInt(size)]);java.setField(params,'gravity',javaInt(CENTER_VERTICAL));java.invoke(params,'setMarginStart',[javaInt(-(size+gap))]);java.invoke(params,'setMarginEnd',[javaInt(gap)]);java.invoke(leading,'addView',[icon,javaInt(0),params]);java.invoke(leading,'setClipToPadding',[javaBoolean(false)]);java.invoke(leading,'setClipChildren',[javaBoolean(false)]);java.invoke(preview,'setClipChildren',[javaBoolean(false)]);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var addBeforeLeading = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var addBeforeLeading = function addBeforeLeading(java, param, preview, leading, icon) {
        var size = param.size, gap = param.gap;
        var params = java.construct('android.widget.LinearLayout$LayoutParams', [
            javaInt(size),
            javaInt(size)
        ]);
        java.setField(params, 'gravity', javaInt(CENTER_VERTICAL));
        java.invoke(params, 'setMarginStart', [
            javaInt(-(size + gap))
        ]);
        java.invoke(params, 'setMarginEnd', [
            javaInt(gap)
        ]);
        java.invoke(leading, 'addView', [
            icon,
            javaInt(0),
            params
        ]);
        java.invoke(leading, 'setClipToPadding', [
            javaBoolean(false)
        ]);
        java.invoke(leading, 'setClipChildren', [
            javaBoolean(false)
        ]);
        java.invoke(preview, 'setClipChildren', [
            javaBoolean(false)
        ]);
    };
    addBeforeLeading.__closure = {
        javaInt,
        CENTER_VERTICAL,
        javaBoolean
    };
    addBeforeLeading.__workletHash = 5990108217901;
    addBeforeLeading.__initData = _worklet_5990108217901_init_data;
    addBeforeLeading.__stackDetails = _e;
    return addBeforeLeading;
}();
var _worklet_3067560369855_init_data = {
    code: "(function addToPreview_uiReplyIconTs4(java,{size:size},preview,icon){const{javaInt}=this.__closure;java.invoke(preview,'addView',[icon,java.construct('android.view.ViewGroup$LayoutParams',[javaInt(size),javaInt(size)])]);java.invoke(icon,'layout',[javaInt(0),javaInt(0),javaInt(size),javaInt(size)]);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var addToPreview = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var addToPreview = function addToPreview(java, param, preview, icon) {
        var size = param.size;
        java.invoke(preview, 'addView', [
            icon,
            java.construct('android.view.ViewGroup$LayoutParams', [
                javaInt(size),
                javaInt(size)
            ])
        ]);
        // A view added outside a layout pass draws nothing until the preview next measures, so it takes its size now.
        java.invoke(icon, 'layout', [
            javaInt(0),
            javaInt(0),
            javaInt(size),
            javaInt(size)
        ]);
    };
    addToPreview.__closure = {
        javaInt
    };
    addToPreview.__workletHash = 3067560369855;
    addToPreview.__initData = _worklet_3067560369855_init_data;
    addToPreview.__stackDetails = _e;
    return addToPreview;
}();
var _worklet_302726797287_init_data = {
    code: "(function replyIconIn_uiReplyIconTs5(java,config,{preview:preview,leading:leading},create){const{findView,isInstance,javaReference,javaInt,NO_ACCESSIBILITY,addBeforeLeading,addToPreview}=this.__closure;const{id:id,drawable:drawable}=config;const found=findView(java,preview,id);if(found||!create||!drawable)return found;if(!isInstance(java,'android.view.ViewGroup',preview))return null;const context=javaReference(java.invoke(preview,'getContext',[]));if(!context)return null;const icon=java.construct('android.widget.ImageView',[context]);java.invoke(icon,'setId',[javaInt(id)]);java.invoke(icon,'setImportantForAccessibility',[javaInt(NO_ACCESSIBILITY)]);java.invoke(icon,'setImageResource',[javaInt(drawable)]);if(leading&&isInstance(java,'android.widget.LinearLayout',leading)){addBeforeLeading(java,config,preview,leading,icon);}else{addToPreview(java,config,preview,icon);}return icon;})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var replyIconIn$1 = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var replyIconIn = function replyIconIn(java, config, param, create) {
        var preview = param.preview, leading = param.leading;
        var id = config.id, drawable = config.drawable;
        var found = findView(java, preview, id);
        if (found || !create || !drawable) return found;
        // An unexpanded reply preview is still a ViewStub placeholder, which holds no children.
        if (!isInstance(java, 'android.view.ViewGroup', preview)) return null;
        var context = javaReference(java.invoke(preview, 'getContext', []));
        if (!context) return null;
        var icon = java.construct('android.widget.ImageView', [
            context
        ]);
        java.invoke(icon, 'setId', [
            javaInt(id)
        ]);
        java.invoke(icon, 'setImportantForAccessibility', [
            javaInt(NO_ACCESSIBILITY$1)
        ]);
        java.invoke(icon, 'setImageResource', [
            javaInt(drawable)
        ]);
        if (leading && isInstance(java, 'android.widget.LinearLayout', leading)) {
            addBeforeLeading(java, config, preview, leading, icon);
        } else {
            addToPreview(java, config, preview, icon);
        }
        return icon;
    };
    replyIconIn.__closure = {
        findView,
        isInstance,
        javaReference,
        javaInt,
        NO_ACCESSIBILITY: NO_ACCESSIBILITY$1,
        addBeforeLeading,
        addToPreview
    };
    replyIconIn.__workletHash = 302726797287;
    replyIconIn.__initData = _worklet_302726797287_init_data;
    replyIconIn.__stackDetails = _e;
    return replyIconIn;
}();
var _worklet_5677899402148_init_data = {
    code: "(function numberOf_uiReplyIconTs6(java,view,getter){const{javaNumber}=this.__closure;return view?javaNumber(java.invoke(view,getter,[])):undefined;})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var numberOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var numberOf = function numberOf(java, view, getter) {
        return view ? javaNumber(java.invoke(view, getter, [])) : undefined;
    };
    numberOf.__closure = {
        javaNumber
    };
    numberOf.__workletHash = 5677899402148;
    numberOf.__initData = _worklet_5677899402148_init_data;
    numberOf.__stackDetails = _e;
    return numberOf;
}();
var _worklet_3208423758916_init_data = {
    code: "(function placeInPreview_uiReplyIconTs7(java,{size:size,gap:gap},leading,icon){const{numberOf,javaFloat}=this.__closure;var _numberOf,_numberOf2,_numberOf3;const left=(_numberOf=numberOf(java,leading,'getLeft'))!==null&&_numberOf!==void 0?_numberOf:0;const top=(_numberOf2=numberOf(java,leading,'getTop'))!==null&&_numberOf2!==void 0?_numberOf2:0;const height=(_numberOf3=numberOf(java,leading,'getHeight'))!==null&&_numberOf3!==void 0?_numberOf3:size;java.invoke(icon,'setTranslationX',[javaFloat(left-gap-size)]);java.invoke(icon,'setTranslationY',[javaFloat(top+(height-size)/2)]);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var placeInPreview = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var placeInPreview = function placeInPreview(java, param, leading, icon) {
        var size = param.size, gap = param.gap;
        var left = numberOf(java, leading, 'getLeft') ?? 0;
        var top = numberOf(java, leading, 'getTop') ?? 0;
        var height = numberOf(java, leading, 'getHeight') ?? size;
        java.invoke(icon, 'setTranslationX', [
            javaFloat(left - gap - size)
        ]);
        java.invoke(icon, 'setTranslationY', [
            javaFloat(top + (height - size) / 2)
        ]);
    };
    placeInPreview.__closure = {
        numberOf,
        javaFloat
    };
    placeInPreview.__workletHash = 3208423758916;
    placeInPreview.__initData = _worklet_3208423758916_init_data;
    placeInPreview.__stackDetails = _e;
    return placeInPreview;
}();
var NO_BACKGROUND = {
    type: 'null',
    class: 'android.graphics.drawable.Drawable'
};
var _worklet_11110829813393_init_data = {
    code: "(function setBackgroundKeepingPadding_uiReplyIconTs8(java,view,background){const{javaInt,numberOf}=this.__closure;const padding=['getPaddingLeft','getPaddingTop','getPaddingRight','getPaddingBottom'].map(function(getter){var _numberOf;return javaInt((_numberOf=numberOf(java,view,getter))!==null&&_numberOf!==void 0?_numberOf:0);});java.invoke(view,'setBackground',[background]);java.invoke(view,'setPadding',padding);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var setBackgroundKeepingPadding = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var setBackgroundKeepingPadding = function setBackgroundKeepingPadding(java, view, background) {
        var padding = [
            'getPaddingLeft',
            'getPaddingTop',
            'getPaddingRight',
            'getPaddingBottom'
        ].map((getter)=>javaInt(numberOf(java, view, getter) ?? 0));
        java.invoke(view, 'setBackground', [
            background
        ]);
        java.invoke(view, 'setPadding', padding);
    };
    setBackgroundKeepingPadding.__closure = {
        javaInt,
        numberOf
    };
    setBackgroundKeepingPadding.__workletHash = 11110829813393;
    setBackgroundKeepingPadding.__initData = _worklet_11110829813393_init_data;
    setBackgroundKeepingPadding.__stackDetails = _e;
    return setBackgroundKeepingPadding;
}();
var _worklet_2502041364824_init_data = {
    code: "(function bubbleDrawable_uiReplyIconTs9(java,{color:color,radius:radius,padding:padding}){const{javaInt,javaFloat}=this.__closure;const shape=java.construct('android.graphics.drawable.GradientDrawable',[]);java.invoke(shape,'setColor',[javaInt(color)]);java.invoke(shape,'setCornerRadius',[javaFloat(radius)]);return java.construct('android.graphics.drawable.InsetDrawable',[shape,javaInt(-Math.round(padding)),javaInt(0),javaInt(-Math.round(padding)),javaInt(0)]);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var bubbleDrawable = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var bubbleDrawable = function bubbleDrawable(java, param) {
        var color = param.color, radius = param.radius, padding = param.padding;
        var shape = java.construct('android.graphics.drawable.GradientDrawable', []);
        java.invoke(shape, 'setColor', [
            javaInt(color)
        ]);
        java.invoke(shape, 'setCornerRadius', [
            javaFloat(radius)
        ]);
        return java.construct('android.graphics.drawable.InsetDrawable', [
            shape,
            javaInt(-Math.round(padding)),
            javaInt(0),
            javaInt(-Math.round(padding)),
            javaInt(0)
        ]);
    };
    bubbleDrawable.__closure = {
        javaInt,
        javaFloat
    };
    bubbleDrawable.__workletHash = 2502041364824;
    bubbleDrawable.__initData = _worklet_2502041364824_init_data;
    bubbleDrawable.__stackDetails = _e;
    return bubbleDrawable;
}();
var _worklet_3890321304713_init_data = {
    code: "(function paintReplyBubble_uiReplyIconTs10(java,{preview:preview,leading:leading,text:text},bubble){const{javaFloat,setBackgroundKeepingPadding,NO_BACKGROUND,bubbleDrawable,javaBoolean}=this.__closure;if(!text)return;if(leading)java.invoke(leading,'setTranslationZ',[javaFloat(bubble?1:0)]);if(!bubble){setBackgroundKeepingPadding(java,text,NO_BACKGROUND);return;}setBackgroundKeepingPadding(java,text,bubbleDrawable(java,bubble));java.invoke(preview,'setClipChildren',[javaBoolean(false)]);})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var paintReplyBubble$1 = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var paintReplyBubble = function paintReplyBubble(java, param, bubble) {
        var preview = param.preview, leading = param.leading, text = param.text;
        if (!text) return;
        if (leading) java.invoke(leading, 'setTranslationZ', [
            javaFloat(bubble ? 1 : 0)
        ]);
        if (!bubble) {
            setBackgroundKeepingPadding(java, text, NO_BACKGROUND);
            return;
        }
        setBackgroundKeepingPadding(java, text, bubbleDrawable(java, bubble));
        java.invoke(preview, 'setClipChildren', [
            javaBoolean(false)
        ]);
    };
    paintReplyBubble.__closure = {
        javaFloat,
        setBackgroundKeepingPadding,
        NO_BACKGROUND,
        bubbleDrawable,
        javaBoolean
    };
    paintReplyBubble.__workletHash = 3890321304713;
    paintReplyBubble.__initData = _worklet_3890321304713_init_data;
    paintReplyBubble.__stackDetails = _e;
    return paintReplyBubble;
}();
/**
 * @description Swaps a reply preview's branching spine for a reply icon before its avatar while bubbles paint the row, hides both while the preview sits in a quote box,
 * or keeps the spine and draws the preview as its own bubble.
 * @param java The plugin's Java bridge.
 * @param config The icon's drawable, view id and size.
 * @param views The reply preview's views.
 * @param state Whether bubbles paint the row, `false` giving Discord's spine back, whether the preview is quoted, the reply bubble to draw,
 * and whether a bubble already drawn stays, as while the row waits to be measured.
 */ var _worklet_13141857477708_init_data = {
    code: "(function paintReplySpine_uiReplyIconTs11(java,config,views,{active:active,quoted:quoted,bubble:bubble,keep=false}){const{numberOf,VISIBLE,javaReference,javaFloat,paintReplyBubble,replyIconIn,javaInt,GONE,javaFlag,placeInPreview}=this.__closure;const{preview:preview,spine:spine,leading:leading,text:text}=views;const isReply=numberOf(java,preview,'getVisibility')===VISIBLE&&numberOf(java,leading,'getVisibility')===VISIBLE;const kept=keep&&!bubble&&Boolean(text&&javaReference(java.invoke(text,'getBackground',[])));const bubbled=active&&!quoted&&isReply&&(Boolean(bubble)||kept);const showIcon=active&&!quoted&&isReply&&!bubbled;if(spine)java.invoke(spine,'setAlpha',[javaFloat(active&&!bubbled?0:1)]);if(!kept)paintReplyBubble(java,views,bubbled?bubble:undefined);const icon=replyIconIn(java,config,views,showIcon);if(!icon)return;java.invoke(icon,'setVisibility',[javaInt(showIcon?VISIBLE:GONE)]);if(!showIcon)return;const color=numberOf(java,text,'getCurrentTextColor');if(color!==undefined)java.invoke(icon,'setColorFilter',[javaInt(color)]);const parent=javaReference(java.invoke(icon,'getParent',[]));if(parent&&javaFlag(java.invoke(preview,'equals',[parent]))){placeInPreview(java,config,leading,icon);}})",
    location: "src/native/android/ui-reply-icon.ts",
    version: "3.19.4"
};
var paintReplySpine = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var paintReplySpine = function paintReplySpine(java, config, views, param) {
        var active = param.active, quoted = param.quoted, bubble = param.bubble, _param_keep = param.keep, keep = _param_keep === void 0 ? false : _param_keep;
        var preview = views.preview, spine = views.spine, leading = views.leading, text = views.text;
        // A recycled row keeps its preview after Discord empties it for a message that replies to nothing.
        var isReply = numberOf(java, preview, 'getVisibility') === VISIBLE$3 && numberOf(java, leading, 'getVisibility') === VISIBLE$3;
        var kept = keep && !bubble && Boolean(text && javaReference(java.invoke(text, 'getBackground', [])));
        var bubbled = active && !quoted && isReply && (Boolean(bubble) || kept);
        var showIcon = active && !quoted && isReply && !bubbled;
        if (spine) java.invoke(spine, 'setAlpha', [
            javaFloat(active && !bubbled ? 0 : 1)
        ]);
        if (!kept) paintReplyBubble$1(java, views, bubbled ? bubble : undefined);
        var icon = replyIconIn$1(java, config, views, showIcon);
        if (!icon) return;
        java.invoke(icon, 'setVisibility', [
            javaInt(showIcon ? VISIBLE$3 : GONE$1)
        ]);
        if (!showIcon) return;
        var color = numberOf(java, text, 'getCurrentTextColor');
        // The icon takes the reply text's muted color.
        if (color !== undefined) java.invoke(icon, 'setColorFilter', [
            javaInt(color)
        ]);
        var parent = javaReference(java.invoke(icon, 'getParent', []));
        if (parent && javaFlag(java.invoke(preview, 'equals', [
            parent
        ]))) {
            placeInPreview(java, config, leading, icon);
        }
    };
    paintReplySpine.__closure = {
        numberOf,
        VISIBLE: VISIBLE$3,
        javaReference,
        javaFloat,
        paintReplyBubble: paintReplyBubble$1,
        replyIconIn: replyIconIn$1,
        javaInt,
        GONE: GONE$1,
        javaFlag,
        placeInPreview
    };
    paintReplySpine.__workletHash = 13141857477708;
    paintReplySpine.__initData = _worklet_13141857477708_init_data;
    paintReplySpine.__stackDetails = _e;
    return paintReplySpine;
}();var VISIBLE$2 = 0;
var INVISIBLE = 4;
var GONE = 8;
var NO_ACCESSIBILITY = 2;
/** `RelativeLayout.ALIGN_BOTTOM`. */ var ALIGN_BOTTOM = 8;
/** The view tags Discord keeps an avatar's tap and long press listeners under. */ var CLICK_TAG = 0xfffe4e67 | 0;
var LONG_CLICK_TAG = 0xfffe4e66 | 0;
/** Everything the UI thread needs to lay out and paint rows, in pixels. */ /** What the UI thread remembers about a message's author: the avatar's pictures and taps. */ var _worklet_3882660993250_init_data = {
    code: "(function viewIn_uiRowTs1(java,row,id){const{javaReference,javaInt}=this.__closure;return id?javaReference(java.invoke(row,'findViewById',[javaInt(id)])):null;})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var viewIn = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var viewIn = function viewIn(java, row, id) {
        return id ? javaReference(java.invoke(row, 'findViewById', [
            javaInt(id)
        ])) : null;
    };
    viewIn.__closure = {
        javaReference,
        javaInt
    };
    viewIn.__workletHash = 3882660993250;
    viewIn.__initData = _worklet_3882660993250_init_data;
    viewIn.__stackDetails = _e;
    return viewIn;
}();
var _worklet_70434948227_init_data = {
    code: "(function shown_uiRowTs2(java,view){const{javaNumber,VISIBLE}=this.__closure;return Boolean(view)&&javaNumber(java.invoke(view,'getVisibility',[]))===VISIBLE;})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var shown = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var shown = function shown(java, view) {
        return Boolean(view) && javaNumber(java.invoke(view, 'getVisibility', [])) === VISIBLE$2;
    };
    shown.__closure = {
        javaNumber,
        VISIBLE: VISIBLE$2
    };
    shown.__workletHash = 70434948227;
    shown.__initData = _worklet_70434948227_init_data;
    shown.__stackDetails = _e;
    return shown;
}();
/**
 * @description Tells a row's kind from the views Discord's bind just showed or hid.
 * @returns `first` for a row with the author's name, `reply` when it also shows a reply, otherwise `next`.
 */ var _worklet_14835838420159_init_data = {
    code: "(function rowKind_uiRowTs3(java,config,row){const{shown,viewIn}=this.__closure;const{ids:ids}=config;if(!shown(java,viewIn(java,row,ids.author_name)))return'next';return shown(java,viewIn(java,row,ids.reply_preview_view))&&shown(java,viewIn(java,row,ids.reply_text))?'reply':'first';})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var rowKind = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var rowKind = function rowKind(java, config, row) {
        var ids = config.ids;
        if (!shown(java, viewIn(java, row, ids.author_name))) return 'next';
        return shown(java, viewIn(java, row, ids.reply_preview_view)) && shown(java, viewIn(java, row, ids.reply_text)) ? 'reply' : 'first';
    };
    rowKind.__closure = {
        shown,
        viewIn
    };
    rowKind.__workletHash = 14835838420159;
    rowKind.__initData = _worklet_14835838420159_init_data;
    rowKind.__stackDetails = _e;
    return rowKind;
}();
var _worklet_17570198406193_init_data = {
    code: "(function move_uiRowTs4(java,view,{x:x,y:y}){const{javaFloat}=this.__closure;if(!view)return;java.invoke(view,'setTranslationX',[javaFloat(x)]);java.invoke(view,'setTranslationY',[javaFloat(y)]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var move = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var move = function move(java, view, param) {
        var x = param.x, y = param.y;
        if (!view) return;
        java.invoke(view, 'setTranslationX', [
            javaFloat(x)
        ]);
        java.invoke(view, 'setTranslationY', [
            javaFloat(y)
        ]);
    };
    move.__closure = {
        javaFloat
    };
    move.__workletHash = 17570198406193;
    move.__initData = _worklet_17570198406193_init_data;
    move.__stackDetails = _e;
    return move;
}();
/**
 * @description Grows a row by its room above and below, and lays its content in from both sides, keeping Discord's own padding to restore.
 */ var _worklet_13312534741108_init_data = {
    code: "(function padRow_uiRowTs5(java,config,row,kind){const{javaText,javaNumber,javaString,viewIn,javaReference,javaInt,javaFloat,javaBoolean}=this.__closure;var _javaNumber3,_javaNumber4,_javaNumber5,_javaNumber6;let original=javaText(java.getAssociatedObject(row,config.keys.padding));if(!original){var _javaNumber,_javaNumber2;original=((_javaNumber=javaNumber(java.invoke(row,'getPaddingTop',[])))!==null&&_javaNumber!==void 0?_javaNumber:0)+\",\"+((_javaNumber2=javaNumber(java.invoke(row,'getPaddingBottom',[])))!==null&&_javaNumber2!==void 0?_javaNumber2:0);java.setAssociatedObject(row,config.keys.padding,javaString(original));}const[top,bottom]=original.split(',').map(Number);const room=config.rooms[kind];const left=(_javaNumber3=javaNumber(java.invoke(row,'getPaddingLeft',[])))!==null&&_javaNumber3!==void 0?_javaNumber3:0;const right=(_javaNumber4=javaNumber(java.invoke(row,'getPaddingRight',[])))!==null&&_javaNumber4!==void 0?_javaNumber4:0;const accessories=viewIn(java,row,config.ids.accessories_view);const margins=accessories?javaReference(java.invoke(accessories,'getLayoutParams',[])):null;const above=margins&&kind==='next'?(_javaNumber5=javaNumber(java.getField(margins,'topMargin')))!==null&&_javaNumber5!==void 0?_javaNumber5:0:0;const below=margins?(_javaNumber6=javaNumber(java.getField(margins,'bottomMargin')))!==null&&_javaNumber6!==void 0?_javaNumber6:0:0;java.invoke(row,'setPadding',[javaInt(left),javaInt(Math.max(0,top+Math.round(room.top)-above)),javaInt(right),javaInt(Math.max(0,bottom+Math.round(room.bottom)-below))]);if(!accessories)return;const inset=Math.round(config.inset);java.invoke(accessories,'setPadding',[javaInt(0),javaInt(0),javaInt(inset*2),javaInt(0)]);java.invoke(accessories,'setTranslationX',[javaFloat(inset)]);java.invoke(accessories,'setClipToPadding',[javaBoolean(inset===0)]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var padRow = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var padRow = function padRow(java, config, row, kind) {
        var original = javaText(java.getAssociatedObject(row, config.keys.padding));
        if (!original) {
            original = `${javaNumber(java.invoke(row, 'getPaddingTop', [])) ?? 0},${javaNumber(java.invoke(row, 'getPaddingBottom', [])) ?? 0}`;
            java.setAssociatedObject(row, config.keys.padding, javaString(original));
        }
        var _original_split_map = _sliced_to_array(original.split(',').map(Number), 2), top = _original_split_map[0], bottom = _original_split_map[1];
        var room = config.rooms[kind];
        var left = javaNumber(java.invoke(row, 'getPaddingLeft', [])) ?? 0;
        var right = javaNumber(java.invoke(row, 'getPaddingRight', [])) ?? 0;
        var accessories = viewIn(java, row, config.ids.accessories_view);
        var margins = accessories ? javaReference(java.invoke(accessories, 'getLayoutParams', [])) : null;
        // Each bind sets the content's margins, such as the gap above media; the room replaces them, so a bubble stretched to its row keeps even padding.
        var above = margins && kind === 'next' ? javaNumber(java.getField(margins, 'topMargin')) ?? 0 : 0;
        var below = margins ? javaNumber(java.getField(margins, 'bottomMargin')) ?? 0 : 0;
        java.invoke(row, 'setPadding', [
            javaInt(left),
            javaInt(Math.max(0, top + Math.round(room.top) - above)),
            javaInt(right),
            javaInt(Math.max(0, bottom + Math.round(room.bottom) - below))
        ]);
        if (!accessories) return;
        var inset = Math.round(config.inset);
        // The content moves in by translation, not padding, so the forward bar Discord draws at a fixed place moves in with it.
        java.invoke(accessories, 'setPadding', [
            javaInt(0),
            javaInt(0),
            javaInt(inset * 2),
            javaInt(0)
        ]);
        java.invoke(accessories, 'setTranslationX', [
            javaFloat(inset)
        ]);
        java.invoke(accessories, 'setClipToPadding', [
            javaBoolean(inset === 0)
        ]);
    };
    padRow.__closure = {
        javaText,
        javaNumber,
        javaString,
        viewIn,
        javaReference,
        javaInt,
        javaFloat,
        javaBoolean
    };
    padRow.__workletHash = 13312534741108;
    padRow.__initData = _worklet_13312534741108_init_data;
    padRow.__stackDetails = _e;
    return padRow;
}();
// The bubble is the background of a 1px view behind the row's other views, so Discord's own background, its press ripple and its jump flash, stays untouched.
var _worklet_2512038727916_init_data = {
    code: "(function bubbleView_uiRowTs6(java,config,row,create){const{viewIn,javaReference,javaInt,NO_ACCESSIBILITY,javaBoolean}=this.__closure;const found=viewIn(java,row,config.layerId);if(found||!create)return found;const context=javaReference(java.invoke(row,'getContext',[]));if(!context)return null;const view=java.construct('android.view.View',[context]);java.invoke(view,'setId',[javaInt(config.layerId)]);java.invoke(view,'setImportantForAccessibility',[javaInt(NO_ACCESSIBILITY)]);java.invoke(row,'addView',[view,javaInt(0),java.construct('android.widget.RelativeLayout$LayoutParams',[javaInt(1),javaInt(1)])]);java.invoke(row,'setClipChildren',[javaBoolean(false)]);return view;})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var bubbleView = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var bubbleView = function bubbleView(java, config, row, create) {
        var found = viewIn(java, row, config.layerId);
        if (found || !create) return found;
        var context = javaReference(java.invoke(row, 'getContext', []));
        if (!context) return null;
        var view = java.construct('android.view.View', [
            context
        ]);
        java.invoke(view, 'setId', [
            javaInt(config.layerId)
        ]);
        java.invoke(view, 'setImportantForAccessibility', [
            javaInt(NO_ACCESSIBILITY)
        ]);
        java.invoke(row, 'addView', [
            view,
            javaInt(0),
            java.construct('android.widget.RelativeLayout$LayoutParams', [
                javaInt(1),
                javaInt(1)
            ])
        ]);
        // The bubble draws far past its 1px view, and past the row into the room of the rows around it.
        java.invoke(row, 'setClipChildren', [
            javaBoolean(false)
        ]);
        return view;
    };
    bubbleView.__closure = {
        viewIn,
        javaReference,
        javaInt,
        NO_ACCESSIBILITY,
        javaBoolean
    };
    bubbleView.__workletHash = 2512038727916;
    bubbleView.__initData = _worklet_2512038727916_init_data;
    bubbleView.__stackDetails = _e;
    return bubbleView;
}();
var _worklet_6589653123756_init_data = {
    code: "(function setBackground_uiRowTs7(java,config,row,drawable){const{bubbleView,javaInt,GONE,javaNumber,javaFloat,VISIBLE}=this.__closure;var _javaNumber,_javaNumber2;const view=bubbleView(java,config,row,Boolean(drawable));if(!view)return;if(!drawable){java.invoke(view,'setVisibility',[javaInt(GONE)]);return;}const left=(_javaNumber=javaNumber(java.invoke(row,'getPaddingLeft',[])))!==null&&_javaNumber!==void 0?_javaNumber:0;const top=(_javaNumber2=javaNumber(java.invoke(row,'getPaddingTop',[])))!==null&&_javaNumber2!==void 0?_javaNumber2:0;if(!javaNumber(java.invoke(view,'getWidth',[]))){java.invoke(view,'layout',[javaInt(left),javaInt(top),javaInt(left+1),javaInt(top+1)]);}java.invoke(view,'setTranslationX',[javaFloat(-left)]);java.invoke(view,'setTranslationY',[javaFloat(-top)]);java.invoke(view,'setBackground',[drawable]);java.invoke(view,'setVisibility',[javaInt(VISIBLE)]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var setBackground = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var setBackground = function setBackground(java, config, row, drawable) {
        var view = bubbleView(java, config, row, Boolean(drawable));
        if (!view) return;
        if (!drawable) {
            java.invoke(view, 'setVisibility', [
                javaInt(GONE)
            ]);
            return;
        }
        var left = javaNumber(java.invoke(row, 'getPaddingLeft', [])) ?? 0;
        var top = javaNumber(java.invoke(row, 'getPaddingTop', [])) ?? 0;
        // A view added outside a layout pass stays unlaid, and draws nothing, until the row next measures; it gets the place the row would give it.
        if (!javaNumber(java.invoke(view, 'getWidth', []))) {
            java.invoke(view, 'layout', [
                javaInt(left),
                javaInt(top),
                javaInt(left + 1),
                javaInt(top + 1)
            ]);
        }
        // The view sits inside the row's padding; it moves back to the row's top left, where the bubble's paths start.
        java.invoke(view, 'setTranslationX', [
            javaFloat(-left)
        ]);
        java.invoke(view, 'setTranslationY', [
            javaFloat(-top)
        ]);
        java.invoke(view, 'setBackground', [
            drawable
        ]);
        java.invoke(view, 'setVisibility', [
            javaInt(VISIBLE$2)
        ]);
    };
    setBackground.__closure = {
        bubbleView,
        javaInt,
        GONE,
        javaNumber,
        javaFloat,
        VISIBLE: VISIBLE$2
    };
    setBackground.__workletHash = 6589653123756;
    setBackground.__initData = _worklet_6589653123756_init_data;
    setBackground.__stackDetails = _e;
    return setBackground;
}();
var _worklet_7788239775047_init_data = {
    code: "(function removeBubble_uiRowTs8(java,config,row){const{bubbleView,javaBoolean}=this.__closure;const view=bubbleView(java,config,row,false);if(!view)return;java.invoke(row,'removeView',[view]);java.invoke(row,'setClipChildren',[javaBoolean(true)]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var removeBubble = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var removeBubble = function removeBubble(java, config, row) {
        var view = bubbleView(java, config, row, false);
        if (!view) return;
        java.invoke(row, 'removeView', [
            view
        ]);
        java.invoke(row, 'setClipChildren', [
            javaBoolean(true)
        ]);
    };
    removeBubble.__closure = {
        bubbleView,
        javaBoolean
    };
    removeBubble.__workletHash = 7788239775047;
    removeBubble.__initData = _worklet_7788239775047_init_data;
    removeBubble.__stackDetails = _e;
    return removeBubble;
}();
/**
 * @description Moves a row's name row, time, avatar and reply preview, clips the preview to its quote box, and swaps its spine for a reply icon or draws the preview as its own bubble.
 * @param active Whether bubbles paint the row; `false` gives Discord's spine back.
 * @param waiting Whether the row waits to be measured, which keeps a reply bubble it already has.
 */ var _worklet_9647375879045_init_data = {
    code: "(function moveHeading_uiRowTs9(java,config,row,paint,active=true,waiting=false){const{viewIn,move,javaFloat,paintReplySpine,javaInt}=this.__closure;const{ids:ids}=config;const preview=viewIn(java,row,ids.reply_preview_view);const time=viewIn(java,row,ids.timestamp);move(java,viewIn(java,row,ids.header),paint.name);move(java,viewIn(java,row,ids.author_avatar),paint.avatar);move(java,viewIn(java,row,ids.author_avatar_decoration),paint.avatar);move(java,preview,paint.reply);if(time){var _paint$time;java.invoke(time,'setTranslationX',[javaFloat((_paint$time=paint.time)!==null&&_paint$time!==void 0?_paint$time:0)]);java.invoke(time,'setAlpha',[javaFloat(paint.timeHidden?0:1)]);}if(!preview)return;paintReplySpine(java,config.replyIcon,{preview:preview,spine:viewIn(java,row,ids.reply_spline),leading:viewIn(java,row,ids.reply_leading_views),text:viewIn(java,row,ids.reply_text)},{active:active,quoted:Boolean(paint.clip),bubble:paint.replyBubble,keep:waiting});if(!paint.clip){java.invoke(preview,'setClipBounds',[{type:'null',class:'android.graphics.Rect'}]);return;}const{x:x,y:y,width:width,height:height}=paint.clip;java.invoke(preview,'setClipBounds',[java.construct('android.graphics.Rect',[javaInt(Math.round(x)),javaInt(Math.round(y)),javaInt(Math.round(x+width)),javaInt(Math.round(y+height))])]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var moveHeading = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var moveHeading = function moveHeading(java, config, row, paint) {
        var active = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : true, waiting = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false;
        var ids = config.ids;
        var preview = viewIn(java, row, ids.reply_preview_view);
        var time = viewIn(java, row, ids.timestamp);
        move(java, viewIn(java, row, ids.header), paint.name);
        move(java, viewIn(java, row, ids.author_avatar), paint.avatar);
        move(java, viewIn(java, row, ids.author_avatar_decoration), paint.avatar);
        move(java, preview, paint.reply);
        if (time) {
            java.invoke(time, 'setTranslationX', [
                javaFloat(paint.time ?? 0)
            ]);
            java.invoke(time, 'setAlpha', [
                javaFloat(paint.timeHidden ? 0 : 1)
            ]);
        }
        if (!preview) return;
        paintReplySpine(java, config.replyIcon, {
            preview,
            spine: viewIn(java, row, ids.reply_spline),
            leading: viewIn(java, row, ids.reply_leading_views),
            text: viewIn(java, row, ids.reply_text)
        }, {
            active,
            quoted: Boolean(paint.clip),
            bubble: paint.replyBubble,
            keep: waiting
        });
        if (!paint.clip) {
            java.invoke(preview, 'setClipBounds', [
                {
                    type: 'null',
                    class: 'android.graphics.Rect'
                }
            ]);
            return;
        }
        var _paint_clip = paint.clip, x = _paint_clip.x, y = _paint_clip.y, width = _paint_clip.width, height = _paint_clip.height;
        java.invoke(preview, 'setClipBounds', [
            java.construct('android.graphics.Rect', [
                javaInt(Math.round(x)),
                javaInt(Math.round(y)),
                javaInt(Math.round(x + width)),
                javaInt(Math.round(y + height))
            ])
        ]);
    };
    moveHeading.__closure = {
        viewIn,
        move,
        javaFloat,
        paintReplySpine,
        javaInt
    };
    moveHeading.__workletHash = 9647375879045;
    moveHeading.__initData = _worklet_9647375879045_init_data;
    moveHeading.__stackDetails = _e;
    return moveHeading;
}();
var _worklet_5965681114146_init_data = {
    code: "(function setMargin_uiRowTs10(java,view,bottom){const{javaReference,javaNumber,javaInt}=this.__closure;const params=javaReference(java.invoke(view,'getLayoutParams',[]));if(!params||javaNumber(java.getField(params,'bottomMargin'))===bottom)return;java.setField(params,'bottomMargin',javaInt(bottom));java.invoke(view,'setLayoutParams',[params]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var setMargin = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var setMargin = function setMargin(java, view, bottom) {
        var params = javaReference(java.invoke(view, 'getLayoutParams', []));
        if (!params || javaNumber(java.getField(params, 'bottomMargin')) === bottom) return;
        java.setField(params, 'bottomMargin', javaInt(bottom));
        java.invoke(view, 'setLayoutParams', [
            params
        ]);
    };
    setMargin.__closure = {
        javaReference,
        javaNumber,
        javaInt
    };
    setMargin.__workletHash = 5965681114146;
    setMargin.__initData = _worklet_5965681114146_init_data;
    setMargin.__stackDetails = _e;
    return setMargin;
}(); // Discord sizes the decoration by pinning it to the avatar's edges, which would grow the row to the avatar's bottom; freed from that edge, it keeps its size and its negative margin cancels its height.
var _worklet_13623166098690_init_data = {
    code: "(function freeDecoration_uiRowTs11(java,view,height){const{javaReference,javaNumber,javaInt,ALIGN_BOTTOM}=this.__closure;var _javaNumber;const params=javaReference(java.invoke(view,'getLayoutParams',[]));if(!params)return;const top=(_javaNumber=javaNumber(java.getField(params,'topMargin')))!==null&&_javaNumber!==void 0?_javaNumber:0;java.invoke(params,'removeRule',[javaInt(ALIGN_BOTTOM)]);java.setField(params,'height',javaInt(Math.round(height-top)));java.invoke(view,'setLayoutParams',[params]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var freeDecoration = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var freeDecoration = function freeDecoration(java, view, height) {
        var params = javaReference(java.invoke(view, 'getLayoutParams', []));
        if (!params) return;
        var top = javaNumber(java.getField(params, 'topMargin')) ?? 0;
        java.invoke(params, 'removeRule', [
            javaInt(ALIGN_BOTTOM)
        ]);
        java.setField(params, 'height', javaInt(Math.round(height - top)));
        java.invoke(view, 'setLayoutParams', [
            params
        ]);
    };
    freeDecoration.__closure = {
        javaReference,
        javaNumber,
        javaInt,
        ALIGN_BOTTOM
    };
    freeDecoration.__workletHash = 13623166098690;
    freeDecoration.__initData = _worklet_13623166098690_init_data;
    freeDecoration.__stackDetails = _e;
    return freeDecoration;
}();
var _worklet_706481631798_init_data = {
    code: "(function pinDecoration_uiRowTs12(java,view,avatarId){const{javaReference,javaInt,ALIGN_BOTTOM}=this.__closure;const params=javaReference(java.invoke(view,'getLayoutParams',[]));if(!params)return;java.invoke(params,'addRule',[javaInt(ALIGN_BOTTOM),javaInt(avatarId)]);java.invoke(view,'setLayoutParams',[params]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var pinDecoration = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var pinDecoration = function pinDecoration(java, view, avatarId) {
        var params = javaReference(java.invoke(view, 'getLayoutParams', []));
        if (!params) return;
        java.invoke(params, 'addRule', [
            javaInt(ALIGN_BOTTOM),
            javaInt(avatarId)
        ]);
        java.invoke(view, 'setLayoutParams', [
            params
        ]);
    };
    pinDecoration.__closure = {
        javaReference,
        javaInt,
        ALIGN_BOTTOM
    };
    pinDecoration.__workletHash = 706481631798;
    pinDecoration.__initData = _worklet_706481631798_init_data;
    pinDecoration.__stackDetails = _e;
    return pinDecoration;
}();
/**
 * @description Puts back the avatar a row's group moved: shows the first row's again and hides the copy a last row showed.
 */ var _worklet_2151804002542_init_data = {
    code: "(function resetAvatar_uiRowTs13(java,config,row,kind){const{javaText,viewIn,pinDecoration,setMargin,javaInt,VISIBLE,GONE}=this.__closure;const state=javaText(java.getAssociatedObject(row,config.keys.avatar));if(!state)return;java.setAssociatedObject(row,config.keys.avatar,{type:'null'});const decoration=viewIn(java,row,config.ids.author_avatar_decoration);if(decoration&&state==='copy')pinDecoration(java,decoration,config.ids.author_avatar);for(const id of[config.ids.author_avatar,config.ids.author_avatar_decoration]){const view=viewIn(java,row,id);if(!view)continue;setMargin(java,view,0);java.invoke(view,'setVisibility',[javaInt(kind==='first'||kind==='reply'?VISIBLE:GONE)]);}})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var resetAvatar = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var resetAvatar = function resetAvatar(java, config, row, kind) {
        var state = javaText(java.getAssociatedObject(row, config.keys.avatar));
        if (!state) return;
        java.setAssociatedObject(row, config.keys.avatar, {
            type: 'null'
        });
        var decoration = viewIn(java, row, config.ids.author_avatar_decoration);
        if (decoration && state === 'copy') pinDecoration(java, decoration, config.ids.author_avatar);
        for (var id of [
            config.ids.author_avatar,
            config.ids.author_avatar_decoration
        ]){
            var view = viewIn(java, row, id);
            if (!view) continue;
            setMargin(java, view, 0);
            // Discord shows the avatar only on a row that starts a group; a reused row may now show another kind of message.
            java.invoke(view, 'setVisibility', [
                javaInt(kind === 'first' || kind === 'reply' ? VISIBLE$2 : GONE)
            ]);
        }
    };
    resetAvatar.__closure = {
        javaText,
        viewIn,
        pinDecoration,
        setMargin,
        javaInt,
        VISIBLE: VISIBLE$2,
        GONE
    };
    resetAvatar.__workletHash = 2151804002542;
    resetAvatar.__initData = _worklet_2151804002542_init_data;
    resetAvatar.__stackDetails = _e;
    return resetAvatar;
}();
// The copy keeps the row's height: its negative margin cancels its own height.
var _worklet_6086468390297_init_data = {
    code: "(function showCopy_uiRowTs14(java,view,url,height,taps){const{javaInt,GONE,VISIBLE,setMargin,javaString,CLICK_TAG,LONG_CLICK_TAG,javaBoolean}=this.__closure;var _taps$click,_taps$long;if(!url){java.invoke(view,'setVisibility',[javaInt(GONE)]);return;}java.invoke(view,'setVisibility',[javaInt(VISIBLE)]);setMargin(java,view,-Math.round(height*2));java.invoke(view,'setImageURI',[javaString(url)]);if(!taps)return;java.invoke(view,'setTag',[javaInt(CLICK_TAG),(_taps$click=taps.click)!==null&&_taps$click!==void 0?_taps$click:{type:'null'}]);java.invoke(view,'setTag',[javaInt(LONG_CLICK_TAG),(_taps$long=taps.long)!==null&&_taps$long!==void 0?_taps$long:{type:'null'}]);if(taps.touch){java.invoke(view,'setOnTouchListener',[java.construct(taps.touch,[view,javaBoolean(true)])]);}})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var showCopy = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var showCopy = function showCopy(java, view, url, height, taps) {
        // Without the author's picture, the reused view would show whoever it showed last.
        if (!url) {
            java.invoke(view, 'setVisibility', [
                javaInt(GONE)
            ]);
            return;
        }
        java.invoke(view, 'setVisibility', [
            javaInt(VISIBLE$2)
        ]);
        setMargin(java, view, -Math.round(height * 2));
        java.invoke(view, 'setImageURI', [
            javaString(url)
        ]);
        if (!taps) return;
        java.invoke(view, 'setTag', [
            javaInt(CLICK_TAG),
            taps.click ?? {
                type: 'null'
            }
        ]);
        java.invoke(view, 'setTag', [
            javaInt(LONG_CLICK_TAG),
            taps.long ?? {
                type: 'null'
            }
        ]);
        if (taps.touch) {
            java.invoke(view, 'setOnTouchListener', [
                java.construct(taps.touch, [
                    view,
                    javaBoolean(true)
                ])
            ]);
        }
    };
    showCopy.__closure = {
        javaInt,
        GONE,
        VISIBLE: VISIBLE$2,
        setMargin,
        javaString,
        CLICK_TAG,
        LONG_CLICK_TAG,
        javaBoolean
    };
    showCopy.__workletHash = 6086468390297;
    showCopy.__initData = _worklet_6086468390297_init_data;
    showCopy.__stackDetails = _e;
    return showCopy;
}();
/**
 * @description Moves a group's avatar to its last bubble: hides it on the group's first row, and on its last row shows Discord's own avatar view with the author's picture, decoration and taps, level with the bubble's bottom.
 */ var _worklet_5607943984534_init_data = {
    code: "(function placeAvatar_uiRowTs15(java,config,row,picture,info,taps){const{viewIn,javaString,javaInt,INVISIBLE,showCopy,freeDecoration,move}=this.__closure;const avatar=viewIn(java,row,config.ids.author_avatar);const decoration=viewIn(java,row,config.ids.author_avatar_decoration);if(!avatar)return;if(!picture.end){if(!picture.start)return;java.setAssociatedObject(row,config.keys.avatar,javaString('hidden'));java.invoke(avatar,'setVisibility',[javaInt(INVISIBLE)]);if(decoration)java.invoke(decoration,'setVisibility',[javaInt(INVISIBLE)]);return;}const shift={x:0,y:picture.bottom-picture.top-picture.height};if(!picture.start){java.setAssociatedObject(row,config.keys.avatar,javaString('copy'));showCopy(java,avatar,info===null||info===void 0?void 0:info.avatar,picture.height,taps);if(decoration){freeDecoration(java,decoration,picture.height);showCopy(java,decoration,info===null||info===void 0?void 0:info.decoration,picture.height,undefined);}}move(java,avatar,shift);move(java,decoration,shift);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var placeAvatar = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var placeAvatar = function placeAvatar(java, config, row, picture, info, taps) {
        var avatar = viewIn(java, row, config.ids.author_avatar);
        var decoration = viewIn(java, row, config.ids.author_avatar_decoration);
        if (!avatar) return;
        if (!picture.end) {
            if (!picture.start) return;
            java.setAssociatedObject(row, config.keys.avatar, javaString('hidden'));
            java.invoke(avatar, 'setVisibility', [
                javaInt(INVISIBLE)
            ]);
            if (decoration) java.invoke(decoration, 'setVisibility', [
                javaInt(INVISIBLE)
            ]);
            return;
        }
        var shift = {
            x: 0,
            y: picture.bottom - picture.top - picture.height
        };
        if (!picture.start) {
            java.setAssociatedObject(row, config.keys.avatar, javaString('copy'));
            showCopy(java, avatar, info?.avatar, picture.height, taps);
            if (decoration) {
                freeDecoration(java, decoration, picture.height);
                showCopy(java, decoration, info?.decoration, picture.height, undefined);
            }
        }
        move(java, avatar, shift);
        move(java, decoration, shift);
    };
    placeAvatar.__closure = {
        viewIn,
        javaString,
        javaInt,
        INVISIBLE,
        showCopy,
        freeDecoration,
        move
    };
    placeAvatar.__workletHash = 5607943984534;
    placeAvatar.__initData = _worklet_5607943984534_init_data;
    placeAvatar.__stackDetails = _e;
    return placeAvatar;
}();
/**
 * @description Reads the taps Discord gave a group's first avatar, for the copy by its last bubble.
 */ var _worklet_13270113228763_init_data = {
    code: "(function readTaps_uiRowTs16(java,config,row){const{viewIn,javaReference,javaInt,CLICK_TAG,LONG_CLICK_TAG,javaText}=this.__closure;const avatar=viewIn(java,row,config.ids.author_avatar);if(!avatar)return;const listeners=javaReference(java.getField(avatar,'mListenerInfo'));const touch=listeners?javaReference(java.getField(listeners,'mOnTouchListener')):null;return{click:javaReference(java.invoke(avatar,'getTag',[javaInt(CLICK_TAG)])),long:javaReference(java.invoke(avatar,'getTag',[javaInt(LONG_CLICK_TAG)])),touch:touch?javaText(java.className(touch)):undefined};})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var readTaps = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var readTaps = function readTaps(java, config, row) {
        var avatar = viewIn(java, row, config.ids.author_avatar);
        if (!avatar) return;
        var listeners = javaReference(java.getField(avatar, 'mListenerInfo'));
        var touch = listeners ? javaReference(java.getField(listeners, 'mOnTouchListener')) : null;
        return {
            click: javaReference(java.invoke(avatar, 'getTag', [
                javaInt(CLICK_TAG)
            ])),
            long: javaReference(java.invoke(avatar, 'getTag', [
                javaInt(LONG_CLICK_TAG)
            ])),
            touch: touch ? javaText(java.className(touch)) : undefined
        };
    };
    readTaps.__closure = {
        viewIn,
        javaReference,
        javaInt,
        CLICK_TAG,
        LONG_CLICK_TAG,
        javaText
    };
    readTaps.__workletHash = 13270113228763;
    readTaps.__initData = _worklet_13270113228763_init_data;
    readTaps.__stackDetails = _e;
    return readTaps;
}();
/**
 * @description Rounds a media mosaic's corners to a radius, keeping Discord's own outline to put back, or puts it back.
 * @param radius The radius in pixels, or `undefined` for Discord's own.
 */ var _worklet_11893332512676_init_data = {
    code: "(function roundMosaic_uiRowTs17(java,config,mosaic,radius){const{javaReference,javaText,javaString,javaInt}=this.__closure;const{media:media,mediaRadius:mediaRadius}=config.keys;const saved=javaReference(java.getAssociatedObject(mosaic,media));const rounded=radius===undefined?undefined:String(Math.round(radius));if(javaText(java.getAssociatedObject(mosaic,mediaRadius))===rounded)return;if(rounded===undefined){java.setAssociatedObject(mosaic,media,{type:'null'});java.setAssociatedObject(mosaic,mediaRadius,{type:'null'});if(saved)java.invoke(mosaic,'setOutlineProvider',[saved]);return;}const own=saved!==null&&saved!==void 0?saved:javaReference(java.invoke(mosaic,'getOutlineProvider',[]));const className=own?javaText(java.className(own)):undefined;if(!own||!className)return;java.setAssociatedObject(mosaic,media,own);java.setAssociatedObject(mosaic,mediaRadius,javaString(rounded));java.invoke(mosaic,'setOutlineProvider',[java.construct(className,[javaInt(Number(rounded))])]);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var roundMosaic = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var roundMosaic = function roundMosaic(java, config, mosaic, radius) {
        var _config_keys = config.keys, media = _config_keys.media, mediaRadius = _config_keys.mediaRadius;
        var saved = javaReference(java.getAssociatedObject(mosaic, media));
        var rounded = radius === undefined ? undefined : String(Math.round(radius));
        if (javaText(java.getAssociatedObject(mosaic, mediaRadius)) === rounded) return;
        if (rounded === undefined) {
            java.setAssociatedObject(mosaic, media, {
                type: 'null'
            });
            java.setAssociatedObject(mosaic, mediaRadius, {
                type: 'null'
            });
            if (saved) java.invoke(mosaic, 'setOutlineProvider', [
                saved
            ]);
            return;
        }
        var own = saved ?? javaReference(java.invoke(mosaic, 'getOutlineProvider', []));
        var className = own ? javaText(java.className(own)) : undefined;
        if (!own || !className) return;
        java.setAssociatedObject(mosaic, media, own);
        java.setAssociatedObject(mosaic, mediaRadius, javaString(rounded));
        // Discord's outline takes its radius when built, so a new one of its kind rounds the mosaic and its own stays untouched.
        java.invoke(mosaic, 'setOutlineProvider', [
            java.construct(className, [
                javaInt(Number(rounded))
            ])
        ]);
    };
    roundMosaic.__closure = {
        javaReference,
        javaText,
        javaString,
        javaInt
    };
    roundMosaic.__workletHash = 11893332512676;
    roundMosaic.__initData = _worklet_11893332512676_init_data;
    roundMosaic.__stackDetails = _e;
    return roundMosaic;
}();
/**
 * @description Paints a row: its bubble as the background, or Discord's own background without one.
 */ var _worklet_7181505552143_init_data = {
    code: "(function paintBackground_uiRowTs18(java,config,row,drawable){const{setBackground}=this.__closure;setBackground(java,config,row,drawable);})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var paintBackground = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var paintBackground = function paintBackground(java, config, row, drawable) {
        setBackground(java, config, row, drawable);
    };
    paintBackground.__closure = {
        setBackground
    };
    paintBackground.__workletHash = 7181505552143;
    paintBackground.__initData = _worklet_7181505552143_init_data;
    paintBackground.__stackDetails = _e;
    return paintBackground;
}();
/**
 * @description Puts a row back the way Discord laid it out: its padding, background, moves, clip and avatar.
 */ var _worklet_10568237457157_init_data = {
    code: "(function restoreRow_uiRowTs19(java,config,row){const{javaText,removeBubble,viewIn,roundMosaic,moveHeading,resetAvatar,rowKind,javaInt,javaNumber,javaFloat,javaBoolean}=this.__closure;const none={x:0,y:0};const original=javaText(java.getAssociatedObject(row,config.keys.padding));removeBubble(java,config,row);const mosaic=viewIn(java,row,config.ids.mosaic);if(mosaic)roundMosaic(java,config,mosaic,undefined);moveHeading(java,config,row,{name:none,avatar:none,reply:none},false);resetAvatar(java,config,row,rowKind(java,config,row));if(original){var _javaNumber,_javaNumber2;const[top,bottom]=original.split(',').map(Number);java.setAssociatedObject(row,config.keys.padding,{type:'null'});java.invoke(row,'setPadding',[javaInt((_javaNumber=javaNumber(java.invoke(row,'getPaddingLeft',[])))!==null&&_javaNumber!==void 0?_javaNumber:0),javaInt(top),javaInt((_javaNumber2=javaNumber(java.invoke(row,'getPaddingRight',[])))!==null&&_javaNumber2!==void 0?_javaNumber2:0),javaInt(bottom)]);}const accessories=viewIn(java,row,config.ids.accessories_view);if(accessories){java.invoke(accessories,'setPadding',[javaInt(0),javaInt(0),javaInt(0),javaInt(0)]);java.invoke(accessories,'setTranslationX',[javaFloat(0)]);java.invoke(accessories,'setClipToPadding',[javaBoolean(true)]);}})",
    location: "src/native/android/ui-row.ts",
    version: "3.19.4"
};
var restoreRow = function() {
    var _e = [
        new global.Error(),
        -12,
        -27
    ];
    var restoreRow = function restoreRow(java, config, row) {
        var none = {
            x: 0,
            y: 0
        };
        var original = javaText(java.getAssociatedObject(row, config.keys.padding));
        removeBubble(java, config, row);
        var mosaic = viewIn(java, row, config.ids.mosaic);
        if (mosaic) roundMosaic(java, config, mosaic, undefined);
        moveHeading(java, config, row, {
            name: none,
            avatar: none,
            reply: none
        }, false);
        resetAvatar(java, config, row, rowKind(java, config, row));
        if (original) {
            var _original_split_map = _sliced_to_array(original.split(',').map(Number), 2), top = _original_split_map[0], bottom = _original_split_map[1];
            java.setAssociatedObject(row, config.keys.padding, {
                type: 'null'
            });
            java.invoke(row, 'setPadding', [
                javaInt(javaNumber(java.invoke(row, 'getPaddingLeft', [])) ?? 0),
                javaInt(top),
                javaInt(javaNumber(java.invoke(row, 'getPaddingRight', [])) ?? 0),
                javaInt(bottom)
            ]);
        }
        var accessories = viewIn(java, row, config.ids.accessories_view);
        if (accessories) {
            java.invoke(accessories, 'setPadding', [
                javaInt(0),
                javaInt(0),
                javaInt(0),
                javaInt(0)
            ]);
            java.invoke(accessories, 'setTranslationX', [
                javaFloat(0)
            ]);
            java.invoke(accessories, 'setClipToPadding', [
                javaBoolean(true)
            ]);
        }
    };
    restoreRow.__closure = {
        javaText,
        removeBubble,
        viewIn,
        roundMosaic,
        moveHeading,
        resetAvatar,
        rowKind,
        javaInt,
        javaNumber,
        javaFloat,
        javaBoolean
    };
    restoreRow.__workletHash = 10568237457157;
    restoreRow.__initData = _worklet_10568237457157_init_data;
    restoreRow.__stackDetails = _e;
    return restoreRow;
}();var STATE_KEY$3 = '__unboundChatBubblesAndroid';
var MAX_CACHED$1 = 400;
var WIDTH_TOLERANCE$1 = 1;
var HEIGHT_TOLERANCE = 1;
var MOSAIC_DEPTH = 4;
/** `ViewGroup.onLayout`'s parameters. */ var LAYOUT_PARAMETERS = [
    'boolean',
    'int',
    'int',
    'int',
    'int'
];
/** `View.MeasureSpec`: the size bits, and the mode that fixes the size. */ var MEASURE_SIZE = 0x3fffffff;
var MEASURE_EXACTLY = 0x40000000;
/** The method that paints Discord's mention and highlight tint behind a row, and the fields it reads the colors from. */ /** A message's bubble, its blur's shader, and which blurred background that came from, -1 for none. */ var _worklet_4172651102464_init_data$1 = {
    code: "(function holder_workletsTs1(){return globalThis;})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var holder$2 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var holder = function holder() {
        return globalThis;
    };
    holder.__closure = {};
    holder.__workletHash = 4172651102464;
    holder.__initData = _worklet_4172651102464_init_data$1;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_913998714540_init_data = {
    code: "(function remember_workletsTs2(map,key,value){const{MAX_CACHED}=this.__closure;map.delete(key);map.set(key,value);if(map.size>MAX_CACHED)map.delete(map.keys().next().value);})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var remember$2 = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var remember = function remember(map, key, value) {
        map.delete(key);
        map.set(key, value);
        if (map.size > MAX_CACHED$1) map.delete(map.keys().next().value);
    };
    remember.__closure = {
        MAX_CACHED: MAX_CACHED$1
    };
    remember.__workletHash = 913998714540;
    remember.__initData = _worklet_913998714540_init_data;
    remember.__stackDetails = _e;
    return remember;
}();
var _worklet_2255527453276_init_data = {
    code: "(function keyOf_workletsTs3(view){return'value'in view?String(view.value):'';})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var keyOf$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var keyOf = function keyOf(view) {
        return 'value' in view ? String(view.value) : '';
    };
    keyOf.__closure = {};
    keyOf.__workletHash = 2255527453276;
    keyOf.__initData = _worklet_2255527453276_init_data;
    keyOf.__stackDetails = _e;
    return keyOf;
}();
var _worklet_6389482679052_init_data = {
    code: "(function textField_workletsTs4(java,from,name){const{javaText}=this.__closure;try{return javaText(java.getField(from,name));}catch{return undefined;}})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var textField = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var textField = function textField(java, from, name) {
        try {
            return javaText(java.getField(from, name));
        } catch (unused) {
            // A build without the field shows no such value.
            return undefined;
        }
    };
    textField.__closure = {
        javaText
    };
    textField.__workletHash = 6389482679052;
    textField.__initData = _worklet_6389482679052_init_data;
    textField.__stackDetails = _e;
    return textField;
}(); // Ids come wrapped, such as `UserId(id=263689920210534400)`, whose text keeps every digit, or as longs, which a JS number rounds but still tells apart.
var _worklet_7397665241338_init_data = {
    code: "(function idField_workletsTs5(java,from,name){const{javaReference,javaText,javaNumber}=this.__closure;try{var _javaNumber,_text$match;const value=java.getField(from,name);const wrapped=javaReference(value);const text=wrapped?javaText(java.invoke(wrapped,'toString',[])):String((_javaNumber=javaNumber(value))!==null&&_javaNumber!==void 0?_javaNumber:'');return text===null||text===void 0||(_text$match=text.match(/\\d+/))===null||_text$match===void 0?void 0:_text$match[0];}catch{return undefined;}})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var idField = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var idField = function idField(java, from, name) {
        try {
            var value = java.getField(from, name);
            var wrapped = javaReference(value);
            var text = wrapped ? javaText(java.invoke(wrapped, 'toString', [])) : String(javaNumber(value) ?? '');
            return text?.match(/\d+/)?.[0];
        } catch (unused) {
            // A build without the field shows no such value.
            return undefined;
        }
    };
    idField.__closure = {
        javaReference,
        javaText,
        javaNumber
    };
    idField.__workletHash = 7397665241338;
    idField.__initData = _worklet_7397665241338_init_data;
    idField.__stackDetails = _e;
    return idField;
}(); // Discord reuses its message row outside the chat, such as in the in-app notification banner, which gets no bubble.
// The banner's host holds that one row, while the chat list holds its rows and spacers. A row bound before it is
// attached has no parent yet and counts as the chat's; its layout checks again. The list re-adds its rows one by one as it
// lays them out, so the bottom row is laid out while it is the only child; the chat list already seen still counts.
var _worklet_7636995275675_init_data = {
    code: "(function inChatList_workletsTs6(java,row,list){const{javaReference,javaFlag,javaNumber}=this.__closure;var _javaNumber;const parent=javaReference(java.invoke(row,'getParent',[]));return!parent||list!==null&&javaFlag(java.invoke(list,'equals',[parent]))||((_javaNumber=javaNumber(java.invoke(parent,'getChildCount',[])))!==null&&_javaNumber!==void 0?_javaNumber:0)>1;})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var inChatList = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var inChatList = function inChatList(java, row, list) {
        var parent = javaReference(java.invoke(row, 'getParent', []));
        return !parent || list !== null && javaFlag(java.invoke(list, 'equals', [
            parent
        ])) || (javaNumber(java.invoke(parent, 'getChildCount', [])) ?? 0) > 1;
    };
    inChatList.__closure = {
        javaReference,
        javaFlag,
        javaNumber
    };
    inChatList.__workletHash = 7636995275675;
    inChatList.__initData = _worklet_7636995275675_init_data;
    inChatList.__stackDetails = _e;
    return inChatList;
}(); // Rows draw their bubbles past their own bounds, into the room of the rows around them.
var _worklet_2677572257262_init_data = {
    code: "(function unclipList_workletsTs7(current,row){const{javaReference,javaFlag,javaBoolean}=this.__closure;const{java:java}=current;const list=javaReference(java.invoke(row,'getParent',[]));if(!list||current.list&&javaFlag(java.invoke(current.list,'equals',[list])))return;current.list=list;java.invoke(list,'setClipChildren',[javaBoolean(false)]);})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var unclipList = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var unclipList = function unclipList(current, row) {
        var java = current.java;
        var list = javaReference(java.invoke(row, 'getParent', []));
        // Each chat screen has its own list.
        if (!list || current.list && javaFlag(java.invoke(current.list, 'equals', [
            list
        ]))) return;
        current.list = list;
        java.invoke(list, 'setClipChildren', [
            javaBoolean(false)
        ]);
    };
    unclipList.__closure = {
        javaReference,
        javaFlag,
        javaBoolean
    };
    unclipList.__workletHash = 2677572257262;
    unclipList.__initData = _worklet_2677572257262_init_data;
    unclipList.__stackDetails = _e;
    return unclipList;
}();
/**
 * @description Lays the chat list out again after rows changed size outside its layout pass. React Native drops the list's own layout requests, so a row padded from the JS thread keeps its old height until the list is measured and laid out by hand.
 */ var _worklet_16114260780275_init_data = {
    code: "(function relayoutList_workletsTs8(){const{holder,STATE_KEY,javaFlag,javaNumber,javaInt,MEASURE_SIZE,MEASURE_EXACTLY,reportWorkletError}=this.__closure;const current=holder()[STATE_KEY];const list=current===null||current===void 0?void 0:current.list;if(!current||!list)return;const{java:java}=current;try{if(!javaFlag(java.invoke(list,'isLayoutRequested',[])))return;const[left,top,right,bottom]=['getLeft','getTop','getRight','getBottom'].map(function(name){var _javaNumber;return(_javaNumber=javaNumber(java.invoke(list,name,[])))!==null&&_javaNumber!==void 0?_javaNumber:0;});const exactly=function(size){return javaInt(size&MEASURE_SIZE|MEASURE_EXACTLY);};java.invoke(list,'measure',[exactly(right-left),exactly(bottom-top)]);java.invoke(list,'layout',[javaInt(left),javaInt(top),javaInt(right),javaInt(bottom)]);}catch(error){reportWorkletError('Chat Bubbles',error);}})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var relayoutList = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var relayoutList = function relayoutList() {
        var current = holder$2()[STATE_KEY$3];
        var list = current?.list;
        if (!current || !list) return;
        var java = current.java;
        try {
            if (!javaFlag(java.invoke(list, 'isLayoutRequested', []))) return;
            var _map = _sliced_to_array([
                'getLeft',
                'getTop',
                'getRight',
                'getBottom'
            ].map((name)=>javaNumber(java.invoke(list, name, [])) ?? 0), 4), left = _map[0], top = _map[1], right = _map[2], bottom = _map[3];
            var exactly = (size)=>javaInt(size & MEASURE_SIZE | MEASURE_EXACTLY);
            java.invoke(list, 'measure', [
                exactly(right - left),
                exactly(bottom - top)
            ]);
            java.invoke(list, 'layout', [
                javaInt(left),
                javaInt(top),
                javaInt(right),
                javaInt(bottom)
            ]);
        } catch (error) {
            reportWorkletError('Chat Bubbles', error);
        }
    };
    relayoutList.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        javaFlag,
        javaNumber,
        javaInt,
        MEASURE_SIZE,
        MEASURE_EXACTLY,
        reportWorkletError
    };
    relayoutList.__workletHash = 16114260780275;
    relayoutList.__initData = _worklet_16114260780275_init_data;
    relayoutList.__stackDetails = _e;
    return relayoutList;
}();
// A bubble that blurs is drawn again once the chat background behind it is blurred anew, or first found.
var _worklet_16940069608110_init_data = {
    code: "(function drawableFor_workletsTs9(current,id,paint,height){const{prepareBlur,blurShader,bubbleDrawable,remember}=this.__closure;var _prepareBlur;const{java:java,list:list}=current;const generation=paint.blur&&list?(_prepareBlur=prepareBlur(java,list,paint.blur))!==null&&_prepareBlur!==void 0?_prepareBlur:-1:-1;const cached=current.drawables.get(id);if((cached===null||cached===void 0?void 0:cached.generation)===generation)return cached;const shader=generation===-1?undefined:blurShader(java);const drawable=bubbleDrawable(java,{...paint,width:paint.rowWidth,height:height,...(shader?{backdrop:shader}:{})},current.config.layerId);if(!drawable)return null;const made={drawable:drawable,shader:shader,generation:generation};remember(current.drawables,id,made);return made;})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var drawableFor = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var drawableFor = function drawableFor(current, id, paint, height) {
        var java = current.java, list = current.list;
        var generation = paint.blur && list ? prepareBlur(java, list, paint.blur) ?? -1 : -1;
        var cached = current.drawables.get(id);
        if (cached?.generation === generation) return cached;
        var shader = generation === -1 ? undefined : blurShader(java);
        var drawable = bubbleDrawable$1(java, {
            ...paint,
            width: paint.rowWidth,
            height,
            ...shader ? {
                backdrop: shader
            } : {}
        }, current.config.layerId);
        if (!drawable) return null;
        var made = {
            drawable,
            shader,
            generation
        };
        remember$2(current.drawables, id, made);
        return made;
    };
    drawableFor.__closure = {
        prepareBlur,
        blurShader,
        bubbleDrawable: bubbleDrawable$1,
        remember: remember$2
    };
    drawableFor.__workletHash = 16940069608110;
    drawableFor.__initData = _worklet_16940069608110_init_data;
    drawableFor.__stackDetails = _e;
    return drawableFor;
}();
var _worklet_16292864076666_init_data = {
    code: "(function paintRow_workletsTs10(current,row,id,kind){const{javaNumber,WIDTH_TOLERANCE,remember,keyOf,padRow,resetAvatar,viewIn,roundMosaic,paintBackground,trackBlur,moveHeading,placeAvatar,drawableFor}=this.__closure;var _drawn$drawable;const{java:java,config:config}=current;const paint=current.paints.get(id);const width=javaNumber(java.invoke(row,'getWidth',[]));const fits=paint&&width!==undefined&&(width===0||Math.abs(width-paint.rowWidth)<=WIDTH_TOLERANCE);remember(current.touched,keyOf(row),row);if(paint&&fits)current.waiting.delete(keyOf(row));else current.waiting.add(keyOf(row));padRow(java,config,row,kind);resetAvatar(java,config,row,kind);const mosaic=viewIn(java,row,config.ids.mosaic);if(mosaic)roundMosaic(java,config,mosaic,fits?paint===null||paint===void 0?void 0:paint.mediaRadius:undefined);if(!paint||!fits){paintBackground(java,config,row,null);trackBlur(java,row,null,undefined);const fallback=config.fallback;const none={x:0,y:0};const starts=kind!=='next';moveHeading(java,config,row,{name:starts&&fallback?fallback.name:none,avatar:starts&&fallback?fallback.avatar:none,reply:starts&&fallback?fallback.reply:none},true,true);if(starts&&fallback!==null&&fallback!==void 0&&fallback.hideStart){placeAvatar(java,config,row,{start:true,end:false,author:'',bottom:0,top:0,height:0},undefined,undefined);}return false;}const drawn=drawableFor(current,id,paint,paint.rowHeight);paintBackground(java,config,row,(_drawn$drawable=drawn===null||drawn===void 0?void 0:drawn.drawable)!==null&&_drawn$drawable!==void 0?_drawn$drawable:null);trackBlur(java,row,viewIn(java,row,config.layerId),drawn===null||drawn===void 0?void 0:drawn.shader);moveHeading(java,config,row,paint);if(paint.picture){var _current$infos$get,_current$pictures$get;placeAvatar(java,config,row,paint.picture,(_current$infos$get=current.infos.get(id))!==null&&_current$infos$get!==void 0&&_current$infos$get.avatar?current.infos.get(id):(_current$pictures$get=current.pictures.get(paint.picture.author))!==null&&_current$pictures$get!==void 0?_current$pictures$get:{avatar:paint.picture.url,decoration:paint.picture.decoration},current.taps.get(paint.picture.author));}return true;})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var paintRow = function() {
    var _e = [
        new global.Error(),
        -14,
        -27
    ];
    var paintRow = function paintRow(current, row, id, kind) {
        var java = current.java, config = current.config;
        var paint = current.paints.get(id);
        var width = javaNumber(java.invoke(row, 'getWidth', []));
        // A row Discord just made has no width until its first layout, which gives it the list's.
        var fits = paint && width !== undefined && (width === 0 || Math.abs(width - paint.rowWidth) <= WIDTH_TOLERANCE$1);
        remember$2(current.touched, keyOf$1(row), row);
        if (paint && fits) current.waiting.delete(keyOf$1(row));
        else current.waiting.add(keyOf$1(row));
        padRow(java, config, row, kind);
        resetAvatar(java, config, row, kind);
        var mosaic = viewIn(java, row, config.ids.mosaic);
        if (mosaic) roundMosaic(java, config, mosaic, fits ? paint?.mediaRadius : undefined);
        if (!paint || !fits) {
            paintBackground(java, config, row, null);
            trackBlur(java, row, null, undefined);
            var fallback = config.fallback;
            var none = {
                x: 0,
                y: 0
            };
            var starts = kind !== 'next';
            moveHeading(java, config, row, {
                name: starts && fallback ? fallback.name : none,
                avatar: starts && fallback ? fallback.avatar : none,
                reply: starts && fallback ? fallback.reply : none
            }, true, true);
            if (starts && fallback?.hideStart) {
                placeAvatar(java, config, row, {
                    start: true,
                    end: false,
                    bottom: 0,
                    top: 0,
                    height: 0
                }, undefined, undefined);
            }
            return false;
        }
        var drawn = drawableFor(current, id, paint, paint.rowHeight);
        paintBackground(java, config, row, drawn?.drawable ?? null);
        trackBlur(java, row, viewIn(java, row, config.layerId), drawn?.shader);
        moveHeading(java, config, row, paint);
        if (paint.picture) {
            placeAvatar(java, config, row, paint.picture, current.infos.get(id)?.avatar ? current.infos.get(id) : current.pictures.get(paint.picture.author) ?? {
                avatar: paint.picture.url,
                decoration: paint.picture.decoration
            }, current.taps.get(paint.picture.author));
        }
        return true;
    };
    paintRow.__closure = {
        javaNumber,
        WIDTH_TOLERANCE: WIDTH_TOLERANCE$1,
        remember: remember$2,
        keyOf: keyOf$1,
        padRow,
        resetAvatar,
        viewIn,
        roundMosaic,
        paintBackground,
        trackBlur,
        moveHeading,
        placeAvatar,
        drawableFor
    };
    paintRow.__workletHash = 16292864076666;
    paintRow.__initData = _worklet_16292864076666_init_data;
    paintRow.__stackDetails = _e;
    return paintRow;
}();
var _worklet_17120633685386_init_data = {
    code: "(function noteMessage_workletsTs11(current,row,id,message,kind){const{javaReference,idField,textField,remember,readTaps}=this.__closure;const{java:java}=current;const bridge=javaReference(message);if(!bridge)return;const key=idField(java,bridge,'authorId');const channel=idField(java,bridge,'channelId');if(channel&&channel!==current.channel){current.channel=channel;current.pictures.clear();current.taps.clear();}const info={avatar:textField(java,bridge,'avatarURL'),decoration:textField(java,bridge,'avatarDecorationURL'),author:key};remember(current.infos,id,info);if(kind==='next'||!key)return;if(info.avatar)remember(current.pictures,key,info);const taps=readTaps(java,current.config,row);if(taps)remember(current.taps,key,taps);})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var noteMessage = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var noteMessage = function noteMessage(current, row, id, message, kind) {
        var java = current.java;
        var bridge = javaReference(message);
        if (!bridge) return;
        var key = idField(java, bridge, 'authorId');
        var channel = idField(java, bridge, 'channelId');
        // A member's picture can differ between servers, so a new channel starts without any.
        if (channel && channel !== current.channel) {
            current.channel = channel;
            current.pictures.clear();
            current.taps.clear();
        }
        var info = {
            avatar: textField(java, bridge, 'avatarURL'),
            decoration: textField(java, bridge, 'avatarDecorationURL'),
            author: key
        };
        remember$2(current.infos, id, info);
        if (kind === 'next' || !key) return;
        // A group's first row always carries the author's picture, for later rows that may not.
        if (info.avatar) remember$2(current.pictures, key, info);
        var taps = readTaps(java, current.config, row);
        if (taps) remember$2(current.taps, key, taps);
    };
    noteMessage.__closure = {
        javaReference,
        idField,
        textField,
        remember: remember$2,
        readTaps
    };
    noteMessage.__workletHash = 17120633685386;
    noteMessage.__initData = _worklet_17120633685386_init_data;
    noteMessage.__stackDetails = _e;
    return noteMessage;
}();
/**
 * @description Lays out and paints each row right after Discord binds it, from a hook on the UI thread: a measured message gets its bubble, moves and avatar at once, and any other row gets its room and Discord's own look until it is measured.
 * @param scope The plugin's UI scope.
 * @param bind The message view class and its bind method.
 * @param config The row views, room, inset and fallback layout.
 * @param needsBubble Wakes the JS thread for a row whose message has no paint yet.
 */ var _worklet_4898326890293_init_data = {
    code: "(function installRowHooks_workletsTs12(scope,bind,config,needsBubble){const{holder,STATE_KEY,installBlurScroll,javaReference,inChatList,javaText,rowKind,unclipList,noteMessage,remember,paintRow,reportWorkletError,LAYOUT_PARAMETERS,javaNumber,keyOf,HEIGHT_TOLERANCE}=this.__closure;const java=scope.java;const hooks=scope.hooks;const current={java:java,config:config,messageView:bind.messageView,paints:new Map(),drawables:new Map(),rows:new Map(),waiting:new Set(),touched:new Map(),infos:new Map(),pictures:new Map(),taps:new Map(),channel:undefined,bars:new Map(),list:null};holder()[STATE_KEY]=current;installBlurScroll(hooks,java);hooks.hook(bind.messageView,bind.bindName,bind.bindParameters,{notify:'after'},function(event){const row=javaReference(event.self);if(!row||!inChatList(java,row,current.list))return;try{var _event$args;const id=javaText(java.getField(row,current.config.idField));if(!id)return;const kind=rowKind(java,current.config,row);unclipList(current,row);noteMessage(current,row,id,(_event$args=event.args)===null||_event$args===void 0?void 0:_event$args[0],kind);remember(current.rows,id,row);if(!paintRow(current,row,id,kind)&&event.self)needsBubble(event.self);}catch(error){reportWorkletError('Chat Bubbles',error);}});hooks.hook(bind.accessories,'onLayout',LAYOUT_PARAMETERS,{notify:'after'},function(event){const accessories=javaReference(event.self);if(!accessories||holder()[STATE_KEY]!==current)return;try{var _javaNumber;const row=javaReference(java.invoke(accessories,'getParent',[]));const id=row?javaText(java.getField(row,current.config.idField)):undefined;if(!row||!id||!inChatList(java,row,current.list))return;const paint=current.paints.get(id);const height=(_javaNumber=javaNumber(java.invoke(row,'getHeight',[])))!==null&&_javaNumber!==void 0?_javaNumber:0;if(current.waiting.has(keyOf(row))||!paint||Math.abs(height-paint.rowHeight)>HEIGHT_TOLERANCE){needsBubble(row);}}catch(error){reportWorkletError('Chat Bubbles',error);}});})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var installRowHooks = function() {
    var _e = [
        new global.Error(),
        -17,
        -27
    ];
    var installRowHooks = function installRowHooks(scope, bind, config, needsBubble) {
        var java = scope.java;
        var hooks = scope.hooks;
        var current = {
            java,
            config,
            messageView: bind.messageView,
            paints: new Map(),
            drawables: new Map(),
            rows: new Map(),
            waiting: new Set(),
            touched: new Map(),
            infos: new Map(),
            pictures: new Map(),
            taps: new Map(),
            channel: undefined,
            bars: new Map(),
            list: null
        };
        holder$2()[STATE_KEY$3] = current;
        installBlurScroll(hooks, java);
        hooks.hook(bind.messageView, bind.bindName, bind.bindParameters, {
            notify: 'after'
        }, (event)=>{
            var row = javaReference(event.self);
            if (!row || !inChatList(java, row, current.list)) return;
            try {
                var id = javaText(java.getField(row, current.config.idField));
                if (!id) return;
                var kind = rowKind(java, current.config, row);
                unclipList(current, row);
                noteMessage(current, row, id, event.args?.[0], kind);
                remember$2(current.rows, id, row);
                if (!paintRow(current, row, id, kind) && event.self) needsBubble(event.self);
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        });
        // A row bound ahead of the scroll is laid out only once it shows, and media or reactions change a row's height later, so each layout of a row's content checks its paint still fits.
        hooks.hook(bind.accessories, 'onLayout', LAYOUT_PARAMETERS, {
            notify: 'after'
        }, (event)=>{
            var accessories = javaReference(event.self);
            if (!accessories || holder$2()[STATE_KEY$3] !== current) return;
            try {
                var row = javaReference(java.invoke(accessories, 'getParent', []));
                var id = row ? javaText(java.getField(row, current.config.idField)) : undefined;
                if (!row || !id || !inChatList(java, row, current.list)) return;
                var paint = current.paints.get(id);
                var height = javaNumber(java.invoke(row, 'getHeight', [])) ?? 0;
                if (current.waiting.has(keyOf$1(row)) || !paint || Math.abs(height - paint.rowHeight) > HEIGHT_TOLERANCE) {
                    needsBubble(row);
                }
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        });
    };
    installRowHooks.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        installBlurScroll,
        javaReference,
        inChatList,
        javaText,
        rowKind,
        unclipList,
        noteMessage,
        remember: remember$2,
        paintRow,
        reportWorkletError,
        LAYOUT_PARAMETERS,
        javaNumber,
        keyOf: keyOf$1,
        HEIGHT_TOLERANCE
    };
    installRowHooks.__workletHash = 4898326890293;
    installRowHooks.__initData = _worklet_4898326890293_init_data;
    installRowHooks.__stackDetails = _e;
    return installRowHooks;
}();
/**
 * @description Rounds a media mosaic as its message's bubble asks, from the mosaic's own layout pass, which runs after its row is bound.
 * @param mosaic The mosaic's list view.
 */ var _worklet_4391836333610_init_data = {
    code: "(function roundMosaicOf_workletsTs13(mosaic){const{holder,STATE_KEY,MOSAIC_DEPTH,javaReference,javaText,roundMosaic}=this.__closure;const current=holder()[STATE_KEY];if(!current)return;const{java:java,config:config}=current;let row=mosaic;for(let depth=0;row&&depth<MOSAIC_DEPTH;depth++){row=javaReference(java.invoke(row,'getParent',[]));if(row&&javaText(java.className(row))===current.messageView)break;}if(!row||javaText(java.className(row))!==current.messageView)return;const id=javaText(java.getField(row,config.idField));const paint=id?current.paints.get(id):undefined;roundMosaic(java,config,mosaic,paint===null||paint===void 0?void 0:paint.mediaRadius);})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var roundMosaicOf = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var roundMosaicOf = function roundMosaicOf(mosaic) {
        var current = holder$2()[STATE_KEY$3];
        if (!current) return;
        var java = current.java, config = current.config;
        var row = mosaic;
        // The mosaic sits in a media item, in the row's accessories list, in the row.
        for(var depth = 0; row && depth < MOSAIC_DEPTH; depth++){
            row = javaReference(java.invoke(row, 'getParent', []));
            if (row && javaText(java.className(row)) === current.messageView) break;
        }
        if (!row || javaText(java.className(row)) !== current.messageView) return;
        var id = javaText(java.getField(row, config.idField));
        var paint = id ? current.paints.get(id) : undefined;
        roundMosaic(java, config, mosaic, paint?.mediaRadius);
    };
    roundMosaicOf.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        MOSAIC_DEPTH,
        javaReference,
        javaText,
        roundMosaic
    };
    roundMosaicOf.__workletHash = 4391836333610;
    roundMosaicOf.__initData = _worklet_4391836333610_init_data;
    roundMosaicOf.__stackDetails = _e;
    return roundMosaicOf;
}();
/**
 * @description Stops Discord painting its mention and highlight tint behind rows with a bubble, which shows the mention itself, and tells the JS thread the tint's bar color.
 * @param scope The plugin's UI scope.
 * @param painter The tint's painter method and color fields.
 * @param onBar Called with a message id and its bar color the first time it shows, or when it changes.
 */ var _worklet_8079828755290_init_data = {
    code: "(function installHighlightHook_workletsTs14(scope,painter,onBar){const{holder,STATE_KEY,javaReference,javaText,javaNumber,remember,reportWorkletError}=this.__closure;const java=scope.java;const hooks=scope.hooks;hooks.hook(painter.className,painter.method,['android.graphics.Canvas','android.view.View'],{notify:true},function(event){var _event$args;const current=holder()[STATE_KEY];const self=javaReference(event.self);const row=javaReference((_event$args=event.args)===null||_event$args===void 0?void 0:_event$args[1]);if(!current||!self||!row)return;try{const id=javaText(java.getField(row,current.config.idField));if(!id||!current.paints.has(id))return;const boxed=javaReference(java.getField(self,painter.bar));const bar=boxed?javaNumber(java.invoke(boxed,'intValue',[])):undefined;java.setField(self,painter.background,{type:'null'});java.setField(self,painter.bar,{type:'null'});if(bar!==undefined&&current.bars.get(id)!==bar){remember(current.bars,id,bar);onBar(id,bar);}}catch(error){reportWorkletError('Chat Bubbles',error);}});})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var installHighlightHook = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var installHighlightHook = function installHighlightHook(scope, painter, onBar) {
        var java = scope.java;
        var hooks = scope.hooks;
        hooks.hook(painter.className, painter.method, [
            'android.graphics.Canvas',
            'android.view.View'
        ], {
            notify: true
        }, (event)=>{
            var current = holder$2()[STATE_KEY$3];
            var self = javaReference(event.self);
            var row = javaReference(event.args?.[1]);
            if (!current || !self || !row) return;
            try {
                var id = javaText(java.getField(row, current.config.idField));
                if (!id || !current.paints.has(id)) return;
                var boxed = javaReference(java.getField(self, painter.bar));
                var bar = boxed ? javaNumber(java.invoke(boxed, 'intValue', [])) : undefined;
                java.setField(self, painter.background, {
                    type: 'null'
                });
                java.setField(self, painter.bar, {
                    type: 'null'
                });
                if (bar !== undefined && current.bars.get(id) !== bar) {
                    remember$2(current.bars, id, bar);
                    onBar(id, bar);
                }
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        });
    };
    installHighlightHook.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        javaReference,
        javaText,
        javaNumber,
        remember: remember$2,
        reportWorkletError
    };
    installHighlightHook.__workletHash = 8079828755290;
    installHighlightHook.__initData = _worklet_8079828755290_init_data;
    installHighlightHook.__stackDetails = _e;
    return installHighlightHook;
}();
/**
 * @description Remembers a message's measured paint and paints the row showing it, if it still does.
 * @param id The message.
 * @param paint Its bubble, moves and avatar, in pixels.
 * @param measured The handle of the row it was measured in, for a row bound before the hooks were installed.
 */ var _worklet_16145208872599_init_data = {
    code: "(function paintMessage_workletsTs15(id,paint,measured){const{holder,STATE_KEY,remember,javaText,unclipList,paintRow,rowKind,reportWorkletError}=this.__closure;const current=holder()[STATE_KEY];if(!current)return;remember(current.paints,id,paint);current.drawables.delete(id);const row=measured?{type:'handle',value:measured}:current.rows.get(id);if(!row)return;try{if(javaText(current.java.getField(row,current.config.idField))!==id)return;unclipList(current,row);remember(current.rows,id,row);paintRow(current,row,id,rowKind(current.java,current.config,row));}catch(error){reportWorkletError('Chat Bubbles',error);}})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var paintMessage = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var paintMessage = function paintMessage(id, paint, measured) {
        var current = holder$2()[STATE_KEY$3];
        if (!current) return;
        remember$2(current.paints, id, paint);
        current.drawables.delete(id);
        var row = measured ? {
            type: 'handle',
            value: measured
        } : current.rows.get(id);
        if (!row) return;
        try {
            if (javaText(current.java.getField(row, current.config.idField)) !== id) return;
            unclipList(current, row);
            remember$2(current.rows, id, row);
            paintRow(current, row, id, rowKind(current.java, current.config, row));
        } catch (error) {
            reportWorkletError('Chat Bubbles', error);
        }
    };
    paintMessage.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        remember: remember$2,
        javaText,
        unclipList,
        paintRow,
        rowKind,
        reportWorkletError
    };
    paintMessage.__workletHash = 16145208872599;
    paintMessage.__initData = _worklet_16145208872599_init_data;
    paintMessage.__stackDetails = _e;
    return paintMessage;
}();
/**
 * @description Changes the room, inset and fallback layout, forgets every paint, and lays out the rows on screen again.
 * @param config The new room, inset and fallback.
 */ var _worklet_5664727011739_init_data = {
    code: "(function setRowConfig_workletsTs16(config){const{holder,STATE_KEY,forgetBlurs,javaText,paintRow,rowKind,reportWorkletError}=this.__closure;const current=holder()[STATE_KEY];if(!current)return;current.config={...current.config,...config};current.paints.clear();current.drawables.clear();forgetBlurs();for(const[id,row]of current.rows){try{if(javaText(current.java.getField(row,current.config.idField))===id){paintRow(current,row,id,rowKind(current.java,current.config,row));}}catch(error){reportWorkletError('Chat Bubbles',error);}}})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var setRowConfig = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var setRowConfig = function setRowConfig(config) {
        var current = holder$2()[STATE_KEY$3];
        if (!current) return;
        current.config = {
            ...current.config,
            ...config
        };
        current.paints.clear();
        current.drawables.clear();
        forgetBlurs();
        for (var ref of current.rows){
            var _ref = _sliced_to_array(ref, 2), id = _ref[0], row = _ref[1];
            try {
                if (javaText(current.java.getField(row, current.config.idField)) === id) {
                    paintRow(current, row, id, rowKind(current.java, current.config, row));
                }
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        }
    };
    setRowConfig.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        forgetBlurs,
        javaText,
        paintRow,
        rowKind,
        reportWorkletError
    };
    setRowConfig.__workletHash = 5664727011739;
    setRowConfig.__initData = _worklet_5664727011739_init_data;
    setRowConfig.__stackDetails = _e;
    return setRowConfig;
}();
/**
 * @description Puts every row this side changed back the way Discord laid it out, and forgets everything.
 */ var _worklet_1910761235479_init_data = {
    code: "(function restoreRows_workletsTs17(){const{holder,STATE_KEY,restoreRow,reportWorkletError,javaBoolean,relayoutList,forgetBlurs}=this.__closure;const current=holder()[STATE_KEY];if(!current)return;for(const row of current.touched.values()){try{restoreRow(current.java,current.config,row);}catch(error){reportWorkletError('Chat Bubbles',error);}}if(current.list){current.java.invoke(current.list,'setClipChildren',[javaBoolean(true)]);relayoutList();}forgetBlurs();holder()[STATE_KEY]=undefined;})",
    location: "src/native/android/worklets.ts",
    version: "3.19.4"
};
var restoreRows = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var restoreRows = function restoreRows() {
        var current = holder$2()[STATE_KEY$3];
        if (!current) return;
        for (var row of current.touched.values()){
            try {
                restoreRow(current.java, current.config, row);
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        }
        if (current.list) {
            current.java.invoke(current.list, 'setClipChildren', [
                javaBoolean(true)
            ]);
            relayoutList();
        }
        forgetBlurs();
        holder$2()[STATE_KEY$3] = undefined;
    };
    restoreRows.__closure = {
        holder: holder$2,
        STATE_KEY: STATE_KEY$3,
        restoreRow,
        reportWorkletError,
        javaBoolean,
        relayoutList,
        forgetBlurs
    };
    restoreRows.__workletHash = 1910761235479;
    restoreRows.__initData = _worklet_1910761235479_init_data;
    restoreRows.__stackDetails = _e;
    return restoreRows;
}();var STATE_KEY$2 = '__unboundChatBubblesMosaics';
var MOSAIC_LAYOUT = 'com.discord.chat.presentation.message.view.mosaic_recycler.MosaicLayoutManager';
var LAYOUT_MANAGER = 'androidx.recyclerview.widget.a';
var RECYCLER_VIEW$1 = 'androidx.recyclerview.widget.RecyclerView';
var MAX_TRACKED$2 = 200;
/** The obfuscated names of the mosaic's layout pass, the width it lays its tiles out in, its list, and the width its list is measured to. */ /**
 * @description Finds the mosaic layout manager's layout pass, tile width field and list field by their shape, since Discord obfuscates their names.
 * @param java The plugin's Java bridge.
 * @returns The names, or `undefined` when this build lays media out differently.
 */ function mosaicShape(java) {
    var own;
    try {
        own = java.describe(MOSAIC_LAYOUT);
    } catch (unused) {
        // A build without the mosaic lays its media out some other way.
        return;
    }
    var layout = own.methods.find((method)=>!method.static && method.returnType === 'void' && method.parameters.length === 2);
    // Discord reads its fixed spacings into the first int fields when built, and sets the width it lays out in, the last, on each bind.
    var width = own.fields.filter((field)=>!field.static && field.type === 'int').at(-1);
    var base = java.describe(LAYOUT_MANAGER).fields.filter((field)=>!field.static);
    var list = base.find((field)=>field.type === RECYCLER_VIEW$1);
    // A layout manager keeps its list's measured width and height in its last two int fields, set before each layout pass, measuring ones too.
    var listWidth = base.filter((field)=>field.type === 'int').at(-2);
    if (!layout || !width || !list || !listWidth) return;
    return {
        layout: layout.name,
        parameters: layout.parameters,
        width: width.name,
        list: list.name,
        listWidth: listWidth.name
    };
}
var _worklet_4458090462369_init_data = {
    code: "(function narrow_uiMediaTs1(current,manager,key){const{javaNumber,MAX_TRACKED,javaInt}=this.__closure;var _javaNumber,_javaNumber2,_javaNumber3,_javaNumber4;const{java:java,shape:shape}=current;const width=(_javaNumber=javaNumber(java.getField(manager,shape.width)))!==null&&_javaNumber!==void 0?_javaNumber:0;const room=((_javaNumber2=javaNumber(java.getField(manager,shape.listWidth)))!==null&&_javaNumber2!==void 0?_javaNumber2:0)-((_javaNumber3=javaNumber(java.invoke(manager,'getPaddingLeft',[])))!==null&&_javaNumber3!==void 0?_javaNumber3:0)-((_javaNumber4=javaNumber(java.invoke(manager,'getPaddingRight',[])))!==null&&_javaNumber4!==void 0?_javaNumber4:0);if(room<=0||width<=room)return;const known=current.widths.get(key);if(!known||known.width!==width){current.widths.delete(key);current.widths.set(key,{manager:manager,width:width});if(current.widths.size>MAX_TRACKED){current.widths.delete(current.widths.keys().next().value);}}java.setField(manager,shape.width,javaInt(room));})",
    location: "src/native/android/ui-media.ts",
    version: "3.19.4"
};
var narrow = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var narrow = function narrow(current, manager, key) {
        var java = current.java, shape = current.shape;
        var width = javaNumber(java.getField(manager, shape.width)) ?? 0;
        // The list's width as this pass measures it, so the mosaic's height follows its narrower tiles.
        var room = (javaNumber(java.getField(manager, shape.listWidth)) ?? 0) - (javaNumber(java.invoke(manager, 'getPaddingLeft', [])) ?? 0) - (javaNumber(java.invoke(manager, 'getPaddingRight', [])) ?? 0);
        if (room <= 0 || width <= room) return;
        var known = current.widths.get(key);
        // Discord sets its width again on each bind; a width other than the one set here is its own.
        if (!known || known.width !== width) {
            current.widths.delete(key);
            current.widths.set(key, {
                manager,
                width
            });
            if (current.widths.size > MAX_TRACKED$2) {
                current.widths.delete(current.widths.keys().next().value);
            }
        }
        java.setField(manager, shape.width, javaInt(room));
    };
    narrow.__closure = {
        javaNumber,
        MAX_TRACKED: MAX_TRACKED$2,
        javaInt
    };
    narrow.__workletHash = 4458090462369;
    narrow.__initData = _worklet_4458090462369_init_data;
    narrow.__stackDetails = _e;
    return narrow;
}();
/**
 * @description Keeps Discord's media mosaics inside their bubbles, and rounds them as their bubbles ask: right before a mosaic lays its tiles out, narrows the width Discord sized them for to the width the bubble's padding leaves its list.
 * @param scope The plugin's UI scope.
 * @param shape The mosaic layout manager's obfuscated names.
 */ var _worklet_11350543116107_init_data = {
    code: "(function installMosaicHook_uiMediaTs2(scope,shape){const{STATE_KEY,MOSAIC_LAYOUT,javaReference,narrow,roundMosaicOf,reportWorkletError}=this.__closure;const java=scope.java;const hooks=scope.hooks;const current={java:java,shape:shape,widths:new Map()};globalThis[STATE_KEY]=current;hooks.hook(MOSAIC_LAYOUT,shape.layout,shape.parameters,{notify:true},function(event){const manager=javaReference(event.self);if(!manager||!('value'in manager)||globalThis[STATE_KEY]!==current){return;}try{narrow(current,manager,String(manager.value));const list=javaReference(java.getField(manager,shape.list));if(list)roundMosaicOf(list);}catch(error){reportWorkletError('Chat Bubbles',error);}});})",
    location: "src/native/android/ui-media.ts",
    version: "3.19.4"
};
var installMosaicHook = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var installMosaicHook = function installMosaicHook(scope, shape) {
        var java = scope.java;
        var hooks = scope.hooks;
        var current = {
            java,
            shape,
            widths: new Map()
        };
        globalThis[STATE_KEY$2] = current;
        hooks.hook(MOSAIC_LAYOUT, shape.layout, shape.parameters, {
            notify: true
        }, (event)=>{
            var manager = javaReference(event.self);
            if (!manager || !('value' in manager) || globalThis[STATE_KEY$2] !== current) {
                return;
            }
            try {
                narrow(current, manager, String(manager.value));
                var list = javaReference(java.getField(manager, shape.list));
                if (list) roundMosaicOf(list);
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        });
    };
    installMosaicHook.__closure = {
        STATE_KEY: STATE_KEY$2,
        MOSAIC_LAYOUT,
        javaReference,
        narrow,
        roundMosaicOf,
        reportWorkletError
    };
    installMosaicHook.__workletHash = 11350543116107;
    installMosaicHook.__initData = _worklet_11350543116107_init_data;
    installMosaicHook.__stackDetails = _e;
    return installMosaicHook;
}();
/**
 * @description Gives every mosaic narrowed for a bubble Discord's own width back and lays it out again.
 */ var _worklet_14401439010602_init_data = {
    code: "(function restoreMosaics_uiMediaTs3(){const{STATE_KEY,javaInt,javaReference,reportWorkletError}=this.__closure;const holder=globalThis;const current=holder[STATE_KEY];if(!current)return;const{java:java,shape:shape}=current;holder[STATE_KEY]=undefined;for(const{manager:manager,width:width}of current.widths.values()){try{java.setField(manager,shape.width,javaInt(width));const list=javaReference(java.getField(manager,shape.list));if(list)java.invoke(list,'requestLayout',[]);}catch(error){reportWorkletError('Chat Bubbles',error);}}})",
    location: "src/native/android/ui-media.ts",
    version: "3.19.4"
};
var restoreMosaics = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var restoreMosaics = function restoreMosaics() {
        var holder = globalThis;
        var current = holder[STATE_KEY$2];
        if (!current) return;
        var java = current.java, shape = current.shape;
        holder[STATE_KEY$2] = undefined;
        for (var ref of current.widths.values()){
            var manager = ref.manager, width = ref.width;
            try {
                java.setField(manager, shape.width, javaInt(width));
                var list = javaReference(java.getField(manager, shape.list));
                if (list) java.invoke(list, 'requestLayout', []);
            } catch (error) {
                reportWorkletError('Chat Bubbles', error);
            }
        }
    };
    restoreMosaics.__closure = {
        STATE_KEY: STATE_KEY$2,
        javaInt,
        javaReference,
        reportWorkletError
    };
    restoreMosaics.__workletHash = 14401439010602;
    restoreMosaics.__initData = _worklet_14401439010602_init_data;
    restoreMosaics.__stackDetails = _e;
    return restoreMosaics;
}();/** A view's place in its row, in pixels, as the main thread read it. */ /** A box in row pixels, as edges. */ var REACH = {
    depth: 4,
    views: 32
};
var VISIBLE$1 = 0;
/** The most steps the bridge takes in one batch. */ var MAX_BATCH = 64;
/** The row views the measure reads; the reply spine and avatar decoration only move, so their places are never read. */ var MEASURED_VIEWS = [
    'header',
    'author_name',
    'timestamp',
    'reply_preview_view',
    'reply_leading_views',
    'reply_text',
    'accessories_view',
    'author_avatar',
    'mosaic'
];
var COLOR_DRAWABLE = 'android.graphics.drawable.ColorDrawable';
var CARD_DRAWABLES = [
    'GradientDrawable',
    'ShapeDrawable',
    'MaterialShapeDrawable'
];
/** One consistent read of a laid-out row: every view the measure needs, taken in one pass on the main thread. */ /** Reads waiting for the next batch, each with what to do with its result. */ /** A view in an item's tree, as far as the reads reached. */ var _worklet_12089304716254_init_data = {
    code: "(function queue_uiMeasureTs1(into,op,take=function(){}){into.ops.push(op);into.takes.push(take);})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var queue = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var queue = function queue(into, op) {
        var take = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ()=>{};
        into.ops.push(op);
        into.takes.push(take);
    };
    queue.__closure = {};
    queue.__workletHash = 12089304716254;
    queue.__initData = _worklet_12089304716254_init_data;
    queue.__stackDetails = _e;
    return queue;
}();
var _worklet_12011150862393_init_data = {
    code: "(function invoke_uiMeasureTs2(handle,name,args=[]){return{op:'invoke',handle:handle,name:name,args:args};})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var invoke = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var invoke = function invoke(handle, name) {
        var args = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
        return {
            op: 'invoke',
            handle,
            name,
            args
        };
    };
    invoke.__closure = {};
    invoke.__workletHash = 12011150862393;
    invoke.__initData = _worklet_12011150862393_init_data;
    invoke.__stackDetails = _e;
    return invoke;
}(); // Each batch is one bridge call; a result's take may queue more reads, which go in a later one.
var _worklet_13615665351630_init_data = {
    code: "(function drain_uiMeasureTs3(java,from){const{MAX_BATCH}=this.__closure;while(from.ops.length){const ops=from.ops.splice(0,MAX_BATCH);const takes=from.takes.splice(0,MAX_BATCH);const results=java.batch(ops);for(let index=0;index<takes.length;index++)takes[index](results[index]);}})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var drain = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var drain = function drain(java, from) {
        while(from.ops.length){
            var ops = from.ops.splice(0, MAX_BATCH);
            var takes = from.takes.splice(0, MAX_BATCH);
            var results = java.batch(ops);
            for(var index = 0; index < takes.length; index++)takes[index](results[index]);
        }
    };
    drain.__closure = {
        MAX_BATCH
    };
    drain.__workletHash = 13615665351630;
    drain.__initData = _worklet_13615665351630_init_data;
    drain.__stackDetails = _e;
    return drain;
}(); // The rect is shared: the batch runs its steps in order, so no other view's offsets land in between.
var _worklet_8650023771338_init_data = {
    code: "(function readView_uiMeasureTs4(into,row,view,rect,done){const{javaNumber,queue,invoke,javaText}=this.__closure;const values=[];const keep=function(value){var _javaNumber;values.push((_javaNumber=javaNumber(value))!==null&&_javaNumber!==void 0?_javaNumber:0);};queue(into,invoke(rect,'setEmpty'));queue(into,invoke(row,'offsetDescendantRectToMyCoords',[view,rect]));queue(into,invoke(rect,'flattenToString'),function(value){var _javaText;const[left=0,top=0]=((_javaText=javaText(value))!==null&&_javaText!==void 0?_javaText:'').split(' ').map(Number);values.push(left||0,top||0);});queue(into,invoke(view,'getVisibility'),keep);queue(into,invoke(view,'getWidth'),keep);queue(into,invoke(view,'getHeight'),function(value){keep(value);const[left=0,top=0,visibility=0,width=0,height=0]=values;done({view:view,className:'',visibility:visibility,width:width,height:height,left:left,top:top});});})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var readView = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var readView = function readView(into, row, view, rect, done) {
        var values = [];
        var keep = (value)=>{
            values.push(javaNumber(value) ?? 0);
        };
        queue(into, invoke(rect, 'setEmpty'));
        queue(into, invoke(row, 'offsetDescendantRectToMyCoords', [
            view,
            rect
        ]));
        // `left top right bottom`, both offsets in one read.
        queue(into, invoke(rect, 'flattenToString'), (value)=>{
            var _split_map = _sliced_to_array((javaText(value) ?? '').split(' ').map(Number), 2), tmp = _split_map[0], left = tmp === void 0 ? 0 : tmp, tmp1 = _split_map[1], top = tmp1 === void 0 ? 0 : tmp1;
            values.push(left || 0, top || 0);
        });
        queue(into, invoke(view, 'getVisibility'), keep);
        queue(into, invoke(view, 'getWidth'), keep);
        queue(into, invoke(view, 'getHeight'), (value)=>{
            keep(value);
            var _values = _sliced_to_array(values, 5), tmp = _values[0], left = tmp === void 0 ? 0 : tmp, tmp1 = _values[1], top = tmp1 === void 0 ? 0 : tmp1, tmp2 = _values[2], visibility = tmp2 === void 0 ? 0 : tmp2, tmp3 = _values[3], width = tmp3 === void 0 ? 0 : tmp3, tmp4 = _values[4], height = tmp4 === void 0 ? 0 : tmp4;
            done({
                view,
                className: '',
                visibility,
                width,
                height,
                left,
                top
            });
        });
    };
    readView.__closure = {
        javaNumber,
        queue,
        invoke,
        javaText
    };
    readView.__workletHash = 8650023771338;
    readView.__initData = _worklet_8650023771338_init_data;
    readView.__stackDetails = _e;
    return readView;
}();
var _worklet_14447781626505_init_data = {
    code: "(function readClassName_uiMeasureTs5(into,of,done){const{queue,invoke,javaReference,javaText}=this.__closure;queue(into,invoke(of,'getClass'),function(value){const type=javaReference(value);if(type)queue(into,invoke(type,'getName'),function(name){var _javaText;return done((_javaText=javaText(name))!==null&&_javaText!==void 0?_javaText:'');});});})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var readClassName = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var readClassName = function readClassName(into, of, done) {
        queue(into, invoke(of, 'getClass'), (value)=>{
            var type = javaReference(value);
            if (type) queue(into, invoke(type, 'getName'), (name)=>done(javaText(name) ?? ''));
        });
    };
    readClassName.__closure = {
        queue,
        invoke,
        javaReference,
        javaText
    };
    readClassName.__workletHash = 14447781626505;
    readClassName.__initData = _worklet_14447781626505_init_data;
    readClassName.__stackDetails = _e;
    return readClassName;
}();
var _worklet_7751668041340_init_data = {
    code: "(function readCard_uiMeasureTs6(into,view,node){const{queue,invoke,javaReference,readClassName,COLOR_DRAWABLE,CARD_DRAWABLES,javaNumber}=this.__closure;queue(into,invoke(view,'getBackground'),function(value){const background=javaReference(value);if(!background)return;readClassName(into,background,function(name){if(name!==COLOR_DRAWABLE){node.card=CARD_DRAWABLES.some(function(kind){return name.endsWith(kind);});return;}queue(into,invoke(background,'getColor'),function(color){var _javaNumber;node.card=((_javaNumber=javaNumber(color))!==null&&_javaNumber!==void 0?_javaNumber:0)>>>24>0;});});});})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var readCard = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var readCard = function readCard(into, view, node) {
        queue(into, invoke(view, 'getBackground'), (value)=>{
            var background = javaReference(value);
            if (!background) return;
            readClassName(into, background, (name)=>{
                if (name !== COLOR_DRAWABLE) {
                    node.card = CARD_DRAWABLES.some((kind)=>name.endsWith(kind));
                    return;
                }
                // A transparent color paints nothing.
                queue(into, invoke(background, 'getColor'), (color)=>{
                    node.card = (javaNumber(color) ?? 0) >>> 24 > 0;
                });
            });
        });
    };
    readCard.__closure = {
        queue,
        invoke,
        javaReference,
        readClassName,
        COLOR_DRAWABLE,
        CARD_DRAWABLES,
        javaNumber
    };
    readCard.__workletHash = 7751668041340;
    readCard.__initData = _worklet_7751668041340_init_data;
    readCard.__stackDetails = _e;
    return readCard;
}(); // Reads a view and, level by level, the views it draws, sharing `budget` across the whole tree.
var _worklet_3978736606009_init_data = {
    code: "(function readTree_uiMeasureTs7(into,context,view,node,budget,done){const readTree_uiMeasureTs7=this._recur;const{readView,VISIBLE,queue,invoke,javaFlag,REACH,javaNumber,readCard,javaInt,javaReference}=this.__closure;const{row:row,rect:rect,group:group}=context;readView(into,row,view,rect,function(read){done===null||done===void 0||done(read);if(read.visibility!==VISIBLE||read.width<=0||read.height<=0)return;node.own={left:read.left,top:read.top,right:read.left+read.width,bottom:read.top+read.height};});queue(into,invoke(group,'isInstance',[view]),function(isGroup){if(!node.own||!javaFlag(isGroup)||node.depth>=REACH.depth)return;queue(into,invoke(view,'getChildCount'),function(value){var _javaNumber;const count=(_javaNumber=javaNumber(value))!==null&&_javaNumber!==void 0?_javaNumber:0;node.count=count;if(!count)return;readCard(into,view,node);const reached=Math.max(0,Math.min(count,budget.views));budget.views-=reached;node.children=Array.from({length:reached},function(_,index){const child={depth:node.depth+1,children:[]};queue(into,invoke(view,'getChildAt',[javaInt(index)]),function(found){const reference=javaReference(found);if(reference)readTree_uiMeasureTs7(into,context,reference,child,budget);});return child;});});});})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var readTree = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var readTree = function readTree1(into, context, view, node, budget, done) {
        var row = context.row, rect = context.rect, group = context.group;
        readView(into, row, view, rect, (read)=>{
            done?.(read);
            if (read.visibility !== VISIBLE$1 || read.width <= 0 || read.height <= 0) return;
            node.own = {
                left: read.left,
                top: read.top,
                right: read.left + read.width,
                bottom: read.top + read.height
            };
        });
        queue(into, invoke(group, 'isInstance', [
            view
        ]), (isGroup)=>{
            if (!node.own || !javaFlag(isGroup) || node.depth >= REACH.depth) return;
            queue(into, invoke(view, 'getChildCount'), (value)=>{
                var count = javaNumber(value) ?? 0;
                node.count = count;
                if (!count) return;
                readCard(into, view, node);
                var reached = Math.max(0, Math.min(count, budget.views));
                budget.views -= reached;
                // Callbacks, not a loop: worklets compile loop bindings to one shared `var`, which every take would see last.
                node.children = Array.from({
                    length: reached
                }, (_, index)=>{
                    var child = {
                        depth: node.depth + 1,
                        children: []
                    };
                    queue(into, invoke(view, 'getChildAt', [
                        javaInt(index)
                    ]), (found)=>{
                        var reference = javaReference(found);
                        if (reference) readTree(into, context, reference, child, budget);
                    });
                    return child;
                });
            });
        });
    };
    readTree.__closure = {
        readView,
        VISIBLE: VISIBLE$1,
        queue,
        invoke,
        javaFlag,
        REACH,
        javaNumber,
        readCard,
        javaInt,
        javaReference
    };
    readTree.__workletHash = 3978736606009;
    readTree.__initData = _worklet_3978736606009_init_data;
    readTree.__stackDetails = _e;
    return readTree;
}();
var _worklet_6380749154572_init_data = {
    code: "(function joinExtents_uiMeasureTs8(first,second){return first?{left:Math.min(first.left,second.left),top:Math.min(first.top,second.top),right:Math.max(first.right,second.right),bottom:Math.max(first.bottom,second.bottom)}:second;})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var joinExtents = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var joinExtents = function joinExtents(first, second) {
        return first ? {
            left: Math.min(first.left, second.left),
            top: Math.min(first.top, second.top),
            right: Math.max(first.right, second.right),
            bottom: Math.max(first.bottom, second.bottom)
        } : second;
    };
    joinExtents.__closure = {};
    joinExtents.__workletHash = 6380749154572;
    joinExtents.__initData = _worklet_6380749154572_init_data;
    joinExtents.__stackDetails = _e;
    return joinExtents;
}();
var _worklet_7596126546717_init_data = {
    code: "(function extentOf_uiMeasureTs9(node){const extentOf_uiMeasureTs9=this._recur;const{joinExtents}=this.__closure;const{own:own}=node;if(!own||!node.count)return own;let extent;for(const child of node.children){const inner=extentOf_uiMeasureTs9(child);if(inner)extent=joinExtents(extent,inner);}if(node.card)extent=joinExtents(extent,own);return extent!==null&&extent!==void 0?extent:node.depth===0?{left:own.left,top:own.top,right:own.left,bottom:own.top}:undefined;})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var extentOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var extentOf = function extentOf1(node) {
        var own = node.own;
        if (!own || !node.count) return own;
        var extent;
        for (var child of node.children){
            var inner = extentOf(child);
            if (inner) extent = joinExtents(extent, inner);
        }
        if (node.card) extent = joinExtents(extent, own);
        // A group that draws nothing visible adds nothing; at the top it collapses to its corner.
        return extent ?? (node.depth === 0 ? {
            left: own.left,
            top: own.top,
            right: own.left,
            bottom: own.top
        } : undefined);
    };
    extentOf.__closure = {
        joinExtents
    };
    extentOf.__workletHash = 7596126546717;
    extentOf.__initData = _worklet_7596126546717_init_data;
    extentOf.__stackDetails = _e;
    return extentOf;
}();
/**
 * @description Reads a message row's views for its bubble in one pass on the main thread, so the read sees one message and one layout, never a row rebound or laid out halfway through.
 * @param scope The plugin's UI scope.
 * @param handle The row's handle.
 * @param ids The row views' resource ids.
 * @param idField The row's message id field.
 * @returns The read, or `null` while the row shows no message or waits for a layout that will change it.
 */ var _worklet_7333588891786_init_data = {
    code: "(function readRow_uiMeasureTs10(scope,handle,ids,idField){const{MEASURED_VIEWS,invoke,javaText,javaNumber,javaFlag,javaInt,javaReference,readView,queue,REACH,readClassName,readTree,drain,extentOf}=this.__closure;var _javaNumber,_found$find,_javaNumber4,_javaNumber5;const java=scope.java;const row={type:'handle',value:handle};const names=MEASURED_VIEWS.filter(function(name){return ids[name];});const head=java.batch([{op:'getField',handle:row,name:idField},invoke(row,'getWidth'),invoke(row,'isLayoutRequested'),invoke(row,'getHeight'),invoke(row,'getPaddingTop')]);const id=javaText(head[0]);const width=(_javaNumber=javaNumber(head[1]))!==null&&_javaNumber!==void 0?_javaNumber:0;if(!id||!width||javaFlag(head[2]))return null;const byId=java.batch(names.map(function(name){return invoke(row,'findViewById',[javaInt(ids[name])]);}));const found=names.map(function(name,index){return[name,javaReference(byId[index])];});const accessories=(_found$find=found.find(function([name]){return name==='accessories_view';}))===null||_found$find===void 0?void 0:_found$find[1];if(!accessories)return null;const context={row:row,rect:java.construct('android.graphics.Rect',[]),group:java.getClass('android.view.ViewGroup')};const pending={ops:[],takes:[]};const views={};const items=[];let shift=0;found.forEach(function([name,view]){if(view)readView(pending,row,view,context.rect,function(read){views[name]=read;});});queue(pending,invoke(accessories,'getTranslationX'),function(value){var _javaNumber2;shift=(_javaNumber2=javaNumber(value))!==null&&_javaNumber2!==void 0?_javaNumber2:0;});queue(pending,invoke(accessories,'getChildCount'),function(counted){var _javaNumber3;const count=(_javaNumber3=javaNumber(counted))!==null&&_javaNumber3!==void 0?_javaNumber3:0;for(let index=0;index<count;index++){queue(pending,invoke(accessories,'getChildAt',[javaInt(index)]),function(value){const child=javaReference(value);if(!child)return;const item={className:'',node:{depth:0,children:[]},budget:{views:REACH.views}};items.push(item);readClassName(pending,child,function(name){item.className=name;});readTree(pending,context,child,item.node,item.budget,function(read){item.read=read;});});}});drain(java,pending);const children=items.map(function({read:read,className:className,node:node,budget:budget}){const extent=budget.views<=0?node.own:extentOf(node);return extent===undefined?{...read,className:className}:{...read,className:className,reach:extent.right,extent:extent};});return{id:id,width:width,height:(_javaNumber4=javaNumber(head[3]))!==null&&_javaNumber4!==void 0?_javaNumber4:0,paddingTop:(_javaNumber5=javaNumber(head[4]))!==null&&_javaNumber5!==void 0?_javaNumber5:0,shift:shift,views:views,children:children};})",
    location: "src/native/android/ui-measure.ts",
    version: "3.19.4"
};
var readRow = function() {
    var _e = [
        new global.Error(),
        -15,
        -27
    ];
    var readRow = function readRow(scope, handle, ids, idField) {
        var java = scope.java;
        var row = {
            type: 'handle',
            value: handle
        };
        var names = MEASURED_VIEWS.filter((name)=>ids[name]);
        var head = java.batch([
            {
                op: 'getField',
                handle: row,
                name: idField
            },
            invoke(row, 'getWidth'),
            invoke(row, 'isLayoutRequested'),
            invoke(row, 'getHeight'),
            invoke(row, 'getPaddingTop')
        ]);
        var id = javaText(head[0]);
        var width = javaNumber(head[1]) ?? 0;
        // A row bound to a new message keeps its old message's layout until its next layout pass, which measures it again.
        if (!id || !width || javaFlag(head[2])) return null;
        var byId = java.batch(names.map((name)=>invoke(row, 'findViewById', [
                javaInt(ids[name])
            ])));
        var found = names.map((name, index)=>[
                name,
                javaReference(byId[index])
            ]);
        var accessories = found.find((param)=>{
            var _param = _sliced_to_array(param, 1), name = _param[0];
            return name === 'accessories_view';
        })?.[1];
        if (!accessories) return null;
        var context = {
            row,
            rect: java.construct('android.graphics.Rect', []),
            group: java.getClass('android.view.ViewGroup')
        };
        var pending = {
            ops: [],
            takes: []
        };
        var views = {};
        var items = [];
        var shift = 0;
        found.forEach((param)=>{
            var _param = _sliced_to_array(param, 2), name = _param[0], view = _param[1];
            if (view) readView(pending, row, view, context.rect, (read)=>{
                views[name] = read;
            });
        });
        queue(pending, invoke(accessories, 'getTranslationX'), (value)=>{
            shift = javaNumber(value) ?? 0;
        });
        queue(pending, invoke(accessories, 'getChildCount'), (counted)=>{
            var count = javaNumber(counted) ?? 0;
            for(var index = 0; index < count; index++){
                queue(pending, invoke(accessories, 'getChildAt', [
                    javaInt(index)
                ]), (value)=>{
                    var child = javaReference(value);
                    if (!child) return;
                    var item = {
                        className: '',
                        node: {
                            depth: 0,
                            children: []
                        },
                        budget: {
                            views: REACH.views
                        }
                    };
                    items.push(item);
                    readClassName(pending, child, (name)=>{
                        item.className = name;
                    });
                    readTree(pending, context, child, item.node, item.budget, (read)=>{
                        item.read = read;
                    });
                });
            }
        });
        drain(java, pending);
        var children = items.map((param)=>{
            var read = param.read, className = param.className, node = param.node, budget = param.budget;
            // A tree too big to read in full counts as the item's own box.
            var extent = budget.views <= 0 ? node.own : extentOf(node);
            return extent === undefined ? {
                ...read,
                className
            } : {
                ...read,
                className,
                reach: extent.right,
                extent
            };
        });
        return {
            id,
            width,
            height: javaNumber(head[3]) ?? 0,
            paddingTop: javaNumber(head[4]) ?? 0,
            shift,
            views,
            children
        };
    };
    readRow.__closure = {
        MEASURED_VIEWS,
        invoke,
        javaText,
        javaNumber,
        javaFlag,
        javaInt,
        javaReference,
        readView,
        queue,
        REACH,
        readClassName,
        readTree,
        drain,
        extentOf
    };
    readRow.__workletHash = 7333588891786;
    readRow.__initData = _worklet_7333588891786_init_data;
    readRow.__stackDetails = _e;
    return readRow;
}();var DISCORD_PACKAGE = 'com.discord';
/** The views of a message row the bubbles read and move, by their resource names, which Discord keeps on every build. */ var ROW_VIEWS = [
    'header',
    'author_name',
    'timestamp',
    'reply_preview_view',
    'reply_spline',
    'reply_leading_views',
    'reply_text',
    'accessories_view',
    'author_avatar',
    'author_avatar_decoration',
    'mosaic'
];
/** Discord's swipe-to-reply arrow, shown where a reply's spine was. */ var REPLY_ICON_DRAWABLE = 'ic_swipe_reply';
/**
 * @description Looks up the resource id of each message row view once, so the UI thread finds them with `findViewById`.
 * @param java The plugin's Java bridge.
 * @returns The ids, the reply icon's drawable id, 0 when this build has none, and how many pixels make one point, or `undefined` before Android created Discord's Application.
 */ function rowViewIds(java) {
    var application = currentApplication(java);
    var resources = application ? javaReference(java.invoke(application, 'getResources', [])) : null;
    if (!resources) return;
    var identifier = (name, type)=>javaNumber(java.invoke(resources, 'getIdentifier', [
            javaString(name),
            javaString(type),
            javaString(DISCORD_PACKAGE)
        ])) ?? 0;
    var entries = ROW_VIEWS.map((name)=>[
            name,
            identifier(name, 'id')
        ]);
    return {
        ids: Object.fromEntries(entries),
        replyIcon: identifier(REPLY_ICON_DRAWABLE, 'drawable'),
        scale: resourceDensity(java, resources)
    };
}var ThemeStore = unbound.flux.getStore('Theme');
var Theme = unbound.metro.common.Theme;
var MessageStore = unbound.flux.getStore('Message');
var UserStore = unbound.flux.getStore('User');
var SelectedChannelStore = unbound.flux.getStore('SelectedChannel');
var ChannelStore$1 = unbound.flux.getStore('Channel');
var ReadStateStore = unbound.flux.getStore('ReadState');
/** Builds a channel's chat rows, newest first, each message marking whether it starts its group. */ var ChannelStream = unbound.metro.findByName('createChannelStream', {
    interop: false
});
/** Discord's rule for whether a message starts a new group after its group's first message: another author, day or time window, a reply, and so on. */ var MessageGroupRule = unbound.metro.findByName('isNewMessageGroup', {
    interop: false
});var AVATAR_SIZE$1 = 128;
var ChannelStore = unbound.flux.getStore('Channel');
var GuildMemberStore = unbound.flux.getStore('GuildMember');
var Avatars = unbound.metro.findByProps('getAvatarDecorationURL');
/**
 * @description Builds an author's avatar and decoration URLs from Discord's stores, for a group's last row when the UI thread never saw the group's first row bound.
 * @param author The author's user id.
 * @param channelId The channel, whose server may give the author its own picture.
 * @returns The URLs, either `undefined` when the stores do not know them.
 */ function authorPicture(author, channelId) {
    var user = UserStore.getUser?.(author);
    var guildId = channelId ? ChannelStore.getChannel?.(channelId)?.guild_id : undefined;
    var member = guildId ? GuildMemberStore.getMember?.(guildId, author) : undefined;
    var decoration = member?.avatarDecoration ?? user?.avatarDecoration;
    var url = user?.getAvatarURL?.(guildId ?? undefined, AVATAR_SIZE$1);
    var decorationUrl = decoration ? Avatars.getAvatarDecorationURL?.({
        avatarDecoration: decoration,
        size: AVATAR_SIZE$1
    }) : undefined;
    return {
        ...url ? {
            url
        } : {},
        ...decorationUrl ? {
            decoration: decorationUrl
        } : {}
    };
}/**
 * @description Says what is visibly wrong with a bubble: one that wraps nothing, reaches the screen's left edge or over the avatar column, or runs past its row.
 * @param bubble The bubble's frame in its row.
 * @param rowWidth The row's width.
 * @param contentWidth How wide the content the bubble wraps is.
 * @param leftLimit The furthest left the bubble may start, right of the avatar column, or `undefined` when unknown.
 * @returns The problem, or `undefined` for a bubble that fits its content.
 */ function bubbleProblem(bubble, rowWidth, contentWidth, leftLimit) {
    if (contentWidth <= 0 || bubble.width <= 0 || bubble.height <= 0) return 'wraps no content';
    if (bubble.x <= 0) return 'reaches the left edge of the screen';
    if (leftLimit !== undefined && bubble.x < leftLimit - 1) return 'reaches over the avatar column';
    if (rowWidth > 0 && bubble.x + bubble.width > rowWidth + 1) return 'runs past its row';
}
/**
 * @description Measures how far a drawn bubble is from where it should be, by its furthest edge.
 * @param drawn The bubble's frame on screen.
 * @param expected The frame its message needs now.
 * @returns The largest difference between matching edges, in points.
 */ function frameDrift(drawn, expected) {
    return Math.max(Math.abs(drawn.x - expected.x), Math.abs(drawn.y - expected.y), Math.abs(drawn.x + drawn.width - (expected.x + expected.width)), Math.abs(drawn.y + drawn.height - (expected.y + expected.height)));
}
/**
 * @description Narrows a message body to its content and grows it by the bubble padding, without reaching above the message's header.
 * @param body The message body's frame.
 * @param contentWidth How far the body's text and media reach from its left edge, or 0 when unknown.
 * @param padding The room around the content, in the body's units.
 * @param ceiling Where the header above the body ends, such as the author's name and timestamp, or `undefined` when the message has none.
 * @returns The bubble's frame.
 */ function bubbleFrame(body, contentWidth, padding, ceiling) {
    var width = contentWidth > 0 && contentWidth < body.width ? contentWidth : body.width;
    var horizontal = padding.horizontal, vertical = padding.vertical;
    var bottom = body.y + body.height + vertical;
    var top = ceiling === undefined ? body.y - vertical : Math.max(body.y - vertical, Math.min(ceiling, body.y));
    return {
        x: body.x - horizontal,
        y: top,
        width: width + horizontal * 2,
        height: bottom - top
    };
}
/**
 * @description Draws one card behind a message's whole content column, the way Rosiecord's Flowercord does: reaching past the column by the padding on every side.
 * @param column The content column's frame, right of the avatar.
 * @param padding How far the card reaches past the column's sides, and above and below it.
 * @returns The card's frame.
 */ function cardFrame(column, param) {
    var horizontal = param.horizontal, vertical = param.vertical;
    return {
        x: column.x - horizontal,
        y: column.y - vertical,
        width: column.width + horizontal * 2,
        height: column.height + vertical * 2
    };
}
/**
 * @description Unions edge rectangles.
 * @param boxes The rectangles.
 * @returns Their bounding rectangle, or `undefined` when there are none.
 */ function union(boxes) {
    if (!boxes.length) return;
    return {
        left: Math.min(...boxes.map((box)=>box.left)),
        top: Math.min(...boxes.map((box)=>box.top)),
        right: Math.max(...boxes.map((box)=>box.right)),
        bottom: Math.max(...boxes.map((box)=>box.bottom))
    };
}var BubbleStyle = {
    radius: 16,
    horizontalPadding: 14,
    verticalPadding: 10,
    /** Points left between the bubbles of two rows, so their backgrounds never overlap. */ spacing: 6,
    /** Points left between the bubbles of one group; 0 joins them. */ groupSpacing: 4,
    /** Low enough that the bubble's blur shows through, which the Liquid Glass plugin turns into glass. */ opacity: 35,
    /** How opaque a mention's outline is, in percent. */ mentionOpacity: 40,
    /** How far a mention's fill tints towards the mention color, in percent. */ mentionTint: 12,
    /** How wide a mention's outline is, in points; 0 draws none. */ mentionWidth: 0.5,
    /** Discord's mention yellow, used while the theme's mention color cannot be read. */ mentionColor: '#F0B232',
    tailSize: 8,
    /** How much darker than the chat's background the default bubble is, as a share of full lightness. */ themeShade: 0.08,
    /** The default bubble when the theme's chat background cannot be read: `#222222` on dark themes and `#E9E9EB` on the light theme. */ dark: {
        red: 0x22 / 255,
        green: 0x22 / 255,
        blue: 0x22 / 255
    },
    light: {
        red: 0xe9 / 255,
        green: 0xe9 / 255,
        blue: 0xeb / 255
    }
};
var BubbleLayout = {
    dynamic: 'dynamic',
    card: 'card'
};
/** How a bubble meets rounded media at its top or bottom edge. */ var MediaCorners = {
    /** The bubble keeps its own radius. */ none: 'none',
    /** The bubble's radius grows to the media's plus the padding, so both curves share a centre. */ concentric: 'concentric',
    /** The bubble's edge meets the media's edge, with the media's radius. */ flush: 'flush',
    /** The media is rounded again to the bubble's radius less the padding. */ reround: 'reround'
};
var CornerCurve = {
    continuous: 'continuous',
    circular: 'circular'
};
/** `grouped` squares the corners where a group's bubbles meet; `separate` rounds every bubble fully; `joined` makes a group's bubbles touch and read as one shape. */ var Grouping = {
    grouped: 'grouped',
    separate: 'separate',
    joined: 'joined'
};
/** Where a reply's preview sits: `quote` in a box inside the bubble, `icon` above it behind a reply icon, `bubble` above it in its own small bubble, `auto` as `icon` while the avatar sits by a group's last bubble, otherwise `quote`. */ var ReplyStyle = {
    auto: 'auto',
    quote: 'quote',
    icon: 'icon',
    bubble: 'bubble'
};
var ReplyBubble = {
    radiusRatio: 0.75,
    padding: 6
};
/** How strongly a translucent bubble blurs what lies behind it, such as a chat background. */ var BubbleBlur = {
    off: 'off',
    light: 'light',
    medium: 'medium',
    strong: 'strong'
};
/** The blur radius of each `BubbleBlur`, in points. */ var BLUR_RADIUS = {
    off: 0,
    light: 6,
    medium: 14,
    strong: 28
};
/** Which bubble of a group points a tail at the avatar. */ var TailPosition = {
    off: 'off',
    first: 'first',
    last: 'last'
};
/** How far a card reaches past its message's content: `tight` to each side while rows keep Discord's height, otherwise `horizontal` and `vertical`. */ var CardPadding = {
    tight: 5,
    horizontal: 10,
    vertical: 6
};
/** The share of the corner radius a grouped bubble keeps where it meets its neighbour, so the join looks softened, not cut. */ var SQUARED_CORNER_RATIO = 0.3;
/** Points a joined row grows above and below its content, so a group's lines sit close but clear of the curves where widths change. */ var JOINED_ROW_ROOM = 4;
/** Points left between the author's name and the timestamp at the bubble's right edge. */ var NAME_TIME_GAP = 8;
/** The box a reply's preview sits in, inside the bubble between the author's name and the text. */ var Quote = {
    /** How far the box sits in from the bubble's sides. */ inset: 6,
    /** The room left and right of the preview. */ padding: 8,
    /** The space between the name, the box and the text. */ gap: 4,
    radius: 8,
    /** How much taller a reply's row grows, so the box fits between the name and the text. */ room: 12,
    /** How much taller a reply's row grows when its preview sits above a bubble holding the name, so it clears the bubble's top padding. */ above: 8,
    /** How far the box's color is shaded from the bubble's, as a share of full lightness. */ shade: 0.06
};
/** The reply icon shown in place of a reply's spine: its size, and the gap left before the preview's avatar, in points. */ var ReplyIcon = {
    size: 14,
    gap: 6
};
var BubbleLimits = {
    radius: 32,
    padding: 24,
    spacing: 16,
    opacity: 100,
    tailSize: 16,
    mentionWidth: 3
};
/** The step of the mention outline width slider, in points, so it can draw thinner than one point. */ var MENTION_WIDTH_STEP = 0.25;
var IOSClass = {
    messageCell: 'DCDMessageTableViewCell',
    contentView: 'UITableViewCellContentView',
    separatorCell: 'DCDSeparatorTableViewCell',
    avatar: 'DCDAvatarView',
    label: 'DCDLabel',
    reactions: 'DCDReactionListView',
    ephemeral: 'DiscordChat.EphemeralView',
    button: 'UIButton',
    mosaic: 'DiscordChat.MediaMosaicView',
    attachment: 'DiscordChat.AttachmentView'
};
var MEDIA_VIEW_CLASSES = [
    'DiscordChat.MediaMosaicView',
    'DiscordChat.EmbedView',
    'DiscordChat.GuildInviteEmbedView',
    'DiscordChatComponentsSwift.ThumbnailView',
    'DCDMediaView',
    'DiscordChat.AttachmentView'
];
/** The views Discord gives its own rounded corners to inside a message's media. */ var ROUNDED_MEDIA_CLASSES = [
    'DiscordChat.MediaMosaicItemLayoutWrapperView'
];
var AndroidClass = {
    accessories: 'com.discord.chat.presentation.message.MessageAccessoriesView'
};
var CONTENT_COLUMN_SEARCH_DEPTH = 6;
var CONTENT_COLUMN_WIDTH_RATIO = 3;
var CONTENT_COLUMN_MINIMUM_WIDTH = 100;var VISIBLE = 0;
var REACTIONS = 'com.discord.reactions.ShortcutsFlexbox';
var CONTENT = 'com.discord.chat.presentation.message.view.MessageContentView';
function placed(param, scale) {
    var view = param.view, visibility = param.visibility, width = param.width, height = param.height, left = param.left, top = param.top;
    return {
        view,
        shown: visibility === VISIBLE && width > 0 && height > 0,
        box: {
            x: left / scale,
            y: top / scale,
            width: width / scale,
            height: height / scale
        }
    };
}
/**
 * @description Measures message rows for their bubbles from one read of each row's views on the main thread.
 * @param java The plugin's Java bridge.
 * @param read Reads a row's views in one pass, or gives `null` while it waits for a layout.
 * @param mediaKey Where a rerounded media mosaic keeps Discord's own outline.
 * @returns `measure`, which reads a row's layout in points, or `undefined` for a row without content.
 */ function createMeasure$1(java, read, mediaKey) {
    var contentClass = java.getClass(CONTENT);
    var radiusFields = new Map();
    // Discord rounds a mosaic with an outline that keeps its radius in its one int field.
    function mosaicRadius(mosaic) {
        var outline = javaReference(java.getAssociatedObject(mosaic, mediaKey)) ?? javaReference(java.invoke(mosaic, 'getOutlineProvider', []));
        var name = outline ? javaText(java.className(outline)) : undefined;
        if (!outline || !name) return;
        if (!radiusFields.has(name)) {
            var ints = java.describe(name).fields.filter((field)=>!field.static && field.type === 'int');
            radiusFields.set(name, ints.length === 1 ? ints[0].name : undefined);
        }
        var field = radiusFields.get(name);
        return field ? javaNumber(java.getField(outline, field)) : undefined;
    }
    var arrays = java.getClass('java.lang.reflect.Array');
    var marginSpan = java.getClass('android.text.style.LeadingMarginSpan');
    var lineBackgroundSpan = java.getClass('android.text.style.LineBackgroundSpan');
    var spanned = java.getClass('android.text.Spanned');
    function spanRanges(text, length, kind) {
        var spans = javaReference(java.invoke(text, 'getSpans', [
            javaInt(0),
            javaInt(length),
            kind
        ]));
        var count = spans ? javaNumber(java.invoke(arrays, 'getLength', [
            spans
        ])) ?? 0 : 0;
        return Array.from({
            length: count
        }, (_, index)=>{
            var span = java.invoke(arrays, 'get', [
                spans,
                javaInt(index)
            ]);
            return `${javaNumber(java.invoke(text, 'getSpanStart', [
                span
            ])) ?? -1}-${javaNumber(java.invoke(text, 'getSpanEnd', [
                span
            ])) ?? -1}`;
        });
    }
    // A code block indents its text and paints its box across the whole line, past where the text ends.
    function hasCodeBlock(view) {
        var text = javaReference(java.invoke(view, 'getText', []));
        var length = text ? javaNumber(java.invoke(text, 'length', [])) ?? 0 : 0;
        if (!text || !javaFlag(java.invoke(spanned, 'isInstance', [
            text
        ]))) return false;
        var indents = spanRanges(text, length, marginSpan);
        if (!indents.length) return false;
        var boxes = new Set(spanRanges(text, length, lineBackgroundSpan));
        return indents.some((range)=>boxes.has(range));
    }
    // Where a text view's lines end, from its laid-out lines, in pixels from its left edge.
    function textRight(view, width) {
        var layout = javaReference(java.invoke(view, 'getLayout', []));
        if (!layout || hasCodeBlock(view)) return width;
        var lines = javaNumber(java.invoke(layout, 'getLineCount', [])) ?? 0;
        var right = 0;
        for(var line = 0; line < lines; line++){
            right = Math.max(right, javaNumber(java.invoke(layout, 'getLineRight', [
                javaInt(line)
            ])) ?? 0);
        }
        var padding = javaNumber(java.invoke(view, 'getTotalPaddingLeft', [])) ?? 0;
        return Math.min(width, Math.ceil(right) + padding);
    }
    /**
	 * @param inset How far Discord lays the content in from the column, in points.
	 */ return async function measure(row, scale, inset) {
        // Discord can move an item to another row while it is read; that row's own layout measures it again.
        var snapshot = await read(row).catch(()=>null);
        if (!snapshot) return;
        var id = snapshot.id, width = snapshot.width, height = snapshot.height, paddingTop = snapshot.paddingTop;
        // The content moves in by translation, which the row's own offsets leave out.
        var moved = snapshot.shift / scale;
        var views = new Map(Object.entries(snapshot.views).map((param)=>{
            var _param = _sliced_to_array(param, 2), name = _param[0], view = _param[1];
            return [
                name,
                placed(view, scale)
            ];
        }));
        var items = snapshot.children.map((child)=>({
                ...placed(child, scale),
                className: child.className,
                reach: child.reach === undefined ? undefined : child.reach / scale + moved,
                drawn: child.extent && {
                    left: child.extent.left / scale + moved,
                    top: child.extent.top / scale,
                    right: child.extent.right / scale + moved,
                    bottom: child.extent.bottom / scale
                }
            })).filter((item)=>item.shown).map((item)=>({
                ...item,
                box: {
                    ...item.box,
                    x: item.box.x + moved
                }
            }));
        var reactions = items.find((item)=>item.className === REACTIONS);
        var content = items.filter((item)=>item !== reactions);
        var body = union(content.map((param)=>{
            var view = param.view, box = param.box, drawn = param.drawn;
            return drawn && !javaFlag(java.invoke(contentClass, 'isInstance', [
                view
            ])) ? drawn : {
                left: box.x,
                top: box.y,
                right: box.x + box.width,
                bottom: box.y + box.height
            };
        }));
        if (!body) return;
        // A card spans the whole content column, which each item's own box fills even when it draws narrower media.
        var columnRight = Math.max(body.right, ...content.map((param)=>{
            var box = param.box;
            return box.x + box.width;
        }));
        var rights = content.map((param)=>{
            var view = param.view, box = param.box, reach = param.reach;
            return javaFlag(java.invoke(contentClass, 'isInstance', [
                view
            ])) ? box.x + textRight(view, box.width * scale) / scale : Math.min(reach ?? box.x + box.width, box.x + box.width);
        });
        var header = views.get('header');
        var name = views.get('author_name');
        var start = Boolean(name?.shown && header);
        var heading = start && header ? headingOf(views, header.box, scale) : undefined;
        var replyText = views.get('reply_text');
        var avatar = views.get('author_avatar');
        var mosaic = views.get('mosaic');
        var mediaRadius = mosaic?.shown ? mosaicRadius(mosaic.view) : undefined;
        var column = header ? Math.min(body.left, header.box.x) : body.left;
        // A forwarded message's content sits further in than the name; its bubble still starts in line with the name.
        var left = header ? Math.min(body.left, header.box.x + inset) : body.left;
        var columnBox = {
            x: column,
            y: start && header ? Math.min(header.box.y, body.top) : body.top,
            width: columnRight - column,
            height: body.bottom - (start && header ? Math.min(header.box.y, body.top) : body.top)
        };
        return {
            id,
            layout: {
                width: width / scale,
                height: height / scale,
                start,
                ...start && header ? {
                    headerBottom: header.box.y + header.box.height
                } : {},
                ...heading ? {
                    heading
                } : {},
                replyTextWidth: heading?.reply && replyText ? textRight(replyText.view, replyText.box.width * scale) / scale : 0,
                body: {
                    x: left,
                    y: body.top,
                    width: body.right - left,
                    height: body.bottom - body.top
                },
                contentRight: Math.max(...rights),
                column: columnBox,
                ...mosaic && mediaRadius !== undefined ? {
                    media: {
                        top: mosaic.box.y,
                        bottom: mosaic.box.y + mosaic.box.height,
                        radius: mediaRadius / scale
                    }
                } : {}
            },
            avatar: avatar ? avatarBox(avatar, start, paddingTop, scale) : undefined,
            reactions: reactions?.view,
            reactionsTop: reactions?.box.y
        };
    };
    function avatarBox(avatar, start, paddingTop, scale) {
        var params = javaReference(java.invoke(avatar.view, 'getLayoutParams', []));
        var fixed = params ? javaNumber(java.getField(params, 'height')) ?? 0 : 0;
        var margin = params ? javaNumber(java.getField(params, 'topMargin')) ?? 0 : 0;
        return {
            top: start && avatar.shown ? avatar.box.y * scale : paddingTop + margin,
            height: fixed > 0 ? fixed : avatar.box.height * scale
        };
    }
    // Where a text view's capitals start below its top, in pixels: its line box leaves room above them.
    function capitalTop(view) {
        var paint = javaReference(java.invoke(view, 'getPaint', []));
        if (!paint) return;
        var bounds = java.construct('android.graphics.Rect', []);
        java.invoke(paint, 'getTextBounds', [
            javaString('H'),
            javaInt(0),
            javaInt(1),
            bounds
        ]);
        var baseline = javaNumber(java.invoke(view, 'getBaseline', []));
        var top = javaNumber(java.getField(bounds, 'top'));
        return baseline === undefined || top === undefined ? undefined : baseline + top;
    }
    function headingOf(views, header, scale) {
        var time = views.get('timestamp');
        var name = views.get('author_name');
        var capitals = capitalTop(name.view);
        var preview = views.get('reply_preview_view');
        var leading = views.get('reply_leading_views');
        var text = views.get('reply_text');
        var nameWidth = time?.shown ? time.box.x - header.x - NAME_TIME_GAP : name.box.x + name.box.width - header.x;
        var reply = preview?.shown && text?.shown ? {
            container: preview.box,
            content: unionBox([
                leading,
                text
            ].filter((part)=>Boolean(part?.shown)).map((param)=>{
                var box = param.box;
                return box;
            })),
            label: 0,
            labelX: text.box.x
        } : undefined;
        return {
            name: header,
            nameWidth,
            ...capitals === undefined ? {} : {
                capitalTop: capitals / scale
            },
            ...time?.shown ? {
                time: time.box
            } : {},
            ...reply ? {
                reply
            } : {}
        };
    }
}
function unionBox(boxes) {
    var edges = union(boxes.map((box)=>({
            left: box.x,
            top: box.y,
            right: box.x + box.width,
            bottom: box.y + box.height
        })));
    return {
        x: edges.left,
        y: edges.top,
        width: edges.right - edges.left,
        height: edges.bottom - edges.top
    };
}/** How far a bubble must reach past its neighbour before its corner there is rounded, in points. */ var EXPOSED_MINIMUM = 1;
/** How much edge a continuous (squircle) corner bends over, as a multiple of its radius. */ var CONTINUOUS_EXTENT$1 = 1.528;
/**
 * @description Fits the corner radius to a bubble: Apple's continuous curve while two corners fit along each side, otherwise a circular curve capped at half the shorter side, a pill, since a squircle that does not fit draws pointed ends.
 * @param radius The radius asked for.
 * @param width The bubble's width.
 * @param height The bubble's height.
 * @param continuous Whether to prefer the continuous curve; false always draws a circular one.
 * @returns The radius to draw and whether to draw it as a continuous curve.
 */ function cornerShape(radius, width, height) {
    var continuous = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true;
    var side = Math.min(width, height);
    if (continuous && radius * CONTINUOUS_EXTENT$1 * 2 <= side) return {
        radius,
        continuous: true
    };
    return {
        radius: Math.min(radius, side / 2),
        continuous: false
    };
}
/** Core Animation's `CACornerMask` bits, top corners first since UIKit's y grows downwards. */ var Corner = {
    topLeft: 1,
    topRight: 2,
    bottomLeft: 4,
    bottomRight: 8
};
/**
 * @description Tells whether a message ends its group from the row below it.
 * @param belowStartsGroup Whether the message below starts a group, or `undefined` when no message row is below or it is not measured yet.
 * @returns True unless the message below continues this one's group.
 */ function endsGroup(belowStartsGroup) {
    return belowStartsGroup !== false;
}
function exposed(right, neighbour) {
    return neighbour !== undefined && neighbour < right - EXPOSED_MINIMUM;
}
var ALL_CORNERS = Corner.topLeft | Corner.topRight | Corner.bottomLeft | Corner.bottomRight;
/**
 * @description Picks which corners of a message's bubble are rounded: the top ones on the group's first message, the bottom ones on its last, and a right corner wherever the bubble reaches past its neighbour in the group.
 * @param edges Whether the message starts and ends its group, and the right edges of it and its neighbours.
 * @param options Whether bubbles are grouped at all, and whether exposed right corners round.
 * @returns The rounded corners as a `CACornerMask`.
 */ function bubbleCorners(param) {
    var start = param.start, end = param.end, right = param.right, aboveRight = param.aboveRight, belowRight = param.belowRight, _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref_grouped = _ref.grouped, grouped = _ref_grouped === void 0 ? true : _ref_grouped, _ref_roundExposed = _ref.roundExposed, roundExposed = _ref_roundExposed === void 0 ? true : _ref_roundExposed, _ref_roundOuter = _ref.roundOuter, roundOuter = _ref_roundOuter === void 0 ? false : _ref_roundOuter;
    if (!grouped) return ALL_CORNERS;
    var topLeft = start ? Corner.topLeft : 0;
    var topRight = start || roundOuter || roundExposed && exposed(right, aboveRight) ? Corner.topRight : 0;
    var bottomLeft = end ? Corner.bottomLeft : 0;
    var bottomRight = end || roundOuter || roundExposed && exposed(right, belowRight) ? Corner.bottomRight : 0;
    return topLeft | topRight | bottomLeft | bottomRight;
}
/**
 * @description Widens each bubble of a run of touching bubbles to a neighbour that reaches past it by less than the corner radius, since a corner cannot round over so short a step, until no such step is left. It works from the bubbles' own edges, so every bubble of the run gets the same answer.
 * @param rights The right edges of the touching bubbles, top to bottom, before any widening.
 * @param radius The corner radius.
 * @returns The right edges after widening, in the same order.
 */ function snapRights(rights, radius) {
    var snapped = [
        ...rights
    ];
    for(var changed = true; changed;){
        changed = false;
        for(var index = 1; index < snapped.length; index++){
            var step = Math.abs(snapped[index] - snapped[index - 1]);
            if (step === 0 || step >= radius) continue;
            var widest = Math.max(snapped[index], snapped[index - 1]);
            snapped[index] = widest;
            snapped[index - 1] = widest;
            changed = true;
        }
    }
    return snapped;
}
/**
 * @description Sizes the inward curves that join a bubble to a wider neighbour it touches, filling the step under the neighbour's rounded corner so the two read as one shape.
 * @param edges Whether the message starts and ends its group, and the right edges of it and its neighbours.
 * @param radius The corner radius; a curve grows to it once the neighbour reaches a radius past the corner it rounds.
 * @returns How big the curve at the top and bottom right is, 0 where there is none.
 */ function joinFillets(param, radius) {
    var start = param.start, end = param.end, right = param.right, aboveRight = param.aboveRight, belowRight = param.belowRight;
    var fillet = (neighbour)=>neighbour === undefined ? 0 : Math.max(0, Math.min(radius, neighbour - right - radius));
    return {
        top: start ? 0 : fillet(aboveRight),
        bottom: end ? 0 : fillet(belowRight)
    };
}
/**
 * @description Keeps a bubble inside its row, short of both edges by half the gap, so neighbouring bubbles never overlap, except that it never cuts into the padding around media.
 * @param bubble The bubble's frame in its row.
 * @param height The row's height.
 * @param gap The space to leave between two rows' bubbles.
 * @param hard The top and bottom of the row's media and the padding it keeps, when it has media.
 * @returns The bubble's frame, unchanged where it already fits.
 */ function separateFrame(bubble, height, gap, hard) {
    var inside = Math.max(bubble.y, gap / 2);
    var outside = Math.min(bubble.y + bubble.height, height - gap / 2);
    var top = hard ? Math.min(inside, hard.top - hard.padding) : inside;
    var bottom = hard ? Math.max(outside, hard.bottom + hard.padding) : outside;
    if (bottom <= top) return bubble;
    return {
        ...bubble,
        y: top,
        height: bottom - top
    };
}
/**
 * @description Moves a bubble's top and bottom clear of the bubbles that reach into its row from the rows above and below, keeping the full gap to them.
 * @param bubble The bubble's frame in its row.
 * @param height The row's height.
 * @param gap The space to leave to the bubbles above and below.
 * @param fromAbove How far the bubble above reaches down into this row.
 * @param fromBelow How far the bubble below reaches up into this row.
 * @returns The bubble's frame, unchanged when nothing reaches in or it would leave no bubble.
 */ function clearNeighbours(bubble, height, gap, fromAbove, fromBelow) {
    var top = fromAbove > 0 ? Math.max(bubble.y, fromAbove + gap.above) : bubble.y;
    var bottom = fromBelow > 0 ? Math.min(bubble.y + bubble.height, height - fromBelow - gap.below) : bubble.y + bubble.height;
    if (bottom <= top) return bubble;
    return {
        ...bubble,
        y: top,
        height: bottom - top
    };
}
/**
 * @description Picks where a bubble points a tail at the avatar: the top left of the group's first bubble, or the bottom left of its last.
 * @param position Which bubble of the group gets the tail, if any.
 * @param group Whether the message starts and ends its group.
 * @returns The bubble's side that carries the tail, or `undefined` when it has none.
 */ function bubbleTail(position, param) {
    var start = param.start, end = param.end;
    if (position === 'first' && start) return 'top';
    if (position === 'last' && end) return 'bottom';
    return undefined;
}
/**
 * @description Squares the corner a tail grows out of.
 * @param corners The rounded corners as a `CACornerMask`.
 * @param tail The side that carries the tail, if any.
 * @returns The corners without the tail's.
 */ function withoutTailCorner(corners, tail) {
    if (tail === 'top') return corners & -2;
    if (tail === 'bottom') return corners & -5;
    return corners;
}
/**
 * @description Stretches a bubble towards the edges of its row it shares with the rest of its group, to half the group gap from each, so a group's bubbles sit exactly that far apart. It never shrinks a bubble, so a gap wider than the bubble spacing stops there.
 * @param bubble The bubble's frame in its row.
 * @param height The row's height.
 * @param position Whether the message starts and ends its group.
 * @param gap The space between two bubbles of the group; 0 makes them touch.
 * @returns The frame, stretched at the top unless it starts the group and at the bottom unless it ends it.
 */ function joinFrame(bubble, height, param) {
    var start = param.start, end = param.end, gap = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
    var top = start ? bubble.y : Math.min(bubble.y, gap / 2);
    var bottom = end ? bubble.y + bubble.height : Math.max(bubble.y + bubble.height, height - gap / 2);
    return {
        ...bubble,
        y: top,
        height: bottom - top
    };
}
/**
 * @description Keeps a joined bubble inside its row on the edges it shares with its group, since touching bubbles that overlap draw the overlap twice.
 * @param bubble The bubble's frame in its row.
 * @param height The row's height.
 * @param position Whether the message starts and ends its group.
 * @returns The frame, cut at the top unless it starts the group and at the bottom unless it ends it.
 */ function clampJoined(bubble, height, param) {
    var start = param.start, end = param.end;
    var top = start ? bubble.y : Math.max(bubble.y, 0);
    var bottom = end ? bubble.y + bubble.height : Math.min(bubble.y + bubble.height, height);
    return {
        ...bubble,
        y: top,
        height: bottom - top
    };
}
/**
 * @description Measures how far a bubble reaches past the top and bottom of its row.
 * @param bubble The bubble's frame in its row.
 * @param height The row's height.
 * @returns How far it reaches above and below the row, 0 when it stays inside.
 */ function overflow(bubble, height) {
    return {
        above: Math.max(0, -bubble.y),
        below: Math.max(0, bubble.y + bubble.height - height)
    };
}/**
 * @description Tracks each message's bubble against the messages above and below it, by message id, so bubbles round by their place in a group and keep clear of each other.
 * @param style Reads the gap to keep between two rows' bubbles and how a group's bubbles meet.
 * @param redraw Places a neighbouring message again, after this one changed what it depends on.
 * @returns `fit`, which fits a measured bubble to its neighbours, and `forget` and `clear`.
 */ function createNeighbours$1(style, redraw) {
    var places = new Map();
    var rights = new Map();
    var ownRights = new Map();
    var overflows = new Map();
    var reaches = new Map();
    // The measured bubbles touching this one in its group, top to bottom.
    function runAround(id) {
        var run = [
            id
        ];
        var seen = new Set(run);
        for(var next = links(id).above; next && ownRights.has(next) && !seen.has(next);){
            run.unshift(next);
            seen.add(next);
            next = links(next).above;
        }
        for(var next1 = links(id).below; next1 && ownRights.has(next1) && !seen.has(next1);){
            run.push(next1);
            seen.add(next1);
            next1 = links(next1).below;
        }
        return run;
    }
    function links(id) {
        var place = places.get(id);
        if (!place) return {};
        return {
            above: place.start ? undefined : place.above,
            below: place.end ? undefined : place.below
        };
    }
    function separated(id, measured, height) {
        var _style = style(), spacing = _style.spacing, groupSpacing = _style.groupSpacing, grouping = _style.grouping;
        var inside = grouping === Grouping.joined ? 0 : groupSpacing;
        var _ref = places.get(id) ?? {
            start: true,
            end: true
        }, start = _ref.start, end = _ref.end;
        var stretched = joinFrame(measured, height, {
            start,
            end
        }, inside);
        var joined = grouping === Grouping.joined ? clampJoined(stretched, height, {
            start,
            end
        }) : stretched;
        var reach = reaches.get(id);
        var gap = {
            above: start ? spacing : inside,
            below: end ? spacing : inside
        };
        return reach ? clearNeighbours(joined, height, gap, reach.fromAbove, reach.fromBelow) : joined;
    }
    function fit(id, measured, height, place) {
        var previousPlace = places.get(id);
        places.set(id, place);
        reaches.set(id, {
            fromAbove: place.above && overflows.get(place.above)?.below || 0,
            fromBelow: place.below && overflows.get(place.below)?.above || 0
        });
        var _style = style(), grouping = _style.grouping, roundExposed = _style.roundExposed, roundOuter = _style.roundOuter, joinCurves = _style.joinCurves, smoothSteps = _style.smoothSteps, radius = _style.radius;
        var grouped = grouping !== Grouping.separate;
        var joined = grouping === Grouping.joined;
        var own = separated(id, measured, height);
        var ownRight = Math.round(own.x + own.width);
        var ownChanged = ownRights.get(id) !== ownRight;
        ownRights.set(id, ownRight);
        var run = runAround(id);
        var runRights = run.map((member)=>ownRights.get(member));
        var snapped = joined && smoothSteps ? snapRights(runRights, radius) : runRights;
        var at = run.indexOf(id);
        var right = snapped[at];
        var aboveRight = snapped[at - 1];
        var belowRight = snapped[at + 1];
        var frame = {
            ...own,
            width: own.width + (right - ownRight)
        };
        var reach = overflow(frame, height);
        var previous = overflows.get(id);
        var changed = previousPlace?.start !== place.start || previousPlace?.end !== place.end || ownChanged || rights.get(id) !== right || previous?.above !== reach.above || previous?.below !== reach.below;
        rights.set(id, right);
        overflows.set(id, reach);
        if (changed) {
            if (place.above) redraw(place.above);
            if (place.below) redraw(place.below);
        }
        var edges = {
            start: place.start,
            end: place.end,
            right,
            aboveRight,
            belowRight
        };
        // Joined bubbles touch, so only a gap between them leaves an outer corner to round.
        var corners = bubbleCorners(edges, {
            grouped,
            roundExposed,
            roundOuter: roundOuter && !joined
        });
        var fillets = joined && joinCurves && roundExposed ? joinFillets(edges, radius) : {
            top: 0,
            bottom: 0
        };
        return {
            frame,
            corners,
            fillets
        };
    }
    function forget(id) {
        places.delete(id);
        rights.delete(id);
        ownRights.delete(id);
        overflows.delete(id);
        reaches.delete(id);
    }
    return {
        fit,
        forget,
        clear () {
            places.clear();
            rights.clear();
            ownRights.clear();
            overflows.clear();
            reaches.clear();
        }
    };
}var MAX_TRACKED$1 = 512;
/**
 * @description Places a message in its group from the channel's messages, oldest first, and whether each measured row shows its author's name.
 * @param ids The channel's message ids, oldest first.
 * @param id The message.
 * @param starts Whether each measured message starts its group.
 * @returns Its edges, where a message below that is not measured yet ends the group, and the messages next to it.
 */ function storePlace(ids, id, starts) {
    var index = ids.indexOf(id);
    var above = index > 0 ? ids[index - 1] : undefined;
    var below = index >= 0 ? ids[index + 1] : undefined;
    return {
        start: starts.get(id) ?? true,
        end: below === undefined || starts.get(below) !== false,
        ...above === undefined ? {} : {
            above
        },
        ...below === undefined ? {} : {
            below
        }
    };
}
/**
 * @description Places messages in their groups from the rows on screen, for when Discord's grouping rule is missing and `createRowGroups` has no place.
 * @param redraw Places a message again, after the row below it was measured.
 * @returns `place`, which records a measured row and returns its message's place.
 */ function createStoreGroups(redraw) {
    var starts = new Map();
    function idsOf(channelId) {
        var messages = MessageStore.getMessages?.(channelId);
        return (messages?.toArray?.() ?? []).flatMap((param)=>{
            var id = param.id;
            return typeof id === 'string' ? [
                id
            ] : [];
        });
    }
    return {
        place (channelId, id, start) {
            var ids = channelId ? idsOf(channelId) : [];
            var changed = starts.get(id) !== start;
            starts.delete(id);
            starts.set(id, start);
            if (starts.size > MAX_TRACKED$1) starts.delete(starts.keys().next().value);
            var place = storePlace(ids, id, starts);
            // The message above ends its group unless this one continues it.
            if (changed && place.above) redraw(place.above);
            return place;
        },
        clear: ()=>starts.clear()
    };
}/** How far a circle's quarter pulls its control points along each side, as a share of the radius. */ var CIRCLE_PULL$1 = 0.5523;
// Apple's continuous corner, the top right one, as cubic curves from the top edge to the right edge, in radii from the corner.
var CONTINUOUS = [
    [
        [
            -1.08849323,
            0
        ],
        [
            -0.86840689,
            0
        ],
        [
            -0.63149399,
            0.074911
        ]
    ],
    [
        [
            -0.37282392,
            0.16906001
        ],
        [
            -0.16906001,
            0.37282392
        ],
        [
            -0.074911,
            0.63149399
        ]
    ],
    [
        [
            0,
            0.86840689
        ],
        [
            0,
            1.08849323
        ],
        [
            0,
            1.52866483
        ]
    ]
];
var CONTINUOUS_EXTENT = 1.52866483;
var CIRCULAR = [
    [
        [
            -1 + CIRCLE_PULL$1,
            0
        ],
        [
            0,
            1 - CIRCLE_PULL$1
        ],
        [
            0,
            1
        ]
    ]
];
var round = (value)=>Math.round(value * 100) / 100;
/**
 * @description Draws a bubble's outline with its own radius at each corner, clockwise from the top edge.
 * @param width The bubble's width.
 * @param height The bubble's height.
 * @param radii Each corner's radius; 0 leaves it square.
 * @param continuous Whether corners use Apple's continuous curve rather than a circular one.
 * @param tail The tail grown out of a left corner, left of the bubble, so its fill and outline follow it as one shape.
 * @returns The outline's steps, to replay into a `UIBezierPath`.
 */ function bubblePath(width, height, radii, continuous, tail) {
    var _loop = function(ref) {
        var radius = ref.radius, at = ref.at, turn = ref.turn;
        var place = (param)=>{
            var _param = _sliced_to_array(param, 2), x = _param[0], y = _param[1];
            var _turn = _sliced_to_array(turn([
                x * radius,
                y * radius
            ]), 2), dx = _turn[0], dy = _turn[1];
            return [
                round(at[0] + dx),
                round(at[1] + dy)
            ];
        };
        // The tail's corner is square: the bottom edge runs out to the tail's tip and back up to the left edge, or the left edge up and out to the top edge.
        if (tail && tail.size > 0 && at[0] === 0) {
            var size = round(tail.size);
            if (tail.side === 'bottom' && at[1] === height) {
                steps.push([
                    -size,
                    height
                ], [
                    0,
                    round(height - size)
                ]);
                return "continue";
            }
            if (tail.side === 'top' && at[1] === 0) {
                steps.push([
                    0,
                    size
                ], [
                    -size,
                    0
                ]);
                return "continue";
            }
        }
        steps.push(place([
            -extent,
            0
        ]));
        if (radius <= 0) return "continue";
        for (var ref1 of shape){
            var _ref = _sliced_to_array(ref1, 3), first = _ref[0], second = _ref[1], end = _ref[2];
            steps.push([
                ...place(first),
                ...place(second),
                ...place(end)
            ]);
        }
    };
    var shape = continuous ? CONTINUOUS : CIRCULAR;
    var extent = continuous ? CONTINUOUS_EXTENT : 1;
    // Each corner turns the top right one a quarter further clockwise, about its own point of the bubble.
    var corners = [
        {
            radius: radii.topRight,
            at: [
                width,
                0
            ],
            turn: (param)=>{
                var _param = _sliced_to_array(param, 2), x = _param[0], y = _param[1];
                return [
                    x,
                    y
                ];
            }
        },
        {
            radius: radii.bottomRight,
            at: [
                width,
                height
            ],
            turn: (param)=>{
                var _param = _sliced_to_array(param, 2), x = _param[0], y = _param[1];
                return [
                    -y,
                    x
                ];
            }
        },
        {
            radius: radii.bottomLeft,
            at: [
                0,
                height
            ],
            turn: (param)=>{
                var _param = _sliced_to_array(param, 2), x = _param[0], y = _param[1];
                return [
                    -x,
                    -y
                ];
            }
        },
        {
            radius: radii.topLeft,
            at: [
                0,
                0
            ],
            turn: (param)=>{
                var _param = _sliced_to_array(param, 2), x = _param[0], y = _param[1];
                return [
                    y,
                    -x
                ];
            }
        }
    ];
    var steps = [];
    for (var ref of corners)_loop(ref);
    return steps;
}
/**
 * @description Gives each corner of a bubble its radius: the full one where it rounds, none where a tail grows out, and a slight one elsewhere, so a grouped bubble's joins look softened rather than cut.
 * @param corners The rounded corners, as a `CACornerMask`.
 * @param radius The full radius.
 * @param squared The radius of the corners that do not round; 0 leaves them square.
 * @param tail The side that carries a tail, if any.
 * @returns Each corner's radius.
 */ function cornerRadii(corners, radius, squared, tail) {
    var pick = (corner, tailed)=>corners & corner ? radius : tailed ? 0 : squared;
    return {
        topLeft: pick(Corner.topLeft, tail === 'top'),
        topRight: pick(Corner.topRight, false),
        bottomRight: pick(Corner.bottomRight, false),
        bottomLeft: pick(Corner.bottomLeft, tail === 'bottom')
    };
}function bounded$2(value, fallback, maximum) {
    var step = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 1;
    var number = typeof value === 'number' ? value : Number(value);
    if (value === null || value === undefined || value === '' || !Number.isFinite(number)) {
        return fallback;
    }
    return Math.max(0, Math.min(maximum, Math.round(number / step) * step));
}
/**
 * @description Reads a stored choice.
 * @template T The choice's options.
 * @param value The stored setting.
 * @param options The options it may hold, the first being the default.
 * @returns The stored option, or the first when it holds none of them.
 */ function choice(value, options) {
    var values = Object.values(options);
    return values.find((option)=>option === value) ?? values[0];
}
function flag(value, fallback) {
    return typeof value === 'boolean' ? value : fallback;
}
/**
 * @description Reads where a reply's preview sits.
 * @param value The stored setting.
 * @param avatarLast Whether the avatar sits by a group's last bubble, which makes `icon` the default.
 * @returns `quote`, `icon` or `bubble`.
 */ function replyStyle(value, avatarLast) {
    var stored = choice(value, ReplyStyle);
    if (stored !== ReplyStyle.auto) return stored;
    return avatarLast ? ReplyStyle.icon : ReplyStyle.quote;
}
/**
 * @description Reads the stored bubble layout.
 * @param value The stored setting.
 * @returns `card` for one card per message, otherwise `dynamic`, bubbles that fit the message content.
 */ function bubbleLayout(value) {
    return value === BubbleLayout.card ? BubbleLayout.card : BubbleLayout.dynamic;
}
/**
 * @description Reads a `#rgb` or `#rrggbb` color.
 * @param value The stored setting.
 * @returns The color's channels from 0 to 1, or `undefined` when it is not a hex color.
 */ function parseHexColor(value) {
    if (typeof value !== 'string') return;
    var digits = value.trim().replace(/^#/, '');
    var expanded = digits.length === 3 ? [
        ...digits
    ].map((digit)=>digit + digit).join('') : digits;
    if (!/^[\da-f]{6}$/i.test(expanded)) return;
    var _map = _sliced_to_array([
        0,
        2,
        4
    ].map((index)=>Number.parseInt(expanded.slice(index, index + 2), 16) / 255), 3), red = _map[0], green = _map[1], blue = _map[2];
    return {
        red: red,
        green: green,
        blue: blue
    };
}
/**
 * @description Builds the bubble's look from the plugin's settings.
 * @param read Reads one setting.
 * @param themeColor The bubble color that follows the theme, used while the user sets none.
 * @returns The layout, radius, padding, spacing between bubbles, corner, grouping and tail options, and colors to draw bubbles with, `ownColor` for the user's own messages.
 */ function bubbleAppearance(read, themeColor) {
    var base = parseHexColor(read('color')) ?? themeColor;
    var own = parseHexColor(read('ownColor')) ?? base;
    var opacity = bounded$2(read('opacity'), BubbleStyle.opacity, BubbleLimits.opacity);
    var avatarLast = flag(read('avatarLast'), false);
    var percent = (key, fallback)=>bounded$2(read(key), fallback, BubbleLimits.opacity) / 100;
    return {
        layout: bubbleLayout(read('layout')),
        radius: bounded$2(read('radius'), BubbleStyle.radius, BubbleLimits.radius),
        horizontalPadding: bounded$2(read('horizontalPadding'), BubbleStyle.horizontalPadding, BubbleLimits.padding),
        verticalPadding: bounded$2(read('verticalPadding'), BubbleStyle.verticalPadding, BubbleLimits.padding),
        spacing: bounded$2(read('spacing'), BubbleStyle.spacing, BubbleLimits.spacing),
        mediaCorners: choice(read('mediaCorners'), MediaCorners),
        cornerCurve: choice(read('cornerCurve'), CornerCurve),
        grouping: choice(read('grouping'), Grouping),
        roundExposed: flag(read('roundExposed'), true),
        roundOuter: flag(read('roundOuter'), true),
        groupSpacing: bounded$2(read('groupSpacing'), BubbleStyle.groupSpacing, BubbleLimits.spacing),
        joinCurves: flag(read('joinCurves'), true),
        smoothSteps: flag(read('smoothSteps'), true),
        roomyRows: flag(read('roomyRows'), true),
        avatarLast,
        ownRight: flag(read('ownRight'), true),
        hideOwnAvatar: flag(read('hideOwnAvatar'), true),
        ownMargin: bounded$2(read('ownMargin'), 12, BubbleLimits.padding),
        ownYou: flag(read('ownYou'), true),
        nameInside: flag(read('nameInside'), true),
        reply: replyStyle(read('reply'), avatarLast),
        tail: !flag(read('tail'), false) ? TailPosition.off : avatarLast ? TailPosition.last : TailPosition.first,
        tailSize: bounded$2(read('tailSize'), BubbleStyle.tailSize, BubbleLimits.tailSize),
        color: {
            ...base,
            alpha: opacity / 100
        },
        ownColor: {
            ...own,
            alpha: opacity / 100
        },
        blur: opacity < BubbleLimits.opacity ? BLUR_RADIUS[choice(read('blur'), BubbleBlur)] : 0,
        mention: {
            color: parseHexColor(read('mentionColor')),
            alpha: percent('mentionOpacity', BubbleStyle.mentionOpacity),
            width: bounded$2(read('mentionWidth'), BubbleStyle.mentionWidth, BubbleLimits.mentionWidth, MENTION_WIDTH_STEP),
            tint: percent('mentionTint', BubbleStyle.mentionTint)
        }
    };
}
/** Rows that keep Discord's height. */ var NO_ROW_ROOM = {
    first: {
        top: 0,
        bottom: 0
    },
    next: {
        top: 0,
        bottom: 0
    },
    reply: {
        top: 0,
        bottom: 0
    }
};
/**
 * @description Tells whether the author's name and a reply's preview move inside the first bubble, which needs fitted bubbles in rows with room.
 * @param appearance The bubble's look.
 * @returns Whether they move inside.
 */ function namesInside(param) {
    var nameInside = param.nameInside, roomyRows = param.roomyRows, layout = param.layout;
    return nameInside && roomyRows && layout === BubbleLayout.dynamic;
}
/**
 * @description Tells whether a reply's preview sits in a quote box inside the bubble, which needs rows with room, and in fitted bubbles the name inside too.
 * @param appearance The bubble's look.
 * @returns Whether replies are quoted inside.
 */ function repliesQuoted(appearance) {
    var reply = appearance.reply, roomyRows = appearance.roomyRows, layout = appearance.layout;
    return reply === ReplyStyle.quote && roomyRows && (layout === BubbleLayout.card || namesInside(appearance));
}
/**
 * @description Works out the room between a bubble's edges and the name and quote box it holds.
 * @param appearance The bubble's look.
 * @returns The padding in points: a card's reach plus the row inset, otherwise the bubble's padding.
 */ function headingPadding(appearance) {
    if (appearance.layout === BubbleLayout.dynamic) {
        return {
            horizontal: appearance.horizontalPadding,
            vertical: appearance.verticalPadding
        };
    }
    var _cardPadding = cardPadding(appearance), horizontal = _cardPadding.horizontal, vertical = _cardPadding.vertical;
    return {
        horizontal: horizontal + rowInset(appearance),
        vertical
    };
}
// A quoted reply needs room for its box; one above a bubble holding the name needs room to clear the bubble's top padding.
function replyRoom(appearance) {
    if (repliesQuoted(appearance)) return Quote.room;
    return namesInside(appearance) ? Quote.above : 0;
}
/**
 * @description Works out how much each message row grows above and below its content for its bubble to keep its padding and spacing.
 * @param appearance The bubble's look.
 * @returns The room in points. Joined rows keep a group's lines close, so the first row of the next group also holds the bottom padding the last bubble above hangs into it. A reply's row grows by the room its preview needs.
 */ function rowRooms(appearance) {
    var roomyRows = appearance.roomyRows, layout = appearance.layout, grouping = appearance.grouping, verticalPadding = appearance.verticalPadding, spacing = appearance.spacing;
    var even = (room)=>({
            top: room,
            bottom: room
        });
    var withReply = (rooms)=>({
            ...rooms,
            reply: {
                ...rooms.first,
                top: rooms.first.top + replyRoom(appearance)
            }
        });
    if (!roomyRows) return NO_ROW_ROOM;
    if (layout === BubbleLayout.card) {
        var card = spacing / 2 + CardPadding.vertical;
        return withReply({
            first: even(card),
            next: even(card)
        });
    }
    var outer = verticalPadding + spacing / 2;
    if (grouping !== Grouping.joined) return withReply({
        first: even(outer),
        next: even(outer)
    });
    var inner = Math.min(JOINED_ROW_ROOM, outer);
    return withReply({
        first: {
            top: outer * 2 - inner,
            bottom: inner
        },
        next: even(inner)
    });
}
/**
 * @description Works out how far Discord must lay a message's content in from each side, so a fitted bubble starts in line with the author's name and keeps its padding inside the column.
 * @param appearance The bubble's look.
 * @returns The inset in points: the horizontal padding for fitted bubbles with roomy rows, otherwise 0.
 */ function rowInset(param) {
    var roomyRows = param.roomyRows, layout = param.layout, horizontalPadding = param.horizontalPadding;
    if (!roomyRows) return 0;
    // A card keeps its left edge where the tight card's was, so it stays clear of the avatar.
    return layout === BubbleLayout.dynamic ? horizontalPadding : CardPadding.horizontal - CardPadding.tight;
}
/**
 * @description Works out how a row's name, avatar and reply preview move while they sit outside its bubble: up into the room a fitted row makes, or for a card, the name in line with the content and the reply clear of the card's taller top.
 * @param appearance The bubble's look.
 * @returns Each view's move in points.
 */ function headingMoves(appearance) {
    var roomyRows = appearance.roomyRows, layout = appearance.layout, verticalPadding = appearance.verticalPadding;
    var up = (amount)=>({
            x: 0,
            y: amount ? -amount : 0
        });
    if (layout === BubbleLayout.card) {
        return {
            name: {
                x: rowInset(appearance),
                y: 0
            },
            avatar: up(0),
            reply: up(cardPadding(appearance).vertical)
        };
    }
    var lifted = roomyRows ? verticalPadding : 0;
    return {
        name: up(lifted),
        avatar: up(lifted),
        reply: up(lifted)
    };
}
/**
 * @description Works out how far a card reaches past Discord's content column. The sides always reach `tight` past it; the row inset lays the content further in.
 * @param appearance The bubble's look.
 * @returns The reach in points: above and below too when rows make room for it.
 */ function cardPadding(param) {
    var roomyRows = param.roomyRows;
    return {
        horizontal: CardPadding.tight,
        vertical: roomyRows ? CardPadding.vertical : 0
    };
}
/**
 * @description Works out how far below a fitted bubble's content Discord must lay its accessories, such as reactions, so they sit under the bubble rather than inside its padding.
 * @param appearance The bubble's look.
 * @returns The gap in points: the vertical padding for fitted bubbles, otherwise 0, as a card wraps its accessories.
 */ function accessoryGap(param) {
    var layout = param.layout, verticalPadding = param.verticalPadding;
    return layout === BubbleLayout.dynamic ? verticalPadding : 0;
}
/**
 * @description Packs a bubble color into an Android ARGB integer.
 * @param color The color.
 * @returns The signed 32-bit ARGB value.
 */ function argb(param) {
    var red = param.red, green = param.green, blue = param.blue, alpha = param.alpha;
    var channel = (value)=>Math.round(value * 255);
    return channel(alpha) << 24 | channel(red) << 16 | channel(green) << 8 | channel(blue) | 0;
}function nameTop(param, quoted) {
    var name = param.name, reply = param.reply;
    return reply && quoted ? reply.container.y - Quote.room : name.y;
}
/**
 * @description Works out where a row's heading goes for the bubble's look.
 * @param appearance The bubble's look.
 * @param heading The row's name row and reply preview, `undefined` on rows that continue a group.
 * @returns Whether it sits inside the bubble and whether its reply is quoted there.
 */ function headingSpot(appearance, heading) {
    var quoted = Boolean(heading?.reply) && repliesQuoted(appearance);
    return {
        inside: Boolean(heading) && (quoted || namesInside(appearance)),
        quoted
    };
}
/**
 * @description Works out how much room the author's name, time and reply preview need inside a group's first bubble.
 * @param heading The name row and reply preview, where Discord laid them out.
 * @param replyTextWidth How wide the reply preview's text draws.
 * @param padding The bubble's horizontal padding.
 * @param quoted Whether the reply's preview sits in a quote box.
 * @returns The name's top in the cell, and the narrowest bubble that fits the name, the time and the quote box.
 */ function headingRoom(heading, replyTextWidth, padding) {
    var quoted = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true;
    var nameWidth = heading.nameWidth, time = heading.time, reply = heading.reply;
    var named = padding * 2 + nameWidth + (time ? NAME_TIME_GAP + time.width : 0);
    var boxed = reply && quoted ? Quote.inset * 2 + Quote.padding * 2 + reply.labelX - reply.content.x + replyTextWidth : 0;
    return {
        top: nameTop(heading, quoted),
        minWidth: Math.max(named, boxed)
    };
}
/**
 * @description Places the author's name and time along the top of a group's first bubble, and a reply's preview in a quote box between the name and the text, or just above the bubble.
 * @param heading The name row and reply preview, where Discord laid them out.
 * @param bubble The bubble's frame in the cell.
 * @param bodyTop Where the message's text starts in the cell.
 * @param padding The bubble's horizontal padding.
 * @param capitalGap How far below the bubble's top the name's capitals sit, where the heading knows where they start.
 * @param options Whether the reply is quoted and whether the time stays put.
 * @returns How far each view moves, the time's frame in the name row, how wide the name may draw, and the quote box.
 */ function headingPlace(heading, bubble, bodyTop, padding) {
    var capitalGap = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : padding, _ref = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : {}, _ref_quoted = _ref.quoted, quoted = _ref_quoted === void 0 ? true : _ref_quoted, _ref_keepTime = _ref.keepTime, keepTime = _ref_keepTime === void 0 ? false : _ref_keepTime;
    var name = heading.name, reply = heading.reply, capitalTop = heading.capitalTop;
    var time = keepTime ? undefined : heading.time;
    var top = nameTop(heading, quoted);
    var nameMove = {
        x: bubble.x + padding - name.x,
        y: capitalTop === undefined ? top - name.y : bubble.y + capitalGap - capitalTop - name.y
    };
    var right = bubble.x + bubble.width - padding;
    var nameRoom = bubble.width - padding * 2;
    var place = {
        name: nameMove,
        avatar: {
            x: 0,
            y: top - name.y
        },
        nameRoom
    };
    var timeFits = Boolean(time) && heading.nameWidth + NAME_TIME_GAP + time.width <= nameRoom;
    if (time && !timeFits) place.hideTime = true;
    if (heading.nameWidth > nameRoom) place.nameClip = Math.max(0, nameRoom);
    if (time && timeFits) {
        place.nameRoom = nameRoom - time.width - NAME_TIME_GAP;
        place.time = {
            x: right - time.width - name.x - nameMove.x,
            y: time.y - name.y,
            width: time.width,
            height: time.height
        };
    }
    if (reply && !quoted) {
        // The preview sits a gap above the bubble's top.
        place.reply = {
            move: {
                x: 0,
                y: bubble.y - Quote.gap - (reply.content.y + reply.content.height)
            }
        };
    } else if (reply) {
        var boxTop = top + name.height + Quote.gap;
        var box = {
            x: bubble.x + Quote.inset,
            y: boxTop,
            width: bubble.width - Quote.inset * 2,
            height: Math.max(0, bodyTop - Quote.gap - boxTop)
        };
        var content = reply.content, container = reply.container;
        var move = {
            x: box.x + Quote.padding - content.x,
            y: box.y + (box.height - content.height) / 2 - content.y
        };
        place.reply = {
            move,
            quote: {
                box,
                clip: {
                    x: box.x - container.x - move.x,
                    y: box.y - container.y - move.y,
                    // The preview's text runs on past the box; it stops the padding short of the box's right edge.
                    width: box.width - Quote.padding,
                    height: box.height
                }
            }
        };
    }
    return place;
}
/**
 * @description Stretches a card up over the room a quoted reply's row makes, so the name moves to its top and the quote box fits below it.
 * @param card The card's frame around the content column.
 * @param heading The row's name row and reply preview.
 * @param options Whether the reply is quoted, and the card's vertical padding.
 * @returns The card's frame.
 */ function quotedCard(card, heading, param) {
    var quoted = param.quoted, vertical = param.vertical;
    if (!quoted || !heading) return card;
    var top = Math.min(card.y, nameTop(heading, true) - vertical);
    return {
        ...card,
        y: top,
        height: card.y + card.height - top
    };
}/**
 * @description Colors a bubble whose message mentions the user: an outline in the mention color, and the fill tinted towards it. Free of native calls, so Android can use it too.
 * @param bubble The bubble's color.
 * @param bar Discord's mention bar color, used when the user picked no mention color.
 * @param mention The user's mention color, if any, the outline's opacity and width, and how far the fill tints.
 * @returns The bubble's fill, which keeps the bubble's opacity, and its outline.
 */ function mentionPaint$1(bubble, bar, param) {
    var color = param.color, alpha = param.alpha, width = param.width, tint = param.tint;
    var mark = color ?? bar;
    var mix = (from, to)=>from + (to - from) * tint;
    return {
        color: {
            red: mix(bubble.red, mark.red),
            green: mix(bubble.green, mark.green),
            blue: mix(bubble.blue, mark.blue),
            alpha: bubble.alpha
        },
        border: {
            color: {
                red: mark.red,
                green: mark.green,
                blue: mark.blue,
                alpha
            },
            width
        }
    };
}function toHsl(param) {
    var red = param.red, green = param.green, blue = param.blue;
    var max = Math.max(red, green, blue);
    var min = Math.min(red, green, blue);
    var lightness = (max + min) / 2;
    var delta = max - min;
    if (delta === 0) return {
        hue: 0,
        saturation: 0,
        lightness
    };
    var saturation = delta / (1 - Math.abs(2 * lightness - 1));
    var sector = max === red ? (green - blue) / delta % 6 : max === green ? (blue - red) / delta + 2 : (red - green) / delta + 4;
    return {
        hue: (sector * 60 + 360) % 360,
        saturation,
        lightness
    };
}
function fromHsl(hue, saturation, lightness) {
    var chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    var second = chroma * (1 - Math.abs(hue / 60 % 2 - 1));
    var base = lightness - chroma / 2;
    var _ = _sliced_to_array([
        [
            chroma,
            second,
            0
        ],
        [
            second,
            chroma,
            0
        ],
        [
            0,
            chroma,
            second
        ],
        [
            0,
            second,
            chroma
        ],
        [
            second,
            0,
            chroma
        ],
        [
            chroma,
            0,
            second
        ]
    ][Math.floor(hue / 60) % 6], 3), red = _[0], green = _[1], blue = _[2];
    return {
        red: red + base,
        green: green + base,
        blue: blue + base
    };
}
/**
 * @description Shades a color darker by a share of full lightness, keeping its hue; a color too dark to shade, such as black, turns lighter by the same share instead.
 * @param color The color to shade.
 * @param share How much lightness to take away, from 0 to 1.
 * @returns The shaded color.
 */ function shadeColor(color, share) {
    var _toHsl = toHsl(color), hue = _toHsl.hue, saturation = _toHsl.saturation, lightness = _toHsl.lightness;
    var shaded = lightness >= share ? lightness - share : lightness + share;
    return fromHsl(hue, saturation, Math.min(1, shaded));
}
/**
 * @description Writes a color as `#RRGGBB`.
 * @param color The color.
 * @returns The hex string.
 */ function hexColor(param) {
    var red = param.red, green = param.green, blue = param.blue;
    var channel = (value)=>Math.round(value * 255).toString(16).padStart(2, '0');
    return `#${channel(red)}${channel(green)}${channel(blue)}`.toUpperCase();
}/** How far a circle's quarter pulls its control points along each side, as a share of the radius. */ var CIRCLE_PULL = 0.5523;
var fixed = (value)=>String(Math.round(value * 100) / 100);
/**
 * @description Writes a bubble's outline as SVG path data, which Android's `PathParser` turns into a `Path` in one call.
 * @param steps The outline's steps, from `bubblePath`, relative to the bubble's top left.
 * @param at Where the bubble's top left sits in the row.
 * @param scale How many pixels make one point.
 * @returns The path data, closed.
 */ function pathData(steps, at, scale) {
    var point = (x, y)=>`${fixed((at.x + x) * scale)} ${fixed((at.y + y) * scale)}`;
    var parts = steps.map((step, index)=>{
        if (step.length === 6) {
            var _step = _sliced_to_array(step, 6), c1x = _step[0], c1y = _step[1], c2x = _step[2], c2y = _step[3], x = _step[4], y = _step[5];
            return `C${point(c1x, c1y)} ${point(c2x, c2y)} ${point(x, y)}`;
        }
        return `${index === 0 ? 'M' : 'L'}${point(step[0], step[1])}`;
    });
    return parts.length ? `${parts.join(' ')} Z` : '';
}
/**
 * @description Writes the inward curves that join a bubble to a wider neighbour as SVG path data, each a corner square right of the bubble less a quarter circle.
 * @param frame The bubble's frame in the row.
 * @param fillets The size of the curve at the top and bottom right, 0 where there is none.
 * @param scale How many pixels make one point.
 * @returns The path data, one closed shape per curve, or an empty string when there are none.
 */ function filletData(frame, fillets, scale) {
    var right = frame.x + frame.width;
    var top = frame.y;
    var bottom = frame.y + frame.height;
    var point = (x, y)=>`${fixed(x * scale)} ${fixed(y * scale)}`;
    var shapes = [];
    if (fillets.top > 0) {
        var size = fillets.top;
        var pull = size * CIRCLE_PULL;
        shapes.push(`M${point(right, top)} L${point(right + size, top)} C${point(right + size - pull, top)} ${point(right, top + size - pull)} ${point(right, top + size)} Z`);
    }
    if (fillets.bottom > 0) {
        var size1 = fillets.bottom;
        var pull1 = size1 * CIRCLE_PULL;
        shapes.push(`M${point(right, bottom)} L${point(right, bottom - size1)} C${point(right, bottom - size1 + pull1)} ${point(right + size1 - pull1, bottom)} ${point(right + size1, bottom)} Z`);
    }
    return shapes.join(' ');
}/** The smallest radius rerounded media keeps, so a bubble radius at or under the padding never squares it off. */ var MINIMUM_MEDIA_RADIUS$1 = 4;
var scaled = (move, scale)=>({
        x: move.x * scale,
        y: move.y * scale
    });
var scaledBox = (box, scale)=>({
        x: box.x * scale,
        y: box.y * scale,
        width: box.width * scale,
        height: box.height * scale
    });
/**
 * @description Fits a row's bubble to its content, its heading and its media, before its neighbours are known; the Android counterpart of the iOS measure.
 * @param layout The row as measured.
 * @param style The bubble's look.
 * @returns The bubble's frame and radius in the row, and whether the heading sits inside it or lifts above it.
 */ function rowFrame(layout, style) {
    var dynamic = style.layout === BubbleLayout.dynamic;
    var _headingSpot = headingSpot(style, layout.heading), inside = _headingSpot.inside, quoted = _headingSpot.quoted;
    var lifted = !inside && style.roomyRows && dynamic ? style.verticalPadding : 0;
    if (!dynamic) {
        return {
            frame: separateFrame(quotedCard(cardFrame(layout.column, cardPadding(style)), layout.heading, {
                quoted,
                vertical: cardPadding(style).vertical
            }), layout.height, style.spacing),
            radius: style.radius,
            inside,
            quoted,
            lifted,
            moves: headingMoves(style)
        };
    }
    var padding = style.horizontalPadding;
    var room = inside && layout.heading ? headingRoom(layout.heading, layout.replyTextWidth, padding, quoted) : undefined;
    var contentWidth = Math.max(0, layout.contentRight - layout.body.x, room ? room.minWidth - padding * 2 : 0);
    var reach = Math.min(contentWidth, layout.width - layout.body.x - padding);
    var wrapped = bubbleFrame({
        ...layout.body,
        width: Math.max(layout.body.width, reach)
    }, contentWidth, {
        horizontal: padding,
        vertical: style.verticalPadding
    }, inside || layout.headerBottom === undefined ? undefined : layout.headerBottom - lifted);
    var top = room ? room.top - style.verticalPadding : wrapped.y;
    var frame = {
        ...wrapped,
        y: top,
        height: wrapped.y + wrapped.height - top
    };
    var fitted = mediaFit(frame, layout.media, style);
    var hard = layout.media && {
        ...layout.media,
        padding
    };
    // A joined row has little room below, so the group's last bubble hangs its padding into the next group's first row.
    var floor = style.grouping === Grouping.joined ? Number.POSITIVE_INFINITY : layout.height;
    return {
        ...fitted,
        frame: separateFrame(fitted.frame, floor, style.spacing, hard),
        inside,
        quoted,
        lifted,
        moves: headingMoves(style)
    };
}
function mediaFit(frame, media, param) {
    var mediaCorners = param.mediaCorners, radius = param.radius, inset = param.horizontalPadding;
    var unchanged = {
        frame,
        radius
    };
    if (!media || mediaCorners === MediaCorners.none) return unchanged;
    var touchesTop = media.top - frame.y <= inset + 1;
    var touchesBottom = frame.y + frame.height - media.bottom <= inset + 1;
    if (!touchesTop && !touchesBottom) return unchanged;
    if (mediaCorners === MediaCorners.reround) {
        return {
            ...unchanged,
            mediaRadius: Math.max(MINIMUM_MEDIA_RADIUS$1, radius - inset)
        };
    }
    if (mediaCorners === MediaCorners.concentric) return {
        frame,
        radius: media.radius + inset
    };
    var top = touchesTop ? media.top : frame.y;
    var bottom = touchesBottom ? media.bottom : frame.y + frame.height;
    return {
        frame: {
            ...frame,
            y: top,
            height: bottom - top
        },
        radius: media.radius
    };
}
/**
 * @description Works out how a measured row is painted: its bubble's outline with grouped corners, a tail and joining curves, its mention highlight, quote box, the moves of its name, time, avatar and reply, and where its group's avatar goes.
 * @param input The row, its fitted bubble, its place in its group and the look.
 * @returns The paint, in pixels.
 */ function rowPaint(input) {
    var layout = input.layout, measured = input.measured, fitted = input.fitted, place = input.place, style = input.style, scale = input.scale;
    var frame = fitted.frame, corners = fitted.corners, fillets = fitted.fillets;
    var tail = bubbleTail(style.tail, place);
    var shape = cornerShape(measured.radius, frame.width, frame.height, style.cornerCurve === CornerCurve.continuous);
    var rounded = withoutTailCorner(corners, tail);
    // Joined bubbles touch, so their joins stay square to meet as one shape.
    var squared = style.grouping === Grouping.joined ? 0 : shape.radius * SQUARED_CORNER_RATIO;
    var radii = cornerRadii(rounded, shape.radius, squared, tail);
    var tailSize = tail ? Math.min(style.tailSize, frame.height / 2) : 0;
    var pathTail = tail && {
        side: tail,
        size: tailSize
    };
    var steps = bubblePath(frame.width, frame.height, radii, shape.continuous, pathTail);
    var fill = [
        pathData(steps, frame, scale),
        filletData(frame, fillets, scale)
    ].filter(Boolean).join(' ');
    var painted = input.mention ? mentionPaint$1(input.color, input.mention, style.mention) : {
        color: input.color
    };
    var heading = headingPaint(input, frame);
    return {
        rowWidth: Math.round(layout.width * scale),
        rowHeight: Math.round(layout.height * scale),
        fill,
        color: argb(painted.color),
        ...style.blur ? {
            blur: style.blur * scale
        } : {},
        ...'border' in painted && painted.border.width > 0 ? {
            outline: outlinePaint(frame, radii, shape.continuous, pathTail, painted.border, scale)
        } : {},
        name: scaled(heading.name, scale),
        avatar: scaled(heading.avatar, scale),
        reply: scaled(heading.reply, scale),
        ...heading.time === undefined ? {} : {
            time: heading.time * scale
        },
        ...heading.clip ? {
            clip: scaledBox(heading.clip, scale)
        } : {},
        ...heading.quote ? {
            quote: {
                ...heading.quote,
                box: scaledBox(heading.quote.box, scale),
                radius: heading.quote.radius * scale
            }
        } : {},
        ...input.author && input.avatarBox && style.avatarLast ? {
            picture: {
                start: place.start,
                end: place.end,
                author: input.author,
                bottom: (frame.y + frame.height) * scale,
                ...input.avatarBox
            }
        } : {},
        ...measured.mediaRadius === undefined ? {} : {
            mediaRadius: measured.mediaRadius * scale
        },
        ...style.reply === ReplyStyle.bubble && !measured.quoted ? {
            replyBubble: {
                color: argb(input.color),
                radius: shape.radius * ReplyBubble.radiusRatio * scale,
                padding: ReplyBubble.padding * scale
            }
        } : {}
    };
}
function headingPaint(param, frame) {
    var layout = param.layout, measured = param.measured, style = param.style, color = param.color;
    var heading = layout.heading;
    if (!measured.inside || !heading) return measured.moves;
    var padding = headingPadding(style);
    var place = headingPlace(heading, frame, layout.body.y, padding.horizontal, padding.vertical, {
        quoted: measured.quoted,
        keepTime: style.layout === BubbleLayout.card
    });
    var reply = place.reply;
    var quote = reply?.quote;
    return {
        name: place.name,
        avatar: place.avatar,
        reply: reply?.move ?? {
            x: 0,
            y: 0
        },
        // The timestamp sits in the name row; it moves from where Discord put it to the bubble's right.
        ...place.time && heading.time ? {
            time: place.time.x - (heading.time.x - heading.name.x)
        } : {},
        ...place.hideTime ? {
            timeHidden: true
        } : {},
        ...quote ? {
            clip: quote.clip,
            quote: {
                box: quote.box,
                color: argb({
                    ...shadeColor(color, Quote.shade),
                    alpha: color.alpha
                }),
                radius: Quote.radius
            }
        } : {}
    };
}
// The outline runs half its width inside the bubble's edge, so the fill covers it and it stays inside the bubble.
function outlinePaint(frame, radii, continuous, tail, border, scale) {
    var half = border.width / 2;
    var inner = (radius)=>Math.max(0, radius - half);
    var steps = bubblePath(Math.max(0, frame.width - border.width), Math.max(0, frame.height - border.width), {
        topLeft: inner(radii.topLeft),
        topRight: inner(radii.topRight),
        bottomRight: inner(radii.bottomRight),
        bottomLeft: inner(radii.bottomLeft)
    }, continuous, tail && {
        ...tail,
        size: Math.max(0, tail.size - half)
    });
    return {
        path: pathData(steps, {
            x: frame.x + half,
            y: frame.y + half
        }, scale),
        color: argb(border.color),
        width: border.width * scale
    };
}var CANVAS = 'android.graphics.Canvas';
var RECYCLER_VIEW = 'androidx.recyclerview.widget.RecyclerView';
var VIEW = 'android.view.View';
function painterOf(java, className) {
    var shape = java.describe(className);
    var method = shape.methods.find((param)=>{
        var parameters = param.parameters, returnType = param.returnType, isStatic = param.static;
        return !isStatic && returnType === 'void' && parameters.length === 2 && parameters[0] === CANVAS && parameters[1] === VIEW;
    });
    var fields = shape.fields.filter((field)=>!field.static);
    var background = fields.findIndex((field)=>field.type === 'java.io.Serializable');
    // Discord sets the tint's background color, then its bar's, in the two fields declared together.
    var bar = fields[background + 1];
    if (!method || background < 0 || !bar) return;
    return {
        className,
        method: method.name,
        background: fields[background].name,
        bar: bar.name
    };
}
// RecyclerView's own methods are obfuscated too, so its item decorations are read from whichever of its list fields hold objects.
async function listedObjects(java, list) {
    var fields = java.describe(RECYCLER_VIEW).fields.filter((field)=>!field.static && field.type === 'java.util.ArrayList');
    var lists = await runOnMain(java, fields.map((field)=>({
            op: 'getField',
            handle: list,
            name: field.name
        })));
    var objects = [];
    for (var value of lists){
        var held = javaReference(value);
        var size = held ? javaNumber(java.invoke(held, 'size', [])) ?? 0 : 0;
        for(var index = 0; index < size; index++){
            objects.push(java.invoke(held, 'get', [
                javaInt(index)
            ]));
        }
    }
    return objects;
}
/**
 * @description Finds the method Discord's chat list paints a row's mention and highlight tint with: an item decoration's helper that draws on a canvas behind one view, reading its colors from two fields set before each row. Discord obfuscates all of it, so it is found by its shape.
 * @param java The plugin's Java bridge.
 * @param row A message row in the chat list.
 * @returns The painter's class, method and color fields, or `undefined` when the list has none.
 */ async function findHighlightPainter(java, row) {
    var list = javaReference(await java.invokeAsync(row, 'getParent', []));
    if (!list) return;
    for (var decoration of (await listedObjects(java, list))){
        var reference = javaReference(decoration);
        var name = reference ? javaText(java.className(reference)) : undefined;
        if (!name) continue;
        for (var field of java.describe(name).fields){
            if (field.static || field.type.startsWith('java.') || field.type.startsWith('android.')) {
                continue;
            }
            try {
                var painter = painterOf(java, field.type);
                if (painter) return painter;
            } catch (unused) {
            // A primitive or missing type has no shape to read.
            }
        }
    }
}
/**
 * @description Unpacks an Android ARGB color.
 * @param value The signed 32-bit ARGB value.
 * @returns The color's channels from 0 to 1.
 */ function colorFromArgb(value) {
    var channel = (shift)=>(value >>> shift & 0xff) / 255;
    return {
        alpha: channel(24),
        red: channel(16),
        green: channel(8),
        blue: channel(0)
    };
}/**
 * @description Works out everything a cell shows besides its bubble: where its name, time, avatar and reply move, its quote box and the avatar by its group's last bubble.
 * @param measured The cell's heading as measured.
 * @param bubble The fitted bubble's frame in the cell.
 * @param padding The room between the bubble's edges and the heading it holds.
 * @param color The bubble's color, which the quote box is shaded from.
 * @param picture Whose avatar the row shows and where it sits in the group, or `undefined` to leave it to Discord.
 * @returns The cell's paint.
 */ function cellPaint(measured, bubble, padding, color, picture) {
    var heading = measured.heading, inside = measured.inside, quoted = measured.quoted, keepTime = measured.keepTime, moves = measured.moves;
    var extra = picture ? {
        picture
    } : {};
    if (!inside || !heading) {
        return {
            ...moves,
            ...extra
        };
    }
    var place = headingPlace(heading, bubble, measured.bodyTop, padding.horizontal, padding.vertical, {
        quoted,
        keepTime
    });
    var reply = place.reply;
    var quote = reply?.quote;
    return {
        name: place.name,
        avatar: place.avatar,
        reply: reply?.move ?? {
            x: 0,
            y: 0
        },
        ...place.time ? {
            time: place.time
        } : {},
        ...place.nameClip === undefined ? {} : {
            nameClip: place.nameClip
        },
        ...place.hideTime ? {
            hideTime: true
        } : {},
        nameRoom: place.nameRoom,
        ...quote ? {
            quote: {
                box: {
                    ...quote.box,
                    x: quote.box.x - bubble.x,
                    y: quote.box.y - bubble.y
                },
                clip: quote.clip,
                color: {
                    ...shadeColor(color, Quote.shade),
                    alpha: color.alpha
                },
                radius: Quote.radius
            }
        } : {},
        ...extra
    };
}
/**
 * @description Works out how a first row whose message was never measured is laid out until it is.
 * @param appearance The bubble's look.
 * @returns The moves of a first row without a reply, and whether its avatar hides.
 */ function cellFallback(appearance) {
    var avatarLast = appearance.avatarLast;
    var none = {
        x: 0,
        y: 0
    };
    if (namesInside(appearance)) {
        return {
            name: {
                x: rowInset(appearance),
                y: 0
            },
            avatar: none,
            reply: none,
            hideStart: avatarLast
        };
    }
    return {
        ...headingMoves(appearance),
        hideStart: avatarLast
    };
}var MAX_CHANNELS = 8;
function messageId(row) {
    var id = row?.message?.id;
    return typeof id === 'string' ? id : undefined;
}
/**
 * @description Reads where each message's group starts and ends from Discord's chat rows, newest first, so rows that are not on screen count too.
 * @param rows The chat stream's rows, newest first.
 * @returns Each message's edges by its id.
 */ function groupEdges(rows) {
    var edges = new Map();
    rows.forEach((row, index)=>{
        var id = messageId(row);
        if (id === undefined || typeof row.isFirst !== 'boolean') return;
        var newer = rows[index - 1];
        var continued = messageId(newer) !== undefined && newer?.isFirst === false;
        edges.set(id, {
            start: row.isFirst,
            end: !continued
        });
    });
    return edges;
}
/**
 * @description Reads which message sits right above and below each message in Discord's chat rows, newest first, so neighbours off screen count too.
 * @param rows The chat stream's rows, newest first.
 * @returns Each message's neighbours by its id; a divider between two messages leaves them without each other.
 */ function groupNeighbours(rows) {
    var adjacent = new Map();
    rows.forEach((row, index)=>{
        var id = messageId(row);
        if (id === undefined) return;
        var above = messageId(rows[index + 1]);
        var below = messageId(rows[index - 1]);
        adjacent.set(id, {
            ...above === undefined ? {} : {
                above
            },
            ...below === undefined ? {} : {
                below
            }
        });
    });
    return adjacent;
}
/**
 * @description Groups a channel's messages the way Discord's chat stream does: each message joins the group before it unless `startsGroup` says it starts a new one.
 * @template M A message with an id.
 * @param messages The channel's messages, oldest first.
 * @param startsGroup Whether a message starts a new group, given its group's first message.
 * @returns Each message's place by its id.
 */ function messageGroups(messages, startsGroup) {
    var starts = [];
    var first;
    // Discord compares each message with its group's first message, not with the one right before it.
    for (var message of messages){
        var start = !first || startsGroup(first, message);
        if (start) first = message;
        starts.push(start);
    }
    return new Map(messages.map((message, index)=>{
        var above = messages[index - 1]?.id;
        var below = messages[index + 1]?.id;
        return [
            message.id,
            {
                start: starts[index],
                end: below === undefined || starts[index + 1],
                ...above === undefined ? {} : {
                    above
                },
                ...below === undefined ? {} : {
                    below
                }
            }
        ];
    }));
}
function bounded$1(map, key, value) {
    map.delete(key);
    map.set(key, value);
    if (map.size > MAX_CHANNELS) map.delete(map.keys().next().value);
}
function changedIds(previous, next) {
    return [
        ...next
    ].flatMap((param)=>{
        var _param = _sliced_to_array(param, 2), id = _param[0], edges = _param[1];
        var old = previous?.get(id);
        return old && old.start === edges.start && old.end === edges.end ? [] : [
            id
        ];
    });
}
/**
 * @description Places each message in its group from the channel's data, not from the rows on screen, so a group ends at its last message even while the rows below it are off screen.
 * @param onChange Called with the ids of messages whose place changed, such as the last message of a group when a new one joins it.
 * @returns `place`, which gives a message's place, or `undefined` when Discord's data cannot tell.
 */ function createRowGroups(onChange) {
    var streams = new Map();
    var stored = new Map();
    var rule = unbound.metro.getModulePresence(MessageGroupRule) === 'missing' ? undefined : MessageGroupRule.default;
    // Discord's rows also split a group at the unread divider, so they win once Discord builds them again.
    if (ChannelStream && unbound.metro.getModulePresence(ChannelStream) !== 'missing') {
        unbound.patcher.after(ChannelStream, 'default', (param)=>{
            var _param_args = _sliced_to_array(param.args, 1), input = _param_args[0], result = param.result;
            var channelId = input?.channel?.id;
            if (typeof channelId !== 'string' || !Array.isArray(result)) return;
            var rows = result;
            var adjacent = groupNeighbours(rows);
            var next = new Map([
                ...groupEdges(rows)
            ].map((param)=>{
                var _param = _sliced_to_array(param, 2), id = _param[0], edges = _param[1];
                return [
                    id,
                    {
                        ...edges,
                        ...adjacent.get(id)
                    }
                ];
            }));
            var changed = changedIds(streams.get(channelId) ?? stored.get(channelId)?.places, next);
            bounded$1(streams, channelId, next);
            if (changed.length) onChange(changed);
        });
    }
    // A channel open before the plugin started keeps the rows Discord built then, so its messages are grouped here with Discord's own rule.
    function fromStore(channelId) {
        var messages = rule ? MessageStore.getMessages?.(channelId) : undefined;
        if (!rule || !messages) return undefined;
        var known = stored.get(channelId);
        if (known?.messages === messages) return known.places;
        var channel = ChannelStore$1.getChannel?.(channelId);
        var unread = ReadStateStore.getOldestUnreadMessageId?.(channelId);
        var places = messageGroups(messages.toArray?.() ?? [], (first, message)=>message.id === unread || rule(channel, first, message));
        var changed = known ? changedIds(known.places, places) : [];
        bounded$1(stored, channelId, {
            messages,
            places
        });
        if (changed.length) onChange(changed);
        return places;
    }
    return {
        place (channelId, id) {
            if (!channelId || !id) return undefined;
            return streams.get(channelId)?.get(id) ?? fromStore(channelId)?.get(id);
        }
    };
}/**
 * @description Lets at most `perFrame` callers through in each animation frame; the rest wait for later frames, in the order they came.
 * @param perFrame How many callers pass in one frame.
 * @param nextFrame Runs a callback on the next frame.
 * @returns `pass`, which resolves once the caller may go ahead.
 */ function createFrameGate(perFrame) {
    var nextFrame = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : (run)=>requestAnimationFrame(run);
    var waiting = [];
    var used = 0;
    var armed = false;
    function arm() {
        if (armed) return;
        armed = true;
        nextFrame(tick);
    }
    function tick() {
        armed = false;
        used = 0;
        while(used < perFrame && waiting.length){
            used++;
            waiting.shift()();
        }
        if (used) arm();
    }
    return function pass() {
        arm();
        if (used < perFrame) {
            used++;
            return Promise.resolve();
        }
        return new Promise((resolve)=>waiting.push(resolve));
    };
}const locales = unbound.i18n.createLocales({"AVATAR_LAST":"Avatar by the last message","AVATAR_LAST_SUBTITLE":"Move each group's avatar down beside its last bubble, like Messages","BLUR":"Blur","BLUR_LIGHT":"Light","BLUR_MEDIUM":"Medium","BLUR_NEEDS_OPACITY":"Lower the opacity to see the chat background blur behind bubbles","BLUR_OFF":"Off","BLUR_STRONG":"Strong","BLUR_SUBTITLE":"Blurs the chat background behind each bubble","BUBBLE_COLOR":"Bubble color","BUBBLE_COLOR_FALLBACK":"Follows the theme: a shade darker than the chat's background","COLORS":"Colors","CORNER_CURVE":"Corner curve","CORNER_RADIUS":"Corner radius","CURVE_CIRCULAR":"Circular","CURVE_CONTINUOUS":"Continuous","GROUPING":"Consecutive messages","GROUPING_SUBTITLE":"How one author's messages in a row sit together","GROUPS":"Groups","GROUP_SPACING":"Inside a group","GROUPING_GROUPED":"Grouped","GROUPING_JOINED":"Joined","GROUPING_SEPARATE":"Separate","HORIZONTAL_PADDING":"Horizontal padding","JOIN_CURVES":"Curve into wider bubbles","JOIN_CURVES_SUBTITLE":"Fill the step under a wider neighbour's corner with an inward curve, so the group reads as one shape","LAYOUT":"Layout","LAYOUT_CARD":"Full-width cards","LAYOUT_CARD_SUBTITLE":"One card behind each whole message, name and reactions included, like Rosiecord","LAYOUT_FIT":"Fit to message","LAYOUT_FIT_SUBTITLE":"Each bubble wraps just the text and media of its message","MEDIA_CONCENTRIC":"Concentric","MEDIA_CONCENTRIC_SUBTITLE":"The bubble's corners grow to curve around the media's","MEDIA_CORNERS":"Media corners","MEDIA_FLUSH":"Flush","MEDIA_FLUSH_SUBTITLE":"The bubble ends at the media's edge, with the media's corners","MEDIA_NONE":"Unchanged","MEDIA_NONE_SUBTITLE":"The bubble keeps its own corners around the media","MEDIA_REROUND":"Reround media","MEDIA_REROUND_SUBTITLE":"The media's corners shrink or grow to match the bubble's","MENTION_COLOR":"Mention color","NAME_AVATAR":"Name, avatar and replies","NAME_INSIDE":"Name inside the bubble","NAME_INSIDE_NEEDS_ROOM":"Turn on Make room for padding to use this","NAME_INSIDE_SUBTITLE":"Show the author's name and the time at the top of the group's first bubble","MENTION_COLOR_FALLBACK":"Discord's mention color","MENTION_OPACITY":"Outline opacity","MENTION_TINT":"Fill tint","MENTION_WIDTH":"Outline width","MENTIONS":"Mentions","OPACITY":"Opacity","OWN_COLOR":"Your messages","OWN_COLOR_FALLBACK":"Same as the bubble color","PREVIEW_FRIEND":"Alex","PREVIEW_FRIEND_FIRST":"Have you seen the new bubbles?","PREVIEW_FRIEND_SECOND":"So clean","PREVIEW_FRIEND_THIRD":"what do you think?","PREVIEW_YOU":"You","PREVIEW_YOU_FIRST":"Love them","PREVIEW_YOU_SECOND":"Tweaking the corners right now","PRESET_JOINED":"Joined","PRESET_JOINED_SUBTITLE":"A group's bubbles touch and read as one shape","PRESET_MESSAGES":"Messages","PRESET_MESSAGES_SUBTITLE":"Round bubbles a few points apart, square only where they meet by the avatar","PRESET_REPLACE":"Replace your custom style?","PRESET_REPLACE_BODY":"Your shape, grouping and colors change to this preset. Mention settings stay.","PRESET_REPLACE_CONFIRM":"Replace","PRESET_ROUNDED":"Rounded","PRESET_ROUNDED_SUBTITLE":"Every bubble fully round, set apart from the next","PRESETS":"Style","PRESETS_DESCRIPTION":"Start from a look, then fine-tune it below","REPLY":"Replies","REPLY_AUTO":"Automatic","REPLY_BUBBLE":"Bubble","REPLY_ICON":"Above","REPLY_NEEDS_NAME":"Turn on Name inside the bubble to quote replies inside it","REPLY_NEEDS_ROOM":"Turn on Make room for padding to quote replies inside the bubble","REPLY_QUOTE":"Inside","REPLY_SUBTITLE":"Show the message being replied to in a box inside the bubble, above it with a reply icon, or in its own small bubble above it","ROOMY_ROWS":"Make room for padding","ROOMY_ROWS_SUBTITLE":"Spaces messages apart and lines bubbles up with the author's name, so every bubble keeps its full padding","ROUND_EXPOSED":"Round exposed corners","ROUND_EXPOSED_SUBTITLE":"Round a right corner that reaches past the bubble next to it","ROUND_OUTER":"Round the outer side","ROUND_OUTER_SUBTITLE":"Keep every right corner round, squaring only the side by the avatar where bubbles meet","SHAPE":"Shape","SMOOTH_STEPS":"Smooth small steps","SMOOTH_STEPS_SUBTITLE":"Widen a bubble to a neighbour that reaches past it by less than the corner radius","SPACING":"Between groups","SPACING_SECTION":"Spacing","TAIL":"Tail","TAIL_SUBTITLE":"Points the bubble beside the avatar towards it, at the top or bottom of the group with the avatar","TAIL_SIZE":"Tail size","UNIT_PERCENT":"%","UNIT_POINTS":" pt","VERTICAL_PADDING":"Vertical padding","OWN_RIGHT":"Your messages on the right","OWN_RIGHT_SUBTITLE":"Moves your own messages to the right side, like iMessage. Others stay on the left.","HIDE_OWN_AVATAR":"Hide your avatar","HIDE_OWN_AVATAR_SUBTITLE":"Hides your avatar beside your own messages. Off puts it on the right, beside your bubbles.","OWN_YOU":"Show “You” instead of your name","OWN_YOU_SUBTITLE":"Replaces your name and badges with the time and “You”, right-aligned, on your own messages."});
const messages = locales.messages;
locales.format;
const useMessages = locales.useMessages;const defined = unbound.storage.define({
	"kind": "settings",
	"properties": {
		"layout": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "dynamic",
			"options": [{
				"const": "dynamic",
				"title": "LAYOUT_FIT"
			}, {
				"const": "card",
				"title": "LAYOUT_CARD"
			}]
		},
		"radius": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 16
		},
		"horizontalPadding": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 14
		},
		"verticalPadding": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 10
		},
		"spacing": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 6
		},
		"opacity": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 35
		},
		"blur": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "light",
			"options": [
				{
					"const": "off",
					"title": "BLUR_OFF"
				},
				{
					"const": "light",
					"title": "BLUR_LIGHT"
				},
				{
					"const": "medium",
					"title": "BLUR_MEDIUM"
				},
				{
					"const": "strong",
					"title": "BLUR_STRONG"
				}
			]
		},
		"mediaCorners": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "none",
			"options": [
				{
					"const": "none",
					"title": "MEDIA_NONE"
				},
				{
					"const": "concentric",
					"title": "MEDIA_CONCENTRIC"
				},
				{
					"const": "flush",
					"title": "MEDIA_FLUSH"
				},
				{
					"const": "reround",
					"title": "MEDIA_REROUND"
				}
			]
		},
		"cornerCurve": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "continuous",
			"options": [{
				"const": "continuous",
				"title": "CURVE_CONTINUOUS"
			}, {
				"const": "circular",
				"title": "CURVE_CIRCULAR"
			}]
		},
		"grouping": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "grouped",
			"options": [
				{
					"const": "grouped",
					"title": "GROUPING_GROUPED"
				},
				{
					"const": "separate",
					"title": "GROUPING_SEPARATE"
				},
				{
					"const": "joined",
					"title": "GROUPING_JOINED"
				}
			]
		},
		"roundExposed": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"roundOuter": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"joinCurves": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"smoothSteps": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"groupSpacing": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 4
		},
		"roomyRows": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"avatarLast": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": false
		},
		"nameInside": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"reply": {
			"kind": "choice",
			"displayAs": "radio",
			"hidden": true,
			"default": "auto",
			"options": [
				{
					"const": "auto",
					"title": "REPLY_AUTO"
				},
				{
					"const": "quote",
					"title": "REPLY_QUOTE"
				},
				{
					"const": "icon",
					"title": "REPLY_ICON"
				},
				{
					"const": "bubble",
					"title": "REPLY_BUBBLE"
				}
			]
		},
		"tail": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": false
		},
		"ownRight": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"hideOwnAvatar": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"ownMargin": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 12
		},
		"ownYou": {
			"kind": "boolean",
			"displayAs": "switch",
			"hidden": true,
			"default": true
		},
		"tailSize": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 8
		},
		"color": {
			"kind": "string",
			"displayAs": "input",
			"hidden": true,
			"default": ""
		},
		"ownColor": {
			"kind": "string",
			"displayAs": "input",
			"hidden": true,
			"default": ""
		},
		"mentionColor": {
			"kind": "string",
			"displayAs": "input",
			"hidden": true,
			"default": ""
		},
		"mentionOpacity": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 40
		},
		"mentionTint": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": 12
		},
		"mentionWidth": {
			"kind": "number",
			"displayAs": "input",
			"hidden": true,
			"default": .5
		}
	}
});
const settings = defined.values;
const useSetting = defined.useSetting;
const resetSettings = defined.reset;/** The semantic color Discord paints the chat with, then an older name for the same surface. */ var CHAT_BACKGROUND_TOKENS = [
    'CHANNEL_BACKGROUND_DEFAULT',
    'BACKGROUND_BASE_LOWER'
];
/** The raw color Discord paints the bar beside a mentioning message with, in every theme. */ var MENTION_BAR_COLOR = 'YELLOW_300';
function readSetting(key) {
    return Reflect.get(settings, key);
}
// Custom themes patch the resolver too, so this follows them; it may give `#rrggbbaa`, whose alpha is dropped.
function themeColor$1(tokens) {
    try {
        var resolve = Theme.internal?.resolveSemanticColor;
        var token = tokens.map((name)=>Theme.colors?.[name]).find(Boolean);
        if (typeof resolve !== 'function' || token === undefined) return;
        var value = resolve(ThemeStore.theme ?? Theme.themes?.DARK, token);
        return typeof value === 'string' ? parseHexColor(value.slice(0, 7)) : undefined;
    } catch (unused) {
        // Without Discord's theme module the fixed fallback below is used.
        return undefined;
    }
}
/**
 * @description Works out the default bubble color: a shade darker than the chat's background in the theme Discord is showing.
 * @returns The color's channels from 0 to 1.
 */ function themeBubbleColor() {
    var background = themeColor$1(CHAT_BACKGROUND_TOKENS);
    if (background) return shadeColor(background, BubbleStyle.themeShade);
    return ThemeStore.theme === 'light' ? BubbleStyle.light : BubbleStyle.dark;
}
/**
 * @description Works out the default mention color: the bar Discord draws beside a mentioning message, as recolored by a custom theme.
 * @returns The color's channels from 0 to 1, Discord's mention yellow without the theme module.
 */ function themeMentionColor() {
    var raw = Theme.unsafe_rawColors;
    return parseHexColor(raw?.[MENTION_BAR_COLOR]?.slice(0, 7)) ?? parseHexColor(BubbleStyle.mentionColor);
}
/**
 * @description Reads the bubble's look for the theme Discord is showing.
 * @returns The radius, padding and color from the plugin's settings.
 */ function currentAppearance() {
    return bubbleAppearance(readSetting, themeBubbleColor());
}
/**
 * @description Calls `listener` whenever the theme or a bubble setting changes. The Addon scope also stops both listeners when the plugin stops.
 * @param listener The function to call.
 * @returns A function that stops both listeners.
 */ function watchAppearance(listener) {
    var stopSettings = unbound.storage.onChange((param)=>{
        var store = param.store;
        return store === addon.id;
    }, listener);
    var stopTheme = unbound.flux.onStoreChange(ThemeStore, listener);
    return ()=>{
        stopSettings();
        stopTheme();
    };
}/**
 * @description Finds who sent a message, as far as the loaded messages know.
 * @param messageId The message's id.
 * @param channelId The message's channel, or the selected channel when it is not known.
 * @returns The author's user id, or `undefined` when the message is not loaded.
 */ function messageAuthor(messageId, channelId) {
    var channel = channelId ?? SelectedChannelStore.getChannelId?.();
    var message = messageId && channel ? MessageStore.getMessage?.(channel, messageId) : undefined;
    return message?.author?.id;
}
/**
 * @description Tells who sent a message, as far as the loaded messages know.
 * @param messageId The message's id.
 * @param channelId The message's channel, or the selected channel when it is not known.
 * @returns `true` for the user's own messages, `false` for others, `undefined` when the message is not loaded.
 */ function messageOwnership(messageId, channelId) {
    var author = messageAuthor(messageId, channelId);
    var self = UserStore.getCurrentUser?.()?.id;
    if (!self || !author) return undefined;
    return author === self;
}
/**
 * @description Tells whether a message was sent by the signed-in user.
 * @param messageId The message's id.
 * @param channelId The message's channel, or the selected channel when it is not known.
 * @returns `true` for the user's own messages, `false` otherwise or when the message is not loaded.
 */ function isOwnMessage(messageId, channelId) {
    return messageOwnership(messageId, channelId) ?? false;
}var BUBBLE_LAYER_ID = 0x0b0b1e;
var REPLY_ICON_ID = 0x0b0b1f;
var PLACEMENT_WORKERS$1 = 4;
/** How many rows are read on the main thread in one frame, so a redraw of many rows never holds it for long. */ var READS_PER_FRAME = 2;
var MAX_TRACKED = 256;
function bounded(map, key, value) {
    map.delete(key);
    map.set(key, value);
    if (map.size > MAX_TRACKED) map.delete(map.keys().next().value);
}
function report$1(action) {
    return (error)=>{
        if (!isCancellation(error)) logger.error(`Failed to ${action}:`, error);
    };
}
/**
 * @description Draws a bubble behind each Android message as its row's background, grouped, tailed and highlighted like iOS, and moves Discord's own name, time, reply and avatar views around it.
 * @param native The plugin's Java, hook and UI bridges.
 * @returns `refresh`, which repaints every bubble, and `dispose`, which puts every row back.
 */ function drawAndroidBubbles(param) {
    var java = param.java, ui = param.ui;
    var found = rowViewIds(java);
    if (!found) throw new Error('Failed to find the message row views: Discord has no Application yet.');
    var ids = found.ids, replyIcon = found.replyIcon, scale = found.scale;
    var bind = messageBindMethod(java);
    var idField = messageIdField(java);
    var scope = ui.createScope();
    var keys = {
        padding: java.createAssociationKey(),
        avatar: java.createAssociationKey(),
        media: java.createAssociationKey(),
        mediaRadius: java.createAssociationKey()
    };
    var readSlot = createFrameGate(READS_PER_FRAME);
    var measure = createMeasure$1(java, async (row)=>{
        if (!('value' in row)) return null;
        await readSlot();
        return disposed ? null : ui.call(readRow, scope, row.value, ids, idField);
    }, keys.media);
    var neighbours = createNeighbours$1(currentAppearance, (id)=>redraw([
            id
        ]));
    var groups = createRowGroups(redraw);
    var stored = createStoreGroups((id)=>redraw([
            id
        ]));
    var rows = new Map();
    var pushed = new Map();
    var sizes = new Map();
    var bars = new Map();
    var problems = new Map();
    var reactions = new Map();
    var pending = new Map();
    var unpainted = new Set();
    var workers = new Set();
    var disposed = false;
    var painterSearched = false;
    function rowConfig(style) {
        var rooms = rowRooms(style);
        var px = (param)=>{
            var top = param.top, bottom = param.bottom;
            return {
                top: top * scale,
                bottom: bottom * scale
            };
        };
        var fallback = cellFallback(style);
        var move = (param)=>{
            var x = param.x, y = param.y;
            return {
                x: x * scale,
                y: y * scale
            };
        };
        return {
            rooms: {
                first: px(rooms.first),
                next: px(rooms.next),
                reply: px(rooms.reply)
            },
            inset: rowInset(style) * scale,
            fallback: {
                name: move(fallback.name),
                avatar: move(fallback.avatar),
                reply: move(fallback.reply),
                hideStart: fallback.hideStart
            }
        };
    }
    ui.run(installRowHooks, scope, {
        messageView: MESSAGE_VIEW,
        bindName: bind.name,
        bindParameters: bind.parameters,
        accessories: AndroidClass.accessories
    }, {
        ids,
        idField,
        layerId: BUBBLE_LAYER_ID,
        replyIcon: {
            drawable: replyIcon,
            id: REPLY_ICON_ID,
            size: Math.round(ReplyIcon.size * scale),
            gap: Math.round(ReplyIcon.gap * scale)
        },
        keys,
        ...rowConfig(currentAppearance())
    }, ui.callback((self)=>{
        var row = javaReference(self);
        if (!row || !('value' in row)) return;
        // The row has no paint it can use, so its next one is sent even when unchanged.
        unpainted.add(row.value);
        schedule(row, true);
    }));
    var mosaic = mosaicShape(java);
    if (mosaic) ui.run(installMosaicHook, scope, mosaic);
    else logger.warn('Found no media mosaic layout; wide media keeps Discord’s width.');
    var onBar = ui.callback((id, bar)=>{
        bounded(bars, id, bar);
        redraw([
            id
        ]);
    });
    async function findPainter(row) {
        if (painterSearched) return;
        painterSearched = true;
        var painter = await findHighlightPainter(java, row);
        if (painter && !disposed) ui.run(installHighlightHook, scope, painter, onBar);
        else if (!painter) logger.warn('Found no mention highlight painter; mentions keep Discord’s tint.');
    }
    function redraw(changed) {
        for (var id of changed){
            var row = rows.get(id);
            if (row) schedule(row, true);
        }
    }
    function mentionOf(id, channelId) {
        var bar = bars.get(id);
        if (bar !== undefined) return colorFromArgb(bar);
        var message = channelId ? MessageStore.getMessage?.(channelId, id) : undefined;
        return message?.mentioned ? {
            ...themeMentionColor(),
            alpha: 1
        } : undefined;
    }
    async function moveReactions(id, view, gap) {
        if (!view) return;
        var params = javaReference(java.invoke(view, 'getLayoutParams', []));
        var top = Math.round(gap * scale);
        if (!params || javaNumber(java.getField(params, 'topMargin')) === top) return;
        bounded(reactions, id, view);
        await runOnMain(java, [
            {
                op: 'setField',
                handle: params,
                name: 'topMargin',
                value: javaInt(top)
            },
            {
                op: 'invoke',
                handle: view,
                name: 'setLayoutParams',
                args: [
                    params
                ]
            }
        ]);
    }
    async function place(row, force) {
        var style = currentAppearance();
        var measured = await measure(row, scale, rowInset(style));
        if (!measured || disposed) return;
        void findPainter(row).catch(report$1('find the mention highlight painter'));
        var id = measured.id, layout = measured.layout;
        var size = `${layout.width}x${layout.height}`;
        bounded(rows, id, row);
        var repaint = 'value' in row && unpainted.has(row.value);
        if (!force && !repaint && sizes.get(id) === size && pushed.has(id)) return;
        bounded(sizes, id, size);
        var channelId = SelectedChannelStore.getChannelId?.();
        // The channel's data knows the messages off screen too, so it decides where a group ends; the rows on screen are the fallback.
        var place = groups.place(channelId, id) ?? stored.place(channelId, id, layout.start);
        var edges = {
            start: place.start,
            end: place.end
        };
        var frame = rowFrame(layout, style);
        // Reactions sit between a bubble and the next one of its group, so the bubble stretches only down to them.
        var reach = measured.reactionsTop ?? layout.height;
        var fitted = neighbours.fit(id, frame.frame, reach, place);
        var author = messageAuthor(id, channelId);
        var mention = mentionOf(id, channelId);
        var paint = rowPaint({
            layout,
            measured: frame,
            fitted,
            place: edges,
            style,
            color: isOwnMessage(id, channelId) ? style.ownColor : style.color,
            ...mention ? {
                mention
            } : {},
            ...author ? {
                author
            } : {},
            ...measured.avatar ? {
                avatarBox: measured.avatar
            } : {},
            scale
        });
        // A group's last row shows the author's picture, which only its first row's bind carries.
        if (paint.picture?.end && !paint.picture.start) {
            Object.assign(paint.picture, authorPicture(paint.picture.author, channelId));
        }
        var problem = bubbleProblem(fitted.frame, layout.width, layout.body.width);
        if (problem) bounded(problems, id, problem);
        else problems.delete(id);
        await moveReactions(id, measured.reactions, accessoryGap(style));
        var signature = JSON.stringify(paint);
        if ('value' in row) unpainted.delete(row.value);
        if (disposed || !repaint && pushed.get(id) === signature) return;
        bounded(pushed, id, signature);
        ui.run(paintMessage, id, paint, 'value' in row ? row.value : null);
    }
    // Rows without a usable paint go first: while the list scrolls they show no bubble, while the rest only check theirs.
    function takeNext() {
        var next;
        for (var entry of pending){
            if (unpainted.has(entry[0])) {
                next = entry;
                break;
            }
            next ??= entry;
        }
        if (next) pending.delete(next[0]);
        return next?.[1];
    }
    async function work() {
        for(var next = takeNext(); next && !disposed; next = takeNext()){
            await place(next.row, next.force).catch(report$1('place a bubble'));
        }
    }
    // Each worker drains the queue and ends; a row queued while all of them are busy waits only for the next free one.
    function startWorker() {
        var worker = work().finally(()=>{
            workers.delete(worker);
            // Rows painted from here changed size outside the list's layout pass.
            if (!workers.size && !disposed) ui.run(relayoutList);
        });
        workers.add(worker);
    }
    function schedule(row) {
        var force = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (disposed || !('value' in row)) return;
        var queued = pending.get(row.value);
        pending.set(row.value, {
            row,
            force: force || Boolean(queued?.force)
        });
        if (workers.size < PLACEMENT_WORKERS$1) startWorker();
    }
    async function refreshVisible() {
        var root = currentDecorView(java);
        if (!root) return;
        for (var row of (await findViewsOfClass(java, root, MESSAGE_VIEW)))schedule(row, true);
    }
    refreshVisible().catch(report$1('scan the rows on screen'));
    return {
        placed: ()=>pushed.size,
        settling: ()=>workers.size > 0 || pending.size > 0,
        problems: async ()=>[
                ...problems
            ].map((param)=>{
                var _param = _sliced_to_array(param, 2), id = _param[0], problem = _param[1];
                return `${id} ${problem}`;
            }),
        refresh () {
            ui.run(setRowConfig, rowConfig(currentAppearance()));
            ui.run(relayoutList);
            neighbours.clear();
            pushed.clear();
            sizes.clear();
            refreshVisible().catch(report$1('scan the rows on screen'));
        },
        async dispose () {
            disposed = true;
            pending.clear();
            await Promise.all(workers);
            await ui.call(restoreRows).catch(report$1('restore the rows'));
            await ui.call(restoreMosaics).catch(report$1('restore the media mosaics'));
            await runOnMain(java, [
                ...reactions.values()
            ].flatMap((view)=>{
                var params = javaReference(java.invoke(view, 'getLayoutParams', []));
                return params ? [
                    {
                        op: 'setField',
                        handle: params,
                        name: 'topMargin',
                        value: javaInt(0)
                    },
                    {
                        op: 'invoke',
                        handle: view,
                        name: 'setLayoutParams',
                        args: [
                            params
                        ]
                    }
                ] : [];
            })).catch(report$1('put the reactions back'));
            scope.dispose();
        }
    };
}/**
 * @description Options for an `after` hook that only needs to know which object was called: the native side skips the call's arguments and delivers only the latest pending call per receiver.
 */ var LATEST_CALL_PER_RECEIVER = {
    coalesce: 'receiver',
    payload: {
        receiver: true,
        arguments: []
    }
};/**
 * @description Calls a selector on the main thread, treating a bridge error as no result. A `void` selector is queued without waiting, in order with other main-thread work, and its failure is logged; any other selector waits for its result.
 * @param objc The Objective-C bridge from `context.native`.
 * @param handle The receiver.
 * @param selector The selector to call.
 * @param args The selector's arguments.
 * @returns The selector's result, `undefined` for a `void` selector, or `null` when the call failed.
 */ // UNKNOWN: returns whatever the Objective-C method returns; callers narrow it.
function safeInvoke(objc, handle, selector) {
    for(var _len = arguments.length, args = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++){
        args[_key - 3] = arguments[_key];
    }
    try {
        return objc.invoke(handle, selector, args, {
            thread: 'main-post'
        });
    } catch (unused) {
        return null;
    }
}// UNKNOWN: `hash` and `description` come back from the bridge untyped.
function scalar(value) {
    if (typeof value === 'number' || typeof value === 'bigint') {
        return String(value);
    }
    if (typeof value === 'string' && value.length > 0) {
        return value;
    }
}
/**
 * @description Builds a stable key for a native view, since the bridge returns a new handle object on every call.
 * @param objc The Objective-C bridge from `context.native`.
 * @param view The view or cell.
 * @returns `Class:hash`, else `Class:description`, or `undefined` when the view exposes neither.
 */ function viewKey(objc, view) {
    var className = objc.className(view) ?? 'NSObject';
    var hash;
    // `hash` runs on the calling thread, so a layout hook never waits on the main thread.
    try {
        hash = objc.call(view, 'hash');
    } catch (unused) {
        hash = undefined;
    }
    var identity = scalar(hash) ?? scalar(safeInvoke(objc, view, 'description'));
    return identity === undefined ? undefined : `${className}:${identity}`;
}// UNKNOWN: `windows` comes back as a JS array or an `NSArray` handle.
function handles(objc, value) {
    if (Array.isArray(value)) {
        return value;
    }
    if (!value || typeof value !== 'object') {
        return [];
    }
    return objc.array(value);
}
// Records a key, reporting whether it is new; an unkeyable view always counts as new.
function once(seen, key) {
    if (key === undefined) {
        return true;
    }
    if (seen.has(key)) {
        return false;
    }
    seen.add(key);
    return true;
}
/**
 * @description Finds the cells of a class on screen in every window, for cells that appeared before a plugin hooked them.
 * @param objc The Objective-C bridge from `context.native`.
 * @param className The cell class, such as `DCDMessageTableViewCell`.
 * @param signal Aborts the scan between native calls, when a newer scan or `stop` supersedes it.
 * @param limits How deep and how many views to search in each window, for views nested deeper than cells.
 * @returns Each visible cell once, or `[]` when the scan was aborted or a window went away mid-scan.
 */ async function findVisibleCells(objc, className, signal) {
    var limits = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
    var UIApplication = objc.getClass('UIApplication');
    if (!UIApplication) {
        return [];
    }
    try {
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
                selector: 'windows',
                args: []
            },
            {
                target: {
                    $nativeBatchResult: 0
                },
                selector: 'keyWindow',
                args: []
            }
        ]), 3), windowList = _ref[1], keyWindow = _ref[2];
        var windows = handles(objc, windowList);
        if (keyWindow) {
            windows.push(keyWindow);
        }
        var cells = [];
        var seen = new Set();
        for (var window of windows){
            if (signal?.aborted) ;
            // The key window is usually in `windows` too.
            if (!once(seen, viewKey(objc, window))) {
                continue;
            }
            var found = await objc.findViews(window, className, {
                maxDepth: limits.maxDepth ?? 40,
                maxVisited: limits.maxVisited ?? 1600,
                maxResults: 256,
                attachedOnly: true,
                stopAtMatch: true
            });
            cells.push(...found.filter((cell)=>once(seen, viewKey(objc, cell))));
        }
        return signal?.aborted ? [] : cells;
    } catch (unused) {
        return [];
    }
}// UNKNOWN: the bridge returns struct values untyped.
function unwrap(raw) {
    var boxed = raw;
    return boxed?.value ?? boxed ?? undefined;
}
/**
 * @description Reads a `CGRect` or `CGSize` the Objective-C bridge returned, boxed in an `NSValue` or not.
 * @param raw The bridge's return value from `frame`, `bounds`, `sizeThatFits:` and similar selectors.
 * @returns The rect's fields, each `0` when the value does not carry it.
 */ // UNKNOWN: the bridge returns struct values untyped.
function readRect$1(raw) {
    var rect = unwrap(raw);
    return {
        x: Number(rect?.origin?.x ?? rect?.x ?? 0),
        y: Number(rect?.origin?.y ?? rect?.y ?? 0),
        width: Number(rect?.size?.width ?? rect?.width ?? 0),
        height: Number(rect?.size?.height ?? rect?.height ?? 0)
    };
}var MESSAGE_TEXT_VIEW_CLASSES = [
    'DCDAttributedTextView',
    'DCDReusableYYLabel'
];// UNKNOWN: a value returned by the bridge, which may be a string, a number, or an object handle.
function stringValue(value) {
    if (typeof value === 'string' && value.length > 0) {
        return value;
    }
    if (typeof value === 'number' || typeof value === 'bigint') {
        return String(value);
    }
}
// UNKNOWN: a value returned by the bridge, read through `description` when it is an object.
async function nativeString(value, bridge) {
    var direct = stringValue(value);
    if (direct || !value || typeof value !== 'object') {
        return direct;
    }
    var handle = value;
    if (!bridge.respondsTo(handle, 'description')) return;
    return stringValue(await bridge.invokeAsync(handle, 'description', []));
}
async function readChannelId(message, bridge) {
    if (bridge.respondsTo(message, 'channelId')) {
        var channelId = await nativeString(await bridge.invokeAsync(message, 'channelId', []), bridge);
        if (channelId) {
            return channelId;
        }
    }
    if (!bridge.respondsTo(message, 'channel')) return;
    var channel = await bridge.invokeAsync(message, 'channel', []);
    if (!channel || !bridge.respondsTo(channel, 'id')) return;
    return nativeString(await bridge.invokeAsync(channel, 'id', []), bridge);
}
/**
 * @description Reads which message a `DCDMessageTableViewCell` shows, from its view model.
 * @param cell The message cell.
 * @param bridge The Objective-C bridge.
 * @param selectedChannelId Returns the channel to report when the message names none; called before the native reads start.
 * @returns The message and channel IDs, or `undefined` when the cell has no message or was reused while it was read.
 */ async function readNativeMessageInfo(cell, bridge, selectedChannelId) {
    var fallbackChannelId = selectedChannelId?.();
    try {
        var viewModel = bridge.getIvar(cell, 'viewModel');
        if (!viewModel || !bridge.respondsTo(viewModel, 'message')) return;
        var _ref = _sliced_to_array(await bridge.batch([
            {
                target: viewModel,
                selector: 'message',
                args: []
            },
            {
                target: {
                    $nativeBatchResult: 0
                },
                selector: 'id',
                args: []
            }
        ]), 2), message = _ref[0], id = _ref[1];
        if (!message) return;
        var messageId = await nativeString(id, bridge);
        if (!messageId) return;
        var channelId = await readChannelId(message, bridge) ?? fallbackChannelId;
        var currentViewModel = bridge.getIvar(cell, 'viewModel');
        // A reused cell has a new view model, so the IDs read above belong to another message.
        if (!currentViewModel || !await bridge.invokeAsync(viewModel, 'isEqual:', [
            currentViewModel
        ])) {
            return;
        }
        return {
            channelId,
            messageId
        };
    } catch (unused) {
        // The cell was deallocated while it was being read.
        return;
    }
}var _worklet_11761000917260_init_data = {
    code: "(function messageIdOfViewModel_messageIdTs1(objc,viewModel){const message=viewModel?objc.call(viewModel,'message'):null;const identifier=message?objc.call(message,'id'):null;if(typeof identifier==='string'){return identifier;}if(identifier&&typeof identifier==='object'){const description=objc.call(identifier,'description');return typeof description==='string'?description:undefined;}return undefined;})",
    location: "src/native/ios/message-id.ts",
    version: "3.19.4"
};
/**
 * @description Reads the id of the message a cell's view model shows, on the UI thread.
 * @param objc The Objective-C bridge.
 * @param viewModel The cell's view model, or `null`.
 * @returns The message id, or `undefined` without one.
 */ var messageIdOfViewModel = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var messageIdOfViewModel = function messageIdOfViewModel(objc, viewModel) {
        var message = viewModel ? objc.call(viewModel, 'message') : null;
        var identifier = message ? objc.call(message, 'id') : null;
        if (typeof identifier === 'string') {
            return identifier;
        }
        if (identifier && typeof identifier === 'object') {
            var description = objc.call(identifier, 'description');
            return typeof description === 'string' ? description : undefined;
        }
        return undefined;
    };
    messageIdOfViewModel.__closure = {};
    messageIdOfViewModel.__workletHash = 11761000917260;
    messageIdOfViewModel.__initData = _worklet_11761000917260_init_data;
    messageIdOfViewModel.__stackDetails = _e;
    return messageIdOfViewModel;
}();
/**
 * @description Reads the id of the message a cell shows now, on the UI thread.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @returns The message id, or `undefined` without one.
 */ var _worklet_6898737287154_init_data = {
    code: "(function messageIdOf_messageIdTs2(objc,cell){const{messageIdOfViewModel}=this.__closure;return messageIdOfViewModel(objc,objc.getIvar(cell,'viewModel'));})",
    location: "src/native/ios/message-id.ts",
    version: "3.19.4"
};
var messageIdOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var messageIdOf = function messageIdOf(objc, cell) {
        return messageIdOfViewModel(objc, objc.getIvar(cell, 'viewModel'));
    };
    messageIdOf.__closure = {
        messageIdOfViewModel
    };
    messageIdOf.__workletHash = 6898737287154;
    messageIdOf.__initData = _worklet_6898737287154_init_data;
    messageIdOf.__stackDetails = _e;
    return messageIdOf;
}();var BLUR_TAG = 0x0b0b26;
var _worklet_10789347797440_init_data = {
    code: "(function rect_uiBlurTs1(x,y,width,height){return{origin:{x:x,y:y},size:{width:width,height:height}};})",
    location: "src/native/ios/ui-blur.ts",
    version: "3.19.4"
};
var rect$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var rect = function rect(x, y, width, height) {
        return {
            origin: {
                x,
                y
            },
            size: {
                width,
                height
            }
        };
    };
    rect.__closure = {};
    rect.__workletHash = 10789347797440;
    rect.__initData = _worklet_10789347797440_init_data;
    rect.__stackDetails = _e;
    return rect;
}(); // The effect view takes its shape from a mask view, as an ancestor's layer mask would stop it blurring; the mask view's tag keeps the radius its effect was made with.
var _worklet_12938659345528_init_data = {
    code: "(function blurIn_uiBlurTs2(objc,bubble,fill){const{BLUR_TAG}=this.__closure;const existing=objc.invoke(bubble,'viewWithTag:',[BLUR_TAG]);if(existing)return existing;const view=objc.invoke(objc.call(objc.getClass('UIVisualEffectView'),'alloc'),'initWithEffect:',[null]);const mask=objc.call(objc.getClass('UIView'),'new');const shape=objc.call(objc.getClass('CAShapeLayer'),'new');if(!view||!mask||!shape)return null;objc.invoke(view,'setTag:',[BLUR_TAG]);objc.invoke(view,'setUserInteractionEnabled:',[false]);objc.invoke(objc.invoke(mask,'layer',[]),'addSublayer:',[shape]);objc.invoke(view,'setMaskView:',[mask]);objc.invoke(bubble,'insertSubview:belowSubview:',[view,fill]);return view;})",
    location: "src/native/ios/ui-blur.ts",
    version: "3.19.4"
};
var blurIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var blurIn = function blurIn(objc, bubble, fill) {
        var existing = objc.invoke(bubble, 'viewWithTag:', [
            BLUR_TAG
        ]);
        if (existing) return existing;
        var view = objc.invoke(objc.call(objc.getClass('UIVisualEffectView'), 'alloc'), 'initWithEffect:', [
            null
        ]);
        var mask = objc.call(objc.getClass('UIView'), 'new');
        var shape = objc.call(objc.getClass('CAShapeLayer'), 'new');
        if (!view || !mask || !shape) return null;
        objc.invoke(view, 'setTag:', [
            BLUR_TAG
        ]);
        objc.invoke(view, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(objc.invoke(mask, 'layer', []), 'addSublayer:', [
            shape
        ]);
        objc.invoke(view, 'setMaskView:', [
            mask
        ]);
        // Below the fill, whose color tints the blur.
        objc.invoke(bubble, 'insertSubview:belowSubview:', [
            view,
            fill
        ]);
        return view;
    };
    blurIn.__closure = {
        BLUR_TAG
    };
    blurIn.__workletHash = 12938659345528;
    blurIn.__initData = _worklet_12938659345528_init_data;
    blurIn.__stackDetails = _e;
    return blurIn;
}();
/**
 * @description Blurs what lies behind a bubble, in the bubble's outline, under its fill; hides the blur when the bubble has none.
 * @param objc The UI scope's Objective-C bridge.
 * @param bubble The bubble view.
 * @param fill The bubble's fill view, which the blur sits below.
 * @param drawn The bubble's size, tail and blur radius.
 * @param outline The bubble's outline, as a `CGPath`.
 */ var _worklet_4301243880813_init_data = {
    code: "(function paintBlur_uiBlurTs3(objc,bubble,fill,drawn,outline){const{BLUR_TAG,blurIn,rect}=this.__closure;if(drawn.blur<=0){const existing=objc.invoke(bubble,'viewWithTag:',[BLUR_TAG]);if(existing)objc.invoke(existing,'setHidden:',[true]);return;}const view=blurIn(objc,bubble,fill);const mask=view&&objc.invoke(view,'maskView',[]);if(!view||!mask)return;const sublayers=objc.invoke(objc.invoke(mask,'layer',[]),'sublayers',[]);const shape=(Array.isArray(sublayers)?sublayers:objc.array(sublayers))[0];if(!shape)return;const reach=drawn.width+drawn.tailSize;const CATransaction=objc.getClass('CATransaction');if(Number(objc.invoke(mask,'tag',[]))!==drawn.blur){const effect=objc.call(objc.getClass('UIBlurEffect'),'effectWithBlurRadius:',drawn.blur);objc.invoke(view,'setEffect:',[effect]);objc.invoke(mask,'setTag:',[drawn.blur]);}objc.invoke(view,'setFrame:',[objc.struct('CGRect',rect(-drawn.tailSize,0,reach,drawn.height))]);objc.invoke(mask,'setFrame:',[objc.struct('CGRect',rect(0,0,reach,drawn.height))]);objc.call(CATransaction,'begin');objc.call(CATransaction,'setDisableActions:',true);objc.invoke(shape,'setFrame:',[objc.struct('CGRect',rect(drawn.tailSize,0,drawn.width,drawn.height))]);objc.invoke(shape,'setPath:',[outline]);objc.call(CATransaction,'commit');objc.invoke(view,'setHidden:',[false]);})",
    location: "src/native/ios/ui-blur.ts",
    version: "3.19.4"
};
var paintBlur = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var paintBlur = function paintBlur(objc, bubble, fill, drawn, outline) {
        if (drawn.blur <= 0) {
            var existing = objc.invoke(bubble, 'viewWithTag:', [
                BLUR_TAG
            ]);
            if (existing) objc.invoke(existing, 'setHidden:', [
                true
            ]);
            return;
        }
        var view = blurIn(objc, bubble, fill);
        var mask = view && objc.invoke(view, 'maskView', []);
        if (!view || !mask) return;
        // UNKNOWN: `sublayers` comes back as a JS array or an `NSArray` handle.
        var sublayers = objc.invoke(objc.invoke(mask, 'layer', []), 'sublayers', []);
        var shape = (Array.isArray(sublayers) ? sublayers : objc.array(sublayers))[0];
        if (!shape) return;
        var reach = drawn.width + drawn.tailSize;
        var CATransaction = objc.getClass('CATransaction');
        if (Number(objc.invoke(mask, 'tag', [])) !== drawn.blur) {
            // UIKit's private `effectWithBlurRadius:` blurs without the tint and vibrancy of the public materials.
            var effect = objc.call(objc.getClass('UIBlurEffect'), 'effectWithBlurRadius:', drawn.blur);
            objc.invoke(view, 'setEffect:', [
                effect
            ]);
            objc.invoke(mask, 'setTag:', [
                drawn.blur
            ]);
        }
        objc.invoke(view, 'setFrame:', [
            objc.struct('CGRect', rect$1(-drawn.tailSize, 0, reach, drawn.height))
        ]);
        objc.invoke(mask, 'setFrame:', [
            objc.struct('CGRect', rect$1(0, 0, reach, drawn.height))
        ]);
        // The outline starts at the bubble's left edge, the tail reaching left of it.
        // The shape is a bare layer, which would animate each change; the bubble moves with its cell at once.
        objc.call(CATransaction, 'begin');
        objc.call(CATransaction, 'setDisableActions:', true);
        objc.invoke(shape, 'setFrame:', [
            objc.struct('CGRect', rect$1(drawn.tailSize, 0, drawn.width, drawn.height))
        ]);
        objc.invoke(shape, 'setPath:', [
            outline
        ]);
        objc.call(CATransaction, 'commit');
        objc.invoke(view, 'setHidden:', [
            false
        ]);
    };
    paintBlur.__closure = {
        BLUR_TAG,
        blurIn,
        rect: rect$1
    };
    paintBlur.__workletHash = 4301243880813;
    paintBlur.__initData = _worklet_4301243880813_init_data;
    paintBlur.__stackDetails = _e;
    return paintBlur;
}();var _worklet_12159746538728_init_data = {
    code: "(function lastAvatarFrame_lastAvatarTs1(bubble,avatar){return{x:avatar.x,y:bubble.y+bubble.height-avatar.height,width:avatar.width,height:avatar.height};})",
    location: "src/native/ios/last-avatar.ts",
    version: "3.19.4"
};
/**
 * @description Places a group's avatar beside its last bubble: the avatar's column, its bottom level with the bubble's.
 * @param bubble The last bubble's frame in its cell.
 * @param avatar Where Discord lays the avatar out in the group's first row.
 * @returns The avatar's frame in the cell.
 */ var lastAvatarFrame = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var lastAvatarFrame = function lastAvatarFrame(bubble, avatar) {
        return {
            x: avatar.x,
            y: bubble.y + bubble.height - avatar.height,
            width: avatar.width,
            height: avatar.height
        };
    };
    lastAvatarFrame.__closure = {};
    lastAvatarFrame.__workletHash = 12159746538728;
    lastAvatarFrame.__initData = _worklet_12159746538728_init_data;
    lastAvatarFrame.__stackDetails = _e;
    return lastAvatarFrame;
}();var _worklet_10527520661125_init_data = {
    code: "(function unbox_swipeFollowTs1(raw){var _ref,_boxed$value;const boxed=raw;return(_ref=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed)!==null&&_ref!==void 0?_ref:{};})",
    location: "src/native/ios/swipe-follow.ts",
    version: "3.19.4"
};
var unbox$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var unbox = function unbox(raw) {
        var boxed = raw;
        return boxed?.value ?? boxed ?? {};
    };
    unbox.__closure = {};
    unbox.__workletHash = 10527520661125;
    unbox.__initData = _worklet_10527520661125_init_data;
    unbox.__stackDetails = _e;
    return unbox;
}();
var SWIPE_ANIMATION_KEY = 'unbound.chat-bubbles.swipe';
var SWIPE_INDICATOR_CLASS = 'DCDSwipeToReplyView';
var _worklet_15005021398315_init_data = {
    code: "(function animateLike_swipeFollowTs2(objc,content,view,from,to){const{SWIPE_ANIMATION_KEY}=this.__closure;const contentLayer=objc.invoke(content,'layer',[]);const running=objc.invoke(contentLayer,'animationForKey:',['position']);const layer=objc.invoke(view,'layer',[]);if(!running){objc.invoke(layer,'removeAnimationForKey:',[SWIPE_ANIMATION_KEY]);return;}const animation=objc.invoke(running,'copy',[]);objc.invoke(animation,'setKeyPath:',['transform.translation.x']);objc.invoke(animation,'setAdditive:',[false]);objc.invoke(animation,'setFromValue:',[from]);objc.invoke(animation,'setToValue:',[to]);objc.invoke(animation,'setRemovedOnCompletion:',[true]);objc.invoke(layer,'addAnimation:forKey:',[animation,SWIPE_ANIMATION_KEY]);})",
    location: "src/native/ios/swipe-follow.ts",
    version: "3.19.4"
};
var animateLike = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var animateLike = function animateLike(objc, content, view, from, to) {
        var contentLayer = objc.invoke(content, 'layer', []);
        var running = objc.invoke(contentLayer, 'animationForKey:', [
            'position'
        ]);
        var layer = objc.invoke(view, 'layer', []);
        if (!running) {
            objc.invoke(layer, 'removeAnimationForKey:', [
                SWIPE_ANIMATION_KEY
            ]);
            return;
        }
        var animation = objc.invoke(running, 'copy', []);
        objc.invoke(animation, 'setKeyPath:', [
            'transform.translation.x'
        ]);
        objc.invoke(animation, 'setAdditive:', [
            false
        ]);
        objc.invoke(animation, 'setFromValue:', [
            from
        ]);
        objc.invoke(animation, 'setToValue:', [
            to
        ]);
        objc.invoke(animation, 'setRemovedOnCompletion:', [
            true
        ]);
        objc.invoke(layer, 'addAnimation:forKey:', [
            animation,
            SWIPE_ANIMATION_KEY
        ]);
    };
    animateLike.__closure = {
        SWIPE_ANIMATION_KEY
    };
    animateLike.__workletHash = 15005021398315;
    animateLike.__initData = _worklet_15005021398315_init_data;
    animateLike.__stackDetails = _e;
    return animateLike;
}();
/**
 * @description Finds the reply or edit icon Discord reveals beside a message's content while it is swiped.
 * @param objc The Objective-C bridge.
 * @param content The cell's content view.
 * @returns The icon's view, or `null` when the row has none.
 */ var _worklet_12104749942298_init_data = {
    code: "(function swipeIndicator_swipeFollowTs3(objc,content){const{SWIPE_INDICATOR_CLASS}=this.__closure;var _views$find;const list=objc.invoke(content,'subviews',[]);const views=Array.isArray(list)?list:list?objc.array(list):[];return(_views$find=views.find(function(view){return objc.className(view)===SWIPE_INDICATOR_CLASS;}))!==null&&_views$find!==void 0?_views$find:null;})",
    location: "src/native/ios/swipe-follow.ts",
    version: "3.19.4"
};
var swipeIndicator = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var swipeIndicator = function swipeIndicator(objc, content) {
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(content, 'subviews', []);
        var views = Array.isArray(list) ? list : list ? objc.array(list) : [];
        return views.find((view)=>objc.className(view) === SWIPE_INDICATOR_CLASS) ?? null;
    };
    swipeIndicator.__closure = {
        SWIPE_INDICATOR_CLASS
    };
    swipeIndicator.__workletHash = 12104749942298;
    swipeIndicator.__initData = _worklet_12104749942298_init_data;
    swipeIndicator.__stackDetails = _e;
    return swipeIndicator;
}();
/**
 * @description Translates the plugin's views in a message cell by however far swipe to reply moved the cell's content
 * view sideways, so the bubble and the avatar slide with the message and settle back with it.
 * @param objc The Objective-C bridge.
 * @param content The cell's content view.
 * @param tags The tags of the plugin's views in the cell.
 */ var _worklet_495583161306_init_data = {
    code: "(function followSwipe_swipeFollowTs4(objc,content,tags){const{unbox,animateLike}=this.__closure;var _unbox$size,_center$x,_size$width;const cell=objc.invoke(content,'superview',[]);if(!cell)return;const center=unbox(objc.invoke(content,'center',[]));const size=unbox((_unbox$size=unbox(objc.invoke(content,'bounds',[])).size)!==null&&_unbox$size!==void 0?_unbox$size:{});const shift=Number((_center$x=center.x)!==null&&_center$x!==void 0?_center$x:0)-Number((_size$width=size.width)!==null&&_size$width!==void 0?_size$width:0)/2;if(!Number.isFinite(shift))return;for(const tag of tags){var _transform$tx;const view=objc.invoke(cell,'viewWithTag:',[tag]);const parent=view&&objc.invoke(view,'superview',[]);if(!view||!parent||!objc.call(parent,'isEqual:',cell))continue;const transform=unbox(objc.invoke(view,'transform',[]));const from=Number((_transform$tx=transform.tx)!==null&&_transform$tx!==void 0?_transform$tx:0);if(Math.abs(from-shift)<0.01)continue;objc.invoke(view,'setTransform:',[objc.struct('CGAffineTransform',{a:1,b:0,c:0,d:1,tx:shift,ty:0})]);animateLike(objc,content,view,from,shift);}})",
    location: "src/native/ios/swipe-follow.ts",
    version: "3.19.4"
};
var followSwipe = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var followSwipe = function followSwipe(objc, content, tags) {
        var cell = objc.invoke(content, 'superview', []);
        if (!cell) return;
        var center = unbox$1(objc.invoke(content, 'center', []));
        var size = unbox$1(unbox$1(objc.invoke(content, 'bounds', [])).size ?? {});
        var shift = Number(center.x ?? 0) - Number(size.width ?? 0) / 2;
        if (!Number.isFinite(shift)) return;
        for (var tag of tags){
            var view = objc.invoke(cell, 'viewWithTag:', [
                tag
            ]);
            var parent = view && objc.invoke(view, 'superview', []);
            if (!view || !parent || !objc.call(parent, 'isEqual:', cell)) continue;
            var transform = unbox$1(objc.invoke(view, 'transform', []));
            var from = Number(transform.tx ?? 0);
            if (Math.abs(from - shift) < 0.01) continue;
            objc.invoke(view, 'setTransform:', [
                objc.struct('CGAffineTransform', {
                    a: 1,
                    b: 0,
                    c: 0,
                    d: 1,
                    tx: shift,
                    ty: 0
                })
            ]);
            animateLike(objc, content, view, from, shift);
        }
    };
    followSwipe.__closure = {
        unbox: unbox$1,
        animateLike
    };
    followSwipe.__workletHash = 495583161306;
    followSwipe.__initData = _worklet_495583161306_init_data;
    followSwipe.__stackDetails = _e;
    return followSwipe;
}();
/**
 * @description Sets a view's frame as if it were untransformed, then puts back the swipe translation `followSwipe` gave it.
 * @param objc The Objective-C bridge.
 * @param view The bubble or avatar holder to place.
 * @param frame The frame to give it.
 */ var _worklet_6343614598712_init_data = {
    code: "(function placeFollowingSwipe_swipeFollowTs5(objc,view,frame){const transform=objc.invoke(view,'transform',[]);objc.invoke(view,'setTransform:',[objc.struct('CGAffineTransform',{a:1,b:0,c:0,d:1,tx:0,ty:0})]);objc.invoke(view,'setFrame:',[frame]);objc.invoke(view,'setTransform:',[transform]);})",
    location: "src/native/ios/swipe-follow.ts",
    version: "3.19.4"
};
var placeFollowingSwipe = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var placeFollowingSwipe = function placeFollowingSwipe(objc, view, frame) {
        var transform = objc.invoke(view, 'transform', []);
        objc.invoke(view, 'setTransform:', [
            objc.struct('CGAffineTransform', {
                a: 1,
                b: 0,
                c: 0,
                d: 1,
                tx: 0,
                ty: 0
            })
        ]);
        objc.invoke(view, 'setFrame:', [
            frame
        ]);
        objc.invoke(view, 'setTransform:', [
            transform
        ]);
    };
    placeFollowingSwipe.__closure = {};
    placeFollowingSwipe.__workletHash = 6343614598712;
    placeFollowingSwipe.__initData = _worklet_6343614598712_init_data;
    placeFollowingSwipe.__stackDetails = _e;
    return placeFollowingSwipe;
}();var OBJECT_REPLACEMENT = '\uFFFC';
var POP_ISOLATE = 0x2069;
var ISOLATE_STARTS = [
    0x2066,
    0x2067,
    0x2068
];
var ELLIPSIS = '\u2026';
/**
 * @description Builds an ellipsis styled like the text's last visible character outside a mention or emoji run.
 * @param objc The UI scope's Objective-C bridge.
 * @param text The attributed text the ellipsis ends.
 * @returns The ellipsis as attributed text, or `null` when the text shows nothing to copy the style from.
 */ var _worklet_3753935682468_init_data = {
    code: "(function ellipsisLike_previewTruncationTs1(objc,text){const{POP_ISOLATE,ISOLATE_STARTS,OBJECT_REPLACEMENT,ELLIPSIS}=this.__closure;const string=objc.call(text,'string');const plain=typeof string==='string'?string:'';let index=plain.length-1;let isolated=0;for(;index>=0;index--){const code=plain.charCodeAt(index);if(code===POP_ISOLATE)isolated++;else if(ISOLATE_STARTS.includes(code))isolated=Math.max(0,isolated-1);else if(!isolated&&plain[index]!==OBJECT_REPLACEMENT&&plain[index].trim()!=='')break;}if(index<0)return null;const sample=objc.invoke(text,'attributedSubstringFromRange:',[objc.struct('NSRange',{location:index,length:1})]);const token=sample?objc.invoke(sample,'mutableCopy',[]):null;if(!token)return null;objc.invoke(token,'replaceCharactersInRange:withString:',[objc.struct('NSRange',{location:0,length:1}),ELLIPSIS]);return token;})",
    location: "src/native/ios/preview-truncation.ts",
    version: "3.19.4"
};
var ellipsisLike = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var ellipsisLike = function ellipsisLike(objc, text) {
        var string = objc.call(text, 'string');
        var plain = typeof string === 'string' ? string : '';
        var index = plain.length - 1;
        var isolated = 0;
        for(; index >= 0; index--){
            var code = plain.charCodeAt(index);
            if (code === POP_ISOLATE) isolated++;
            else if (ISOLATE_STARTS.includes(code)) isolated = Math.max(0, isolated - 1);
            else if (!isolated && plain[index] !== OBJECT_REPLACEMENT && plain[index].trim() !== '') break;
        }
        if (index < 0) return null;
        var sample = objc.invoke(text, 'attributedSubstringFromRange:', [
            objc.struct('NSRange', {
                location: index,
                length: 1
            })
        ]);
        var token = sample ? objc.invoke(sample, 'mutableCopy', []) : null;
        if (!token) return null;
        objc.invoke(token, 'replaceCharactersInRange:withString:', [
            objc.struct('NSRange', {
                location: 0,
                length: 1
            }),
            ELLIPSIS
        ]);
        return token;
    };
    ellipsisLike.__closure = {
        POP_ISOLATE,
        ISOLATE_STARTS,
        OBJECT_REPLACEMENT,
        ELLIPSIS
    };
    ellipsisLike.__workletHash = 3753935682468;
    ellipsisLike.__initData = _worklet_3753935682468_init_data;
    ellipsisLike.__stackDetails = _e;
    return ellipsisLike;
}();
/**
 * @description Finds where the outermost isolate run around a position opens, so a cut never splits a mention chip.
 * @param plain The text.
 * @param index The position a cut would fall at.
 * @returns The run's opening index, or `undefined` when the position is outside every run.
 */ var _worklet_8381535357275_init_data = {
    code: "(function isolateStartAround_previewTruncationTs2(plain,index){const{ISOLATE_STARTS,POP_ISOLATE}=this.__closure;const opens=[];for(let position=0;position<plain.length;position++){const code=plain.charCodeAt(position);if(ISOLATE_STARTS.includes(code)){opens.push(position);}else if(code===POP_ISOLATE){const open=opens.pop();if(open!==undefined&&!opens.length&&open<index&&position>=index){return open;}}}return undefined;})",
    location: "src/native/ios/preview-truncation.ts",
    version: "3.19.4"
};
var isolateStartAround = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var isolateStartAround = function isolateStartAround(plain, index) {
        var opens = [];
        for(var position = 0; position < plain.length; position++){
            var code = plain.charCodeAt(position);
            if (ISOLATE_STARTS.includes(code)) {
                opens.push(position);
            } else if (code === POP_ISOLATE) {
                var open = opens.pop();
                if (open !== undefined && !opens.length && open < index && position >= index) {
                    return open;
                }
            }
        }
        return undefined;
    };
    isolateStartAround.__closure = {
        ISOLATE_STARTS,
        POP_ISOLATE
    };
    isolateStartAround.__workletHash = 8381535357275;
    isolateStartAround.__initData = _worklet_8381535357275_init_data;
    isolateStartAround.__stackDetails = _e;
    return isolateStartAround;
}();var TEXT_VIEW_CLASS = 'DCDAttributedTextView';
var FITS_KEY = '__unboundChatBubblesAttributedPreviewFits';
var USES_LINE_FRAGMENT_ORIGIN$1 = 1;
var HEIGHT_SLACK = 1;
var SEARCH_DEPTH = 6;
var _worklet_12795425806166_init_data = {
    code: "(function fits_attributedPreviewFitTs1(){const{FITS_KEY}=this.__closure;const holder=globalThis;holder[FITS_KEY]??=new Map();return holder[FITS_KEY];})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var fits = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var fits = function fits() {
        var holder = globalThis;
        holder[FITS_KEY] ??= new Map();
        return holder[FITS_KEY];
    };
    fits.__closure = {
        FITS_KEY
    };
    fits.__workletHash = 12795425806166;
    fits.__initData = _worklet_12795425806166_init_data;
    fits.__stackDetails = _e;
    return fits;
}();
var _worklet_9855065802214_init_data = {
    code: "(function unbox_attributedPreviewFitTs2(raw){var _ref,_boxed$value;const boxed=raw;return(_ref=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed)!==null&&_ref!==void 0?_ref:{};})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var unbox = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var unbox = function unbox(raw) {
        var boxed = raw;
        return boxed?.value ?? boxed ?? {};
    };
    unbox.__closure = {};
    unbox.__workletHash = 9855065802214;
    unbox.__initData = _worklet_9855065802214_init_data;
    unbox.__stackDetails = _e;
    return unbox;
}();
var _worklet_15595187039807_init_data = {
    code: "(function readRect_attributedPreviewFitTs3(raw){const{unbox}=this.__closure;var _value$origin$value,_value$origin,_value$size$value,_value$size,_origin$x,_origin$y,_size$width,_size$height;const value=unbox(raw);const origin=(_value$origin$value=(_value$origin=value.origin)===null||_value$origin===void 0?void 0:_value$origin.value)!==null&&_value$origin$value!==void 0?_value$origin$value:value.origin;const size=(_value$size$value=(_value$size=value.size)===null||_value$size===void 0?void 0:_value$size.value)!==null&&_value$size$value!==void 0?_value$size$value:value.size;return{x:Number((_origin$x=origin===null||origin===void 0?void 0:origin.x)!==null&&_origin$x!==void 0?_origin$x:0),y:Number((_origin$y=origin===null||origin===void 0?void 0:origin.y)!==null&&_origin$y!==void 0?_origin$y:0),width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var readRect = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var readRect = function readRect(raw) {
        var value = unbox(raw);
        var origin = value.origin?.value ?? value.origin;
        var size = value.size?.value ?? value.size;
        return {
            x: Number(origin?.x ?? 0),
            y: Number(origin?.y ?? 0),
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    readRect.__closure = {
        unbox
    };
    readRect.__workletHash = 15595187039807;
    readRect.__initData = _worklet_15595187039807_init_data;
    readRect.__stackDetails = _e;
    return readRect;
}();
var _worklet_2473141644522_init_data = {
    code: "(function subviewsOf_attributedPreviewFitTs4(objc,view){const list=objc.invoke(view,'subviews',[]);return Array.isArray(list)?list:list?objc.array(list):[];})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var subviewsOf$4 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var subviewsOf = function subviewsOf(objc, view) {
        var list = objc.invoke(view, 'subviews', []);
        return Array.isArray(list) ? list : list ? objc.array(list) : [];
    };
    subviewsOf.__closure = {};
    subviewsOf.__workletHash = 2473141644522;
    subviewsOf.__initData = _worklet_2473141644522_init_data;
    subviewsOf.__stackDetails = _e;
    return subviewsOf;
}();
var _worklet_12457103025839_init_data = {
    code: "(function previewTextViewIn_attributedPreviewFitTs5(objc,holder){const{SEARCH_DEPTH,TEXT_VIEW_CLASS,subviewsOf}=this.__closure;let level=[holder];for(let depth=0;depth<SEARCH_DEPTH&&level.length;depth++){const next=[];for(const view of level){if(objc.className(view)===TEXT_VIEW_CLASS)return view;next.push(...subviewsOf(objc,view));}level=next;}return undefined;})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var previewTextViewIn = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var previewTextViewIn = function previewTextViewIn(objc, holder) {
        var level = [
            holder
        ];
        for(var depth = 0; depth < SEARCH_DEPTH && level.length; depth++){
            var next = [];
            for (var view of level){
                if (objc.className(view) === TEXT_VIEW_CLASS) return view;
                next.push(...subviewsOf$4(objc, view));
            }
            level = next;
        }
        return undefined;
    };
    previewTextViewIn.__closure = {
        SEARCH_DEPTH,
        TEXT_VIEW_CLASS,
        subviewsOf: subviewsOf$4
    };
    previewTextViewIn.__workletHash = 12457103025839;
    previewTextViewIn.__initData = _worklet_12457103025839_init_data;
    previewTextViewIn.__stackDetails = _e;
    return previewTextViewIn;
}();
var _worklet_15781009789589_init_data = {
    code: "(function plainOf_attributedPreviewFitTs6(objc,text){const string=objc.call(text,'string');return typeof string==='string'?string:'';})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var plainOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var plainOf = function plainOf(objc, text) {
        var string = objc.call(text, 'string');
        return typeof string === 'string' ? string : '';
    };
    plainOf.__closure = {};
    plainOf.__workletHash = 15781009789589;
    plainOf.__initData = _worklet_15781009789589_init_data;
    plainOf.__stackDetails = _e;
    return plainOf;
}();
var _worklet_12770611122048_init_data = {
    code: "(function keyOf_attributedPreviewFitTs7(objc,view){return String(objc.call(view,'hash'));})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var keyOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var keyOf = function keyOf(objc, view) {
        return String(objc.call(view, 'hash'));
    };
    keyOf.__closure = {};
    keyOf.__workletHash = 12770611122048;
    keyOf.__initData = _worklet_12770611122048_init_data;
    keyOf.__stackDetails = _e;
    return keyOf;
}();
var _worklet_2243724722120_init_data = {
    code: "(function textRoom_attributedPreviewFitTs8(objc,view,width){const{unbox,readRect}=this.__closure;var _inset$left,_inset$right,_inset$top,_inset$bottom;const inset=unbox(objc.invoke(view,'textContainerInset',[]));const container=objc.invoke(view,'textContainer',[]);const padding=container?Number(objc.invoke(container,'lineFragmentPadding',[]))||0:0;const bounds=readRect(objc.invoke(view,'bounds',[]));return{width:width-padding*2-Number((_inset$left=inset.left)!==null&&_inset$left!==void 0?_inset$left:0)-Number((_inset$right=inset.right)!==null&&_inset$right!==void 0?_inset$right:0),height:bounds.height-Number((_inset$top=inset.top)!==null&&_inset$top!==void 0?_inset$top:0)-Number((_inset$bottom=inset.bottom)!==null&&_inset$bottom!==void 0?_inset$bottom:0)};})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var textRoom = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var textRoom = function textRoom(objc, view, width) {
        var inset = unbox(objc.invoke(view, 'textContainerInset', []));
        var container = objc.invoke(view, 'textContainer', []);
        var padding = container ? Number(objc.invoke(container, 'lineFragmentPadding', [])) || 0 : 0;
        var bounds = readRect(objc.invoke(view, 'bounds', []));
        return {
            width: width - padding * 2 - Number(inset.left ?? 0) - Number(inset.right ?? 0),
            height: bounds.height - Number(inset.top ?? 0) - Number(inset.bottom ?? 0)
        };
    };
    textRoom.__closure = {
        unbox,
        readRect
    };
    textRoom.__workletHash = 2243724722120;
    textRoom.__initData = _worklet_2243724722120_init_data;
    textRoom.__stackDetails = _e;
    return textRoom;
}();
var _worklet_12539709741711_init_data = {
    code: "(function heightAt_attributedPreviewFitTs9(objc,text,width){const{USES_LINE_FRAGMENT_ORIGIN,readRect}=this.__closure;const rect=objc.invoke(text,'boundingRectWithSize:options:context:',[objc.struct('CGSize',{width:width,height:100000}),USES_LINE_FRAGMENT_ORIGIN,null]);return Math.ceil(readRect(rect).height);})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var heightAt = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var heightAt = function heightAt(objc, text, width) {
        var rect = objc.invoke(text, 'boundingRectWithSize:options:context:', [
            objc.struct('CGSize', {
                width,
                height: 100000
            }),
            USES_LINE_FRAGMENT_ORIGIN$1,
            null
        ]);
        return Math.ceil(readRect(rect).height);
    };
    heightAt.__closure = {
        USES_LINE_FRAGMENT_ORIGIN: USES_LINE_FRAGMENT_ORIGIN$1,
        readRect
    };
    heightAt.__workletHash = 12539709741711;
    heightAt.__initData = _worklet_12539709741711_init_data;
    heightAt.__stackDetails = _e;
    return heightAt;
}();
var _worklet_1490746951359_init_data = {
    code: "(function cutAt_attributedPreviewFitTs10(objc,text,plain,length,token){const{isolateStartAround}=this.__closure;var _isolateStartAround;let end=(_isolateStartAround=isolateStartAround(plain,length))!==null&&_isolateStartAround!==void 0?_isolateStartAround:length;while(end>0&&plain[end-1].trim()==='')end--;const kept=objc.invoke(text,'attributedSubstringFromRange:',[objc.struct('NSRange',{location:0,length:end})]);const cut=kept?objc.invoke(kept,'mutableCopy',[]):null;if(cut)objc.invoke(cut,'appendAttributedString:',[token]);return cut;})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var cutAt = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var cutAt = function cutAt(objc, text, plain, length, token) {
        var end = isolateStartAround(plain, length) ?? length;
        while(end > 0 && plain[end - 1].trim() === '')end--;
        var kept = objc.invoke(text, 'attributedSubstringFromRange:', [
            objc.struct('NSRange', {
                location: 0,
                length: end
            })
        ]);
        var cut = kept ? objc.invoke(kept, 'mutableCopy', []) : null;
        if (cut) objc.invoke(cut, 'appendAttributedString:', [
            token
        ]);
        return cut;
    };
    cutAt.__closure = {
        isolateStartAround
    };
    cutAt.__workletHash = 1490746951359;
    cutAt.__initData = _worklet_1490746951359_init_data;
    cutAt.__stackDetails = _e;
    return cutAt;
}();
var _worklet_8455759674607_init_data = {
    code: "(function truncatedText_attributedPreviewFitTs11(objc,text,room){const{HEIGHT_SLACK,heightAt,ellipsisLike,plainOf,cutAt}=this.__closure;const limit=room.height+HEIGHT_SLACK;if(room.width<=0||room.height<=0||heightAt(objc,text,room.width)<=limit){return null;}const token=ellipsisLike(objc,text);const plain=plainOf(objc,text);if(!token)return null;let low=0;let high=plain.length;let best=cutAt(objc,text,plain,0,token);while(low<high){const middle=Math.ceil((low+high)/2);const candidate=cutAt(objc,text,plain,middle,token);if(candidate&&heightAt(objc,candidate,room.width)<=limit){best=candidate;low=middle;}else{high=middle-1;}}return best;})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var truncatedText = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var truncatedText = function truncatedText(objc, text, room) {
        var limit = room.height + HEIGHT_SLACK;
        if (room.width <= 0 || room.height <= 0 || heightAt(objc, text, room.width) <= limit) {
            return null;
        }
        var token = ellipsisLike(objc, text);
        var plain = plainOf(objc, text);
        if (!token) return null;
        var low = 0;
        var high = plain.length;
        var best = cutAt(objc, text, plain, 0, token);
        while(low < high){
            var middle = Math.ceil((low + high) / 2);
            var candidate = cutAt(objc, text, plain, middle, token);
            if (candidate && heightAt(objc, candidate, room.width) <= limit) {
                best = candidate;
                low = middle;
            } else {
                high = middle - 1;
            }
        }
        return best;
    };
    truncatedText.__closure = {
        HEIGHT_SLACK,
        heightAt,
        ellipsisLike,
        plainOf,
        cutAt
    };
    truncatedText.__workletHash = 8455759674607;
    truncatedText.__initData = _worklet_8455759674607_init_data;
    truncatedText.__stackDetails = _e;
    return truncatedText;
}();
/**
 * @description Ends a quoted reply's preview with an ellipsis inside its quote box on Discord builds that draw it with
 * `DCDAttributedTextView`, which lays the preview out at the column's width rather than the bubble's.
 * @param objc The UI scope's Objective-C bridge.
 * @param holder The cell's header view, which holds the preview.
 * @param clip The quote box's clip in the holder's coordinates, or `undefined` once the cell shows no quote.
 */ var _worklet_2788643165783_init_data = {
    code: "(function fitAttributedPreview_attributedPreviewFitTs12(objc,holder,clip){const{previewTextViewIn,keyOf,fits,readRect,plainOf,truncatedText,textRoom}=this.__closure;const view=previewTextViewIn(objc,holder);if(!view)return;const key=keyOf(objc,view);if(!clip){fits().delete(key);return;}const current=objc.invoke(view,'attributedText',[]);if(!current)return;const parent=objc.invoke(view,'superview',[]);const frame=readRect(objc.invoke(view,'frame',[]));const origin=readRect(objc.invoke(parent,'convertRect:toView:',[objc.struct('CGRect',{origin:{x:frame.x,y:frame.y},size:{width:frame.width,height:frame.height}}),holder]));const width=Math.floor(clip.x+clip.width-origin.x);const shown=plainOf(objc,current);const fit=fits().get(key);if(fit&&fit.shown===shown&&fit.width<=width)return;const fitted=truncatedText(objc,current,textRoom(objc,view,width));fits().set(key,{width:width,shown:fitted?plainOf(objc,fitted):shown});if(fitted)objc.invoke(view,'setAttributedText:',[fitted]);})",
    location: "src/native/ios/attributed-preview-fit.ts",
    version: "3.19.4"
};
var fitAttributedPreview = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var fitAttributedPreview = function fitAttributedPreview(objc, holder, clip) {
        var view = previewTextViewIn(objc, holder);
        if (!view) return;
        var key = keyOf(objc, view);
        if (!clip) {
            fits().delete(key);
            return;
        }
        var current = objc.invoke(view, 'attributedText', []);
        if (!current) return;
        var parent = objc.invoke(view, 'superview', []);
        var frame = readRect(objc.invoke(view, 'frame', []));
        var origin = readRect(objc.invoke(parent, 'convertRect:toView:', [
            objc.struct('CGRect', {
                origin: {
                    x: frame.x,
                    y: frame.y
                },
                size: {
                    width: frame.width,
                    height: frame.height
                }
            }),
            holder
        ]));
        var width = Math.floor(clip.x + clip.width - origin.x);
        var shown = plainOf(objc, current);
        var fit = fits().get(key);
        if (fit && fit.shown === shown && fit.width <= width) return;
        var fitted = truncatedText(objc, current, textRoom(objc, view, width));
        fits().set(key, {
            width,
            shown: fitted ? plainOf(objc, fitted) : shown
        });
        if (fitted) objc.invoke(view, 'setAttributedText:', [
            fitted
        ]);
    };
    fitAttributedPreview.__closure = {
        previewTextViewIn,
        keyOf,
        fits,
        readRect,
        plainOf,
        truncatedText,
        textRoom
    };
    fitAttributedPreview.__workletHash = 2788643165783;
    fitAttributedPreview.__initData = _worklet_2788643165783_init_data;
    fitAttributedPreview.__stackDetails = _e;
    return fitAttributedPreview;
}();var TAG_GAP = 4;
var UNBOUNDED = 10000;
var ORIGINALS_KEY = '__unboundChatBubblesNameRows';
var _worklet_7828572852695_init_data = {
    code: "(function records_nameFitTs1(){const{ORIGINALS_KEY}=this.__closure;const holder=globalThis;holder[ORIGINALS_KEY]??=new Map();return holder[ORIGINALS_KEY];})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var records = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var records = function records() {
        var holder = globalThis;
        holder[ORIGINALS_KEY] ??= new Map();
        return holder[ORIGINALS_KEY];
    };
    records.__closure = {
        ORIGINALS_KEY
    };
    records.__workletHash = 7828572852695;
    records.__initData = _worklet_7828572852695_init_data;
    records.__stackDetails = _e;
    return records;
}();
var _worklet_150763450119_init_data = {
    code: "(function cellKey_nameFitTs2(objc,cell){return String(objc.invoke(cell,'hash',[]));})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var cellKey$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cellKey = function cellKey(objc, cell) {
        return String(objc.invoke(cell, 'hash', []));
    };
    cellKey.__closure = {};
    cellKey.__workletHash = 150763450119;
    cellKey.__initData = _worklet_150763450119_init_data;
    cellKey.__stackDetails = _e;
    return cellKey;
}();
var _worklet_3441967101078_init_data = {
    code: "(function box_nameFitTs3(raw){var _boxed$value,_value$origin$value,_value$origin,_value$size$value,_value$size,_origin$x,_origin$y,_size$width,_size$height;const boxed=raw;const value=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed;const origin=(_value$origin$value=value===null||value===void 0||(_value$origin=value.origin)===null||_value$origin===void 0?void 0:_value$origin.value)!==null&&_value$origin$value!==void 0?_value$origin$value:value===null||value===void 0?void 0:value.origin;const size=(_value$size$value=value===null||value===void 0||(_value$size=value.size)===null||_value$size===void 0?void 0:_value$size.value)!==null&&_value$size$value!==void 0?_value$size$value:value===null||value===void 0?void 0:value.size;return{x:Number((_origin$x=origin===null||origin===void 0?void 0:origin.x)!==null&&_origin$x!==void 0?_origin$x:0),y:Number((_origin$y=origin===null||origin===void 0?void 0:origin.y)!==null&&_origin$y!==void 0?_origin$y:0),width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var box = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var box = function box(raw) {
        var boxed = raw;
        var value = boxed?.value ?? boxed;
        var origin = value?.origin?.value ?? value?.origin;
        var size = value?.size?.value ?? value?.size;
        return {
            x: Number(origin?.x ?? 0),
            y: Number(origin?.y ?? 0),
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    box.__closure = {};
    box.__workletHash = 3441967101078;
    box.__initData = _worklet_3441967101078_init_data;
    box.__stackDetails = _e;
    return box;
}();
var _worklet_17061629368359_init_data = {
    code: "(function setBox_nameFitTs4(objc,view,{x:x,y:y,width:width,height:height}){objc.invoke(view,'setFrame:',[objc.struct('CGRect',{origin:{x:x,y:y},size:{width:width,height:height}})]);})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var setBox = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var setBox = function setBox(objc, view, param) {
        var x = param.x, y = param.y, width = param.width, height = param.height;
        objc.invoke(view, 'setFrame:', [
            objc.struct('CGRect', {
                origin: {
                    x,
                    y
                },
                size: {
                    width,
                    height
                }
            })
        ]);
    };
    setBox.__closure = {};
    setBox.__workletHash = 17061629368359;
    setBox.__initData = _worklet_17061629368359_init_data;
    setBox.__stackDetails = _e;
    return setBox;
}();
var _worklet_2411935373218_init_data = {
    code: "(function naturalWidth_nameFitTs5(objc,label){const{UNBOUNDED}=this.__closure;var _width,_ref,_fits$value;const fits=objc.invoke(label,'sizeThatFits:',[objc.struct('CGSize',{width:UNBOUNDED,height:UNBOUNDED})]);return Math.ceil(Number((_width=(_ref=(_fits$value=fits===null||fits===void 0?void 0:fits.value)!==null&&_fits$value!==void 0?_fits$value:fits)===null||_ref===void 0?void 0:_ref.width)!==null&&_width!==void 0?_width:0));})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var naturalWidth = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var naturalWidth = function naturalWidth(objc, label) {
        var fits = objc.invoke(label, 'sizeThatFits:', [
            objc.struct('CGSize', {
                width: UNBOUNDED,
                height: UNBOUNDED
            })
        ]);
        return Math.ceil(Number((fits?.value ?? fits)?.width ?? 0));
    };
    naturalWidth.__closure = {
        UNBOUNDED
    };
    naturalWidth.__workletHash = 2411935373218;
    naturalWidth.__initData = _worklet_2411935373218_init_data;
    naturalWidth.__stackDetails = _e;
    return naturalWidth;
}();
/**
 * @description Lays the author's name and the tags after it out again across the room the bubble gives the name row,
 * since Discord sized them around a timestamp the bubble hides or moves, which cut the name short.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @param room How wide the name row may be, or `undefined` to leave Discord's layout.
 */ var _worklet_8148102945292_init_data = {
    code: "(function fitNameRow_nameFitTs6(objc,cell,room){const{naturalWidth,box,TAG_GAP,cellKey,records,setBox}=this.__closure;if(room===undefined)return;const container=objc.getIvar(cell,'_usernameContainerView');const holder=objc.getIvar(cell,'_usernameView');const label=objc.getIvar(cell,'_usernameLabel');const tags=objc.getIvar(cell,'_tagsAfterUsernameView');if(!container||!holder||!label)return;const natural=naturalWidth(objc,label);if(natural<=0)return;const name=box(objc.invoke(holder,'frame',[]));const after=tags?box(objc.invoke(tags,'frame',[])):undefined;const gap=after?Math.max(after.x-name.x-name.width,TAG_GAP):0;const reserved=after&&after.width>0?gap+after.width:0;const width=Math.max(0,Math.min(natural,room-name.x-reserved));if(Math.abs(width-name.width)<0.5)return;const key=cellKey(objc,cell);const known=records().get(key);if(!known||Math.abs(known.applied-name.width)>=0.5){records().set(key,{original:{holder:name,label:box(objc.invoke(label,'frame',[])),...(after?{tags:after}:{}),container:box(objc.invoke(container,'frame',[]))},applied:width});}else{known.applied=width;}setBox(objc,holder,{...name,width:width});setBox(objc,label,{...box(objc.invoke(label,'frame',[])),width:width});const end=name.x+width;if(after)setBox(objc,tags,{...after,x:end+gap});setBox(objc,container,{...box(objc.invoke(container,'frame',[])),width:after&&after.width>0?end+gap+after.width:end});})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var fitNameRow = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var fitNameRow = function fitNameRow(objc, cell, room) {
        if (room === undefined) return;
        var container = objc.getIvar(cell, '_usernameContainerView');
        var holder = objc.getIvar(cell, '_usernameView');
        var label = objc.getIvar(cell, '_usernameLabel');
        var tags = objc.getIvar(cell, '_tagsAfterUsernameView');
        if (!container || !holder || !label) return;
        var natural = naturalWidth(objc, label);
        if (natural <= 0) return;
        var name = box(objc.invoke(holder, 'frame', []));
        var after = tags ? box(objc.invoke(tags, 'frame', [])) : undefined;
        var gap = after ? Math.max(after.x - name.x - name.width, TAG_GAP) : 0;
        var reserved = after && after.width > 0 ? gap + after.width : 0;
        var width = Math.max(0, Math.min(natural, room - name.x - reserved));
        if (Math.abs(width - name.width) < 0.5) return;
        var key = cellKey$1(objc, cell);
        var known = records().get(key);
        if (!known || Math.abs(known.applied - name.width) >= 0.5) {
            records().set(key, {
                original: {
                    holder: name,
                    label: box(objc.invoke(label, 'frame', [])),
                    ...after ? {
                        tags: after
                    } : {},
                    container: box(objc.invoke(container, 'frame', []))
                },
                applied: width
            });
        } else {
            known.applied = width;
        }
        setBox(objc, holder, {
            ...name,
            width
        });
        setBox(objc, label, {
            ...box(objc.invoke(label, 'frame', [])),
            width
        });
        var end = name.x + width;
        if (after) setBox(objc, tags, {
            ...after,
            x: end + gap
        });
        setBox(objc, container, {
            ...box(objc.invoke(container, 'frame', [])),
            width: after && after.width > 0 ? end + gap + after.width : end
        });
    };
    fitNameRow.__closure = {
        naturalWidth,
        box,
        TAG_GAP,
        cellKey: cellKey$1,
        records,
        setBox
    };
    fitNameRow.__workletHash = 8148102945292;
    fitNameRow.__initData = _worklet_8148102945292_init_data;
    fitNameRow.__stackDetails = _e;
    return fitNameRow;
}();
/**
 * @description Puts back the name row frames Discord laid out before {@link fitNameRow} changed them, since Discord sets
 * them once per message and does not lay them out again when the bubbles go.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 */ var _worklet_1362849309375_init_data = {
    code: "(function restoreNameRow_nameFitTs7(objc,cell){const{cellKey,records,box,setBox}=this.__closure;const key=cellKey(objc,cell);const known=records().get(key);records().delete(key);if(!known)return;const container=objc.getIvar(cell,'_usernameContainerView');const holder=objc.getIvar(cell,'_usernameView');const label=objc.getIvar(cell,'_usernameLabel');const tags=objc.getIvar(cell,'_tagsAfterUsernameView');if(!container||!holder||!label)return;if(Math.abs(box(objc.invoke(holder,'frame',[])).width-known.applied)>=0.5)return;setBox(objc,holder,known.original.holder);setBox(objc,label,known.original.label);if(tags&&known.original.tags)setBox(objc,tags,known.original.tags);setBox(objc,container,known.original.container);})",
    location: "src/native/ios/name-fit.ts",
    version: "3.19.4"
};
var restoreNameRow = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var restoreNameRow = function restoreNameRow(objc, cell) {
        var key = cellKey$1(objc, cell);
        var known = records().get(key);
        records().delete(key);
        if (!known) return;
        var container = objc.getIvar(cell, '_usernameContainerView');
        var holder = objc.getIvar(cell, '_usernameView');
        var label = objc.getIvar(cell, '_usernameLabel');
        var tags = objc.getIvar(cell, '_tagsAfterUsernameView');
        if (!container || !holder || !label) return;
        if (Math.abs(box(objc.invoke(holder, 'frame', [])).width - known.applied) >= 0.5) return;
        setBox(objc, holder, known.original.holder);
        setBox(objc, label, known.original.label);
        if (tags && known.original.tags) setBox(objc, tags, known.original.tags);
        setBox(objc, container, known.original.container);
    };
    restoreNameRow.__closure = {
        cellKey: cellKey$1,
        records,
        box,
        setBox
    };
    restoreNameRow.__workletHash = 1362849309375;
    restoreNameRow.__initData = _worklet_1362849309375_init_data;
    restoreNameRow.__stackDetails = _e;
    return restoreNameRow;
}();var AVATAR_TAG = 0x0b0b26;
var PICTURE_TAG = 0x0b0b27;
var DECORATION_TAG = 0x0b0b28;
var QUOTE_TAG = 0x0b0b29;
var REPLY_ICON_TAG = 0x0b0b2a;
var REPLY_BUBBLE_TAG = 0x0b0b2b;
var OWN_LABEL_TAG$1 = 0x0b0b2c;
/** Marks an avatar holder this plugin hid, so it knows to show it again. */ var OWN_AVATAR_HIDDEN_TAG = 0x0b0b2d;
var OWN_LABEL_FONT_SIZE = 13;
/** `NSTextAlignmentRight`. */ var ALIGN_RIGHT = 2;
var TRUNCATE_END = 2;
var MAX_REFITS = 4;
var WIDTH_SLACK = 0.5;
var PREVIEW_WIDTHS_KEY = '__unboundChatBubblesPreviewWidths';
var PREVIEW_LABEL_CLASS = 'DCDReusableYYLabel';
var REPLY_SYMBOL = {
    name: 'arrowshape.turn.up.left.fill',
    top: 2
};
var MAX_PICTURES = 128;
var SPINE_CLASS = 'DCDSpine';
/** How far a view's drawing moves, in points. */ /** The box a reply's preview sits in: its frame in the bubble, the preview's clip in the reply holder, and its colors. */ /** A reply preview drawn as its own bubble: its color, radius and padding around the avatar and text. */ /** Whose avatar a row shows, and whether it starts or ends the author's group. */ /** Everything a cell shows besides its bubble, applied in the same layout pass as the bubble. */ /** How a cell whose message was never measured is laid out until it is. */ /** A drawn bubble's frame in its cell and what else the cell shows. */ var NO_MOVE = {
    x: 0,
    y: 0
};
var _worklet_1531358957504_init_data = {
    code: "(function readBox_uiCellTs1(raw){var _boxed$value,_value$origin$value,_value$origin,_value$size$value,_value$size,_origin$x,_origin$y,_size$width,_size$height;const boxed=raw;const value=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed;const origin=(_value$origin$value=value===null||value===void 0||(_value$origin=value.origin)===null||_value$origin===void 0?void 0:_value$origin.value)!==null&&_value$origin$value!==void 0?_value$origin$value:value===null||value===void 0?void 0:value.origin;const size=(_value$size$value=value===null||value===void 0||(_value$size=value.size)===null||_value$size===void 0?void 0:_value$size.value)!==null&&_value$size$value!==void 0?_value$size$value:value===null||value===void 0?void 0:value.size;return{x:Number((_origin$x=origin===null||origin===void 0?void 0:origin.x)!==null&&_origin$x!==void 0?_origin$x:0),y:Number((_origin$y=origin===null||origin===void 0?void 0:origin.y)!==null&&_origin$y!==void 0?_origin$y:0),width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var readBox = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var readBox = function readBox(raw) {
        var boxed = raw;
        var value = boxed?.value ?? boxed;
        var origin = value?.origin?.value ?? value?.origin;
        var size = value?.size?.value ?? value?.size;
        return {
            x: Number(origin?.x ?? 0),
            y: Number(origin?.y ?? 0),
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    readBox.__closure = {};
    readBox.__workletHash = 1531358957504;
    readBox.__initData = _worklet_1531358957504_init_data;
    readBox.__stackDetails = _e;
    return readBox;
}();
var _worklet_6031986323170_init_data = {
    code: "(function readSize_uiCellTs2(raw){var _boxed$value,_value$width,_value$height;const boxed=raw;const value=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed;return{width:Number((_value$width=value===null||value===void 0?void 0:value.width)!==null&&_value$width!==void 0?_value$width:0),height:Number((_value$height=value===null||value===void 0?void 0:value.height)!==null&&_value$height!==void 0?_value$height:0)};})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var readSize = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var readSize = function readSize(raw) {
        var boxed = raw;
        var value = boxed?.value ?? boxed;
        return {
            width: Number(value?.width ?? 0),
            height: Number(value?.height ?? 0)
        };
    };
    readSize.__closure = {};
    readSize.__workletHash = 6031986323170;
    readSize.__initData = _worklet_6031986323170_init_data;
    readSize.__stackDetails = _e;
    return readSize;
}();
var _worklet_5986972156779_init_data = {
    code: "(function cgRect_uiCellTs3(objc,{x:x,y:y,width:width,height:height}){return objc.struct('CGRect',{origin:{x:x,y:y},size:{width:width,height:height}});})",
    location: "src/native/ios/ui-cell.ts",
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
    cgRect.__workletHash = 5986972156779;
    cgRect.__initData = _worklet_5986972156779_init_data;
    cgRect.__stackDetails = _e;
    return cgRect;
}();
var _worklet_10313416460270_init_data = {
    code: "(function uiColor_uiCellTs4(objc,{red:red,green:green,blue:blue,alpha:alpha}){return objc.call(objc.getClass('UIColor'),'colorWithRed:green:blue:alpha:',red,green,blue,alpha);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var uiColor = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var uiColor = function uiColor(objc, param) {
        var red = param.red, green = param.green, blue = param.blue, alpha = param.alpha;
        return objc.call(objc.getClass('UIColor'), 'colorWithRed:green:blue:alpha:', red, green, blue, alpha);
    };
    uiColor.__closure = {};
    uiColor.__workletHash = 10313416460270;
    uiColor.__initData = _worklet_10313416460270_init_data;
    uiColor.__stackDetails = _e;
    return uiColor;
}();
var _worklet_3483749265464_init_data = {
    code: "(function subviewsOf_uiCellTs5(objc,view){const list=objc.invoke(view,'subviews',[]);return Array.isArray(list)?list:list?objc.array(list):[];})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var subviewsOf$3 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var subviewsOf = function subviewsOf(objc, view) {
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(view, 'subviews', []);
        return Array.isArray(list) ? list : list ? objc.array(list) : [];
    };
    subviewsOf.__closure = {};
    subviewsOf.__workletHash = 3483749265464;
    subviewsOf.__initData = _worklet_3483749265464_init_data;
    subviewsOf.__stackDetails = _e;
    return subviewsOf;
}(); // Moving the bounds origin shifts what a view draws: Discord sets only frames when it lays a cell out, which keep the origin.
var _worklet_14922834776332_init_data = {
    code: "(function moveView_uiCellTs6(objc,view,move){const{readBox,cgRect}=this.__closure;if(!view)return;const bounds=readBox(objc.invoke(view,'bounds',[]));const x=move.x?-move.x:0;const y=move.y?-move.y:0;if(bounds.x===x&&bounds.y===y)return;objc.invoke(view,'setBounds:',[cgRect(objc,{x:x,y:y,width:bounds.width,height:bounds.height})]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var moveView = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var moveView = function moveView(objc, view, move) {
        if (!view) return;
        var bounds = readBox(objc.invoke(view, 'bounds', []));
        var x = move.x ? -move.x : 0;
        var y = move.y ? -move.y : 0;
        if (bounds.x === x && bounds.y === y) return;
        objc.invoke(view, 'setBounds:', [
            cgRect(objc, {
                x,
                y,
                width: bounds.width,
                height: bounds.height
            })
        ]);
    };
    moveView.__closure = {
        readBox,
        cgRect
    };
    moveView.__workletHash = 14922834776332;
    moveView.__initData = _worklet_14922834776332_init_data;
    moveView.__stackDetails = _e;
    return moveView;
}();
var _worklet_2228357658834_init_data = {
    code: "(function moveViews_uiCellTs7(objc,cell,moves){const{moveView}=this.__closure;moveView(objc,objc.getIvar(cell,'_messageHeaderView'),moves.name);moveView(objc,objc.getIvar(cell,'_avatarWrapperView'),moves.avatar);moveView(objc,objc.getIvar(cell,'_headerView'),moves.reply);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var moveViews = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var moveViews = function moveViews(objc, cell, moves) {
        moveView(objc, objc.getIvar(cell, '_messageHeaderView'), moves.name);
        moveView(objc, objc.getIvar(cell, '_avatarWrapperView'), moves.avatar);
        moveView(objc, objc.getIvar(cell, '_headerView'), moves.reply);
    };
    moveViews.__closure = {
        moveView
    };
    moveViews.__workletHash = 2228357658834;
    moveViews.__initData = _worklet_2228357658834_init_data;
    moveViews.__stackDetails = _e;
    return moveViews;
}();
var _worklet_17451322335890_init_data = {
    code: "(function nameRowOf_uiCellTs8(objc,cell){const{subviewsOf,readBox}=this.__closure;const header=objc.getIvar(cell,'_messageHeaderView');const time=objc.getIvar(cell,'_timestampLabel');if(!header)return null;let widest=null;let widestWidth=0;for(const view of subviewsOf(objc,header)){if(time&&objc.call(view,'isEqual:',time))continue;const width=readBox(objc.invoke(view,'frame',[])).width;if(width>widestWidth){widest=view;widestWidth=width;}}return widest;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var nameRowOf = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var nameRowOf = function nameRowOf(objc, cell) {
        var header = objc.getIvar(cell, '_messageHeaderView');
        var time = objc.getIvar(cell, '_timestampLabel');
        if (!header) return null;
        var widest = null;
        var widestWidth = 0;
        for (var view of subviewsOf$3(objc, header)){
            if (time && objc.call(view, 'isEqual:', time)) continue;
            var width = readBox(objc.invoke(view, 'frame', [])).width;
            if (width > widestWidth) {
                widest = view;
                widestWidth = width;
            }
        }
        return widest;
    };
    nameRowOf.__closure = {
        subviewsOf: subviewsOf$3,
        readBox
    };
    nameRowOf.__workletHash = 17451322335890;
    nameRowOf.__initData = _worklet_17451322335890_init_data;
    nameRowOf.__stackDetails = _e;
    return nameRowOf;
}();
var _worklet_8703562495294_init_data = {
    code: "(function clipName_uiCellTs9(objc,cell,width){const{nameRowOf,readBox,cgRect}=this.__closure;const row=nameRowOf(objc,cell);if(!row)return;const layer=objc.invoke(row,'layer',[]);const mask=objc.invoke(layer,'mask',[]);if(width===undefined){if(mask)objc.invoke(layer,'setMask:',[null]);return;}const height=readBox(objc.invoke(row,'bounds',[])).height;const clip=mask!==null&&mask!==void 0?mask:objc.call(objc.getClass('CALayer'),'new');if(!clip)return;objc.invoke(clip,'setFrame:',[cgRect(objc,{x:0,y:0,width:width,height:height})]);if(!mask){objc.invoke(clip,'setBackgroundColor:',[objc.invoke(objc.call(objc.getClass('UIColor'),'blackColor'),'CGColor',[])]);objc.invoke(layer,'setMask:',[clip]);}})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var clipName = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var clipName = function clipName(objc, cell, width) {
        var row = nameRowOf(objc, cell);
        if (!row) return;
        var layer = objc.invoke(row, 'layer', []);
        var mask = objc.invoke(layer, 'mask', []);
        if (width === undefined) {
            if (mask) objc.invoke(layer, 'setMask:', [
                null
            ]);
            return;
        }
        var height = readBox(objc.invoke(row, 'bounds', [])).height;
        var clip = mask ?? objc.call(objc.getClass('CALayer'), 'new');
        if (!clip) return;
        objc.invoke(clip, 'setFrame:', [
            cgRect(objc, {
                x: 0,
                y: 0,
                width,
                height
            })
        ]);
        if (!mask) {
            objc.invoke(clip, 'setBackgroundColor:', [
                objc.invoke(objc.call(objc.getClass('UIColor'), 'blackColor'), 'CGColor', [])
            ]);
            objc.invoke(layer, 'setMask:', [
                clip
            ]);
        }
    };
    clipName.__closure = {
        nameRowOf,
        readBox,
        cgRect
    };
    clipName.__workletHash = 8703562495294;
    clipName.__initData = _worklet_8703562495294_init_data;
    clipName.__stackDetails = _e;
    return clipName;
}();
var _worklet_3769478015934_init_data = {
    code: "(function spineOf_uiCellTs10(objc,holder){const{subviewsOf,SPINE_CLASS}=this.__closure;const[preview]=subviewsOf(objc,holder);const spine=preview?subviewsOf(objc,preview).find(function(view){return objc.className(view)===SPINE_CLASS;}):undefined;return preview&&spine?{preview:preview,spine:spine}:undefined;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var spineOf = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var spineOf = function spineOf(objc, holder) {
        var _subviewsOf = _sliced_to_array(subviewsOf$3(objc, holder), 1), preview = _subviewsOf[0];
        var spine = preview ? subviewsOf$3(objc, preview).find((view)=>objc.className(view) === SPINE_CLASS) : undefined;
        return preview && spine ? {
            preview,
            spine
        } : undefined;
    };
    spineOf.__closure = {
        subviewsOf: subviewsOf$3,
        SPINE_CLASS
    };
    spineOf.__workletHash = 3769478015934;
    spineOf.__initData = _worklet_3769478015934_init_data;
    spineOf.__stackDetails = _e;
    return spineOf;
}();
var _worklet_12638815297183_init_data = {
    code: "(function replyIconIn_uiCellTs11(objc,preview){const{REPLY_ICON_TAG,REPLY_SYMBOL}=this.__closure;const existing=objc.invoke(preview,'viewWithTag:',[REPLY_ICON_TAG]);if(existing)return existing;const image=objc.call(objc.getClass('UIImage'),'systemImageNamed:',REPLY_SYMBOL.name);const icon=objc.call(objc.getClass('UIImageView'),'new');if(!image||!icon)return null;objc.invoke(icon,'setImage:',[image]);objc.invoke(icon,'setTag:',[REPLY_ICON_TAG]);objc.invoke(icon,'setContentMode:',[1]);objc.invoke(icon,'setUserInteractionEnabled:',[false]);objc.invoke(icon,'setTintColor:',[objc.call(objc.getClass('UIColor'),'secondaryLabelColor')]);objc.invoke(preview,'addSubview:',[icon]);return icon;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var replyIconIn = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var replyIconIn = function replyIconIn(objc, preview) {
        var existing = objc.invoke(preview, 'viewWithTag:', [
            REPLY_ICON_TAG
        ]);
        if (existing) return existing;
        var image = objc.call(objc.getClass('UIImage'), 'systemImageNamed:', REPLY_SYMBOL.name);
        var icon = objc.call(objc.getClass('UIImageView'), 'new');
        if (!image || !icon) return null;
        objc.invoke(icon, 'setImage:', [
            image
        ]);
        objc.invoke(icon, 'setTag:', [
            REPLY_ICON_TAG
        ]);
        // 1 is UIViewContentModeScaleAspectFit.
        objc.invoke(icon, 'setContentMode:', [
            1
        ]);
        objc.invoke(icon, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(icon, 'setTintColor:', [
            objc.call(objc.getClass('UIColor'), 'secondaryLabelColor')
        ]);
        objc.invoke(preview, 'addSubview:', [
            icon
        ]);
        return icon;
    };
    replyIconIn.__closure = {
        REPLY_ICON_TAG,
        REPLY_SYMBOL
    };
    replyIconIn.__workletHash = 12638815297183;
    replyIconIn.__initData = _worklet_12638815297183_init_data;
    replyIconIn.__stackDetails = _e;
    return replyIconIn;
}();
var _worklet_11790543735519_init_data = {
    code: "(function replyBubbleIn_uiCellTs12(objc,preview){const{REPLY_BUBBLE_TAG}=this.__closure;const existing=objc.invoke(preview,'viewWithTag:',[REPLY_BUBBLE_TAG]);if(existing)return existing;const view=objc.call(objc.getClass('UIView'),'new');if(!view)return null;objc.invoke(view,'setTag:',[REPLY_BUBBLE_TAG]);objc.invoke(view,'setUserInteractionEnabled:',[false]);objc.invoke(preview,'insertSubview:atIndex:',[view,0]);return view;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var replyBubbleIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var replyBubbleIn = function replyBubbleIn(objc, preview) {
        var existing = objc.invoke(preview, 'viewWithTag:', [
            REPLY_BUBBLE_TAG
        ]);
        if (existing) return existing;
        var view = objc.call(objc.getClass('UIView'), 'new');
        if (!view) return null;
        objc.invoke(view, 'setTag:', [
            REPLY_BUBBLE_TAG
        ]);
        objc.invoke(view, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(preview, 'insertSubview:atIndex:', [
            view,
            0
        ]);
        return view;
    };
    replyBubbleIn.__closure = {
        REPLY_BUBBLE_TAG
    };
    replyBubbleIn.__workletHash = 11790543735519;
    replyBubbleIn.__initData = _worklet_11790543735519_init_data;
    replyBubbleIn.__stackDetails = _e;
    return replyBubbleIn;
}();
var _worklet_5926082403797_init_data = {
    code: "(function contentFrame_uiCellTs13(objc,preview){const{subviewsOf,SPINE_CLASS,REPLY_ICON_TAG,REPLY_BUBBLE_TAG,readBox}=this.__closure;let frame;for(const view of subviewsOf(objc,preview)){const tag=objc.invoke(view,'tag',[]);if(objc.className(view)===SPINE_CLASS||tag===REPLY_ICON_TAG||tag===REPLY_BUBBLE_TAG){continue;}if(objc.invoke(view,'isHidden',[]))continue;const box=readBox(objc.invoke(view,'frame',[]));if(box.width<=0||box.height<=0)continue;frame=frame?{x:Math.min(frame.x,box.x),y:Math.min(frame.y,box.y),width:Math.max(frame.x+frame.width,box.x+box.width)-Math.min(frame.x,box.x),height:Math.max(frame.y+frame.height,box.y+box.height)-Math.min(frame.y,box.y)}:box;}return frame;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var contentFrame = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var contentFrame = function contentFrame(objc, preview) {
        var frame;
        for (var view of subviewsOf$3(objc, preview)){
            var tag = objc.invoke(view, 'tag', []);
            if (objc.className(view) === SPINE_CLASS || tag === REPLY_ICON_TAG || tag === REPLY_BUBBLE_TAG) {
                continue;
            }
            if (objc.invoke(view, 'isHidden', [])) continue;
            var box = readBox(objc.invoke(view, 'frame', []));
            if (box.width <= 0 || box.height <= 0) continue;
            frame = frame ? {
                x: Math.min(frame.x, box.x),
                y: Math.min(frame.y, box.y),
                width: Math.max(frame.x + frame.width, box.x + box.width) - Math.min(frame.x, box.x),
                height: Math.max(frame.y + frame.height, box.y + box.height) - Math.min(frame.y, box.y)
            } : box;
        }
        return frame;
    };
    contentFrame.__closure = {
        subviewsOf: subviewsOf$3,
        SPINE_CLASS,
        REPLY_ICON_TAG,
        REPLY_BUBBLE_TAG,
        readBox
    };
    contentFrame.__workletHash = 5926082403797;
    contentFrame.__initData = _worklet_5926082403797_init_data;
    contentFrame.__stackDetails = _e;
    return contentFrame;
}();
var _worklet_5355518621794_init_data = {
    code: "(function paintReplyBubble_uiCellTs14(objc,preview,bubble){const{contentFrame,replyBubbleIn,REPLY_BUBBLE_TAG,cgRect,uiColor}=this.__closure;const frame=bubble?contentFrame(objc,preview):undefined;const view=bubble&&frame?replyBubbleIn(objc,preview):null;if(!bubble||!frame||!view){const existing=objc.invoke(preview,'viewWithTag:',[REPLY_BUBBLE_TAG]);if(existing)objc.invoke(existing,'setHidden:',[true]);return;}const{padding:padding}=bubble;objc.invoke(view,'setFrame:',[cgRect(objc,{x:frame.x-padding,y:frame.y-padding/2,width:frame.width+padding*2,height:frame.height+padding})]);objc.invoke(view,'setBackgroundColor:',[uiColor(objc,bubble.color)]);objc.invoke(objc.invoke(view,'layer',[]),'setCornerRadius:',[bubble.radius]);objc.invoke(view,'setHidden:',[false]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintReplyBubble = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var paintReplyBubble = function paintReplyBubble(objc, preview, bubble) {
        var frame = bubble ? contentFrame(objc, preview) : undefined;
        var view = bubble && frame ? replyBubbleIn(objc, preview) : null;
        if (!bubble || !frame || !view) {
            var existing = objc.invoke(preview, 'viewWithTag:', [
                REPLY_BUBBLE_TAG
            ]);
            if (existing) objc.invoke(existing, 'setHidden:', [
                true
            ]);
            return;
        }
        var padding = bubble.padding;
        objc.invoke(view, 'setFrame:', [
            cgRect(objc, {
                x: frame.x - padding,
                y: frame.y - padding / 2,
                width: frame.width + padding * 2,
                height: frame.height + padding
            })
        ]);
        objc.invoke(view, 'setBackgroundColor:', [
            uiColor(objc, bubble.color)
        ]);
        objc.invoke(objc.invoke(view, 'layer', []), 'setCornerRadius:', [
            bubble.radius
        ]);
        objc.invoke(view, 'setHidden:', [
            false
        ]);
    };
    paintReplyBubble.__closure = {
        contentFrame,
        replyBubbleIn,
        REPLY_BUBBLE_TAG,
        cgRect,
        uiColor
    };
    paintReplyBubble.__workletHash = 5355518621794;
    paintReplyBubble.__initData = _worklet_5355518621794_init_data;
    paintReplyBubble.__stackDetails = _e;
    return paintReplyBubble;
}(); // Bubbles swap Discord's branching spine for a reply icon at its tip, hide both while the preview sits in a quote box, or keep the spine beside a bubble.
var _worklet_15944207157561_init_data = {
    code: "(function paintSpine_uiCellTs15(objc,holder,active,quoted,bubble,keep){const{spineOf,REPLY_BUBBLE_TAG,paintReplyBubble,replyIconIn,REPLY_ICON_TAG,readBox,cgRect,ReplyIcon,REPLY_SYMBOL}=this.__closure;const found=holder?spineOf(objc,holder):undefined;if(!found)return;const{preview:preview,spine:spine}=found;const drawn=objc.invoke(preview,'viewWithTag:',[REPLY_BUBBLE_TAG]);const kept=keep&&!bubble&&Boolean(drawn&&!objc.invoke(drawn,'isHidden',[]));const bubbled=active&&!quoted&&(Boolean(bubble)||kept);const showIcon=active&&!quoted&&!bubbled;objc.invoke(spine,'setAlpha:',[active&&!bubbled?0:1]);if(!kept)paintReplyBubble(objc,preview,bubbled?bubble:undefined);const icon=showIcon?replyIconIn(objc,preview):objc.invoke(preview,'viewWithTag:',[REPLY_ICON_TAG]);if(!icon)return;if(showIcon){const frame=readBox(objc.invoke(spine,'frame',[]));objc.invoke(icon,'setFrame:',[cgRect(objc,{x:frame.x+frame.width-ReplyIcon.size-ReplyIcon.gap,y:frame.y+REPLY_SYMBOL.top,width:ReplyIcon.size,height:ReplyIcon.size})]);}objc.invoke(icon,'setHidden:',[!showIcon]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintSpine = function() {
    var _e = [
        new global.Error(),
        -10,
        -27
    ];
    var paintSpine = function paintSpine(objc, holder, active, quoted, bubble, keep) {
        var found = holder ? spineOf(objc, holder) : undefined;
        if (!found) return;
        var preview = found.preview, spine = found.spine;
        var drawn = objc.invoke(preview, 'viewWithTag:', [
            REPLY_BUBBLE_TAG
        ]);
        var kept = keep && !bubble && Boolean(drawn && !objc.invoke(drawn, 'isHidden', []));
        var bubbled = active && !quoted && (Boolean(bubble) || kept);
        var showIcon = active && !quoted && !bubbled;
        objc.invoke(spine, 'setAlpha:', [
            active && !bubbled ? 0 : 1
        ]);
        if (!kept) paintReplyBubble(objc, preview, bubbled ? bubble : undefined);
        var icon = showIcon ? replyIconIn(objc, preview) : objc.invoke(preview, 'viewWithTag:', [
            REPLY_ICON_TAG
        ]);
        if (!icon) return;
        if (showIcon) {
            var frame = readBox(objc.invoke(spine, 'frame', []));
            objc.invoke(icon, 'setFrame:', [
                cgRect(objc, {
                    // The spine's right edge is where the preview's avatar starts.
                    x: frame.x + frame.width - ReplyIcon.size - ReplyIcon.gap,
                    y: frame.y + REPLY_SYMBOL.top,
                    width: ReplyIcon.size,
                    height: ReplyIcon.size
                })
            ]);
        }
        objc.invoke(icon, 'setHidden:', [
            !showIcon
        ]);
    };
    paintSpine.__closure = {
        spineOf,
        REPLY_BUBBLE_TAG,
        paintReplyBubble,
        replyIconIn,
        REPLY_ICON_TAG,
        readBox,
        cgRect,
        ReplyIcon,
        REPLY_SYMBOL
    };
    paintSpine.__workletHash = 15944207157561;
    paintSpine.__initData = _worklet_15944207157561_init_data;
    paintSpine.__stackDetails = _e;
    return paintSpine;
}();
var _worklet_9606436808948_init_data = {
    code: "(function quoteIn_uiCellTs16(objc,fill){const{QUOTE_TAG}=this.__closure;const existing=objc.invoke(fill,'viewWithTag:',[QUOTE_TAG]);if(existing)return existing;const UIView=objc.getClass('UIView');const quote=objc.call(UIView,'new');if(!quote)return null;objc.invoke(quote,'setTag:',[QUOTE_TAG]);objc.invoke(quote,'setUserInteractionEnabled:',[false]);objc.invoke(quote,'setClipsToBounds:',[true]);objc.invoke(fill,'addSubview:',[quote]);return quote;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var quoteIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var quoteIn = function quoteIn(objc, fill) {
        var existing = objc.invoke(fill, 'viewWithTag:', [
            QUOTE_TAG
        ]);
        if (existing) return existing;
        var UIView = objc.getClass('UIView');
        var quote = objc.call(UIView, 'new');
        if (!quote) return null;
        objc.invoke(quote, 'setTag:', [
            QUOTE_TAG
        ]);
        objc.invoke(quote, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(quote, 'setClipsToBounds:', [
            true
        ]);
        objc.invoke(fill, 'addSubview:', [
            quote
        ]);
        return quote;
    };
    quoteIn.__closure = {
        QUOTE_TAG
    };
    quoteIn.__workletHash = 9606436808948;
    quoteIn.__initData = _worklet_9606436808948_init_data;
    quoteIn.__stackDetails = _e;
    return quoteIn;
}();
var _worklet_6698326544974_init_data = {
    code: "(function previewLabelIn_uiCellTs17(objc,holder){const{subviewsOf}=this.__closure;let level=[holder];for(let depth=0;depth<5&&level.length;depth++){const next=[];for(const view of level){var _objc$className;if(((_objc$className=objc.className(view))!==null&&_objc$className!==void 0?_objc$className:'').includes('YYLabel'))return view;next.push(...subviewsOf(objc,view));}level=next;}return undefined;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var previewLabelIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var previewLabelIn = function previewLabelIn(objc, holder) {
        var level = [
            holder
        ];
        for(var depth = 0; depth < 5 && level.length; depth++){
            var next = [];
            for (var view of level){
                if ((objc.className(view) ?? '').includes('YYLabel')) return view;
                next.push(...subviewsOf$3(objc, view));
            }
            level = next;
        }
        return undefined;
    };
    previewLabelIn.__closure = {
        subviewsOf: subviewsOf$3
    };
    previewLabelIn.__workletHash = 6698326544974;
    previewLabelIn.__initData = _worklet_6698326544974_init_data;
    previewLabelIn.__stackDetails = _e;
    return previewLabelIn;
}();
var _worklet_13810470668898_init_data = {
    code: "(function truncatedLayout_uiCellTs18(objc,layout,width,replacement){const{ellipsisLike,readSize,TRUNCATE_END}=this.__closure;var _objc$className;const container=objc.invoke(layout,'container',[]);const text=replacement!==null&&replacement!==void 0?replacement:objc.invoke(layout,'text',[]);const resized=objc.invoke(container,'copy',[]);const token=ellipsisLike(objc,text);const LayoutClass=objc.getClass((_objc$className=objc.className(layout))!==null&&_objc$className!==void 0?_objc$className:'YYTextLayout');objc.invoke(resized,'setSize:',[objc.struct('CGSize',{width:width,height:readSize(objc.invoke(container,'size',[])).height})]);objc.invoke(resized,'setTruncationType:',[TRUNCATE_END]);objc.invoke(resized,'setMaximumNumberOfRows:',[Number(objc.invoke(layout,'rowCount',[]))||1]);if(token)objc.invoke(resized,'setTruncationToken:',[token]);return objc.call(LayoutClass,'layoutWithContainer:text:',resized,text);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var truncatedLayout = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var truncatedLayout = function truncatedLayout(objc, layout, width, replacement) {
        var container = objc.invoke(layout, 'container', []);
        var text = replacement ?? objc.invoke(layout, 'text', []);
        var resized = objc.invoke(container, 'copy', []);
        var token = ellipsisLike(objc, text);
        var LayoutClass = objc.getClass(objc.className(layout) ?? 'YYTextLayout');
        objc.invoke(resized, 'setSize:', [
            objc.struct('CGSize', {
                width,
                height: readSize(objc.invoke(container, 'size', [])).height
            })
        ]);
        objc.invoke(resized, 'setTruncationType:', [
            TRUNCATE_END
        ]);
        objc.invoke(resized, 'setMaximumNumberOfRows:', [
            Number(objc.invoke(layout, 'rowCount', [])) || 1
        ]);
        if (token) objc.invoke(resized, 'setTruncationToken:', [
            token
        ]);
        return objc.call(LayoutClass, 'layoutWithContainer:text:', resized, text);
    };
    truncatedLayout.__closure = {
        ellipsisLike,
        readSize,
        TRUNCATE_END
    };
    truncatedLayout.__workletHash = 13810470668898;
    truncatedLayout.__initData = _worklet_13810470668898_init_data;
    truncatedLayout.__stackDetails = _e;
    return truncatedLayout;
}();
var _worklet_8366833434690_init_data = {
    code: "(function readRange_uiCellTs19(raw){var _boxed$value,_value$location,_value$length;const boxed=raw;const value=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed;return{location:Number((_value$location=value===null||value===void 0?void 0:value.location)!==null&&_value$location!==void 0?_value$location:0),length:Number((_value$length=value===null||value===void 0?void 0:value.length)!==null&&_value$length!==void 0?_value$length:0)};})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var readRange = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var readRange = function readRange(raw) {
        var boxed = raw;
        var value = boxed?.value ?? boxed;
        return {
            location: Number(value?.location ?? 0),
            length: Number(value?.length ?? 0)
        };
    };
    readRange.__closure = {};
    readRange.__workletHash = 8366833434690;
    readRange.__initData = _worklet_8366833434690_init_data;
    readRange.__stackDetails = _e;
    return readRange;
}();
var _worklet_12982499472273_init_data = {
    code: "(function cutBeforeIsolate_uiCellTs20(objc,layout,fitted,width){const{readRange,isolateStartAround,ellipsisLike,truncatedLayout}=this.__closure;var _truncatedLayout;const text=objc.invoke(layout,'text',[]);const string=objc.call(text,'string');const plain=typeof string==='string'?string:'';const visible=readRange(objc.invoke(fitted,'visibleRange',[]));const end=visible.location+visible.length;const start=end<plain.length?isolateStartAround(plain,end):undefined;const token=start===undefined?null:ellipsisLike(objc,text);if(start===undefined||!token)return fitted;const kept=objc.invoke(text,'attributedSubstringFromRange:',[objc.struct('NSRange',{location:0,length:start})]);const trimmed=kept?objc.invoke(kept,'mutableCopy',[]):null;if(!trimmed)return fitted;objc.invoke(trimmed,'appendAttributedString:',[token]);return(_truncatedLayout=truncatedLayout(objc,layout,width,trimmed))!==null&&_truncatedLayout!==void 0?_truncatedLayout:fitted;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var cutBeforeIsolate = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var cutBeforeIsolate = function cutBeforeIsolate(objc, layout, fitted, width) {
        var text = objc.invoke(layout, 'text', []);
        var string = objc.call(text, 'string');
        var plain = typeof string === 'string' ? string : '';
        var visible = readRange(objc.invoke(fitted, 'visibleRange', []));
        var end = visible.location + visible.length;
        var start = end < plain.length ? isolateStartAround(plain, end) : undefined;
        var token = start === undefined ? null : ellipsisLike(objc, text);
        if (start === undefined || !token) return fitted;
        var kept = objc.invoke(text, 'attributedSubstringFromRange:', [
            objc.struct('NSRange', {
                location: 0,
                length: start
            })
        ]);
        var trimmed = kept ? objc.invoke(kept, 'mutableCopy', []) : null;
        if (!trimmed) return fitted;
        objc.invoke(trimmed, 'appendAttributedString:', [
            token
        ]);
        return truncatedLayout(objc, layout, width, trimmed) ?? fitted;
    };
    cutBeforeIsolate.__closure = {
        readRange,
        isolateStartAround,
        ellipsisLike,
        truncatedLayout
    };
    cutBeforeIsolate.__workletHash = 12982499472273;
    cutBeforeIsolate.__initData = _worklet_12982499472273_init_data;
    cutBeforeIsolate.__stackDetails = _e;
    return cutBeforeIsolate;
}();
var _worklet_4700429451088_init_data = {
    code: "(function fittedLayout_uiCellTs21(objc,layout,width){const{readSize,WIDTH_SLACK,truncatedLayout,MAX_REFITS,cutBeforeIsolate}=this.__closure;const container=objc.invoke(layout,'container',[]);const laidOut=readSize(objc.invoke(container,'size',[])).width;if(width<=0||laidOut<=width+WIDTH_SLACK)return null;let fitted=truncatedLayout(objc,layout,width);let room=width;for(let tries=0;fitted&&tries<MAX_REFITS;tries++){const cut=objc.invoke(fitted,'truncatedLine',[]);const overshoot=cut?Number(objc.invoke(cut,'right',[]))-width:0;if(overshoot<=0)break;room-=Math.ceil(overshoot);fitted=truncatedLayout(objc,layout,room);}return fitted?cutBeforeIsolate(objc,layout,fitted,width):null;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var fittedLayout = function() {
    var _e = [
        new global.Error(),
        -6,
        -27
    ];
    var fittedLayout = function fittedLayout(objc, layout, width) {
        var container = objc.invoke(layout, 'container', []);
        var laidOut = readSize(objc.invoke(container, 'size', [])).width;
        if (width <= 0 || laidOut <= width + WIDTH_SLACK) return null;
        var fitted = truncatedLayout(objc, layout, width);
        var room = width;
        for(var tries = 0; fitted && tries < MAX_REFITS; tries++){
            var cut = objc.invoke(fitted, 'truncatedLine', []);
            var overshoot = cut ? Number(objc.invoke(cut, 'right', [])) - width : 0;
            if (overshoot <= 0) break;
            room -= Math.ceil(overshoot);
            fitted = truncatedLayout(objc, layout, room);
        }
        return fitted ? cutBeforeIsolate(objc, layout, fitted, width) : null;
    };
    fittedLayout.__closure = {
        readSize,
        WIDTH_SLACK,
        truncatedLayout,
        MAX_REFITS,
        cutBeforeIsolate
    };
    fittedLayout.__workletHash = 4700429451088;
    fittedLayout.__initData = _worklet_4700429451088_init_data;
    fittedLayout.__stackDetails = _e;
    return fittedLayout;
}();
var _worklet_12844385250699_init_data = {
    code: "(function previewWidths_uiCellTs22(){const{PREVIEW_WIDTHS_KEY}=this.__closure;const holder=globalThis;holder[PREVIEW_WIDTHS_KEY]??=new Map();return holder[PREVIEW_WIDTHS_KEY];})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var previewWidths = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var previewWidths = function previewWidths() {
        var holder = globalThis;
        holder[PREVIEW_WIDTHS_KEY] ??= new Map();
        return holder[PREVIEW_WIDTHS_KEY];
    };
    previewWidths.__closure = {
        PREVIEW_WIDTHS_KEY
    };
    previewWidths.__workletHash = 12844385250699;
    previewWidths.__initData = _worklet_12844385250699_init_data;
    previewWidths.__stackDetails = _e;
    return previewWidths;
}();
var _worklet_9338783123882_init_data = {
    code: "(function labelKey_uiCellTs23(objc,label){return String(objc.call(label,'hash'));})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var labelKey = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var labelKey = function labelKey(objc, label) {
        return String(objc.call(label, 'hash'));
    };
    labelKey.__closure = {};
    labelKey.__workletHash = 9338783123882;
    labelKey.__initData = _worklet_9338783123882_init_data;
    labelKey.__stackDetails = _e;
    return labelKey;
}();
var _worklet_4984163561809_init_data = {
    code: "(function fitPreviewText_uiCellTs24(objc,holder,clip){const{previewLabelIn,previewWidths,labelKey,readBox,cgRect,fittedLayout}=this.__closure;const label=previewLabelIn(objc,holder);if(!label)return;if(!clip){previewWidths().delete(labelKey(objc,label));return;}const parent=objc.invoke(label,'superview',[]);const frame=readBox(objc.invoke(label,'frame',[]));const origin=readBox(objc.invoke(parent,'convertRect:toView:',[cgRect(objc,frame),holder]));const width=Math.floor(clip.x+clip.width-origin.x);const layout=objc.invoke(label,'textLayout',[]);previewWidths().set(labelKey(objc,label),width);const fitted=layout?fittedLayout(objc,layout,width):null;if(fitted)objc.invoke(label,'setTextLayout:',[fitted]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var fitPreviewText = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var fitPreviewText = function fitPreviewText(objc, holder, clip) {
        var label = previewLabelIn(objc, holder);
        if (!label) return;
        if (!clip) {
            previewWidths().delete(labelKey(objc, label));
            return;
        }
        var parent = objc.invoke(label, 'superview', []);
        var frame = readBox(objc.invoke(label, 'frame', []));
        var origin = readBox(objc.invoke(parent, 'convertRect:toView:', [
            cgRect(objc, frame),
            holder
        ]));
        var width = Math.floor(clip.x + clip.width - origin.x);
        var layout = objc.invoke(label, 'textLayout', []);
        previewWidths().set(labelKey(objc, label), width);
        var fitted = layout ? fittedLayout(objc, layout, width) : null;
        if (fitted) objc.invoke(label, 'setTextLayout:', [
            fitted
        ]);
    };
    fitPreviewText.__closure = {
        previewLabelIn,
        previewWidths,
        labelKey,
        readBox,
        cgRect,
        fittedLayout
    };
    fitPreviewText.__workletHash = 4984163561809;
    fitPreviewText.__initData = _worklet_4984163561809_init_data;
    fitPreviewText.__stackDetails = _e;
    return fitPreviewText;
}();
/**
 * @description Lays a quoted reply's preview out at its quote box's width as Discord sets it, so the text wraps and ends with an ellipsis inside the box instead of running past it.
 * @param objc The UI scope's Objective-C bridge.
 */ var _worklet_10047172895585_init_data = {
    code: "(function installPreviewFit_uiCellTs25(objc){const{previewWidths,PREVIEW_LABEL_CLASS,labelKey,fittedLayout}=this.__closure;const widths=previewWidths();const labelClass=objc.getClass(PREVIEW_LABEL_CLASS)?PREVIEW_LABEL_CLASS:'YYLabel';widths.clear();if(!objc.getClass(labelClass))return;objc.hook(labelClass,'setTextLayout:',{before:function(context){if(!widths.size)return;const width=widths.get(labelKey(objc,context.self));const layout=context.args[0];const fitted=width!==undefined&&layout?fittedLayout(objc,layout,width):null;if(fitted)context.replaceObjectArgument(0,fitted);}});})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var installPreviewFit = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var installPreviewFit = function installPreviewFit(objc) {
        var widths = previewWidths();
        var labelClass = objc.getClass(PREVIEW_LABEL_CLASS) ? PREVIEW_LABEL_CLASS : 'YYLabel';
        widths.clear();
        if (!objc.getClass(labelClass)) return;
        objc.hook(labelClass, 'setTextLayout:', {
            before: (context)=>{
                if (!widths.size) return;
                var width = widths.get(labelKey(objc, context.self));
                var layout = context.args[0];
                var fitted = width !== undefined && layout ? fittedLayout(objc, layout, width) : null;
                if (fitted) context.replaceObjectArgument(0, fitted);
            }
        });
    };
    installPreviewFit.__closure = {
        previewWidths,
        PREVIEW_LABEL_CLASS,
        labelKey,
        fittedLayout
    };
    installPreviewFit.__workletHash = 10047172895585;
    installPreviewFit.__initData = _worklet_10047172895585_init_data;
    installPreviewFit.__stackDetails = _e;
    return installPreviewFit;
}();
// The quote box sits in the bubble's fill, whose mask clips it to the bubble; the preview is clipped to the box.
var _worklet_16907870731362_init_data = {
    code: "(function paintQuote_uiCellTs26(objc,cell,fill,quote,active,bubble,keep=false){const{paintSpine,QUOTE_TAG,fitPreviewText,fitAttributedPreview,quoteIn,cgRect,uiColor}=this.__closure;const holder=objc.getIvar(cell,'_headerView');const layer=holder?objc.invoke(holder,'layer',[]):null;paintSpine(objc,holder,active,Boolean(quote),bubble,keep);if(!quote){const existing=fill&&objc.invoke(fill,'viewWithTag:',[QUOTE_TAG]);if(existing)objc.invoke(existing,'setHidden:',[true]);if(layer&&objc.invoke(layer,'mask',[]))objc.invoke(layer,'setMask:',[null]);if(holder){fitPreviewText(objc,holder,undefined);fitAttributedPreview(objc,holder,undefined);}return;}const view=fill?quoteIn(objc,fill):null;if(view){objc.invoke(view,'setFrame:',[cgRect(objc,quote.box)]);objc.invoke(view,'setBackgroundColor:',[uiColor(objc,quote.color)]);objc.invoke(objc.invoke(view,'layer',[]),'setCornerRadius:',[quote.radius]);objc.invoke(view,'setHidden:',[false]);}if(!layer)return;let mask=objc.invoke(layer,'mask',[]);if(!mask){mask=objc.call(objc.getClass('CALayer'),'new');objc.invoke(mask,'setBackgroundColor:',[objc.invoke(objc.call(objc.getClass('UIColor'),'blackColor'),'CGColor',[])]);objc.invoke(layer,'setMask:',[mask]);}objc.invoke(mask,'setFrame:',[cgRect(objc,quote.clip)]);fitPreviewText(objc,holder,quote.clip);fitAttributedPreview(objc,holder,quote.clip);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintQuote = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var paintQuote = function paintQuote(objc, cell, fill, quote, active, bubble) {
        var keep = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : false;
        var holder = objc.getIvar(cell, '_headerView');
        var layer = holder ? objc.invoke(holder, 'layer', []) : null;
        paintSpine(objc, holder, active, Boolean(quote), bubble, keep);
        if (!quote) {
            var existing = fill && objc.invoke(fill, 'viewWithTag:', [
                QUOTE_TAG
            ]);
            if (existing) objc.invoke(existing, 'setHidden:', [
                true
            ]);
            if (layer && objc.invoke(layer, 'mask', [])) objc.invoke(layer, 'setMask:', [
                null
            ]);
            if (holder) {
                fitPreviewText(objc, holder, undefined);
                fitAttributedPreview(objc, holder, undefined);
            }
            return;
        }
        var view = fill ? quoteIn(objc, fill) : null;
        if (view) {
            objc.invoke(view, 'setFrame:', [
                cgRect(objc, quote.box)
            ]);
            objc.invoke(view, 'setBackgroundColor:', [
                uiColor(objc, quote.color)
            ]);
            objc.invoke(objc.invoke(view, 'layer', []), 'setCornerRadius:', [
                quote.radius
            ]);
            objc.invoke(view, 'setHidden:', [
                false
            ]);
        }
        if (!layer) return;
        var mask = objc.invoke(layer, 'mask', []);
        if (!mask) {
            mask = objc.call(objc.getClass('CALayer'), 'new');
            objc.invoke(mask, 'setBackgroundColor:', [
                objc.invoke(objc.call(objc.getClass('UIColor'), 'blackColor'), 'CGColor', [])
            ]);
            objc.invoke(layer, 'setMask:', [
                mask
            ]);
        }
        objc.invoke(mask, 'setFrame:', [
            cgRect(objc, quote.clip)
        ]);
        fitPreviewText(objc, holder, quote.clip);
        fitAttributedPreview(objc, holder, quote.clip);
    };
    paintQuote.__closure = {
        paintSpine,
        QUOTE_TAG,
        fitPreviewText,
        fitAttributedPreview,
        quoteIn,
        cgRect,
        uiColor
    };
    paintQuote.__workletHash = 16907870731362;
    paintQuote.__initData = _worklet_16907870731362_init_data;
    paintQuote.__stackDetails = _e;
    return paintQuote;
}();
var _worklet_7781826991252_init_data = {
    code: "(function capture_uiCellTs27(objc,cell){const{readBox,cgRect}=this.__closure;const avatar=objc.getIvar(cell,'_avatarView');const layer=avatar?objc.invoke(avatar,'layer',[]):null;const contents=layer?objc.invoke(layer,'contents',[]):null;if(!avatar||!layer||!contents)return;const decorationView=objc.getIvar(cell,'_decorationView');const image=decorationView&&!objc.invoke(decorationView,'isHidden',[])?objc.invoke(decorationView,'image',[]):null;const own=readBox(objc.invoke(avatar,'frame',[]));const around=image?readBox(objc.invoke(decorationView,'frame',[])):own;const inCell=readBox(objc.invoke(avatar,'convertRect:toView:',[cgRect(objc,{x:0,y:0,width:own.width,height:own.height}),cell]));return{contents:contents,radius:Number(objc.invoke(layer,'cornerRadius',[]))||0,avatar:{x:inCell.x,y:0,width:own.width,height:own.height},decoration:image?{image:image,frame:{x:around.x-own.x,y:around.y-own.y,width:around.width,height:around.height}}:null};})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var capture = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var capture = function capture(objc, cell) {
        var avatar = objc.getIvar(cell, '_avatarView');
        var layer = avatar ? objc.invoke(avatar, 'layer', []) : null;
        var contents = layer ? objc.invoke(layer, 'contents', []) : null;
        if (!avatar || !layer || !contents) return;
        var decorationView = objc.getIvar(cell, '_decorationView');
        var image = decorationView && !objc.invoke(decorationView, 'isHidden', []) ? objc.invoke(decorationView, 'image', []) : null;
        var own = readBox(objc.invoke(avatar, 'frame', []));
        var around = image ? readBox(objc.invoke(decorationView, 'frame', [])) : own;
        // The holder's move shifts the conversion down, never across, so only the avatar's left edge and size are kept.
        var inCell = readBox(objc.invoke(avatar, 'convertRect:toView:', [
            cgRect(objc, {
                x: 0,
                y: 0,
                width: own.width,
                height: own.height
            }),
            cell
        ]));
        return {
            contents,
            radius: Number(objc.invoke(layer, 'cornerRadius', [])) || 0,
            avatar: {
                x: inCell.x,
                y: 0,
                width: own.width,
                height: own.height
            },
            decoration: image ? {
                image,
                frame: {
                    x: around.x - own.x,
                    y: around.y - own.y,
                    width: around.width,
                    height: around.height
                }
            } : null
        };
    };
    capture.__closure = {
        readBox,
        cgRect
    };
    capture.__workletHash = 7781826991252;
    capture.__initData = _worklet_7781826991252_init_data;
    capture.__stackDetails = _e;
    return capture;
}();
var _worklet_14545180263182_init_data = {
    code: "(function pictureView_uiCellTs28(objc,cell){const{AVATAR_TAG,PICTURE_TAG,DECORATION_TAG}=this.__closure;var _objc$getClass;const existing=objc.invoke(cell,'viewWithTag:',[AVATAR_TAG]);if(existing)return existing;const UIView=objc.getClass('UIView');const ImageView=(_objc$getClass=objc.getClass('SDAnimatedImageView'))!==null&&_objc$getClass!==void 0?_objc$getClass:objc.getClass('UIImageView');const holder=objc.call(UIView,'new');const picture=objc.call(UIView,'new');const decoration=ImageView?objc.call(ImageView,'new'):null;if(!holder||!picture)return null;objc.invoke(holder,'setTag:',[AVATAR_TAG]);objc.invoke(holder,'setUserInteractionEnabled:',[false]);objc.invoke(picture,'setTag:',[PICTURE_TAG]);objc.invoke(objc.invoke(picture,'layer',[]),'setMasksToBounds:',[true]);objc.invoke(holder,'addSubview:',[picture]);if(decoration){objc.invoke(decoration,'setTag:',[DECORATION_TAG]);objc.invoke(holder,'addSubview:',[decoration]);}objc.invoke(cell,'addSubview:',[holder]);return holder;})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var pictureView = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var pictureView = function pictureView(objc, cell) {
        var existing = objc.invoke(cell, 'viewWithTag:', [
            AVATAR_TAG
        ]);
        if (existing) return existing;
        var UIView = objc.getClass('UIView');
        // An animated image view keeps an animated decoration moving.
        var ImageView = objc.getClass('SDAnimatedImageView') ?? objc.getClass('UIImageView');
        var holder = objc.call(UIView, 'new');
        var picture = objc.call(UIView, 'new');
        var decoration = ImageView ? objc.call(ImageView, 'new') : null;
        if (!holder || !picture) return null;
        objc.invoke(holder, 'setTag:', [
            AVATAR_TAG
        ]);
        objc.invoke(holder, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(picture, 'setTag:', [
            PICTURE_TAG
        ]);
        objc.invoke(objc.invoke(picture, 'layer', []), 'setMasksToBounds:', [
            true
        ]);
        objc.invoke(holder, 'addSubview:', [
            picture
        ]);
        if (decoration) {
            objc.invoke(decoration, 'setTag:', [
                DECORATION_TAG
            ]);
            objc.invoke(holder, 'addSubview:', [
                decoration
            ]);
        }
        objc.invoke(cell, 'addSubview:', [
            holder
        ]);
        return holder;
    };
    pictureView.__closure = {
        AVATAR_TAG,
        PICTURE_TAG,
        DECORATION_TAG
    };
    pictureView.__workletHash = 14545180263182;
    pictureView.__initData = _worklet_14545180263182_init_data;
    pictureView.__stackDetails = _e;
    return pictureView;
}();
var _worklet_410985538368_init_data = {
    code: "(function showPicture_uiCellTs29(objc,cell,picture,bubble){const{pictureView,PICTURE_TAG,DECORATION_TAG,lastAvatarFrame,placeFollowingSwipe,cgRect}=this.__closure;const holder=pictureView(objc,cell);const view=holder&&objc.invoke(holder,'viewWithTag:',[PICTURE_TAG]);const decoration=holder&&objc.invoke(holder,'viewWithTag:',[DECORATION_TAG]);if(!holder||!view)return;const frame=lastAvatarFrame(bubble,picture.avatar);const layer=objc.invoke(view,'layer',[]);placeFollowingSwipe(objc,holder,cgRect(objc,frame));objc.invoke(view,'setFrame:',[cgRect(objc,{x:0,y:0,width:frame.width,height:frame.height})]);objc.invoke(layer,'setContents:',[picture.contents]);objc.invoke(layer,'setCornerRadius:',[picture.radius]);if(decoration){if(picture.decoration){objc.invoke(decoration,'setImage:',[picture.decoration.image]);objc.invoke(decoration,'setFrame:',[cgRect(objc,picture.decoration.frame)]);}objc.invoke(decoration,'setHidden:',[!picture.decoration]);}objc.invoke(holder,'setHidden:',[false]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var showPicture = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var showPicture = function showPicture(objc, cell, picture, bubble) {
        var holder = pictureView(objc, cell);
        var view = holder && objc.invoke(holder, 'viewWithTag:', [
            PICTURE_TAG
        ]);
        var decoration = holder && objc.invoke(holder, 'viewWithTag:', [
            DECORATION_TAG
        ]);
        if (!holder || !view) return;
        var frame = lastAvatarFrame(bubble, picture.avatar);
        var layer = objc.invoke(view, 'layer', []);
        placeFollowingSwipe(objc, holder, cgRect(objc, frame));
        objc.invoke(view, 'setFrame:', [
            cgRect(objc, {
                x: 0,
                y: 0,
                width: frame.width,
                height: frame.height
            })
        ]);
        objc.invoke(layer, 'setContents:', [
            picture.contents
        ]);
        objc.invoke(layer, 'setCornerRadius:', [
            picture.radius
        ]);
        if (decoration) {
            if (picture.decoration) {
                objc.invoke(decoration, 'setImage:', [
                    picture.decoration.image
                ]);
                objc.invoke(decoration, 'setFrame:', [
                    cgRect(objc, picture.decoration.frame)
                ]);
            }
            objc.invoke(decoration, 'setHidden:', [
                !picture.decoration
            ]);
        }
        objc.invoke(holder, 'setHidden:', [
            false
        ]);
    };
    showPicture.__closure = {
        pictureView,
        PICTURE_TAG,
        DECORATION_TAG,
        lastAvatarFrame,
        placeFollowingSwipe,
        cgRect
    };
    showPicture.__workletHash = 410985538368;
    showPicture.__initData = _worklet_410985538368_init_data;
    showPicture.__stackDetails = _e;
    return showPicture;
}();
var _worklet_5390243849046_init_data = {
    code: "(function hidePicture_uiCellTs30(objc,cell){const{AVATAR_TAG}=this.__closure;const holder=objc.invoke(cell,'viewWithTag:',[AVATAR_TAG]);if(holder)objc.invoke(holder,'setHidden:',[true]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var hidePicture = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var hidePicture = function hidePicture(objc, cell) {
        var holder = objc.invoke(cell, 'viewWithTag:', [
            AVATAR_TAG
        ]);
        if (holder) objc.invoke(holder, 'setHidden:', [
            true
        ]);
    };
    hidePicture.__closure = {
        AVATAR_TAG
    };
    hidePicture.__workletHash = 5390243849046;
    hidePicture.__initData = _worklet_5390243849046_init_data;
    hidePicture.__stackDetails = _e;
    return hidePicture;
}();
/**
 * @description Moves a cell's content sideways by moving its content view's bounds, like `moveView` moves the name: the
 * content's frames stay where Discord put them, so measuring stays right, and swipe to reply, which moves the content
 * view's position, still works.
 */ var _worklet_15180211704209_init_data = {
    code: "(function shiftContent_uiCellTs31(objc,cell,shift){const{readBox,cgRect}=this.__closure;const content=objc.invoke(cell,'contentView',[]);if(!content)return;const bounds=readBox(objc.invoke(content,'bounds',[]));const x=shift?-shift:0;if(Math.abs(bounds.x-x)<0.5)return;objc.invoke(content,'setBounds:',[cgRect(objc,{x:x,y:bounds.y,width:bounds.width,height:bounds.height})]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var shiftContent = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var shiftContent = function shiftContent(objc, cell, shift) {
        var content = objc.invoke(cell, 'contentView', []);
        if (!content) return;
        var bounds = readBox(objc.invoke(content, 'bounds', []));
        var x = shift ? -shift : 0;
        if (Math.abs(bounds.x - x) < 0.5) return;
        objc.invoke(content, 'setBounds:', [
            cgRect(objc, {
                x,
                y: bounds.y,
                width: bounds.width,
                height: bounds.height
            })
        ]);
    };
    shiftContent.__closure = {
        readBox,
        cgRect
    };
    shiftContent.__workletHash = 15180211704209;
    shiftContent.__initData = _worklet_15180211704209_init_data;
    shiftContent.__stackDetails = _e;
    return shiftContent;
}();
var _worklet_15553186659014_init_data = {
    code: "(function setAvatarShown_uiCellTs32(objc,cell,shown){const wrapper=objc.getIvar(cell,'_avatarWrapperView');if(wrapper)objc.invoke(wrapper,'setAlpha:',[shown?1:0]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var setAvatarShown = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var setAvatarShown = function setAvatarShown(objc, cell, shown) {
        var wrapper = objc.getIvar(cell, '_avatarWrapperView');
        if (wrapper) objc.invoke(wrapper, 'setAlpha:', [
            shown ? 1 : 0
        ]);
    };
    setAvatarShown.__closure = {};
    setAvatarShown.__workletHash = 15553186659014;
    setAvatarShown.__initData = _worklet_15553186659014_init_data;
    setAvatarShown.__stackDetails = _e;
    return setAvatarShown;
}();
/**
 * @description Hides or shows the avatar beside the user's own messages. It hides the wrapper as well as making it
 * transparent, since Discord resets the alpha when it lays the cell out again but not `hidden`. Only the wrapper, so
 * the picture and decoration the last-bubble avatar copies from stay as they are.
 */ var _worklet_13461104087274_init_data = {
    code: "(function setOwnAvatarHidden_uiCellTs33(objc,cell,hidden){const{OWN_AVATAR_HIDDEN_TAG}=this.__closure;const wrapper=objc.getIvar(cell,'_avatarWrapperView');if(!wrapper)return;const ours=Number(objc.invoke(wrapper,'tag',[]))===OWN_AVATAR_HIDDEN_TAG;if(hidden){objc.invoke(wrapper,'setAlpha:',[0]);objc.invoke(wrapper,'setHidden:',[true]);objc.invoke(wrapper,'setTag:',[OWN_AVATAR_HIDDEN_TAG]);}else if(ours){objc.invoke(wrapper,'setHidden:',[false]);objc.invoke(wrapper,'setTag:',[0]);}})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var setOwnAvatarHidden = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var setOwnAvatarHidden = function setOwnAvatarHidden(objc, cell, hidden) {
        var wrapper = objc.getIvar(cell, '_avatarWrapperView');
        if (!wrapper) return;
        // Discord hides the avatar on a group's later rows itself, so only an avatar this plugin hid is shown again.
        var ours = Number(objc.invoke(wrapper, 'tag', [])) === OWN_AVATAR_HIDDEN_TAG;
        if (hidden) {
            objc.invoke(wrapper, 'setAlpha:', [
                0
            ]);
            objc.invoke(wrapper, 'setHidden:', [
                true
            ]);
            objc.invoke(wrapper, 'setTag:', [
                OWN_AVATAR_HIDDEN_TAG
            ]);
        } else if (ours) {
            objc.invoke(wrapper, 'setHidden:', [
                false
            ]);
            objc.invoke(wrapper, 'setTag:', [
                0
            ]);
        }
    };
    setOwnAvatarHidden.__closure = {
        OWN_AVATAR_HIDDEN_TAG
    };
    setOwnAvatarHidden.__workletHash = 13461104087274;
    setOwnAvatarHidden.__initData = _worklet_13461104087274_init_data;
    setOwnAvatarHidden.__stackDetails = _e;
    return setOwnAvatarHidden;
}();
/**
 * @description Shows the user's own label in place of the name row: hides Discord's name, badges and time, and draws
 * "12:57 · You" right-aligned at the top of the bubble. Without a label, puts the name row back.
 */ var _worklet_11189524086566_init_data = {
    code: "(function paintOwnLabel_uiCellTs34(objc,cell,painted){const{OWN_LABEL_TAG,ALIGN_RIGHT,OWN_LABEL_FONT_SIZE,cgRect}=this.__closure;const label=painted.ownLabel;const header=objc.getIvar(cell,'_messageHeaderView');const time=objc.getIvar(cell,'_timestampLabel');const existing=objc.invoke(cell,'viewWithTag:',[OWN_LABEL_TAG]);if(!label){if(existing&&!objc.invoke(existing,'isHidden',[])){objc.invoke(existing,'setHidden:',[true]);if(header)objc.invoke(header,'setAlpha:',[1]);}return;}if(header)objc.invoke(header,'setAlpha:',[0]);if(time)objc.invoke(time,'setAlpha:',[0]);let view=existing;if(!view){view=objc.call(objc.getClass('UILabel'),'new');if(!view)return;const UIFont=objc.getClass('UIFont');const UIColor=objc.getClass('UIColor');objc.invoke(view,'setTag:',[OWN_LABEL_TAG]);objc.invoke(view,'setUserInteractionEnabled:',[false]);objc.invoke(view,'setTextAlignment:',[ALIGN_RIGHT]);objc.invoke(view,'setFont:',[objc.call(UIFont,'systemFontOfSize:',OWN_LABEL_FONT_SIZE)]);objc.invoke(view,'setTextColor:',[objc.call(UIColor,'secondaryLabelColor')]);objc.invoke(cell,'addSubview:',[view]);}objc.invoke(cell,'bringSubviewToFront:',[view]);objc.invoke(view,'setText:',[label.text]);objc.invoke(view,'setFrame:',[cgRect(objc,{x:painted.x+label.frame.x,y:painted.y+label.frame.y,width:label.frame.width,height:label.frame.height})]);objc.invoke(view,'setHidden:',[false]);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintOwnLabel = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var paintOwnLabel = function paintOwnLabel(objc, cell, painted) {
        var label = painted.ownLabel;
        var header = objc.getIvar(cell, '_messageHeaderView');
        var time = objc.getIvar(cell, '_timestampLabel');
        var existing = objc.invoke(cell, 'viewWithTag:', [
            OWN_LABEL_TAG$1
        ]);
        if (!label) {
            // Only a cell this label hid the name row of gets it back; other rows stay as Discord drew them.
            if (existing && !objc.invoke(existing, 'isHidden', [])) {
                objc.invoke(existing, 'setHidden:', [
                    true
                ]);
                if (header) objc.invoke(header, 'setAlpha:', [
                    1
                ]);
            }
            return;
        }
        // Discord's name, badges and time hide first, so they stay hidden even if the label can't be drawn.
        if (header) objc.invoke(header, 'setAlpha:', [
            0
        ]);
        if (time) objc.invoke(time, 'setAlpha:', [
            0
        ]);
        var view = existing;
        if (!view) {
            view = objc.call(objc.getClass('UILabel'), 'new');
            if (!view) return;
            var UIFont = objc.getClass('UIFont');
            var UIColor = objc.getClass('UIColor');
            objc.invoke(view, 'setTag:', [
                OWN_LABEL_TAG$1
            ]);
            objc.invoke(view, 'setUserInteractionEnabled:', [
                false
            ]);
            objc.invoke(view, 'setTextAlignment:', [
                ALIGN_RIGHT
            ]);
            objc.invoke(view, 'setFont:', [
                objc.call(UIFont, 'systemFontOfSize:', OWN_LABEL_FONT_SIZE)
            ]);
            objc.invoke(view, 'setTextColor:', [
                objc.call(UIColor, 'secondaryLabelColor')
            ]);
            objc.invoke(cell, 'addSubview:', [
                view
            ]);
        }
        // On the cell itself, above Discord's content, which can cover anything drawn in the bubble behind it.
        objc.invoke(cell, 'bringSubviewToFront:', [
            view
        ]);
        objc.invoke(view, 'setText:', [
            label.text
        ]);
        objc.invoke(view, 'setFrame:', [
            cgRect(objc, {
                x: painted.x + label.frame.x,
                y: painted.y + label.frame.y,
                width: label.frame.width,
                height: label.frame.height
            })
        ]);
        objc.invoke(view, 'setHidden:', [
            false
        ]);
    };
    paintOwnLabel.__closure = {
        OWN_LABEL_TAG: OWN_LABEL_TAG$1,
        ALIGN_RIGHT,
        OWN_LABEL_FONT_SIZE,
        cgRect
    };
    paintOwnLabel.__workletHash = 11189524086566;
    paintOwnLabel.__initData = _worklet_11189524086566_init_data;
    paintOwnLabel.__stackDetails = _e;
    return paintOwnLabel;
}();
var _worklet_5586351883184_init_data = {
    code: "(function unqueue_uiCellTs35(state,messageId){for(const[author,rows]of state.waiting){rows.delete(messageId);if(!rows.size)state.waiting.delete(author);}})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var unqueue = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var unqueue = function unqueue(state, messageId) {
        for (var ref of state.waiting){
            var _ref = _sliced_to_array(ref, 2), author = _ref[0], rows = _ref[1];
            rows.delete(messageId);
            if (!rows.size) state.waiting.delete(author);
        }
    };
    unqueue.__closure = {};
    unqueue.__workletHash = 5586351883184;
    unqueue.__initData = _worklet_5586351883184_init_data;
    unqueue.__stackDetails = _e;
    return unqueue;
}(); // Each first row keeps its own copy of the picture, so a new copy only draws the last rows waiting for it.
var _worklet_2703563153345_init_data = {
    code: "(function remember_uiCellTs36(objc,state,cache,author,picture){const{MAX_PICTURES,messageIdOf,showPicture}=this.__closure;state.pictures.delete(author);state.pictures.set(author,picture);if(state.pictures.size>MAX_PICTURES){state.pictures.delete(state.pictures.keys().next().value);}const rows=state.waiting.get(author);state.waiting.delete(author);for(const[messageId,cell]of rows!==null&&rows!==void 0?rows:[]){var _painted$paint;const painted=cache.get(messageId);if(painted!==null&&painted!==void 0&&(_painted$paint=painted.paint)!==null&&_painted$paint!==void 0&&(_painted$paint=_painted$paint.picture)!==null&&_painted$paint!==void 0&&_painted$paint.end&&messageIdOf(objc,cell)===messageId){showPicture(objc,cell,picture,painted);}}})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var remember$1 = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var remember = function remember(objc, state, cache, author, picture) {
        state.pictures.delete(author);
        state.pictures.set(author, picture);
        if (state.pictures.size > MAX_PICTURES) {
            state.pictures.delete(state.pictures.keys().next().value);
        }
        var rows = state.waiting.get(author);
        state.waiting.delete(author);
        for (var ref of rows ?? []){
            var _ref = _sliced_to_array(ref, 2), messageId = _ref[0], cell = _ref[1];
            var painted = cache.get(messageId);
            if (painted?.paint?.picture?.end && messageIdOf(objc, cell) === messageId) {
                showPicture(objc, cell, picture, painted);
            }
        }
    };
    remember.__closure = {
        MAX_PICTURES,
        messageIdOf,
        showPicture
    };
    remember.__workletHash = 2703563153345;
    remember.__initData = _worklet_2703563153345_init_data;
    remember.__stackDetails = _e;
    return remember;
}();
var _worklet_12260526364306_init_data = {
    code: "(function paintPicture_uiCellTs37(objc,state,cache,cell,painted,messageId){const{unqueue,setAvatarShown,hidePicture,capture,remember,showPicture}=this.__closure;var _painted$paint;const place=(_painted$paint=painted.paint)===null||_painted$paint===void 0?void 0:_painted$paint.picture;if(messageId)unqueue(state,messageId);setAvatarShown(objc,cell,!(place!==null&&place!==void 0&&place.start));if(!place)return hidePicture(objc,cell);if(place.start){const picture=capture(objc,cell);if(picture)remember(objc,state,cache,place.author,picture);}const picture=place.end?state.pictures.get(place.author):undefined;if(picture)return showPicture(objc,cell,picture,painted);hidePicture(objc,cell);if(place.end&&messageId){var _state$waiting$get;state.waiting.set(place.author,((_state$waiting$get=state.waiting.get(place.author))!==null&&_state$waiting$get!==void 0?_state$waiting$get:new Map()).set(messageId,cell));}})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintPicture = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var paintPicture = function paintPicture(objc, state, cache, cell, painted, messageId) {
        var place = painted.paint?.picture;
        if (messageId) unqueue(state, messageId);
        setAvatarShown(objc, cell, !place?.start);
        if (!place) return hidePicture(objc, cell);
        if (place.start) {
            var picture = capture(objc, cell);
            if (picture) remember$1(objc, state, cache, place.author, picture);
        }
        var picture1 = place.end ? state.pictures.get(place.author) : undefined;
        if (picture1) return showPicture(objc, cell, picture1, painted);
        hidePicture(objc, cell);
        if (place.end && messageId) {
            state.waiting.set(place.author, (state.waiting.get(place.author) ?? new Map()).set(messageId, cell));
        }
    };
    paintPicture.__closure = {
        unqueue,
        setAvatarShown,
        hidePicture,
        capture,
        remember: remember$1,
        showPicture
    };
    paintPicture.__workletHash = 12260526364306;
    paintPicture.__initData = _worklet_12260526364306_init_data;
    paintPicture.__stackDetails = _e;
    return paintPicture;
}();
/**
 * @description Applies everything a measured cell shows besides its bubble: the moved name, time, avatar and reply preview, the quote box and the avatar by the group's last bubble.
 * @param objc The Objective-C bridge.
 * @param state The avatar pictures seen and the rows waiting for them.
 * @param cache The drawn cells by message id.
 * @param cell The message cell.
 * @param fill The bubble's fill view, which holds the quote box.
 * @param painted The bubble's frame and what else the cell shows.
 * @param messageId The message the cell shows.
 */ var _worklet_1049988296932_init_data = {
    code: "(function paintCell_uiCellTs38(objc,state,cache,cell,fill,painted,messageId){const{moveViews,NO_MOVE,cgRect,fitNameRow,clipName,paintQuote,paintPicture,shiftContent,paintOwnLabel,setOwnAvatarHidden}=this.__closure;var _painted$contentShift;const paint=painted.paint;moveViews(objc,cell,paint!==null&&paint!==void 0?paint:{name:NO_MOVE,avatar:NO_MOVE,reply:NO_MOVE});const time=objc.getIvar(cell,'_timestampLabel');if(time&&paint!==null&&paint!==void 0&&paint.time)objc.invoke(time,'setFrame:',[cgRect(objc,paint.time)]);if(time)objc.invoke(time,'setAlpha:',[paint!==null&&paint!==void 0&&paint.hideTime?0:1]);fitNameRow(objc,cell,paint===null||paint===void 0?void 0:paint.nameRoom);clipName(objc,cell,paint===null||paint===void 0?void 0:paint.nameClip);paintQuote(objc,cell,fill,paint===null||paint===void 0?void 0:paint.quote,true,paint===null||paint===void 0?void 0:paint.replyBubble,!paint);paintPicture(objc,state,cache,cell,painted,messageId);shiftContent(objc,cell,(_painted$contentShift=painted.contentShift)!==null&&_painted$contentShift!==void 0?_painted$contentShift:0);paintOwnLabel(objc,cell,painted);setOwnAvatarHidden(objc,cell,Boolean(painted.hideAvatar));})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintCell = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var paintCell = function paintCell(objc, state, cache, cell, fill, painted, messageId) {
        var paint = painted.paint;
        moveViews(objc, cell, paint ?? {
            name: NO_MOVE,
            avatar: NO_MOVE,
            reply: NO_MOVE
        });
        var time = objc.getIvar(cell, '_timestampLabel');
        if (time && paint?.time) objc.invoke(time, 'setFrame:', [
            cgRect(objc, paint.time)
        ]);
        if (time) objc.invoke(time, 'setAlpha:', [
            paint?.hideTime ? 0 : 1
        ]);
        fitNameRow(objc, cell, paint?.nameRoom);
        clipName(objc, cell, paint?.nameClip);
        paintQuote(objc, cell, fill, paint?.quote, true, paint?.replyBubble, !paint);
        paintPicture(objc, state, cache, cell, painted, messageId);
        shiftContent(objc, cell, painted.contentShift ?? 0);
        paintOwnLabel(objc, cell, painted);
        setOwnAvatarHidden(objc, cell, Boolean(painted.hideAvatar));
    };
    paintCell.__closure = {
        moveViews,
        NO_MOVE,
        cgRect,
        fitNameRow,
        clipName,
        paintQuote,
        paintPicture,
        shiftContent,
        paintOwnLabel,
        setOwnAvatarHidden
    };
    paintCell.__workletHash = 1049988296932;
    paintCell.__initData = _worklet_1049988296932_init_data;
    paintCell.__stackDetails = _e;
    return paintCell;
}();
/**
 * @description Lays out a cell whose message was never measured the way most first rows end up, so it does not show Discord's layout until it is measured.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @param fallback The moves of a first row without a reply, and whether its avatar hides.
 */ var _worklet_6343750815468_init_data = {
    code: "(function paintUnmeasured_uiCellTs39(objc,cell,fallback){const{readBox,moveViews,setAvatarShown}=this.__closure;const header=objc.getIvar(cell,'_messageHeaderView');const holder=objc.getIvar(cell,'_headerView');if(!header||objc.invoke(header,'isHidden',[]))return;if(holder&&readBox(objc.invoke(holder,'frame',[])).height>0)return;moveViews(objc,cell,fallback);setAvatarShown(objc,cell,!fallback.hideStart);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var paintUnmeasured = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var paintUnmeasured = function paintUnmeasured(objc, cell, fallback) {
        var header = objc.getIvar(cell, '_messageHeaderView');
        var holder = objc.getIvar(cell, '_headerView');
        // Rows that continue a group hide their name; a reply's preview moves by its own measured height.
        if (!header || objc.invoke(header, 'isHidden', [])) return;
        if (holder && readBox(objc.invoke(holder, 'frame', [])).height > 0) return;
        moveViews(objc, cell, fallback);
        setAvatarShown(objc, cell, !fallback.hideStart);
    };
    paintUnmeasured.__closure = {
        readBox,
        moveViews,
        setAvatarShown
    };
    paintUnmeasured.__workletHash = 6343750815468;
    paintUnmeasured.__initData = _worklet_6343750815468_init_data;
    paintUnmeasured.__stackDetails = _e;
    return paintUnmeasured;
}();
/**
 * @description Gives a cell back Discord's own layout: views unmoved, the reply preview unclipped and Discord's avatar shown.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 */ var _worklet_2733592882626_init_data = {
    code: "(function resetCell_uiCellTs40(objc,cell){const{shiftContent,moveViews,NO_MOVE,clipName,restoreNameRow,paintQuote,setAvatarShown,setOwnAvatarHidden,OWN_LABEL_TAG,hidePicture}=this.__closure;shiftContent(objc,cell,0);const header=objc.getIvar(cell,'_messageHeaderView');if(header)objc.invoke(header,'setAlpha:',[1]);moveViews(objc,cell,{name:NO_MOVE,avatar:NO_MOVE,reply:NO_MOVE});clipName(objc,cell,undefined);restoreNameRow(objc,cell);const time=objc.getIvar(cell,'_timestampLabel');if(time)objc.invoke(time,'setAlpha:',[1]);paintQuote(objc,cell,null,undefined,false);setAvatarShown(objc,cell,true);setOwnAvatarHidden(objc,cell,false);const label=objc.invoke(cell,'viewWithTag:',[OWN_LABEL_TAG]);if(label)objc.invoke(label,'setHidden:',[true]);hidePicture(objc,cell);})",
    location: "src/native/ios/ui-cell.ts",
    version: "3.19.4"
};
var resetCell = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var resetCell = function resetCell(objc, cell) {
        shiftContent(objc, cell, 0);
        var header = objc.getIvar(cell, '_messageHeaderView');
        if (header) objc.invoke(header, 'setAlpha:', [
            1
        ]);
        moveViews(objc, cell, {
            name: NO_MOVE,
            avatar: NO_MOVE,
            reply: NO_MOVE
        });
        clipName(objc, cell, undefined);
        restoreNameRow(objc, cell);
        var time = objc.getIvar(cell, '_timestampLabel');
        if (time) objc.invoke(time, 'setAlpha:', [
            1
        ]);
        paintQuote(objc, cell, null, undefined, false);
        setAvatarShown(objc, cell, true);
        setOwnAvatarHidden(objc, cell, false);
        var label = objc.invoke(cell, 'viewWithTag:', [
            OWN_LABEL_TAG$1
        ]);
        if (label) objc.invoke(label, 'setHidden:', [
            true
        ]);
        hidePicture(objc, cell);
    };
    resetCell.__closure = {
        shiftContent,
        moveViews,
        NO_MOVE,
        clipName,
        restoreNameRow,
        paintQuote,
        setAvatarShown,
        setOwnAvatarHidden,
        OWN_LABEL_TAG: OWN_LABEL_TAG$1,
        hidePicture
    };
    resetCell.__workletHash = 2733592882626;
    resetCell.__initData = _worklet_2733592882626_init_data;
    resetCell.__stackDetails = _e;
    return resetCell;
}();var STANDALONE_HOST = 'DCDMessageView';
/**
 * @description Tells whether a message cell is drawn on its own, as in pinned messages and in-app notifications, rather than as a row of the chat.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @returns Whether the cell's parent is a standalone message view.
 */ var _worklet_2652141715232_init_data = {
    code: "(function isStandaloneCell_standaloneCellTs1(objc,cell){const{STANDALONE_HOST}=this.__closure;const parent=objc.invoke(cell,'superview',[]);return Boolean(parent)&&objc.className(parent)===STANDALONE_HOST;})",
    location: "src/native/ios/standalone-cell.ts",
    version: "3.19.4"
};
var isStandaloneCell = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var isStandaloneCell = function isStandaloneCell(objc, cell) {
        var parent = objc.invoke(cell, 'superview', []);
        return Boolean(parent) && objc.className(parent) === STANDALONE_HOST;
    };
    isStandaloneCell.__closure = {
        STANDALONE_HOST
    };
    isStandaloneCell.__workletHash = 2652141715232;
    isStandaloneCell.__initData = _worklet_2652141715232_init_data;
    isStandaloneCell.__stackDetails = _e;
    return isStandaloneCell;
}();
/**
 * @description {@link isStandaloneCell} for the JavaScript thread, which must not call UIKit synchronously while the main
 * thread may be waiting for JavaScript.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @returns Whether the cell's parent is a standalone message view.
 */ async function isStandaloneCellAsync(objc, cell) {
    var parent = await objc.invokeAsync(cell, 'superview', []);
    return Boolean(parent) && objc.className(parent) === STANDALONE_HOST;
}var STATE_KEY$1 = '__unboundChatBubbles';
var MAX_CACHED = 400;
var WIDTH_TOLERANCE = 1;
var FILLET_TAGS = {
    top: 0x0b0b21,
    bottom: 0x0b0b22
};
var FILLET_RING_TAG = 0x0b0b23;
var FILL_TAG = 0x0b0b24;
var OUTLINE_TAG = 0x0b0b25;
var _worklet_4172651102464_init_data = {
    code: "(function holder_workletsTs1(){return globalThis;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var holder$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var holder = function holder() {
        return globalThis;
    };
    holder.__closure = {};
    holder.__workletHash = 4172651102464;
    holder.__initData = _worklet_4172651102464_init_data;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_12652189374969_init_data = {
    code: "(function clearColor_workletsTs2(objc){const UIColor=objc.getClass('UIColor');return UIColor?objc.call(UIColor,'clearColor'):null;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var clearColor$2 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var clearColor = function clearColor(objc) {
        var UIColor = objc.getClass('UIColor');
        return UIColor ? objc.call(UIColor, 'clearColor') : null;
    };
    clearColor.__closure = {};
    clearColor.__workletHash = 12652189374969;
    clearColor.__initData = _worklet_12652189374969_init_data;
    clearColor.__stackDetails = _e;
    return clearColor;
}();
var _worklet_5864154846385_init_data = {
    code: "(function report_workletsTs3(error){const{reportWorkletError}=this.__closure;reportWorkletError('Chat Bubbles',error);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var report = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var report = function report(error) {
        reportWorkletError('Chat Bubbles', error);
    };
    report.__closure = {
        reportWorkletError
    };
    report.__workletHash = 5864154846385;
    report.__initData = _worklet_5864154846385_init_data;
    report.__stackDetails = _e;
    return report;
}();
var _worklet_11169906782155_init_data = {
    code: "(function cellWidthOf_workletsTs4(objc,cell){var _raw$value,_width,_ref,_rect$size;const raw=objc.invoke(cell,'bounds',[]);const rect=(_raw$value=raw===null||raw===void 0?void 0:raw.value)!==null&&_raw$value!==void 0?_raw$value:raw;return Number((_width=(_ref=(_rect$size=rect===null||rect===void 0?void 0:rect.size)!==null&&_rect$size!==void 0?_rect$size:rect)===null||_ref===void 0?void 0:_ref.width)!==null&&_width!==void 0?_width:0);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var cellWidthOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cellWidthOf = function cellWidthOf(objc, cell) {
        var raw = objc.invoke(cell, 'bounds', []);
        var rect = raw?.value ?? raw;
        return Number((rect?.size ?? rect)?.width ?? 0);
    };
    cellWidthOf.__closure = {};
    cellWidthOf.__workletHash = 11169906782155;
    cellWidthOf.__initData = _worklet_11169906782155_init_data;
    cellWidthOf.__stackDetails = _e;
    return cellWidthOf;
}();
var _worklet_4543594091422_init_data = {
    code: "(function bubbleIn_workletsTs5(objc,cell,tag){const existing=objc.invoke(cell,'viewWithTag:',[tag]);if(existing){return existing;}const bubble=objc.call(objc.getClass('UIView'),'new');if(!bubble){return null;}objc.invoke(bubble,'setTag:',[tag]);objc.invoke(bubble,'setUserInteractionEnabled:',[false]);objc.invoke(cell,'insertSubview:atIndex:',[bubble,0]);return bubble;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var bubbleIn = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var bubbleIn = function bubbleIn(objc, cell, tag) {
        var existing = objc.invoke(cell, 'viewWithTag:', [
            tag
        ]);
        if (existing) {
            return existing;
        }
        var bubble = objc.call(objc.getClass('UIView'), 'new');
        if (!bubble) {
            return null;
        }
        objc.invoke(bubble, 'setTag:', [
            tag
        ]);
        objc.invoke(bubble, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(cell, 'insertSubview:atIndex:', [
            bubble,
            0
        ]);
        return bubble;
    };
    bubbleIn.__closure = {};
    bubbleIn.__workletHash = 4543594091422;
    bubbleIn.__initData = _worklet_4543594091422_init_data;
    bubbleIn.__stackDetails = _e;
    return bubbleIn;
}();
var _worklet_13757276385757_init_data = {
    code: "(function rect_workletsTs6(x,y,width,height){return{origin:{x:x,y:y},size:{width:width,height:height}};})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var rect = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var rect = function rect(x, y, width, height) {
        return {
            origin: {
                x,
                y
            },
            size: {
                width,
                height
            }
        };
    };
    rect.__closure = {};
    rect.__workletHash = 13757276385757;
    rect.__initData = _worklet_13757276385757_init_data;
    rect.__stackDetails = _e;
    return rect;
}();
var _worklet_16471362851688_init_data = {
    code: "(function point_workletsTs7(objc,x,y){return objc.struct('CGPoint',{x:x,y:y});})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var point = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var point = function point(objc, x, y) {
        return objc.struct('CGPoint', {
            x,
            y
        });
    };
    point.__closure = {};
    point.__workletHash = 16471362851688;
    point.__initData = _worklet_16471362851688_init_data;
    point.__stackDetails = _e;
    return point;
}();
var _worklet_9937409987064_init_data = {
    code: "(function outlineOf_workletsTs8(objc,steps){const{point}=this.__closure;const path=objc.call(objc.getClass('UIBezierPath'),'bezierPath');steps.forEach(function(step,index){if(step.length===6){const[c1x,c1y,c2x,c2y,x,y]=step;objc.invoke(path,'addCurveToPoint:controlPoint1:controlPoint2:',[point(objc,x,y),point(objc,c1x,c1y),point(objc,c2x,c2y)]);}else{objc.invoke(path,index?'addLineToPoint:':'moveToPoint:',[point(objc,step[0],step[1])]);}});objc.invoke(path,'closePath',[]);return objc.invoke(path,'CGPath',[]);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var outlineOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var outlineOf = function outlineOf(objc, steps) {
        var path = objc.call(objc.getClass('UIBezierPath'), 'bezierPath');
        steps.forEach((step, index)=>{
            if (step.length === 6) {
                var _step = _sliced_to_array(step, 6), c1x = _step[0], c1y = _step[1], c2x = _step[2], c2y = _step[3], x = _step[4], y = _step[5];
                objc.invoke(path, 'addCurveToPoint:controlPoint1:controlPoint2:', [
                    point(objc, x, y),
                    point(objc, c1x, c1y),
                    point(objc, c2x, c2y)
                ]);
            } else {
                objc.invoke(path, index ? 'addLineToPoint:' : 'moveToPoint:', [
                    point(objc, step[0], step[1])
                ]);
            }
        });
        objc.invoke(path, 'closePath', []);
        return objc.invoke(path, 'CGPath', []);
    };
    outlineOf.__closure = {
        point
    };
    outlineOf.__workletHash = 9937409987064;
    outlineOf.__initData = _worklet_9937409987064_init_data;
    outlineOf.__stackDetails = _e;
    return outlineOf;
}(); // The bubble's shape is a view shown through a shape mask, which, unlike the layer's own corners, gives each corner its own radius.
var _worklet_2539136898696_init_data = {
    code: "(function maskedIn_workletsTs9(objc,parent,tag){const existing=objc.invoke(parent,'viewWithTag:',[tag]);if(existing){return existing;}const view=objc.call(objc.getClass('UIView'),'new');const mask=objc.call(objc.getClass('CAShapeLayer'),'new');if(!view||!mask){return null;}objc.invoke(view,'setTag:',[tag]);objc.invoke(view,'setUserInteractionEnabled:',[false]);objc.invoke(objc.invoke(view,'layer',[]),'setMask:',[mask]);objc.invoke(parent,'insertSubview:atIndex:',[view,0]);return view;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var maskedIn = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var maskedIn = function maskedIn(objc, parent, tag) {
        var existing = objc.invoke(parent, 'viewWithTag:', [
            tag
        ]);
        if (existing) {
            return existing;
        }
        var view = objc.call(objc.getClass('UIView'), 'new');
        var mask = objc.call(objc.getClass('CAShapeLayer'), 'new');
        if (!view || !mask) {
            return null;
        }
        objc.invoke(view, 'setTag:', [
            tag
        ]);
        objc.invoke(view, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(objc.invoke(view, 'layer', []), 'setMask:', [
            mask
        ]);
        objc.invoke(parent, 'insertSubview:atIndex:', [
            view,
            0
        ]);
        return view;
    };
    maskedIn.__closure = {};
    maskedIn.__workletHash = 2539136898696;
    maskedIn.__initData = _worklet_2539136898696_init_data;
    maskedIn.__stackDetails = _e;
    return maskedIn;
}();
var _worklet_10789800347687_init_data = {
    code: "(function paintMasked_workletsTs10(objc,view,drawn,outline,color,stroke){const{rect}=this.__closure;const bounds=objc.struct('CGRect',rect(0,0,drawn.width,drawn.height));const reach=objc.struct('CGRect',rect(-drawn.tailSize,0,drawn.width+drawn.tailSize,drawn.height));const mask=objc.invoke(objc.invoke(view,'layer',[]),'mask',[]);objc.invoke(view,'setFrame:',[reach]);objc.invoke(view,'setBounds:',[reach]);objc.invoke(view,'setBackgroundColor:',[color]);objc.invoke(mask,'setFrame:',[bounds]);objc.invoke(mask,'setPath:',[outline]);if(stroke>0){const UIColor=objc.getClass('UIColor');objc.invoke(mask,'setFillColor:',[objc.invoke(objc.call(UIColor,'clearColor'),'CGColor',[])]);objc.invoke(mask,'setStrokeColor:',[objc.invoke(objc.call(UIColor,'blackColor'),'CGColor',[])]);objc.invoke(mask,'setLineWidth:',[stroke*2]);}objc.invoke(view,'setHidden:',[false]);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var paintMasked = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var paintMasked = function paintMasked(objc, view, drawn, outline, color, stroke) {
        var bounds = objc.struct('CGRect', rect(0, 0, drawn.width, drawn.height));
        // The view reaches left over the tail, and its bounds start there too, so the bubble's own coordinates still start at its left edge.
        var reach = objc.struct('CGRect', rect(-drawn.tailSize, 0, drawn.width + drawn.tailSize, drawn.height));
        var mask = objc.invoke(objc.invoke(view, 'layer', []), 'mask', []);
        objc.invoke(view, 'setFrame:', [
            reach
        ]);
        objc.invoke(view, 'setBounds:', [
            reach
        ]);
        objc.invoke(view, 'setBackgroundColor:', [
            color
        ]);
        objc.invoke(mask, 'setFrame:', [
            bounds
        ]);
        objc.invoke(mask, 'setPath:', [
            outline
        ]);
        if (stroke > 0) {
            var UIColor = objc.getClass('UIColor');
            // The stroke is centred on the outline and the fill's mask clips its outer half, so twice the width leaves the width inside.
            objc.invoke(mask, 'setFillColor:', [
                objc.invoke(objc.call(UIColor, 'clearColor'), 'CGColor', [])
            ]);
            objc.invoke(mask, 'setStrokeColor:', [
                objc.invoke(objc.call(UIColor, 'blackColor'), 'CGColor', [])
            ]);
            objc.invoke(mask, 'setLineWidth:', [
                stroke * 2
            ]);
        }
        objc.invoke(view, 'setHidden:', [
            false
        ]);
    };
    paintMasked.__closure = {
        rect
    };
    paintMasked.__workletHash = 10789800347687;
    paintMasked.__initData = _worklet_10789800347687_init_data;
    paintMasked.__stackDetails = _e;
    return paintMasked;
}(); // The outline sits inside the fill, whose mask clips the stroke's outer half; the bubble's own bounds would clip it
// only along the straight edges, leaving the corners twice as thick.
var _worklet_15338965794134_init_data = {
    code: "(function paintOutline_workletsTs11(objc,UIColor,fill,drawn,outline){const{OUTLINE_TAG,maskedIn,paintMasked}=this.__closure;const border=drawn.border;if(!(border!==null&&border!==void 0&&border.width)){const existing=objc.invoke(fill,'viewWithTag:',[OUTLINE_TAG]);if(existing){objc.invoke(existing,'setHidden:',[true]);}return;}const view=maskedIn(objc,fill,OUTLINE_TAG);const{red:red,green:green,blue:blue,alpha:alpha}=border.color;if(view){const color=objc.call(UIColor,'colorWithRed:green:blue:alpha:',red,green,blue,alpha);paintMasked(objc,view,drawn,outline,color,border.width);}})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var paintOutline = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var paintOutline = function paintOutline(objc, UIColor, fill, drawn, outline) {
        var border = drawn.border;
        if (!border?.width) {
            var existing = objc.invoke(fill, 'viewWithTag:', [
                OUTLINE_TAG
            ]);
            if (existing) {
                objc.invoke(existing, 'setHidden:', [
                    true
                ]);
            }
            return;
        }
        var view = maskedIn(objc, fill, OUTLINE_TAG);
        var _border_color = border.color, red = _border_color.red, green = _border_color.green, blue = _border_color.blue, alpha = _border_color.alpha;
        if (view) {
            var color = objc.call(UIColor, 'colorWithRed:green:blue:alpha:', red, green, blue, alpha);
            paintMasked(objc, view, drawn, outline, color, border.width);
        }
    };
    paintOutline.__closure = {
        OUTLINE_TAG,
        maskedIn,
        paintMasked
    };
    paintOutline.__workletHash = 15338965794134;
    paintOutline.__initData = _worklet_15338965794134_init_data;
    paintOutline.__stackDetails = _e;
    return paintOutline;
}(); // A fillet clips a ring, a circle drawn by its border alone, to one quarter: the ring's hole cuts the inward curve
// and its border fills the step, so the fillet adds no shape the bubble's color does not already cover.
var _worklet_3627137536177_init_data = {
    code: "(function filletIn_workletsTs12(objc,bubble,tag){const{FILLET_RING_TAG}=this.__closure;const existing=objc.invoke(bubble,'viewWithTag:',[tag]);if(existing){return existing;}const UIView=objc.getClass('UIView');const fillet=objc.call(UIView,'new');const ring=objc.call(UIView,'new');if(!fillet||!ring){return null;}objc.invoke(fillet,'setTag:',[tag]);objc.invoke(fillet,'setClipsToBounds:',[true]);objc.invoke(fillet,'setUserInteractionEnabled:',[false]);objc.invoke(ring,'setTag:',[FILLET_RING_TAG]);objc.invoke(fillet,'addSubview:',[ring]);objc.invoke(bubble,'addSubview:',[fillet]);return fillet;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var filletIn = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var filletIn = function filletIn(objc, bubble, tag) {
        var existing = objc.invoke(bubble, 'viewWithTag:', [
            tag
        ]);
        if (existing) {
            return existing;
        }
        var UIView = objc.getClass('UIView');
        var fillet = objc.call(UIView, 'new');
        var ring = objc.call(UIView, 'new');
        if (!fillet || !ring) {
            return null;
        }
        objc.invoke(fillet, 'setTag:', [
            tag
        ]);
        objc.invoke(fillet, 'setClipsToBounds:', [
            true
        ]);
        objc.invoke(fillet, 'setUserInteractionEnabled:', [
            false
        ]);
        objc.invoke(ring, 'setTag:', [
            FILLET_RING_TAG
        ]);
        objc.invoke(fillet, 'addSubview:', [
            ring
        ]);
        objc.invoke(bubble, 'addSubview:', [
            fillet
        ]);
        return fillet;
    };
    filletIn.__closure = {
        FILLET_RING_TAG
    };
    filletIn.__workletHash = 3627137536177;
    filletIn.__initData = _worklet_3627137536177_init_data;
    filletIn.__stackDetails = _e;
    return filletIn;
}();
var _worklet_2395975215311_init_data = {
    code: "(function paintFillet_workletsTs13(objc,bubble,drawn,side,color){const{FILLET_TAGS,filletIn,FILLET_RING_TAG,rect}=this.__closure;const size=drawn.fillets[side];if(size<=0){const existing=objc.invoke(bubble,'viewWithTag:',[FILLET_TAGS[side]]);if(existing){objc.invoke(existing,'setHidden:',[true]);}return;}const fillet=filletIn(objc,bubble,FILLET_TAGS[side]);const ring=fillet&&objc.invoke(fillet,'viewWithTag:',[FILLET_RING_TAG]);if(!fillet||!ring){return;}const top=side==='top';const ringLayer=objc.invoke(ring,'layer',[]);objc.invoke(fillet,'setFrame:',[objc.struct('CGRect',rect(drawn.width,top?0:drawn.height-size,size,size))]);objc.invoke(ring,'setFrame:',[objc.struct('CGRect',rect(-size,top?-size:-size*2,size*4,size*4))]);objc.invoke(ringLayer,'setCornerRadius:',[size*2]);objc.invoke(ringLayer,'setBorderWidth:',[size]);objc.invoke(ringLayer,'setBorderColor:',[objc.invoke(color,'CGColor',[])]);objc.invoke(fillet,'setHidden:',[false]);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var paintFillet = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var paintFillet = function paintFillet(objc, bubble, drawn, side, color) {
        var size = drawn.fillets[side];
        if (size <= 0) {
            var existing = objc.invoke(bubble, 'viewWithTag:', [
                FILLET_TAGS[side]
            ]);
            if (existing) {
                objc.invoke(existing, 'setHidden:', [
                    true
                ]);
            }
            return;
        }
        var fillet = filletIn(objc, bubble, FILLET_TAGS[side]);
        var ring = fillet && objc.invoke(fillet, 'viewWithTag:', [
            FILLET_RING_TAG
        ]);
        if (!fillet || !ring) {
            return;
        }
        var top = side === 'top';
        var ringLayer = objc.invoke(ring, 'layer', []);
        // The fillet sits right of the bubble, against the neighbour's edge; the ring's centre is its far corner.
        objc.invoke(fillet, 'setFrame:', [
            objc.struct('CGRect', rect(drawn.width, top ? 0 : drawn.height - size, size, size))
        ]);
        objc.invoke(ring, 'setFrame:', [
            objc.struct('CGRect', rect(-size, top ? -size : -size * 2, size * 4, size * 4))
        ]);
        objc.invoke(ringLayer, 'setCornerRadius:', [
            size * 2
        ]);
        objc.invoke(ringLayer, 'setBorderWidth:', [
            size
        ]);
        objc.invoke(ringLayer, 'setBorderColor:', [
            objc.invoke(color, 'CGColor', [])
        ]);
        objc.invoke(fillet, 'setHidden:', [
            false
        ]);
    };
    paintFillet.__closure = {
        FILLET_TAGS,
        filletIn,
        FILLET_RING_TAG,
        rect
    };
    paintFillet.__workletHash = 2395975215311;
    paintFillet.__initData = _worklet_2395975215311_init_data;
    paintFillet.__stackDetails = _e;
    return paintFillet;
}();
var _worklet_888322486323_init_data = {
    code: "(function paintBubble_workletsTs14(objc,bubble,drawn){const{outlineOf,maskedIn,FILL_TAG,clearColor,paintMasked,paintOutline,paintBlur,paintFillet,placeFollowingSwipe,rect}=this.__closure;const UIColor=objc.getClass('UIColor');if(!UIColor){return null;}const{red:red,green:green,blue:blue,alpha:alpha}=drawn.color;const layer=objc.invoke(bubble,'layer',[]);const color=objc.call(UIColor,'colorWithRed:green:blue:alpha:',red,green,blue,alpha);const outline=outlineOf(objc,drawn.path);const fill=maskedIn(objc,bubble,FILL_TAG);objc.invoke(layer,'setMasksToBounds:',[false]);objc.invoke(layer,'setCornerRadius:',[0]);objc.invoke(layer,'setBorderWidth:',[0]);objc.invoke(bubble,'setBackgroundColor:',[clearColor(objc)]);if(fill){paintMasked(objc,fill,drawn,outline,color,0);paintOutline(objc,UIColor,fill,drawn,outline);paintBlur(objc,bubble,fill,drawn,outline);}paintFillet(objc,bubble,drawn,'top',color);paintFillet(objc,bubble,drawn,'bottom',color);placeFollowingSwipe(objc,bubble,objc.struct('CGRect',rect(drawn.x,drawn.y,drawn.width,drawn.height)));objc.invoke(bubble,'setHidden:',[false]);return fill;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var paintBubble = function() {
    var _e = [
        new global.Error(),
        -11,
        -27
    ];
    var paintBubble = function paintBubble(objc, bubble, drawn) {
        var UIColor = objc.getClass('UIColor');
        if (!UIColor) {
            return null;
        }
        var _drawn_color = drawn.color, red = _drawn_color.red, green = _drawn_color.green, blue = _drawn_color.blue, alpha = _drawn_color.alpha;
        var layer = objc.invoke(bubble, 'layer', []);
        var color = objc.call(UIColor, 'colorWithRed:green:blue:alpha:', red, green, blue, alpha);
        var outline = outlineOf(objc, drawn.path);
        var fill = maskedIn(objc, bubble, FILL_TAG);
        // The outline's tail sits outside the bubble, so the bubble must not clip; its fill view draws the shape.
        objc.invoke(layer, 'setMasksToBounds:', [
            false
        ]);
        objc.invoke(layer, 'setCornerRadius:', [
            0
        ]);
        objc.invoke(layer, 'setBorderWidth:', [
            0
        ]);
        objc.invoke(bubble, 'setBackgroundColor:', [
            clearColor$2(objc)
        ]);
        if (fill) {
            paintMasked(objc, fill, drawn, outline, color, 0);
            paintOutline(objc, UIColor, fill, drawn, outline);
            paintBlur(objc, bubble, fill, drawn, outline);
        }
        paintFillet(objc, bubble, drawn, 'top', color);
        paintFillet(objc, bubble, drawn, 'bottom', color);
        placeFollowingSwipe(objc, bubble, objc.struct('CGRect', rect(drawn.x, drawn.y, drawn.width, drawn.height)));
        objc.invoke(bubble, 'setHidden:', [
            false
        ]);
        return fill;
    };
    paintBubble.__closure = {
        outlineOf,
        maskedIn,
        FILL_TAG,
        clearColor: clearColor$2,
        paintMasked,
        paintOutline,
        paintBlur,
        paintFillet,
        placeFollowingSwipe,
        rect
    };
    paintBubble.__workletHash = 888322486323;
    paintBubble.__initData = _worklet_888322486323_init_data;
    paintBubble.__stackDetails = _e;
    return paintBubble;
}(); // The UI thread can make a cell's bubble while the JS thread makes its own, so the drawn bubble removes any other.
var _worklet_11680219806485_init_data = {
    code: "(function removeDuplicates_workletsTs15(objc,cell,bubble){var _ref;const tag=String(objc.invoke(bubble,'tag',[]));const host=(_ref=objc.invoke(bubble,'superview',[]))!==null&&_ref!==void 0?_ref:cell;const list=objc.invoke(host,'subviews',[]);const subviews=Array.isArray(list)?list:list?objc.array(list):[];for(const view of subviews){if(String(objc.invoke(view,'tag',[]))===tag&&!objc.invoke(view,'isEqual:',[bubble])){objc.invoke(view,'removeFromSuperview',[]);}}})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var removeDuplicates = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var removeDuplicates = function removeDuplicates(objc, cell, bubble) {
        var tag = String(objc.invoke(bubble, 'tag', []));
        var host = objc.invoke(bubble, 'superview', []) ?? cell;
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(host, 'subviews', []);
        var subviews = Array.isArray(list) ? list : list ? objc.array(list) : [];
        for (var view of subviews){
            if (String(objc.invoke(view, 'tag', [])) === tag && !objc.invoke(view, 'isEqual:', [
                bubble
            ])) {
                objc.invoke(view, 'removeFromSuperview', []);
            }
        }
    };
    removeDuplicates.__closure = {};
    removeDuplicates.__workletHash = 11680219806485;
    removeDuplicates.__initData = _worklet_11680219806485_init_data;
    removeDuplicates.__stackDetails = _e;
    return removeDuplicates;
}();
var _worklet_3349852951108_init_data = {
    code: "(function placeCached_workletsTs16(objc,current,cell,tag){const{messageIdOf,cellWidthOf,WIDTH_TOLERANCE,paintUnmeasured,bubbleIn,paintBubble,paintCell}=this.__closure;const messageId=messageIdOf(objc,cell);const cached=messageId?current.cache.get(messageId):undefined;if(!cached||Math.abs(cellWidthOf(objc,cell)-cached.cellWidth)>WIDTH_TOLERANCE){if(current.fallback)paintUnmeasured(objc,cell,current.fallback);return;}const bubble=bubbleIn(objc,cell,tag);const fill=bubble?paintBubble(objc,bubble,cached):null;paintCell(objc,current.cells,current.cache,cell,fill,cached,messageId);})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var placeCached = function() {
    var _e = [
        new global.Error(),
        -8,
        -27
    ];
    var placeCached = function placeCached(objc, current, cell, tag) {
        var messageId = messageIdOf(objc, cell);
        var cached = messageId ? current.cache.get(messageId) : undefined;
        if (!cached || Math.abs(cellWidthOf(objc, cell) - cached.cellWidth) > WIDTH_TOLERANCE) {
            if (current.fallback) paintUnmeasured(objc, cell, current.fallback);
            return;
        }
        var bubble = bubbleIn(objc, cell, tag);
        var fill = bubble ? paintBubble(objc, bubble, cached) : null;
        paintCell(objc, current.cells, current.cache, cell, fill, cached, messageId);
    };
    placeCached.__closure = {
        messageIdOf,
        cellWidthOf,
        WIDTH_TOLERANCE,
        paintUnmeasured,
        bubbleIn,
        paintBubble,
        paintCell
    };
    placeCached.__workletHash = 3349852951108;
    placeCached.__initData = _worklet_3349852951108_init_data;
    placeCached.__stackDetails = _e;
    return placeCached;
}();
var _worklet_16974850080621_init_data = {
    code: "(function remember_workletsTs17(current,messageId,bubble){const{MAX_CACHED}=this.__closure;current.cache.delete(messageId);current.cache.set(messageId,bubble);if(current.cache.size>MAX_CACHED){current.cache.delete(current.cache.keys().next().value);}})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var remember = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var remember = function remember(current, messageId, bubble) {
        current.cache.delete(messageId);
        current.cache.set(messageId, bubble);
        if (current.cache.size > MAX_CACHED) {
            current.cache.delete(current.cache.keys().next().value);
        }
    };
    remember.__closure = {
        MAX_CACHED
    };
    remember.__workletHash = 16974850080621;
    remember.__initData = _worklet_16974850080621_init_data;
    remember.__stackDetails = _e;
    return remember;
}();
/**
 * @description Keeps message and separator cells transparent, hides a reused cell's old bubble, and draws a bubble at once for a message whose layout is already known, from hooks that run on the UI thread, so bubbles never flash or pop in while scrolling back over messages.
 * @param scope The plugin's UI scope.
 * @param classes The cell classes and the bubble view's tag.
 * @param remeasure Called with a cell's key when a bubble measured for it was not drawn, because the cell shows another message by then.
 */ var _worklet_12775766909016_init_data = {
    code: "(function installBubbleGuards_workletsTs18(scope,classes,remeasure){const{clearColor,holder,STATE_KEY,installPreviewFit,isStandaloneCell,report,resetCell,placeCached}=this.__closure;const objc=scope.objc;const clear=clearColor(objc);const current={cache:new Map(),objc:objc,clear:clear,remeasure:remeasure,cells:{pictures:new Map(),waiting:new Map()},fallback:null};holder()[STATE_KEY]=current;installPreviewFit(objc);if(!clear){return;}function keepClear({self:self,args:args}){const color=args[0];try{if(isStandaloneCell(objc,self))return;if(!color||!objc.call(color,'isEqual:',clear)){objc.invoke(self,'setBackgroundColor:',[clear]);}}catch(error){report(error);}}objc.hook(classes.messageCell,'setBackgroundColor:',{after:keepClear});objc.hook(classes.separatorCell,'setBackgroundColor:',{after:keepClear});objc.hook(classes.separatorCell,'layoutSubviews',{after:function({self:self}){try{objc.invoke(self,'setBackgroundColor:',[clear]);}catch(error){report(error);}}});objc.hook(classes.messageCell,'prepareForReuse',{after:function({self:self}){try{const bubble=objc.invoke(self,'viewWithTag:',[classes.bubbleTag]);if(bubble){objc.invoke(bubble,'setHidden:',[true]);}resetCell(objc,self);}catch(error){report(error);}}});objc.hook(classes.messageCell,'layoutSubviews',{after:function({self:self}){try{if(isStandaloneCell(objc,self))return;placeCached(objc,current,self,classes.bubbleTag);}catch(error){report(error);}}});})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var installBubbleGuards = function() {
    var _e = [
        new global.Error(),
        -9,
        -27
    ];
    var installBubbleGuards = function installBubbleGuards(scope, classes, remeasure) {
        var objc = scope.objc;
        var clear = clearColor$2(objc);
        var current = {
            cache: new Map(),
            objc,
            clear,
            remeasure,
            cells: {
                pictures: new Map(),
                waiting: new Map()
            },
            fallback: null
        };
        holder$1()[STATE_KEY$1] = current;
        installPreviewFit(objc);
        if (!clear) {
            return;
        }
        function keepClear(param) {
            var self = param.self, args = param.args;
            var color = args[0];
            try {
                if (isStandaloneCell(objc, self)) return;
                if (!color || !objc.call(color, 'isEqual:', clear)) {
                    objc.invoke(self, 'setBackgroundColor:', [
                        clear
                    ]);
                }
            } catch (error) {
                report(error);
            }
        }
        objc.hook(classes.messageCell, 'setBackgroundColor:', {
            after: keepClear
        });
        objc.hook(classes.separatorCell, 'setBackgroundColor:', {
            after: keepClear
        });
        objc.hook(classes.separatorCell, 'layoutSubviews', {
            after: (param)=>{
                var self = param.self;
                try {
                    objc.invoke(self, 'setBackgroundColor:', [
                        clear
                    ]);
                } catch (error) {
                    report(error);
                }
            }
        });
        objc.hook(classes.messageCell, 'prepareForReuse', {
            after: (param)=>{
                var self = param.self;
                try {
                    var bubble = objc.invoke(self, 'viewWithTag:', [
                        classes.bubbleTag
                    ]);
                    if (bubble) {
                        objc.invoke(bubble, 'setHidden:', [
                            true
                        ]);
                    }
                    resetCell(objc, self);
                } catch (error) {
                    report(error);
                }
            }
        });
        objc.hook(classes.messageCell, 'layoutSubviews', {
            after: (param)=>{
                var self = param.self;
                try {
                    if (isStandaloneCell(objc, self)) return;
                    placeCached(objc, current, self, classes.bubbleTag);
                } catch (error) {
                    report(error);
                }
            }
        });
    };
    installBubbleGuards.__closure = {
        clearColor: clearColor$2,
        holder: holder$1,
        STATE_KEY: STATE_KEY$1,
        installPreviewFit,
        isStandaloneCell,
        report,
        resetCell,
        placeCached
    };
    installBubbleGuards.__workletHash = 12775766909016;
    installBubbleGuards.__initData = _worklet_12775766909016_init_data;
    installBubbleGuards.__stackDetails = _e;
    return installBubbleGuards;
}();
/**
 * @description Draws a measured bubble in one pass on the UI thread and remembers it for the message's next layout. When the cell shows another message by then, it asks for the cell to be measured again instead.
 * @param key The cell's key.
 * @param cell The message cell.
 * @param bubble The cell's bubble view.
 * @param viewModel The cell's view model when it was measured, or `null` when it had none.
 * @param drawn The bubble's frame in its cell, the cell's width, the corner radius, which corners it rounds and their curve, its tail and joining curves, the color and a mention's border.
 */ var _worklet_260181883310_init_data = {
    code: "(function drawBubble_workletsTs19(key,cell,bubble,viewModel,drawn){const{holder,STATE_KEY,messageIdOf,messageIdOfViewModel,paintBubble,removeDuplicates,remember,paintCell,report}=this.__closure;const current=holder()[STATE_KEY];if(!current){return;}const{objc:objc,clear:clear}=current;try{const messageId=messageIdOf(objc,cell);if(viewModel&&messageId!==messageIdOfViewModel(objc,viewModel)){current.remeasure(key);return;}if(clear){objc.invoke(cell,'setBackgroundColor:',[clear]);}const fill=paintBubble(objc,bubble,drawn);removeDuplicates(objc,cell,bubble);if(messageId){remember(current,messageId,drawn);}paintCell(objc,current.cells,current.cache,cell,fill,drawn,messageId);}catch(error){report(error);}})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var drawBubble = function() {
    var _e = [
        new global.Error(),
        -10,
        -27
    ];
    var drawBubble = function drawBubble(key, cell, bubble, viewModel, drawn) {
        var current = holder$1()[STATE_KEY$1];
        if (!current) {
            return;
        }
        var objc = current.objc, clear = current.clear;
        try {
            var messageId = messageIdOf(objc, cell);
            if (viewModel && messageId !== messageIdOfViewModel(objc, viewModel)) {
                current.remeasure(key);
                return;
            }
            if (clear) {
                objc.invoke(cell, 'setBackgroundColor:', [
                    clear
                ]);
            }
            var fill = paintBubble(objc, bubble, drawn);
            removeDuplicates(objc, cell, bubble);
            if (messageId) {
                remember(current, messageId, drawn);
            }
            paintCell(objc, current.cells, current.cache, cell, fill, drawn, messageId);
        } catch (error) {
            report(error);
        }
    };
    drawBubble.__closure = {
        holder: holder$1,
        STATE_KEY: STATE_KEY$1,
        messageIdOf,
        messageIdOfViewModel,
        paintBubble,
        removeDuplicates,
        remember,
        paintCell,
        report
    };
    drawBubble.__workletHash = 260181883310;
    drawBubble.__initData = _worklet_260181883310_init_data;
    drawBubble.__stackDetails = _e;
    return drawBubble;
}();
/**
 * @description Forgets every remembered bubble, after the appearance changes.
 */ var _worklet_3425647999506_init_data = {
    code: "(function forgetBubbles_workletsTs20(){const{holder,STATE_KEY}=this.__closure;var _holder$STATE_KEY;(_holder$STATE_KEY=holder()[STATE_KEY])===null||_holder$STATE_KEY===void 0||_holder$STATE_KEY.cache.clear();})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var forgetBubbles = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var forgetBubbles = function forgetBubbles() {
        holder$1()[STATE_KEY$1]?.cache.clear();
    };
    forgetBubbles.__closure = {
        holder: holder$1,
        STATE_KEY: STATE_KEY$1
    };
    forgetBubbles.__workletHash = 3425647999506;
    forgetBubbles.__initData = _worklet_3425647999506_init_data;
    forgetBubbles.__stackDetails = _e;
    return forgetBubbles;
}();
/**
 * @description Sets how a cell whose message was never measured is laid out until it is.
 * @param fallback The moves of a first row and whether its avatar hides, or `null` to leave such cells to Discord.
 */ var _worklet_4386021267625_init_data = {
    code: "(function setCellFallback_workletsTs21(fallback){const{holder,STATE_KEY}=this.__closure;const current=holder()[STATE_KEY];if(current)current.fallback=fallback;})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var setCellFallback = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var setCellFallback = function setCellFallback(fallback) {
        var current = holder$1()[STATE_KEY$1];
        if (current) current.fallback = fallback;
    };
    setCellFallback.__closure = {
        holder: holder$1,
        STATE_KEY: STATE_KEY$1
    };
    setCellFallback.__workletHash = 4386021267625;
    setCellFallback.__initData = _worklet_4386021267625_init_data;
    setCellFallback.__stackDetails = _e;
    return setCellFallback;
}();
/**
 * @description Gives cells back Discord's own layout when the bubbles stop, including cells waiting for reuse that the screen does not show.
 * @param cells The message cells.
 */ var _worklet_14800746964474_init_data = {
    code: "(function restoreCells_workletsTs22(cells){const{holder,STATE_KEY,resetCell,report}=this.__closure;const current=holder()[STATE_KEY];if(!current)return;current.fallback=null;current.cache.clear();current.cells.pictures.clear();current.cells.waiting.clear();for(const cell of cells){try{resetCell(current.objc,cell);}catch(error){report(error);}}})",
    location: "src/native/ios/worklets.ts",
    version: "3.19.4"
};
var restoreCells = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var restoreCells = function restoreCells(cells) {
        var current = holder$1()[STATE_KEY$1];
        if (!current) return;
        // Nothing is drawn again before the scope's hooks go.
        current.fallback = null;
        current.cache.clear();
        current.cells.pictures.clear();
        current.cells.waiting.clear();
        for (var cell of cells){
            try {
                resetCell(current.objc, cell);
            } catch (error) {
                report(error);
            }
        }
    };
    restoreCells.__closure = {
        holder: holder$1,
        STATE_KEY: STATE_KEY$1,
        resetCell,
        report
    };
    restoreCells.__workletHash = 14800746964474;
    restoreCells.__initData = _worklet_14800746964474_init_data;
    restoreCells.__stackDetails = _e;
    return restoreCells;
}();/**
 * @description Tracks each message cell's bubble against the rows above and below it, so bubbles round by their place in a group and keep clear of each other.
 * @param objc The Objective-C bridge.
 * @param style Reads the gap to keep between two rows' bubbles and how a group's bubbles meet.
 * @param redraw Places a neighbouring cell again, after this cell changed what it depends on.
 * @returns `fit`, which fits a measured bubble to its neighbours, `cleared`, the frame a cell's bubble should have now, and `forget` and `clear`.
 */ function createNeighbours(objc, style, redraw) {
    var IndexPath = objc.getClass('NSIndexPath');
    var starts = new Map();
    var ends = new Map();
    var rights = new Map();
    var overflows = new Map();
    var reaches = new Map();
    // How far each bubble widens to meet a touching neighbour, so `cleared` gives the frame `fit` drew.
    var widened = new Map();
    // Each bubble's right edge before widening, and the touching bubbles of its group, so a run of bubbles widens as one.
    var ownRights = new Map();
    var links = new Map();
    // The measured bubbles touching this one in its group, top to bottom; a stale link after reuse cannot loop it.
    function runAround(key) {
        var run = [
            key
        ];
        var seen = new Set(run);
        for(var next = links.get(key)?.above; next && ownRights.has(next) && !seen.has(next);){
            run.unshift(next);
            seen.add(next);
            next = starts.get(next) ? undefined : links.get(next)?.above;
        }
        for(var next1 = links.get(key)?.below; next1 && ownRights.has(next1) && !seen.has(next1);){
            run.push(next1);
            seen.add(next1);
            next1 = ends.get(next1) ? undefined : links.get(next1)?.below;
        }
        return run;
    }
    // Discord flips its chat table upside down, newest row first, so the row index runs against the screen.
    async function adjacentCells(cell) {
        var table = await objc.invokeAsync(cell, 'superview', []);
        if (!IndexPath || !table || !objc.respondsTo(table, 'indexPathForCell:')) return {};
        var path = await objc.invokeAsync(table, 'indexPathForCell:', [
            cell
        ]);
        if (!path) return {};
        // NSInteger comes back as a string and goes in as a BigInt, so 64-bit values survive.
        var _ref = _sliced_to_array(await objc.batch([
            {
                target: path,
                selector: 'row',
                args: []
            },
            {
                target: path,
                selector: 'section',
                args: []
            },
            {
                target: table,
                selector: 'transform',
                args: []
            }
        ]), 3), rowValue = _ref[0], section = _ref[1], transform = _ref[2];
        var row = Number(rowValue);
        var down = ((transform?.value ?? transform)?.d ?? 1) < 0 ? -1 : 1;
        var at = (offset)=>({
                target: table,
                selector: 'cellForRowAtIndexPath:',
                args: [
                    objc.call(IndexPath, 'indexPathForRow:inSection:', BigInt(row + offset), BigInt(section))
                ]
            });
        var offsets = [
            -down,
            down
        ].filter((offset)=>row + offset >= 0);
        var found = await objc.batch(offsets.map(at));
        // A date separator has no bubble, so it neither joins a group nor needs placing again.
        var cellAt = (offset)=>{
            var _$cell = found[offsets.indexOf(offset)];
            return _$cell && objc.className(_$cell) === IOSClass.messageCell ? _$cell : undefined;
        };
        return {
            above: cellAt(-down),
            below: cellAt(down)
        };
    }
    // Joining first lets clearing still keep a joined bubble out of a neighbour's overflowing media.
    // A bubble stretches to meet the next one of its group only down to `stretchTo`, such as the top of its reactions.
    function separated(key, measured, height, stretchTo) {
        var _style = style(), spacing = _style.spacing, groupSpacing = _style.groupSpacing, grouping = _style.grouping;
        // Joined groups always touch, whatever spacing inside groups is set to.
        var inside = grouping === Grouping.joined ? 0 : groupSpacing;
        var start = starts.get(key) ?? true;
        var end = ends.get(key) ?? true;
        var stretched = joinFrame(measured, stretchTo, {
            start,
            end
        }, inside);
        var joined = grouping === Grouping.joined ? clampJoined(stretched, height, {
            start,
            end
        }) : stretched;
        var reach = reaches.get(key);
        var gap = {
            above: start ? spacing : inside,
            below: end ? spacing : inside
        };
        return reach ? clearNeighbours(joined, height, gap, reach.fromAbove, reach.fromBelow) : joined;
    }
    function cleared(key, measured, height) {
        var stretchTo = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : height;
        var frame = separated(key, measured, height, stretchTo);
        return {
            ...frame,
            width: frame.width + (widened.get(key) ?? 0)
        };
    }
    async function fit(key, cell, measured, height, place) {
        var stretchTo = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : height;
        var start = place.start;
        var _ref = await adjacentCells(cell).catch(()=>({})), above = _ref.above, below = _ref.below;
        var belowKey = below && viewKey(objc, below);
        var aboveKey = above && viewKey(objc, above);
        reaches.set(key, {
            fromAbove: aboveKey !== undefined && overflows.get(aboveKey)?.below || 0,
            fromBelow: belowKey !== undefined && overflows.get(belowKey)?.above || 0
        });
        // Without the channel's data, a row below that is not placed yet ends the group.
        var end = place.end ?? endsGroup(belowKey === undefined ? undefined : starts.get(belowKey));
        var placeChanged = starts.get(key) !== start || ends.get(key) !== end;
        starts.set(key, start);
        ends.set(key, end);
        var _style = style(), grouping = _style.grouping, roundExposed = _style.roundExposed, roundOuter = _style.roundOuter, joinCurves = _style.joinCurves, smoothSteps = _style.smoothSteps, radius = _style.radius;
        var grouped = grouping !== Grouping.separate;
        var joined = grouping === Grouping.joined;
        var own = separated(key, measured, height, stretchTo);
        var ownRight = Math.round(own.x + own.width);
        var ownChanged = ownRights.get(key) !== ownRight;
        ownRights.set(key, ownRight);
        links.set(key, {
            above: start ? undefined : aboveKey,
            below: end ? undefined : belowKey
        });
        var run = runAround(key);
        var runRights = run.map((member)=>ownRights.get(member));
        var snapped = joined && smoothSteps ? snapRights(runRights, radius) : runRights;
        var at = run.indexOf(key);
        var right = snapped[at];
        var aboveRight = snapped[at - 1];
        var belowRight = snapped[at + 1];
        widened.set(key, right - ownRight);
        var frame = cleared(key, measured, height, stretchTo);
        var reach = overflow(frame, height);
        var previous = overflows.get(key);
        var changed = placeChanged || ownChanged || rights.get(key) !== right || previous?.above !== reach.above || previous?.below !== reach.below;
        rights.set(key, right);
        overflows.set(key, reach);
        if (changed) {
            if (above && aboveKey !== undefined) redraw(above, aboveKey);
            if (below && belowKey !== undefined) redraw(below, belowKey);
        }
        var edges = {
            start,
            end,
            right,
            aboveRight,
            belowRight
        };
        // Joined bubbles touch, so only a gap between them leaves an outer corner to round.
        var corners = bubbleCorners(edges, {
            grouped,
            roundExposed,
            roundOuter: roundOuter && !joined
        });
        var fillets = joined && joinCurves && roundExposed ? joinFillets(edges, radius) : {
            top: 0,
            bottom: 0
        };
        return {
            frame,
            corners,
            start,
            end,
            fillets
        };
    }
    return {
        fit,
        cleared,
        forget (key) {
            starts.delete(key);
            ends.delete(key);
            rights.delete(key);
            overflows.delete(key);
            reaches.delete(key);
            widened.delete(key);
            ownRights.delete(key);
            links.delete(key);
        },
        clear () {
            starts.clear();
            ends.clear();
            rights.clear();
            overflows.clear();
            reaches.clear();
            widened.clear();
            ownRights.clear();
            links.clear();
        }
    };
}/** The smallest radius rerounded media keeps, so a bubble radius at or under the padding never squares it off. */ var MINIMUM_MEDIA_RADIUS = 4;
/**
 * @description Fits a bubble to the rounded media at its top or bottom edge, and rounds that media again when asked, remembering Discord's own corners to restore.
 * @param objc The Objective-C bridge.
 * @returns `fit`, which picks the bubble's frame and radius, `apply`, which rounds or restores the media, and `restore`, which restores all of it.
 */ function createMediaCorners(objc) {
    var originals = new Map();
    async function layerOf(view) {
        return await objc.invokeAsync(view, 'layer', []);
    }
    async function ownRadius(view) {
        var key = viewKey(objc, view);
        var known = key === undefined ? undefined : originals.get(key);
        if (known) return known.radius;
        return Number(await objc.invokeAsync(await layerOf(view), 'cornerRadius', []));
    }
    async function fit(nodes, layout, frame, param) {
        var mediaCorners = param.mediaCorners, radius = param.radius, inset = param.horizontalPadding;
        var media = layout.roundedMedia;
        var views = (media?.indices ?? []).map((index)=>nodes[index]?.view).filter((view)=>Boolean(view));
        var unchanged = {
            frame,
            radius,
            views
        };
        if (!media || !views[0] || mediaCorners === MediaCorners.none) return unchanged;
        var touchesTop = media.top - frame.y <= inset + 1;
        var touchesBottom = frame.y + frame.height - media.bottom <= inset + 1;
        if (!touchesTop && !touchesBottom) return unchanged;
        if (mediaCorners === MediaCorners.reround) {
            return {
                ...unchanged,
                mediaRadius: Math.max(MINIMUM_MEDIA_RADIUS, radius - inset)
            };
        }
        var own = await ownRadius(views[0]);
        if (mediaCorners === MediaCorners.concentric) return {
            ...unchanged,
            radius: own + inset
        };
        var top = touchesTop ? media.top : frame.y;
        var bottom = touchesBottom ? media.bottom : frame.y + frame.height;
        return {
            ...unchanged,
            frame: {
                ...frame,
                y: top,
                height: bottom - top
            },
            radius: own
        };
    }
    async function round(view, radius, curve) {
        var layer = await layerOf(view);
        await objc.batch([
            {
                target: layer,
                selector: 'setCornerRadius:',
                args: [
                    radius
                ]
            },
            {
                target: layer,
                selector: 'setCornerCurve:',
                args: [
                    curve
                ]
            }
        ]);
    }
    async function remember(key, view) {
        if (originals.has(key)) return;
        var layer = await layerOf(view);
        var _ref = _sliced_to_array(await objc.batch([
            {
                target: layer,
                selector: 'cornerRadius',
                args: []
            },
            {
                target: layer,
                selector: 'cornerCurve',
                args: []
            }
        ]), 2), radius = _ref[0], curve = _ref[1];
        originals.set(key, {
            view,
            radius: Number(radius),
            curve
        });
    }
    async function restoreView(key) {
        var original = originals.get(key);
        if (!original) return;
        originals.delete(key);
        await round(original.view, original.radius, original.curve);
    }
    async function apply(views, radius) {
        for (var view of views){
            var key = viewKey(objc, view);
            if (key === undefined) continue;
            if (radius === undefined) {
                await restoreView(key);
                continue;
            }
            await remember(key, view);
            await round(view, radius, 'continuous');
        }
    }
    return {
        fit,
        apply,
        async restore () {
            await Promise.all([
                ...originals.keys()
            ].map((key)=>restoreView(key)));
        }
    };
}// Discord's mention yellow, for a bar whose color does not describe as plain components.
var FALLBACK_BAR = {
    red: 0.941,
    green: 0.698,
    blue: 0.196,
    alpha: 1
};
/**
 * @description Reads the components out of a `UIColor` description, such as `UIExtendedSRGBColorSpace 0.9 0.7 0.2 1`.
 * @param description The color's `description`.
 * @returns The color, or `undefined` when the description has no RGB or gray components.
 */ function parseColorDescription(description) {
    if (typeof description !== 'string') return;
    var values = (description.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g) ?? []).map(Number);
    if (description.includes('RGB') && values.length >= 4) {
        var _values = _sliced_to_array(values, 4), red = _values[0], green = _values[1], blue = _values[2], alpha = _values[3];
        return {
            red,
            green,
            blue,
            alpha
        };
    }
    if (description.includes('Gray') && values.length >= 2) {
        var _values1 = _sliced_to_array(values, 2), white = _values1[0], alpha1 = _values1[1];
        return {
            red: white,
            green: white,
            blue: white,
            alpha: alpha1
        };
    }
}
/**
 * @description Colors a bubble whose message mentions the user: an outline in the mention color, and the fill tinted towards it.
 * @param bubble The bubble's color.
 * @param bar Discord's mention bar color, used when the user picked no mention color.
 * @param mention The user's mention color, if any, the outline's opacity and width, and how far the fill tints.
 * @returns The bubble's fill, which keeps the bubble's opacity, and its outline.
 */ function mentionPaint(bubble, bar, param) {
    var color = param.color, alpha = param.alpha, width = param.width, tint = param.tint;
    var mark = color ?? bar;
    var mix = (from, to)=>from + (to - from) * tint;
    return {
        color: {
            red: mix(bubble.red, mark.red),
            green: mix(bubble.green, mark.green),
            blue: mix(bubble.blue, mark.blue),
            alpha: bubble.alpha
        },
        border: {
            color: {
                red: mark.red,
                green: mark.green,
                blue: mark.blue,
                alpha
            },
            width
        }
    };
}
/**
 * @description Fades out the row-wide tint Discord puts behind a message that mentions the user, so the bubble can show the mention instead.
 * @param objc The Objective-C bridge.
 * @returns `apply`, which fades a row's tint and returns its bar color, and `restore`, which shows every faded tint again.
 */ function createMentionHighlight(objc) {
    var faded = new Map();
    return {
        /**
		 * Discord hides the tint on rows without a mention, and fading uses alpha so its own hiding still shows through.
		 * @returns The bar's color when the row shows a mention, otherwise `undefined`.
		 */ async apply (view, bar) {
            if (!view || !bar) return;
            var _ref = _sliced_to_array(await objc.batch([
                {
                    target: view,
                    selector: 'isHidden',
                    args: []
                },
                {
                    target: bar,
                    selector: 'backgroundColor',
                    args: []
                }
            ]), 2), hidden = _ref[0], color = _ref[1];
            if (hidden || !color) return;
            var description = await objc.invokeAsync(color, 'description', []);
            var key = viewKey(objc, view);
            await objc.invokeAsync(view, 'setAlpha:', [
                0
            ]);
            if (key !== undefined) faded.set(key, view);
            return parseColorDescription(description) ?? FALLBACK_BAR;
        },
        async restore () {
            await Promise.all([
                ...faded.values()
            ].map((view)=>objc.invokeAsync(view, 'setAlpha:', [
                    1
                ]).catch(()=>undefined)));
            faded.clear();
        }
    };
}var PRESS_TAG = 0x0b0b2c;
var SHADOW_IVAR = '_shadowView';
var SWIPE_IVAR = '_swipeToReplyView';
var _worklet_14554192107633_init_data = {
    code: "(function subviewsOf_bubbleOverlaysTs1(objc,view){const list=objc.invoke(view,'subviews',[]);return Array.isArray(list)?list:list?objc.array(list):[];})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var subviewsOf$2 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var subviewsOf = function subviewsOf(objc, view) {
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(view, 'subviews', []);
        return Array.isArray(list) ? list : list ? objc.array(list) : [];
    };
    subviewsOf.__closure = {};
    subviewsOf.__workletHash = 14554192107633;
    subviewsOf.__initData = _worklet_14554192107633_init_data;
    subviewsOf.__stackDetails = _e;
    return subviewsOf;
}();
var _worklet_7460999238329_init_data = {
    code: "(function shownBubble_bubbleOverlaysTs2(objc,cell,bubbleTag){const{subviewsOf}=this.__closure;const bubble=objc.invoke(cell,'viewWithTag:',[bubbleTag]);if(!bubble||objc.invoke(bubble,'isHidden',[]))return null;const[fill]=subviewsOf(objc,bubble);return fill!==null&&fill!==void 0?fill:null;})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var shownBubble = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var shownBubble = function shownBubble(objc, cell, bubbleTag) {
        var bubble = objc.invoke(cell, 'viewWithTag:', [
            bubbleTag
        ]);
        if (!bubble || objc.invoke(bubble, 'isHidden', [])) return null;
        var _subviewsOf = _sliced_to_array(subviewsOf$2(objc, bubble), 1), fill = _subviewsOf[0];
        return fill ?? null;
    };
    shownBubble.__closure = {
        subviewsOf: subviewsOf$2
    };
    shownBubble.__workletHash = 7460999238329;
    shownBubble.__initData = _worklet_7460999238329_init_data;
    shownBubble.__stackDetails = _e;
    return shownBubble;
}();
var _worklet_4789745240828_init_data = {
    code: "(function clearColor_bubbleOverlaysTs3(objc){return objc.call(objc.getClass('UIColor'),'clearColor');})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var clearColor$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var clearColor = function clearColor(objc) {
        return objc.call(objc.getClass('UIColor'), 'clearColor');
    };
    clearColor.__closure = {};
    clearColor.__workletHash = 4789745240828;
    clearColor.__initData = _worklet_4789745240828_init_data;
    clearColor.__stackDetails = _e;
    return clearColor;
}();
/**
 * @description Paints Discord's press highlight inside the row's bubble, in its shape, instead of across the message's
 * content view, which is a rectangle the size of the content.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @param bubbleTag The tag of the bubble's holder view in the cell.
 * @param color The highlight's color, or `null` when the press ends.
 * @returns Whether the bubble took the highlight; `false` leaves it to the content view.
 */ var _worklet_12864207126789_init_data = {
    code: "(function paintPress_bubbleOverlaysTs4(objc,cell,bubbleTag,color){const{shownBubble,PRESS_TAG}=this.__closure;const fill=shownBubble(objc,cell,bubbleTag);const holder=fill&&objc.invoke(fill,'superview',[]);const fillMask=fill?objc.invoke(objc.invoke(fill,'layer',[]),'mask',[]):null;if(!fill||!holder||!fillMask)return false;let press=objc.invoke(holder,'viewWithTag:',[PRESS_TAG]);if(!press){press=objc.call(objc.getClass('UIView'),'new');objc.invoke(press,'setTag:',[PRESS_TAG]);objc.invoke(press,'setUserInteractionEnabled:',[false]);objc.invoke(holder,'addSubview:',[press]);}const shape=objc.call(objc.getClass('CAShapeLayer'),'new');objc.invoke(shape,'setFrame:',[objc.invoke(fillMask,'frame',[])]);objc.invoke(shape,'setPath:',[objc.invoke(fillMask,'path',[])]);objc.invoke(press,'setFrame:',[objc.invoke(fill,'frame',[])]);objc.invoke(press,'setBounds:',[objc.invoke(fill,'bounds',[])]);objc.invoke(objc.invoke(press,'layer',[]),'setMask:',[shape]);objc.invoke(press,'setBackgroundColor:',[color]);objc.invoke(press,'setHidden:',[!color]);return true;})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var paintPress = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var paintPress = function paintPress(objc, cell, bubbleTag, color) {
        var fill = shownBubble(objc, cell, bubbleTag);
        var holder = fill && objc.invoke(fill, 'superview', []);
        var fillMask = fill ? objc.invoke(objc.invoke(fill, 'layer', []), 'mask', []) : null;
        if (!fill || !holder || !fillMask) return false;
        var press = objc.invoke(holder, 'viewWithTag:', [
            PRESS_TAG
        ]);
        if (!press) {
            press = objc.call(objc.getClass('UIView'), 'new');
            objc.invoke(press, 'setTag:', [
                PRESS_TAG
            ]);
            objc.invoke(press, 'setUserInteractionEnabled:', [
                false
            ]);
            objc.invoke(holder, 'addSubview:', [
                press
            ]);
        }
        var shape = objc.call(objc.getClass('CAShapeLayer'), 'new');
        objc.invoke(shape, 'setFrame:', [
            objc.invoke(fillMask, 'frame', [])
        ]);
        objc.invoke(shape, 'setPath:', [
            objc.invoke(fillMask, 'path', [])
        ]);
        objc.invoke(press, 'setFrame:', [
            objc.invoke(fill, 'frame', [])
        ]);
        objc.invoke(press, 'setBounds:', [
            objc.invoke(fill, 'bounds', [])
        ]);
        objc.invoke(objc.invoke(press, 'layer', []), 'setMask:', [
            shape
        ]);
        objc.invoke(press, 'setBackgroundColor:', [
            color
        ]);
        objc.invoke(press, 'setHidden:', [
            !color
        ]);
        return true;
    };
    paintPress.__closure = {
        shownBubble,
        PRESS_TAG
    };
    paintPress.__workletHash = 12864207126789;
    paintPress.__initData = _worklet_12864207126789_init_data;
    paintPress.__stackDetails = _e;
    return paintPress;
}();
/**
 * @description Clears the backdrop Discord slides in behind a swiped message, a chat-colored panel with hooked
 * corners and a drop shadow the size of the message's content, which cut into neighbouring bubbles.
 * @param objc The Objective-C bridge.
 * @param cell The message cell being swiped.
 * @param bubbleTag The tag of the bubble's holder view in the cell.
 */ var _worklet_2212647903008_init_data = {
    code: "(function clearSwipeBackdrop_bubbleOverlaysTs5(objc,cell,bubbleTag){const{shownBubble,SWIPE_IVAR,SHADOW_IVAR,clearColor}=this.__closure;if(!shownBubble(objc,cell,bubbleTag))return;const swipe=objc.getIvar(cell,SWIPE_IVAR);const shadow=objc.getIvar(cell,SHADOW_IVAR);if(swipe)objc.invoke(swipe,'setBackgroundColor:',[clearColor(objc)]);if(shadow)objc.invoke(shadow,'setHidden:',[true]);})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var clearSwipeBackdrop = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var clearSwipeBackdrop = function clearSwipeBackdrop(objc, cell, bubbleTag) {
        if (!shownBubble(objc, cell, bubbleTag)) return;
        var swipe = objc.getIvar(cell, SWIPE_IVAR);
        var shadow = objc.getIvar(cell, SHADOW_IVAR);
        if (swipe) objc.invoke(swipe, 'setBackgroundColor:', [
            clearColor$1(objc)
        ]);
        if (shadow) objc.invoke(shadow, 'setHidden:', [
            true
        ]);
    };
    clearSwipeBackdrop.__closure = {
        shownBubble,
        SWIPE_IVAR,
        SHADOW_IVAR,
        clearColor: clearColor$1
    };
    clearSwipeBackdrop.__workletHash = 2212647903008;
    clearSwipeBackdrop.__initData = _worklet_2212647903008_init_data;
    clearSwipeBackdrop.__stackDetails = _e;
    return clearSwipeBackdrop;
}();
/**
 * @description Clears a view's layer color without going through `setBackgroundColor:`, which the press hook watches.
 * @param objc The Objective-C bridge.
 * @param view The view.
 */ var _worklet_8550532680260_init_data = {
    code: "(function clearLayer_bubbleOverlaysTs6(objc,view){const{clearColor}=this.__closure;const layer=objc.invoke(view,'layer',[]);objc.invoke(layer,'setBackgroundColor:',[objc.invoke(clearColor(objc),'CGColor',[])]);})",
    location: "src/native/ios/bubble-overlays.ts",
    version: "3.19.4"
};
var clearLayer = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var clearLayer = function clearLayer(objc, view) {
        var layer = objc.invoke(view, 'layer', []);
        objc.invoke(layer, 'setBackgroundColor:', [
            objc.invoke(clearColor$1(objc), 'CGColor', [])
        ]);
    };
    clearLayer.__closure = {
        clearColor: clearColor$1
    };
    clearLayer.__workletHash = 8550532680260;
    clearLayer.__initData = _worklet_8550532680260_init_data;
    clearLayer.__stackDetails = _e;
    return clearLayer;
}();var FITTED_KEY = '__unboundChatBubbleFittedMedia';
var LOSS_KEY = '__unboundChatBubbleMediaLoss';
var CELL_SEARCH_DEPTH = 12;
var _worklet_10540167820132_init_data = {
    code: "(function fitted_mediaFitTs1(){const{FITTED_KEY}=this.__closure;const holder=globalThis;return holder[FITTED_KEY]??=[];})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var fitted = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var fitted = function fitted() {
        var holder = globalThis;
        return holder[FITTED_KEY] ??= [];
    };
    fitted.__closure = {
        FITTED_KEY
    };
    fitted.__workletHash = 10540167820132;
    fitted.__initData = _worklet_10540167820132_init_data;
    fitted.__stackDetails = _e;
    return fitted;
}();
var _worklet_5311223078555_init_data = {
    code: "(function losses_mediaFitTs2(){const{LOSS_KEY}=this.__closure;const holder=globalThis;return holder[LOSS_KEY]??=new Map();})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var losses = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var losses = function losses() {
        var holder = globalThis;
        return holder[LOSS_KEY] ??= new Map();
    };
    losses.__closure = {
        LOSS_KEY
    };
    losses.__workletHash = 5311223078555;
    losses.__initData = _worklet_5311223078555_init_data;
    losses.__stackDetails = _e;
    return losses;
}();
var _worklet_315746370469_init_data = {
    code: "(function cellKey_mediaFitTs3(objc,cell){return String(objc.invoke(cell,'hash',[]));})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var cellKey = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var cellKey = function cellKey(objc, cell) {
        return String(objc.invoke(cell, 'hash', []));
    };
    cellKey.__closure = {};
    cellKey.__workletHash = 315746370469;
    cellKey.__initData = _worklet_315746370469_init_data;
    cellKey.__stackDetails = _e;
    return cellKey;
}();
var _worklet_1041509413271_init_data = {
    code: "(function cellOf_mediaFitTs4(objc,view,cellClass){const{CELL_SEARCH_DEPTH}=this.__closure;let current=view;for(let depth=0;current&&depth<CELL_SEARCH_DEPTH;depth++){if(objc.className(current)===cellClass)return current;current=objc.invoke(current,'superview',[]);}})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var cellOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var cellOf = function cellOf(objc, view, cellClass) {
        var current = view;
        for(var depth = 0; current && depth < CELL_SEARCH_DEPTH; depth++){
            if (objc.className(current) === cellClass) return current;
            current = objc.invoke(current, 'superview', []);
        }
    };
    cellOf.__closure = {
        CELL_SEARCH_DEPTH
    };
    cellOf.__workletHash = 1041509413271;
    cellOf.__initData = _worklet_1041509413271_init_data;
    cellOf.__stackDetails = _e;
    return cellOf;
}();
/**
 * @description Reads how much shorter a message cell's fitted media drew than Discord laid it out, for its row to shrink by.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @returns The height in points, 0 when nothing in it was fitted.
 */ var _worklet_15019746068269_init_data = {
    code: "(function fittedLoss_mediaFitTs5(objc,cell){const{losses,cellKey}=this.__closure;var _losses$get;return(_losses$get=losses().get(cellKey(objc,cell)))!==null&&_losses$get!==void 0?_losses$get:0;})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var fittedLoss = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var fittedLoss = function fittedLoss(objc, cell) {
        return losses().get(cellKey(objc, cell)) ?? 0;
    };
    fittedLoss.__closure = {
        losses,
        cellKey
    };
    fittedLoss.__workletHash = 15019746068269;
    fittedLoss.__initData = _worklet_15019746068269_init_data;
    fittedLoss.__stackDetails = _e;
    return fittedLoss;
}();
var _worklet_772638347059_init_data = {
    code: "(function sizeOf_mediaFitTs6(raw){var _ref,_boxed$value,_size$width,_size$height;const boxed=raw;const size=(_ref=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed)===null||_ref===void 0?void 0:_ref.size;return{width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var sizeOf$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var sizeOf = function sizeOf(raw) {
        var boxed = raw;
        var size = (boxed?.value ?? boxed)?.size;
        return {
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    sizeOf.__closure = {};
    sizeOf.__workletHash = 772638347059;
    sizeOf.__initData = _worklet_772638347059_init_data;
    sizeOf.__stackDetails = _e;
    return sizeOf;
}();
var _worklet_14326810917077_init_data = {
    code: "(function setScale_mediaFitTs7(objc,view,scale){const{sizeOf}=this.__closure;const{width:width,height:height}=sizeOf(objc.invoke(view,'bounds',[]));const shift=(1-scale)/2;objc.invoke(view,'setTransform:',[objc.struct('CGAffineTransform',{a:scale,b:0,c:0,d:scale,tx:-width*shift,ty:-height*shift})]);})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var setScale = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var setScale = function setScale(objc, view, scale) {
        var _sizeOf = sizeOf$1(objc.invoke(view, 'bounds', [])), width = _sizeOf.width, height = _sizeOf.height;
        var shift = (1 - scale) / 2;
        objc.invoke(view, 'setTransform:', [
            objc.struct('CGAffineTransform', {
                a: scale,
                b: 0,
                c: 0,
                d: scale,
                tx: -width * shift,
                ty: -height * shift
            })
        ]);
    };
    setScale.__closure = {
        sizeOf: sizeOf$1
    };
    setScale.__workletHash = 14326810917077;
    setScale.__initData = _worklet_14326810917077_init_data;
    setScale.__stackDetails = _e;
    return setScale;
}();
var _worklet_5703905526489_init_data = {
    code: "(function fitToHolder_mediaFitTs8(objc,view,cellClass){const{sizeOf,setScale,fitted,cellOf,cellKey,losses}=this.__closure;var _losses$get;const holder=objc.invoke(view,'superview',[]);if(!holder)return false;const own=sizeOf(objc.invoke(view,'bounds',[]));const room=sizeOf(objc.invoke(holder,'bounds',[])).width;const scale=own.width>room+0.5&&room>0?room/own.width:1;setScale(objc,view,scale);const list=fitted();if(scale<1&&!list.some(function(other){return objc.call(other,'isEqual:',view);}))list.push(view);const cell=cellOf(objc,view,cellClass);if(!cell)return false;const key=cellKey(objc,cell);const loss=Math.round(own.height*(1-scale));const before=(_losses$get=losses().get(key))!==null&&_losses$get!==void 0?_losses$get:0;if(loss===before)return false;if(loss)losses().set(key,loss);else losses().delete(key);return true;})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var fitToHolder = function() {
    var _e = [
        new global.Error(),
        -7,
        -27
    ];
    var fitToHolder = function fitToHolder(objc, view, cellClass) {
        var holder = objc.invoke(view, 'superview', []);
        if (!holder) return false;
        var own = sizeOf$1(objc.invoke(view, 'bounds', []));
        var room = sizeOf$1(objc.invoke(holder, 'bounds', [])).width;
        var scale = own.width > room + 0.5 && room > 0 ? room / own.width : 1;
        setScale(objc, view, scale);
        var list = fitted();
        if (scale < 1 && !list.some((other)=>objc.call(other, 'isEqual:', view))) list.push(view);
        var cell = cellOf(objc, view, cellClass);
        if (!cell) return false;
        var key = cellKey(objc, cell);
        var loss = Math.round(own.height * (1 - scale));
        var before = losses().get(key) ?? 0;
        if (loss === before) return false;
        if (loss) losses().set(key, loss);
        else losses().delete(key);
        return true;
    };
    fitToHolder.__closure = {
        sizeOf: sizeOf$1,
        setScale,
        fitted,
        cellOf,
        cellKey,
        losses
    };
    fitToHolder.__workletHash = 5703905526489;
    fitToHolder.__initData = _worklet_5703905526489_init_data;
    fitToHolder.__stackDetails = _e;
    return fitToHolder;
}();
/**
 * @description Scales message media down to the width of the holder Discord lays it in, from its top left corner, so media
 * sized to the whole column stays inside a padded bubble. Hooks `setFrame:` of each media class, which sets the frame
 * untransformed so the scale never feeds back into the size Discord gives it, and `layoutSubviews` for holders that narrow later.
 * @param scope The plugin's UI scope, which removes the hooks on dispose.
 * @param classes The media view classes to fit.
 * @param cellClass The message cell's class, whose row shrinks by the height the media lost.
 * @param onLossChange Runs when a cell's lost height changes, so its row is sized again.
 */ var _worklet_2173027186152_init_data = {
    code: "(function installMediaFit_mediaFitTs9(scope,classes,cellClass,onLossChange){const{losses,cellKey,fitToHolder,setScale}=this.__closure;const objc=scope.objc;objc.hook(cellClass,'prepareForReuse',{after:function({self:self}){losses().delete(cellKey(objc,self));}});function refit(view){try{if(fitToHolder(objc,view,cellClass))onLossChange();}catch(error){console.error(\"[Chat Bubbles] Failed to fit media: \"+String(error));}}for(const name of classes){if(!objc.getClass(name))continue;objc.hook(name,'setFrame:',{replace:function({self:self,args:args,original:original}){setScale(objc,self,1);const result=original(...args);refit(self);return result;}});objc.hook(name,'layoutSubviews',{after:function({self:self}){return refit(self);}});}})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var installMediaFit = function() {
    var _e = [
        new global.Error(),
        -5,
        -27
    ];
    var installMediaFit = function installMediaFit(scope, classes, cellClass, onLossChange) {
        var objc = scope.objc;
        objc.hook(cellClass, 'prepareForReuse', {
            after: (param)=>{
                var self = param.self;
                losses().delete(cellKey(objc, self));
            }
        });
        function refit(view) {
            try {
                if (fitToHolder(objc, view, cellClass)) onLossChange();
            } catch (error) {
                console.error(`[Chat Bubbles] Failed to fit media: ${String(error)}`);
            }
        }
        for (var name of classes){
            if (!objc.getClass(name)) continue;
            objc.hook(name, 'setFrame:', {
                replace: (param)=>{
                    var self = param.self, args = param.args, original = param.original;
                    setScale(objc, self, 1);
                    var result = original(...args);
                    refit(self);
                    return result;
                }
            });
            objc.hook(name, 'layoutSubviews', {
                after: (param)=>{
                    var self = param.self;
                    return refit(self);
                }
            });
        }
    };
    installMediaFit.__closure = {
        losses,
        cellKey,
        fitToHolder,
        setScale
    };
    installMediaFit.__workletHash = 2173027186152;
    installMediaFit.__initData = _worklet_2173027186152_init_data;
    installMediaFit.__stackDetails = _e;
    return installMediaFit;
}();
/**
 * @description Gives the media `installMediaFit` scaled its own size back, once the hooks are gone.
 * @param scope The plugin's UI scope.
 */ var _worklet_2623646928643_init_data = {
    code: "(function unfitMedia_mediaFitTs10(scope){const{fitted,losses,setScale}=this.__closure;const objc=scope.objc;const list=fitted();losses().clear();for(const view of list.splice(0)){try{setScale(objc,view,1);}catch(error){console.error(\"[Chat Bubbles] Failed to restore media: \"+String(error));}}})",
    location: "src/native/ios/media-fit.ts",
    version: "3.19.4"
};
var unfitMedia = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var unfitMedia = function unfitMedia(scope) {
        var objc = scope.objc;
        var list = fitted();
        losses().clear();
        for (var view of list.splice(0)){
            try {
                setScale(objc, view, 1);
            } catch (error) {
                console.error(`[Chat Bubbles] Failed to restore media: ${String(error)}`);
            }
        }
    };
    unfitMedia.__closure = {
        fitted,
        losses,
        setScale
    };
    unfitMedia.__workletHash = 2623646928643;
    unfitMedia.__initData = _worklet_2623646928643_init_data;
    unfitMedia.__stackDetails = _e;
    return unfitMedia;
}();var STATE_KEY = '__unboundChatBubbleRows';
/** Yoga values packed by `yogaValue`: how far the content moves right, how much narrower it lays out, and how far its accessories, such as reactions, sit below it, and Yoga's undefined value. */ /** `inset` is `null` before it is first set. */ var _worklet_13363776386964_init_data = {
    code: "(function holder_rowPaddingTs1(){return globalThis;})",
    location: "src/native/ios/row-padding.ts",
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
    holder.__workletHash = 13363776386964;
    holder.__initData = _worklet_13363776386964_init_data;
    holder.__stackDetails = _e;
    return holder;
}();
var _worklet_2240158273249_init_data = {
    code: "(function sizeOf_rowPaddingTs2(raw){var _boxed$value,_value$size,_size$width,_size$height;const boxed=raw;const value=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed;const size=(_value$size=value===null||value===void 0?void 0:value.size)!==null&&_value$size!==void 0?_value$size:value;return{width:Number((_size$width=size===null||size===void 0?void 0:size.width)!==null&&_size$width!==void 0?_size$width:0),height:Number((_size$height=size===null||size===void 0?void 0:size.height)!==null&&_size$height!==void 0?_size$height:0)};})",
    location: "src/native/ios/row-padding.ts",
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
        var value = boxed?.value ?? boxed;
        var size = value?.size ?? value;
        return {
            width: Number(size?.width ?? 0),
            height: Number(size?.height ?? 0)
        };
    };
    sizeOf.__closure = {};
    sizeOf.__workletHash = 2240158273249;
    sizeOf.__initData = _worklet_2240158273249_init_data;
    sizeOf.__stackDetails = _e;
    return sizeOf;
}();
var _worklet_13362350970463_init_data = {
    code: "(function subviewsOf_rowPaddingTs3(objc,view){const list=objc.invoke(view,'subviews',[]);return Array.isArray(list)?list:list?objc.array(list):[];})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var subviewsOf$1 = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var subviewsOf = function subviewsOf(objc, view) {
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(view, 'subviews', []);
        return Array.isArray(list) ? list : list ? objc.array(list) : [];
    };
    subviewsOf.__closure = {};
    subviewsOf.__workletHash = 13362350970463;
    subviewsOf.__initData = _worklet_13362350970463_init_data;
    subviewsOf.__stackDetails = _e;
    return subviewsOf;
}(); // Discord fills the reply preview's holder only on rows that reply to a message.
var _worklet_2092413378539_init_data = {
    code: "(function replies_rowPaddingTs4(objc,cell){const{subviewsOf}=this.__closure;const holder=objc.getIvar(cell,'_headerView');return Boolean(holder&&subviewsOf(objc,holder).length>0&&!objc.invoke(holder,'isHidden',[]));})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var replies = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var replies = function replies(objc, cell) {
        var holder = objc.getIvar(cell, '_headerView');
        return Boolean(holder && subviewsOf$1(objc, holder).length > 0 && !objc.invoke(holder, 'isHidden', []));
    };
    replies.__closure = {
        subviewsOf: subviewsOf$1
    };
    replies.__workletHash = 2092413378539;
    replies.__initData = _worklet_2092413378539_init_data;
    replies.__stackDetails = _e;
    return replies;
}(); // Discord hides the author's name on rows that continue a group, before it sizes or lays them out.
var _worklet_9957963535349_init_data = {
    code: "(function roomOf_rowPaddingTs5(objc,cell,rooms){const{replies}=this.__closure;const header=objc.getIvar(cell,'_messageHeaderView');if(header&&objc.invoke(header,'isHidden',[]))return rooms.next;return replies(objc,cell)?rooms.reply:rooms.first;})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var roomOf = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var roomOf = function roomOf(objc, cell, rooms) {
        var header = objc.getIvar(cell, '_messageHeaderView');
        if (header && objc.invoke(header, 'isHidden', [])) return rooms.next;
        return replies(objc, cell) ? rooms.reply : rooms.first;
    };
    roomOf.__closure = {
        replies
    };
    roomOf.__workletHash = 9957963535349;
    roomOf.__initData = _worklet_9957963535349_init_data;
    roomOf.__stackDetails = _e;
    return roomOf;
}();
var _worklet_8267930356_init_data = {
    code: "(function swipeOffset_rowPaddingTs6(objc,content){const{sizeOf}=this.__closure;var _x,_ref,_center$value;const center=objc.invoke(content,'center',[]);const width=sizeOf(objc.invoke(content,'bounds',[])).width;const x=Number((_x=(_ref=(_center$value=center===null||center===void 0?void 0:center.value)!==null&&_center$value!==void 0?_center$value:center)===null||_ref===void 0?void 0:_ref.x)!==null&&_x!==void 0?_x:0)-width/2;return Number.isFinite(x)?x:0;})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var swipeOffset = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var swipeOffset = function swipeOffset(objc, content) {
        var center = objc.invoke(content, 'center', []);
        var width = sizeOf(objc.invoke(content, 'bounds', [])).width;
        var x = Number((center?.value ?? center)?.x ?? 0) - width / 2;
        return Number.isFinite(x) ? x : 0;
    };
    swipeOffset.__closure = {
        sizeOf
    };
    swipeOffset.__workletHash = 8267930356;
    swipeOffset.__initData = _worklet_8267930356_init_data;
    swipeOffset.__stackDetails = _e;
    return swipeOffset;
}();
var _worklet_7098861271170_init_data = {
    code: "(function keepOffset_rowPaddingTs7(objc,content,offset){const{sizeOf}=this.__closure;var _y,_ref,_center$value;const center=objc.invoke(content,'center',[]);const width=sizeOf(objc.invoke(content,'bounds',[])).width;objc.invoke(content,'setCenter:',[objc.struct('CGPoint',{x:offset+width/2,y:Number((_y=(_ref=(_center$value=center===null||center===void 0?void 0:center.value)!==null&&_center$value!==void 0?_center$value:center)===null||_ref===void 0?void 0:_ref.y)!==null&&_y!==void 0?_y:0)})]);})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var keepOffset = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var keepOffset = function keepOffset(objc, content, offset) {
        var center = objc.invoke(content, 'center', []);
        var width = sizeOf(objc.invoke(content, 'bounds', [])).width;
        objc.invoke(content, 'setCenter:', [
            objc.struct('CGPoint', {
                x: offset + width / 2,
                y: Number((center?.value ?? center)?.y ?? 0)
            })
        ]);
    };
    keepOffset.__closure = {
        sizeOf
    };
    keepOffset.__workletHash = 7098861271170;
    keepOffset.__initData = _worklet_7098861271170_init_data;
    keepOffset.__stackDetails = _e;
    return keepOffset;
}(); // The content sits between the row's rooms; `undefined` when the row has none.
var _worklet_15801374038022_init_data = {
    code: "(function originX_rowPaddingTs8(raw){var _origin$x,_ref,_boxed$value;const boxed=raw;const x=Number((_origin$x=(_ref=(_boxed$value=boxed===null||boxed===void 0?void 0:boxed.value)!==null&&_boxed$value!==void 0?_boxed$value:boxed)===null||_ref===void 0||(_ref=_ref.origin)===null||_ref===void 0?void 0:_ref.x)!==null&&_origin$x!==void 0?_origin$x:0);return Number.isFinite(x)?x:0;})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var originX = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var originX = function originX(raw) {
        var boxed = raw;
        var x = Number((boxed?.value ?? boxed)?.origin?.x ?? 0);
        return Number.isFinite(x) ? x : 0;
    };
    originX.__closure = {};
    originX.__workletHash = 15801374038022;
    originX.__initData = _worklet_15801374038022_init_data;
    originX.__stackDetails = _e;
    return originX;
}();
var _worklet_12232036298379_init_data = {
    code: "(function paddedFrame_rowPaddingTs9(objc,cell,rooms,x=0){const{roomOf,sizeOf}=this.__closure;const room=roomOf(objc,cell,rooms);if(room.top+room.bottom<=0){return undefined;}const bounds=sizeOf(objc.invoke(cell,'bounds',[]));return objc.struct('CGRect',{origin:{x:x,y:room.top},size:{width:bounds.width,height:Math.max(0,bounds.height-room.top-room.bottom)}});})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var paddedFrame = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var paddedFrame = function paddedFrame(objc, cell, rooms) {
        var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
        var room = roomOf(objc, cell, rooms);
        if (room.top + room.bottom <= 0) {
            return undefined;
        }
        var bounds = sizeOf(objc.invoke(cell, 'bounds', []));
        return objc.struct('CGRect', {
            origin: {
                x,
                y: room.top
            },
            size: {
                width: bounds.width,
                height: Math.max(0, bounds.height - room.top - room.bottom)
            }
        });
    };
    paddedFrame.__closure = {
        roomOf,
        sizeOf
    };
    paddedFrame.__workletHash = 12232036298379;
    paddedFrame.__initData = _worklet_12232036298379_init_data;
    paddedFrame.__stackDetails = _e;
    return paddedFrame;
}(); // Discord lays a message's accessories, such as its reactions, in a holder below the content, empty when it has none.
// A margin above a filled holder moves them below the bubble, and Yoga grows the row to fit.
var _worklet_2894391613637_init_data = {
    code: "(function spaceAccessories_rowPaddingTs10(objc,content,{below:below,none:none}){const{subviewsOf}=this.__closure;const column=objc.invoke(content,'superview',[]);const siblings=column?subviewsOf(objc,column):[];let after=false;for(const holder of siblings){if(!after){after=Boolean(objc.invoke(holder,'isEqual:',[content]));continue;}const yoga=objc.invoke(holder,'yoga',[]);const filled=subviewsOf(objc,holder).length>0;if(yoga)objc.invoke(yoga,'setMarginTop:',[filled?below:none]);}})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var spaceAccessories = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var spaceAccessories = function spaceAccessories(objc, content, param) {
        var below = param.below, none = param.none;
        var column = objc.invoke(content, 'superview', []);
        var siblings = column ? subviewsOf$1(objc, column) : [];
        var after = false;
        for (var holder of siblings){
            if (!after) {
                after = Boolean(objc.invoke(holder, 'isEqual:', [
                    content
                ]));
                continue;
            }
            var yoga = objc.invoke(holder, 'yoga', []);
            var filled = subviewsOf$1(objc, holder).length > 0;
            if (yoga) objc.invoke(yoga, 'setMarginTop:', [
                filled ? below : none
            ]);
        }
    };
    spaceAccessories.__closure = {
        subviewsOf: subviewsOf$1
    };
    spaceAccessories.__workletHash = 2894391613637;
    spaceAccessories.__initData = _worklet_2894391613637_init_data;
    spaceAccessories.__stackDetails = _e;
    return spaceAccessories;
}(); // Discord lays a cell out with Yoga. Offsetting the content's node moves it with the decorations it positions
// absolutely, such as a forward's bar, and padding its right side narrows the text and media it lays out.
var _worklet_8626224007843_init_data = {
    code: "(function insetContent_rowPaddingTs11(objc,cell,inset){const{spaceAccessories}=this.__closure;const content=objc.invoke(cell,'messageContentView',[]);const yoga=content?objc.invoke(content,'yoga',[]):null;if(!yoga){return;}objc.invoke(yoga,'setLeft:',[inset.left]);objc.invoke(yoga,'setPaddingRight:',[inset.right]);spaceAccessories(objc,content,inset);})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var insetContent = function() {
    var _e = [
        new global.Error(),
        -2,
        -27
    ];
    var insetContent = function insetContent(objc, cell, inset) {
        var content = objc.invoke(cell, 'messageContentView', []);
        var yoga = content ? objc.invoke(content, 'yoga', []) : null;
        if (!yoga) {
            return;
        }
        // Yoga marks its node dirty only when a value changes, so repeating the same inset costs no layout.
        objc.invoke(yoga, 'setLeft:', [
            inset.left
        ]);
        objc.invoke(yoga, 'setPaddingRight:', [
            inset.right
        ]);
        spaceAccessories(objc, content, inset);
    };
    insetContent.__closure = {
        spaceAccessories
    };
    insetContent.__workletHash = 8626224007843;
    insetContent.__initData = _worklet_8626224007843_init_data;
    insetContent.__stackDetails = _e;
    return insetContent;
}();
/**
 * @description Makes every message row taller by the room set with `setRowRoom` above and below its content, by whether it starts a group, and moves its content in from both sides by the inset, so bubbles keep their full padding where Discord packs rows tightly. Discord sizes its rows with `sizeThatFits:`, so growing that result grows the row, and insetting first wraps the content to the narrower width.
 * @param scope The plugin's UI scope, which removes every hook on dispose.
 * @param messageCell The message cell's class name.
 * @param contentView The class of a table cell's content view.
 * @param followTags The tags of the plugin's views in the cell, which slide with swipe to reply.
 */ var _worklet_2580767751933_init_data = {
    code: "(function installRowPadding_rowPaddingTs12(scope,messageCell,contentView,followTags){const{holder,STATE_KEY,insetContent,isStandaloneCell,sizeOf,roomOf,fittedLoss,swipeOffset,swipeIndicator,paddedFrame,keepOffset,originX,paintPress,clearLayer,clearSwipeBackdrop,followSwipe}=this.__closure;const objc=scope.objc;const none={top:0,bottom:0};const state={rooms:{first:none,next:none,reply:none},inset:null};const[bubbleTag=0]=followTags;holder()[STATE_KEY]=state;function insetRow(cell){if(state.inset===null)return;try{insetContent(objc,cell,state.inset);}catch(error){console.error(\"[Chat Bubbles] Failed to inset a message row: \"+String(error));}}objc.hook(messageCell,'sizeThatFits:',{replace:function({self:self,args:args,original:original}){if(isStandaloneCell(objc,self))return original(...args);insetRow(self);const size=sizeOf(original(...args));const room=roomOf(objc,self,state.rooms);const lost=fittedLoss(objc,self);return objc.struct('CGSize',{width:size.width,height:size.height+room.top+room.bottom-lost});}});const swipeOffsets=new Map();objc.hook(messageCell,'layoutSubviews',{before:function({self:self}){if(isStandaloneCell(objc,self))return;insetRow(self);const content=objc.invoke(self,'contentView',[]);if(!content)return;const offset=swipeOffset(objc,content);const indicator=offset===0?null:swipeIndicator(objc,content);swipeOffsets.set(String(objc.call(self,'hash')),{offset:offset,indicator:indicator,frame:indicator?objc.invoke(indicator,'frame',[]):undefined});},after:function({self:self}){try{var _swipe$offset;const key=String(objc.call(self,'hash'));const swipe=swipeOffsets.get(key);const offset=(_swipe$offset=swipe===null||swipe===void 0?void 0:swipe.offset)!==null&&_swipe$offset!==void 0?_swipe$offset:0;const content=objc.invoke(self,'contentView',[]);const frame=isStandaloneCell(objc,self)?undefined:paddedFrame(objc,self,state.rooms,offset);swipeOffsets.delete(key);if(frame)objc.invoke(content,'setFrame:',[frame]);else if(offset!==0)keepOffset(objc,content,offset);if(swipe!==null&&swipe!==void 0&&swipe.indicator&&swipe.frame){objc.invoke(swipe.indicator,'setFrame:',[swipe.frame]);}}catch(error){console.error(\"[Chat Bubbles] Failed to centre a message row: \"+String(error));}}});objc.hook(contentView,'setFrame:',{replace:function({self:self,args:args,original:original}){let frame;try{const cell=objc.invoke(self,'superview',[]);frame=cell&&objc.className(cell)===messageCell&&!isStandaloneCell(objc,cell)?paddedFrame(objc,cell,state.rooms,originX(args[0])):undefined;}catch(error){console.error(\"[Chat Bubbles] Failed to keep a message row centred: \"+String(error));}const result=frame?original(frame):original(...args);follow(self);return result;}});objc.hook(contentView,'setBackgroundColor:',{after:function({self:self,args:args}){try{const cell=objc.invoke(self,'superview',[]);if(!cell||objc.className(cell)!==messageCell||isStandaloneCell(objc,cell))return;if(paintPress(objc,cell,bubbleTag,args[0])){clearLayer(objc,self);}}catch(error){console.error(\"[Chat Bubbles] Failed to highlight a bubble: \"+String(error));}}});objc.hook(messageCell,'handlePan:',{after:function({self:self}){const content=objc.invoke(self,'contentView',[]);if(content)follow(content);if(!isStandaloneCell(objc,self))clearSwipeBackdrop(objc,self,bubbleTag);}});function follow(content){try{const cell=objc.invoke(content,'superview',[]);if(cell&&objc.className(cell)===messageCell)followSwipe(objc,content,followTags);}catch(error){console.error(\"[Chat Bubbles] Failed to follow a swipe: \"+String(error));}}})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var installRowPadding = function() {
    var _e = [
        new global.Error(),
        -17,
        -27
    ];
    var installRowPadding = function installRowPadding(scope, messageCell, contentView, followTags) {
        var objc = scope.objc;
        var none = {
            top: 0,
            bottom: 0
        };
        var state = {
            rooms: {
                first: none,
                next: none,
                reply: none
            },
            inset: null
        };
        var _followTags = _sliced_to_array(followTags, 1), tmp = _followTags[0], bubbleTag = tmp === void 0 ? 0 : tmp;
        holder()[STATE_KEY] = state;
        function insetRow(cell) {
            if (state.inset === null) return;
            try {
                insetContent(objc, cell, state.inset);
            } catch (error) {
                console.error(`[Chat Bubbles] Failed to inset a message row: ${String(error)}`);
            }
        }
        objc.hook(messageCell, 'sizeThatFits:', {
            replace: (param)=>{
                var self = param.self, args = param.args, original = param.original;
                if (isStandaloneCell(objc, self)) return original(...args);
                insetRow(self);
                var size = sizeOf(original(...args));
                var room = roomOf(objc, self, state.rooms);
                var lost = fittedLoss(objc, self);
                return objc.struct('CGSize', {
                    width: size.width,
                    height: size.height + room.top + room.bottom - lost
                });
            }
        });
        // UIKit lays the content view over the whole cell; moving it down by the room above puts the content back between its rooms.
        var swipeOffsets = new Map();
        objc.hook(messageCell, 'layoutSubviews', {
            before: (param)=>{
                var self = param.self;
                if (isStandaloneCell(objc, self)) return;
                insetRow(self);
                var content = objc.invoke(self, 'contentView', []);
                if (!content) return;
                var offset = swipeOffset(objc, content);
                var indicator = offset === 0 ? null : swipeIndicator(objc, content);
                swipeOffsets.set(String(objc.call(self, 'hash')), {
                    offset,
                    indicator,
                    frame: indicator ? objc.invoke(indicator, 'frame', []) : undefined
                });
            },
            after: (param)=>{
                var self = param.self;
                try {
                    var key = String(objc.call(self, 'hash'));
                    var swipe = swipeOffsets.get(key);
                    var offset = swipe?.offset ?? 0;
                    var content = objc.invoke(self, 'contentView', []);
                    var frame = isStandaloneCell(objc, self) ? undefined : paddedFrame(objc, self, state.rooms, offset);
                    swipeOffsets.delete(key);
                    if (frame) objc.invoke(content, 'setFrame:', [
                        frame
                    ]);
                    else if (offset !== 0) keepOffset(objc, content, offset);
                    if (swipe?.indicator && swipe.frame) {
                        objc.invoke(swipe.indicator, 'setFrame:', [
                            swipe.frame
                        ]);
                    }
                } catch (error) {
                    console.error(`[Chat Bubbles] Failed to centre a message row: ${String(error)}`);
                }
            }
        });
        // UIKit also sets the content's frame outside a layout, such as while scrolling, which would show the content
        // out of line with its bubble and avatar until the next layout.
        objc.hook(contentView, 'setFrame:', {
            replace: (param)=>{
                var self = param.self, args = param.args, original = param.original;
                var frame;
                try {
                    var cell = objc.invoke(self, 'superview', []);
                    frame = cell && objc.className(cell) === messageCell && !isStandaloneCell(objc, cell) ? paddedFrame(objc, cell, state.rooms, originX(args[0])) : undefined;
                } catch (error) {
                    console.error(`[Chat Bubbles] Failed to keep a message row centred: ${String(error)}`);
                }
                var result = frame ? original(frame) : original(...args);
                follow(self);
                return result;
            }
        });
        objc.hook(contentView, 'setBackgroundColor:', {
            after: (param)=>{
                var self = param.self, args = param.args;
                try {
                    var cell = objc.invoke(self, 'superview', []);
                    if (!cell || objc.className(cell) !== messageCell || isStandaloneCell(objc, cell)) return;
                    if (paintPress(objc, cell, bubbleTag, args[0])) {
                        clearLayer(objc, self);
                    }
                } catch (error) {
                    console.error(`[Chat Bubbles] Failed to highlight a bubble: ${String(error)}`);
                }
            }
        });
        objc.hook(messageCell, 'handlePan:', {
            after: (param)=>{
                var self = param.self;
                var content = objc.invoke(self, 'contentView', []);
                if (content) follow(content);
                if (!isStandaloneCell(objc, self)) clearSwipeBackdrop(objc, self, bubbleTag);
            }
        });
        function follow(content) {
            try {
                var cell = objc.invoke(content, 'superview', []);
                if (cell && objc.className(cell) === messageCell) followSwipe(objc, content, followTags);
            } catch (error) {
                console.error(`[Chat Bubbles] Failed to follow a swipe: ${String(error)}`);
            }
        }
    };
    installRowPadding.__closure = {
        holder,
        STATE_KEY,
        insetContent,
        isStandaloneCell,
        sizeOf,
        roomOf,
        fittedLoss,
        swipeOffset,
        swipeIndicator,
        paddedFrame,
        keepOffset,
        originX,
        paintPress,
        clearLayer,
        clearSwipeBackdrop,
        followSwipe
    };
    installRowPadding.__workletHash = 2580767751933;
    installRowPadding.__initData = _worklet_2580767751933_init_data;
    installRowPadding.__stackDetails = _e;
    return installRowPadding;
}();
/**
 * @description Sets how much each message row grows above and below its content, in points, and how far its content is padded in; no room and Yoga's undefined value leave Discord's rows alone.
 * @param rooms The extra height of rows that start a group and of rows that continue one.
 * @param inset The content's offset and right padding, packed by `yogaValue`.
 */ var _worklet_170060297389_init_data = {
    code: "(function setRowRoom_rowPaddingTs13(rooms,inset){const{holder,STATE_KEY}=this.__closure;const state=holder()[STATE_KEY];if(state){state.rooms=rooms;state.inset=inset;}})",
    location: "src/native/ios/row-padding.ts",
    version: "3.19.4"
};
var setRowRoom = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var setRowRoom = function setRowRoom(rooms, inset) {
        var state = holder()[STATE_KEY];
        if (state) {
            state.rooms = rooms;
            state.inset = inset;
        }
    };
    setRowRoom.__closure = {
        holder,
        STATE_KEY
    };
    setRowRoom.__workletHash = 170060297389;
    setRowRoom.__initData = _worklet_170060297389_init_data;
    setRowRoom.__stackDetails = _e;
    return setRowRoom;
}();/**
 * @description Asks each chat table to size its rows again, so a new row room or inset applies to the rows on screen. One batch without animation, so stopping leaves no frame of tall rows without bubbles.
 * @param objc The Objective-C bridge.
 */ async function resizeRows(objc) {
    var tables = new Map();
    var cells = await findVisibleCells(objc, IOSClass.messageCell);
    var parents = await objc.batch(cells.map((cell)=>({
            target: cell,
            selector: 'superview',
            args: []
        })));
    for (var parent of parents){
        var table = parent;
        var key = table ? viewKey(objc, table) : undefined;
        if (table && key !== undefined) tables.set(key, table);
    }
    if (!tables.size) return;
    var UIView = objc.getClass('UIView');
    await objc.batch([
        {
            target: UIView,
            selector: 'setAnimationsEnabled:',
            args: [
                false
            ]
        },
        ...[
            ...tables.values()
        ].flatMap((table)=>[
                {
                    target: table,
                    selector: 'beginUpdates',
                    args: []
                },
                {
                    target: table,
                    selector: 'endUpdates',
                    args: []
                }
            ]),
        {
            target: UIView,
            selector: 'setAnimationsEnabled:',
            args: [
                true
            ]
        }
    ]);
}/** The cell's views whose drawing `moveView` shifts through their bounds: the reply preview's holder, the name row, then the avatar. */ var MOVED_VIEWS = [
    '_headerView',
    '_messageHeaderView',
    '_avatarWrapperView'
];
var _worklet_3433832884024_init_data = {
    code: "(function shifted_movedTapsTs1(objc,view){var _raw$value,_rect$origin$value,_rect$origin,_origin$x,_origin$y;const raw=objc.invoke(view,'bounds',[]);const rect=(_raw$value=raw===null||raw===void 0?void 0:raw.value)!==null&&_raw$value!==void 0?_raw$value:raw;const origin=(_rect$origin$value=rect===null||rect===void 0||(_rect$origin=rect.origin)===null||_rect$origin===void 0?void 0:_rect$origin.value)!==null&&_rect$origin$value!==void 0?_rect$origin$value:rect===null||rect===void 0?void 0:rect.origin;return Boolean(Number((_origin$x=origin===null||origin===void 0?void 0:origin.x)!==null&&_origin$x!==void 0?_origin$x:0)||Number((_origin$y=origin===null||origin===void 0?void 0:origin.y)!==null&&_origin$y!==void 0?_origin$y:0));})",
    location: "src/native/ios/moved-taps.ts",
    version: "3.19.4"
};
var shifted = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var shifted = function shifted(objc, view) {
        var raw = objc.invoke(view, 'bounds', []);
        var rect = raw?.value ?? raw;
        var origin = rect?.origin?.value ?? rect?.origin;
        return Boolean(Number(origin?.x ?? 0) || Number(origin?.y ?? 0));
    };
    shifted.__closure = {};
    shifted.__workletHash = 3433832884024;
    shifted.__initData = _worklet_3433832884024_init_data;
    shifted.__stackDetails = _e;
    return shifted;
}();
var _worklet_1017574722022_init_data = {
    code: "(function subviewsOf_movedTapsTs2(objc,view){const list=objc.invoke(view,'subviews',[]);return Array.isArray(list)?list:list?objc.array(list):[];})",
    location: "src/native/ios/moved-taps.ts",
    version: "3.19.4"
};
var subviewsOf = function() {
    var _e = [
        new global.Error(),
        1,
        -27
    ];
    var subviewsOf = function subviewsOf(objc, view) {
        // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
        var list = objc.invoke(view, 'subviews', []);
        return Array.isArray(list) ? list : list ? objc.array(list) : [];
    };
    subviewsOf.__closure = {};
    subviewsOf.__workletHash = 1017574722022;
    subviewsOf.__initData = _worklet_1017574722022_init_data;
    subviewsOf.__stackDetails = _e;
    return subviewsOf;
}(); // A shifted holder still tests touches against its own bounds, which no longer cover what it draws, so its
// subviews are asked directly, each at the point converted through the shift, and keep their own gestures.
var _worklet_6033033126312_init_data = {
    code: "(function hitMoved_movedTapsTs3(objc,cell,point,event){const{MOVED_VIEWS,shifted,subviewsOf}=this.__closure;for(const name of MOVED_VIEWS){const holder=objc.getIvar(cell,name);if(!holder||objc.invoke(holder,'isHidden',[])||!shifted(objc,holder))continue;for(const view of subviewsOf(objc,holder).reverse()){const local=objc.invoke(view,'convertPoint:fromView:',[point,cell]);const hit=objc.invoke(view,'hitTest:withEvent:',[local,event]);if(hit)return hit;}}return null;})",
    location: "src/native/ios/moved-taps.ts",
    version: "3.19.4"
};
var hitMoved = function() {
    var _e = [
        new global.Error(),
        -4,
        -27
    ];
    var hitMoved = function hitMoved(objc, cell, point, event) {
        for (var name of MOVED_VIEWS){
            var holder = objc.getIvar(cell, name);
            if (!holder || objc.invoke(holder, 'isHidden', []) || !shifted(objc, holder)) continue;
            for (var view of subviewsOf(objc, holder).reverse()){
                var local = objc.invoke(view, 'convertPoint:fromView:', [
                    point,
                    cell
                ]);
                var hit = objc.invoke(view, 'hitTest:withEvent:', [
                    local,
                    event
                ]);
                if (hit) return hit;
            }
        }
        return null;
    };
    hitMoved.__closure = {
        MOVED_VIEWS,
        shifted,
        subviewsOf
    };
    hitMoved.__workletHash = 6033033126312;
    hitMoved.__initData = _worklet_6033033126312_init_data;
    hitMoved.__stackDetails = _e;
    return hitMoved;
}();
/**
 * @description Sends touches on a message row's moved name, avatar and reply preview to Discord's own views where they are drawn, so tapping the reply still jumps to its message and tapping the name or avatar still opens the profile.
 * @param scope The plugin's UI scope, which removes the hook on dispose.
 * @param messageCell The message cell's class name.
 */ var _worklet_12620048353522_init_data = {
    code: "(function installMovedTaps_movedTapsTs4(scope,messageCell){const{isStandaloneCell,hitMoved}=this.__closure;const objc=scope.objc;objc.hook(messageCell,'hitTest:withEvent:',{replace:function({self:self,args:args,original:original}){try{const hit=isStandaloneCell(objc,self)?undefined:hitMoved(objc,self,args[0],args[1]);if(hit)return hit;}catch(error){console.error(\"[Chat Bubbles] Failed to find the touched view of a message row: \"+String(error));}return original(...args);}});})",
    location: "src/native/ios/moved-taps.ts",
    version: "3.19.4"
};
var installMovedTaps = function() {
    var _e = [
        new global.Error(),
        -3,
        -27
    ];
    var installMovedTaps = function installMovedTaps(scope, messageCell) {
        var objc = scope.objc;
        objc.hook(messageCell, 'hitTest:withEvent:', {
            replace: (param)=>{
                var self = param.self, args = param.args, original = param.original;
                try {
                    var hit = isStandaloneCell(objc, self) ? undefined : hitMoved(objc, self, args[0], args[1]);
                    if (hit) return hit;
                } catch (error) {
                    console.error(`[Chat Bubbles] Failed to find the touched view of a message row: ${String(error)}`);
                }
                return original(...args);
            }
        });
    };
    installMovedTaps.__closure = {
        isStandaloneCell,
        hitMoved
    };
    installMovedTaps.__workletHash = 12620048353522;
    installMovedTaps.__initData = _worklet_12620048353522_init_data;
    installMovedTaps.__stackDetails = _e;
    return installMovedTaps;
}();var YOGA_UNIT_POINT = 1;
/**
 * @description Packs a Yoga `YGValue` (a float and its unit) into the bytes of a double. The bridge passes a number as an `NSNumber`, whose 8 bytes fill an 8-byte struct argument.
 * @param points The value in points, or `undefined` for Yoga's undefined value, which leaves the side unpadded.
 * @returns The packed value, to pass as a `YGValue` argument.
 */ function yogaValue(points) {
    var bytes = new DataView(new ArrayBuffer(8));
    bytes.setFloat32(0, points ?? Number.NaN, true);
    bytes.setInt32(4, points === undefined ? 0 : YOGA_UNIT_POINT, true);
    return bytes.getFloat64(0, true);
}
/**
 * @description Packs the content inset for the UI thread: the content moves right by the inset and lays out narrower by both sides' worth, and its accessories sit the gap below it.
 * @param inset The inset in points; 0 leaves Discord's layout alone.
 * @param below The gap above the content's accessories, such as reactions, in points; 0 leaves them where Discord puts them.
 * @returns The packed Yoga offset, right padding and accessory margin, and Yoga's undefined value.
 */ function packInset(inset) {
    var below = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    return {
        ...inset ? {
            left: yogaValue(inset),
            right: yogaValue(inset * 2)
        } : {
            left: yogaValue(),
            right: yogaValue()
        },
        below: below ? yogaValue(below) : yogaValue(),
        none: yogaValue()
    };
}
/**
 * @description Removes the content inset and the accessories' margin from message cells, including those waiting for reuse, which no sizing pass reaches once the hooks are gone; Discord lays them out again only when their rows are resized.
 * @param objc The Objective-C bridge.
 * @param cells Every message cell in the windows.
 */ async function removeContentInsets(objc, cells) {
    var unset = yogaValue();
    await Promise.all(cells.map((cell)=>objc.batch([
            {
                target: cell,
                selector: 'messageContentView',
                args: []
            },
            {
                target: {
                    $nativeBatchResult: 0
                },
                selector: 'yoga',
                args: []
            },
            {
                target: {
                    $nativeBatchResult: 0
                },
                selector: 'superview',
                args: []
            },
            {
                target: {
                    $nativeBatchResult: 2
                },
                selector: 'subviews',
                args: []
            }
        ]).then(async (param)=>{
            var _param = _sliced_to_array(param, 4), content = _param[0], contentYoga = _param[1], list = _param[3];
            if (contentYoga) {
                await objc.invokeAsync(contentYoga, 'setLeft:', [
                    unset
                ]);
                await objc.invokeAsync(contentYoga, 'setPaddingRight:', [
                    unset
                ]);
            }
            // UNKNOWN: `subviews` comes back as a JS array or an `NSArray` handle.
            var siblings = Array.isArray(list) ? list : list ? objc.array(list) : [];
            for (var view of siblings){
                if (objc.call(view, 'isEqual:', content)) continue;
                var yoga = await objc.invokeAsync(view, 'yoga', []);
                if (yoga) await objc.invokeAsync(yoga, 'setMarginTop:', [
                    unset
                ]);
            }
            await objc.invokeAsync(cell, 'setNeedsLayout', []);
        }).catch((error)=>logger.warn('Failed to remove the content inset of a message cell:', error))));
}var FRAME_TOLERANCE = 2;
function describeBox(param) {
    var x = param.x, y = param.y, width = param.width, height = param.height;
    return [
        x,
        y,
        width,
        height
    ].map((value)=>Math.round(value)).join(',');
}
/**
 * @description Finds bubbles that are missing from the rows on screen, or no longer match their messages.
 * @param checks The bridge, the drawn bubbles and how the drawer measures and fits a cell.
 * @returns `missing` and `stale`, which each list one line per wrong bubble.
 */ function createBubbleChecks(param) {
    var objc = param.objc, bubbles = param.bubbles, pending = param.pending, isNested = param.isNested, measure = param.measure, cleared = param.cleared;
    async function missing() {
        var found = [];
        for (var cell of (await findVisibleCells(objc, IOSClass.messageCell))){
            var key = viewKey(objc, cell);
            if (key === undefined || pending(key) || await isNested(key, cell)) continue;
            var bubble = bubbles.get(key)?.bubble;
            var shown = bubble && !await objc.invokeAsync(bubble, 'isHidden', []);
            if (!shown && await measure(cell).catch(()=>undefined)) {
                found.push(`${key} has no bubble`);
            }
        }
        return found;
    }
    async function stale() {
        var found = [];
        for (var ref of bubbles){
            var _ref = _sliced_to_array(ref, 2), key = _ref[0], _ref_ = _ref[1], cell = _ref_.cell, bubble = _ref_.bubble;
            if (pending(key) || await objc.invokeAsync(bubble, 'isHidden', [])) continue;
            var measured = await measure(cell).catch(()=>undefined);
            if (!measured) continue;
            var drawn = readRect$1(await objc.invokeAsync(bubble, 'frame', []));
            var needed = cleared(key, measured.frame, measured.height, measured.reach);
            if (frameDrift(drawn, needed) > FRAME_TOLERANCE) {
                found.push(`${key} does not match its message (drawn ${describeBox(drawn)}, needed ${describeBox(needed)})`);
            }
        }
        return found;
    }
    return {
        missing,
        stale
    };
}function _type_of(obj) {
    "@swc/helpers - typeof";

    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}function hasSize(node) {
    return node.frame.width > 0 && node.frame.height > 0;
}
function shows(node) {
    return node.visible && hasSize(node);
}
function isMedia(node) {
    return MEDIA_VIEW_CLASSES.includes(node.className) || node.className.includes('Sticker');
}
function isText(node) {
    return MESSAGE_TEXT_VIEW_CLASSES.some((name)=>name === node.className) && Boolean(node.text);
}
function childrenOf(nodes, parent) {
    return nodes.flatMap((node, index)=>node.parent === parent ? [
            index
        ] : []);
}
function absolute(nodes, index) {
    var _nodes_index_frame = nodes[index].frame, width = _nodes_index_frame.width, height = _nodes_index_frame.height;
    var x = 0;
    var y = 0;
    for(var current = index; current > 0; current = nodes[current].parent){
        x += nodes[current].frame.x;
        y += nodes[current].frame.y;
    }
    return {
        x,
        y,
        width,
        height
    };
}
function hasContent(nodes, index) {
    var node = nodes[index];
    if (!shows(node) || node.className === IOSClass.reactions) return false;
    if (isMedia(node) || isText(node)) return true;
    return childrenOf(nodes, index).some((child)=>hasContent(nodes, child));
}
// The author's avatar sits in the gutter, left of every avatar a message shows, such as an invite's server icon,
// which can be larger. Among avatars level with each other, the largest is the author's.
function authorAvatar(nodes) {
    var best;
    nodes.forEach((node, index)=>{
        var area = node.frame.width * node.frame.height;
        if (node.className !== IOSClass.avatar || area <= 0) return;
        var x = absolute(nodes, index).x;
        if (!best || x < best.x || x === best.x && area > best.area) best = {
            index,
            x,
            area
        };
    });
    return best?.index;
}
function contentColumn(nodes, avatar) {
    var _loop = function(level) {
        var parent = nodes[node].parent;
        var branch = nodes[node].frame.width;
        var column = childrenOf(nodes, parent).find((sibling)=>{
            var width = nodes[sibling].frame.width;
            return sibling !== node && width > branch * CONTENT_COLUMN_WIDTH_RATIO && width > CONTENT_COLUMN_MINIMUM_WIDTH;
        });
        if (column !== undefined) return {
            v: column
        };
        node = parent;
    };
    var node = avatar;
    for(var level = 0; level < CONTENT_COLUMN_SEARCH_DEPTH && nodes[node].parent >= 0; level++){
        var _ret = _loop();
        if (_type_of(_ret) === "object") return _ret.v;
    }
}
function descendants(nodes, index, stop) {
    var found = [];
    var queue = childrenOf(nodes, index);
    while(queue.length){
        var current = queue.shift();
        if (!shows(nodes[current]) || nodes[current].className === IOSClass.reactions) continue;
        if (stop(nodes[current])) {
            found.push(current);
            continue;
        }
        queue.unshift(...childrenOf(nodes, current));
    }
    return found;
}
// The name row is the header view holding the timestamp, a label of its own beside the name's container.
function trimFittedMedia(nodes, mediaViews, frame) {
    var bottom = frame.y + frame.height;
    var _mediaViews_map_sort = _sliced_to_array(mediaViews.map((index)=>({
            index,
            box: absolute(nodes, index)
        })).sort((a, b)=>b.box.y + b.box.height - (a.box.y + a.box.height)), 1), lowest = _mediaViews_map_sort[0];
    if (!lowest) return frame;
    var holder = nodes[lowest.index].parent;
    var holderBox = absolute(nodes, holder);
    var scale = lowest.box.width > holderBox.width + 0.5 ? holderBox.width / lowest.box.width : 1;
    var mediaBottom = lowest.box.y + lowest.box.height * scale;
    var slack = holderBox.y + holderBox.height - mediaBottom;
    var below = childrenOf(nodes, holder).some((child)=>{
        if (child === lowest.index || !shows(nodes[child])) return false;
        var box = absolute(nodes, child);
        return box.y + box.height > mediaBottom + 1;
    });
    if (slack <= 1 || below || Math.abs(holderBox.y + holderBox.height - bottom) > 1) return frame;
    return {
        ...frame,
        height: frame.height - slack
    };
}
function headingOf(nodes, headerViews, replyViews) {
    var isLabel = (index)=>nodes[index].className === IOSClass.label;
    var name = headerViews.find((view)=>childrenOf(nodes, view).some(isLabel));
    if (name === undefined) return;
    var time = childrenOf(nodes, name).find((child)=>isLabel(child) && hasSize(nodes[child]));
    var parts = childrenOf(nodes, name).filter((child)=>shows(nodes[child]));
    var nameWidth = Math.max(0, ...parts.filter((part)=>part !== time).map((part)=>nodes[part].frame.x + nodes[part].frame.width));
    var _replyViews = _sliced_to_array(replyViews, 1), container = _replyViews[0];
    var _ref = _sliced_to_array(container === undefined ? [] : descendants(nodes, container, isText), 1), label = _ref[0];
    var nameLabel = descendants(nodes, name, isText).find((index)=>index !== time);
    return {
        name: absolute(nodes, name),
        nameWidth,
        ...nameLabel === undefined ? {} : {
            nameLabel
        },
        ...time === undefined ? {} : {
            time: absolute(nodes, time),
            timeLabel: time
        },
        ...label === undefined ? {} : {
            reply: {
                container: absolute(nodes, container),
                content: absolute(nodes, nodes[label].parent),
                label,
                labelX: absolute(nodes, label).x
            }
        }
    };
}
function ephemeralFooterRight(nodes, body, left) {
    var _descendants = _sliced_to_array(descendants(nodes, body, (node)=>node.className === IOSClass.ephemeral), 1), footer = _descendants[0];
    var _ref = _sliced_to_array(footer === undefined ? [] : descendants(nodes, footer, (node)=>node.className === IOSClass.button), 1), button = _ref[0];
    if (button === undefined) return;
    var box = absolute(nodes, button);
    return box.x + box.width - left;
}
// Discord lays the reactions in a holder of their own in the content column, below the body.
function reactionsTop(nodes, column) {
    var reactions = nodes.findIndex((node)=>node.className === IOSClass.reactions && shows(node));
    var holder = reactions;
    while(holder > 0 && nodes[holder].parent !== column)holder = nodes[holder].parent;
    return holder > 0 ? absolute(nodes, holder).y : undefined;
}
// Discord tints a mentioning message with a row-wide view whose only marker is a thin bar down its left edge.
// Visibility is left to the caller: the plugin fades the tint itself, which the snapshot reports as not shown.
function mentionHighlight(nodes) {
    var _loop = function(view) {
        if (nodes[view].frame.height <= 0) return "continue";
        var bar = childrenOf(nodes, view).find((child)=>{
            var _nodes_child_frame = nodes[child].frame, x = _nodes_child_frame.x, width = _nodes_child_frame.width, height = _nodes_child_frame.height;
            return x === 0 && width > 0 && width <= 3 && height >= nodes[view].frame.height - 1;
        });
        if (bar !== undefined) return {
            v: {
                view,
                bar
            }
        };
    };
    var content = childrenOf(nodes, 0).find((child)=>nodes[child].className === IOSClass.contentView);
    for (var view of content === undefined ? [] : childrenOf(nodes, content)){
        var _ret = _loop(view);
        if (_type_of(_ret) === "object") return _ret.v;
    }
}
/**
 * @description Finds a message cell's body, the view its bubble wraps, from a snapshot of the cell.
 * @param nodes The cell's snapshot, the cell first, each frame in its parent's coordinates.
 * @returns The body's and the whole content column's frames in the cell, the body's first text view and how far its media reaches, or `undefined` for rows without an author column.
 */ function messageLayout(nodes) {
    var avatar = authorAvatar(nodes);
    var column = avatar === undefined ? undefined : contentColumn(nodes, avatar);
    if (column === undefined) return;
    var body = childrenOf(nodes, column).reverse().find((child)=>hasContent(nodes, child));
    if (body === undefined) return;
    var columnFrame = absolute(nodes, column);
    var columnLeft = columnFrame.x;
    var laidOut = absolute(nodes, body);
    var frame = laidOut.x > columnLeft ? {
        ...laidOut,
        x: columnLeft,
        width: laidOut.width + laidOut.x - columnLeft
    } : laidOut;
    var row = nodes[column].parent;
    var rowTop = absolute(nodes, row).y;
    // A reply preview sits above the whole row, beside neither the avatar nor the column.
    var replyViews = childrenOf(nodes, nodes[row].parent).filter((child)=>{
        var box = absolute(nodes, child);
        return child !== row && shows(nodes[child]) && box.y + box.height <= rowTop + 1;
    });
    var headerViews = childrenOf(nodes, column).filter((child)=>{
        var box = absolute(nodes, child);
        return child !== body && shows(nodes[child]) && box.y + box.height <= frame.y + 1;
    });
    var highlight = mentionHighlight(nodes);
    var reactions = reactionsTop(nodes, column);
    var heading = headingOf(nodes, headerViews, replyViews);
    var above = headerViews.map((child)=>absolute(nodes, child));
    var headerBottom = above.length ? Math.max(...above.map((box)=>box.y + box.height)) : undefined;
    var _descendants_filter = _sliced_to_array(descendants(nodes, body, (node)=>isText(node) || node.className === IOSClass.ephemeral).filter((index)=>isText(nodes[index])), 1), text = _descendants_filter[0];
    var footerRight = ephemeralFooterRight(nodes, body, frame.x);
    // Discord sizes its labels to their text, so their frames give their width; labels inside media are the media's.
    var labels = descendants(nodes, body, (node)=>isMedia(node) || node.className === IOSClass.label).filter((index)=>nodes[index].className === IOSClass.label && nodes[index].text);
    var labelRight = labels.length ? Math.max(...labels.map((index)=>{
        var box = absolute(nodes, index);
        return box.x + box.width - frame.x;
    })) : undefined;
    // A mosaic spans the whole column, so its tiles, not the mosaic, say how far the media reaches.
    var mediaViews = descendants(nodes, body, isMedia).flatMap((media)=>{
        if (nodes[media].className !== IOSClass.mosaic) return [
            media
        ];
        var tiles = descendants(nodes, media, (node)=>ROUNDED_MEDIA_CLASSES.includes(node.className));
        return tiles.length ? tiles : [
            media
        ];
    });
    var mediaBoxes = mediaViews.map((media)=>absolute(nodes, media));
    var trimmed = trimFittedMedia(nodes, mediaViews, frame);
    var mediaRight = Math.max(0, ...mediaBoxes.map((box)=>box.x + box.width - frame.x));
    var rounded = descendants(nodes, body, (node)=>ROUNDED_MEDIA_CLASSES.includes(node.className));
    var roundedBoxes = rounded.map((index)=>absolute(nodes, index));
    return {
        body: trimmed,
        column: columnFrame,
        avatar: absolute(nodes, avatar),
        ...mediaBoxes.length ? {
            media: {
                top: Math.min(...mediaBoxes.map((box)=>box.y)),
                bottom: Math.max(...mediaBoxes.map((box)=>box.y + box.height))
            }
        } : {},
        ...rounded.length ? {
            roundedMedia: {
                indices: rounded,
                top: Math.min(...roundedBoxes.map((box)=>box.y)),
                bottom: Math.max(...roundedBoxes.map((box)=>box.y + box.height))
            }
        } : {},
        text: text === undefined ? undefined : {
            index: text,
            offset: absolute(nodes, text).x - frame.x
        },
        mediaRight,
        ...headerBottom === undefined ? {} : {
            headerBottom,
            header: [
                ...replyViews,
                ...headerViews,
                nodes[avatar].parent
            ]
        },
        ...footerRight === undefined ? {} : {
            footerRight
        },
        ...labelRight === undefined ? {} : {
            labelRight
        },
        ...highlight ? {
            highlight
        } : {},
        ...heading ? {
            heading
        } : {},
        ...reactions === undefined ? {} : {
            reactionsTop: reactions
        }
    };
}var TEXT_MEASURE_HEIGHT = 100000;
var USES_LINE_FRAGMENT_ORIGIN = 1;
var BLOCK_BORDER = 'YYTextBlockBorder';
/**
 * @description Measures how wide a message label's text draws, wrapped to the label's width.
 * @param objc The Objective-C bridge.
 * @param view The label.
 * @param limit The label's width.
 * @returns The text's width in points, the whole limit for text with a block border such as a code block, or 0 without text.
 */ async function textWidth(objc, view, limit) {
    var _ref = _sliced_to_array(await objc.batch([
        {
            target: view,
            selector: 'attributedText',
            args: []
        },
        {
            target: {
                $nativeBatchResult: 0
            },
            selector: 'boundingRectWithSize:options:context:',
            args: [
                objc.struct('CGSize', {
                    width: limit,
                    height: TEXT_MEASURE_HEIGHT
                }),
                USES_LINE_FRAGMENT_ORIGIN,
                null
            ]
        },
        {
            target: {
                $nativeBatchResult: 0
            },
            selector: 'description',
            args: []
        }
    ]).catch(()=>[
            null,
            null,
            null
        ]), 3), text = _ref[0], measured = _ref[1], description = _ref[2];
    if (!text) return 0;
    // A block border, such as a code block's box, spans the label's whole width, past the glyphs the text measures.
    if (typeof description === 'string' && description.includes(BLOCK_BORDER)) return limit;
    return Math.ceil(readRect$1(measured).width);
}var SNAPSHOT = {
    maxDepth: 12,
    maxNodes: 512
};
var UNLIMITED_WIDTH = 10000;
/**
 * @description Measures message cells for their bubbles from a snapshot of each cell.
 * @param parts The bridge, the media and mention helpers, and the row inset.
 * @returns `measure`, which gives a cell's bubble frame, its content width and heading, or `undefined` for rows without a bubble.
 */ function createMeasure(param) {
    var objc = param.objc, media = param.media, highlight = param.highlight, readInset = param.inset;
    async function replyTextWidth(nodes, label) {
        var node = label === undefined ? undefined : nodes[label];
        return node?.view ? textWidth(objc, node.view, node.frame.width) : 0;
    }
    async function drawnTime(nodes, heading) {
        var label = heading.timeLabel === undefined ? undefined : nodes[heading.timeLabel];
        if (!heading.time || !label?.view) return heading;
        var drawn = await textWidth(objc, label.view, UNLIMITED_WIDTH);
        return drawn > heading.time.width ? {
            ...heading,
            time: {
                ...heading.time,
                width: drawn
            }
        } : heading;
    }
    async function fullName(nodes, heading) {
        var label = heading.nameLabel === undefined ? undefined : nodes[heading.nameLabel];
        if (!label?.view) return heading;
        var cut = await textWidth(objc, label.view, UNLIMITED_WIDTH) - label.frame.width;
        return cut > 0.5 ? {
            ...heading,
            nameWidth: heading.nameWidth + Math.ceil(cut)
        } : heading;
    }
    async function drawnHeading(nodes, heading) {
        return heading && await fullName(nodes, await drawnTime(nodes, heading));
    }
    /**
	 * @param ownHeading The width of the "time · You" label that replaces the name on the user's own messages, when it
	 * does, so the bubble fits that label instead of the name and badges.
	 */ return async function measure(cell, ownHeading) {
        var nodes = await objc.snapshot(cell, SNAPSHOT);
        var measured = messageLayout(nodes);
        if (!measured) return;
        var layout = {
            ...measured,
            heading: await drawnHeading(nodes, measured.heading)
        };
        var style = currentAppearance();
        var height = nodes[0].frame.height;
        var startsGroup = layout.headerBottom !== undefined;
        var dynamic = style.layout === BubbleLayout.dynamic;
        var spot = headingSpot(style, layout.heading);
        var quoted = spot.quoted;
        // The user's own "12:57 · You" label always sits inside the bubble's top, even where a name would sit outside.
        var inside = spot.inside || ownHeading !== undefined && Boolean(layout.heading) && !quoted;
        var lifted = !inside && style.roomyRows && dynamic ? style.verticalPadding : 0;
        var heading = {
            heading: layout.heading,
            bodyTop: layout.body.y,
            inside,
            quoted,
            keepTime: !dynamic,
            lifted,
            moves: headingMoves(style)
        };
        var mention = layout.highlight ? await highlight.apply(nodes[layout.highlight.view]?.view, nodes[layout.highlight.bar]?.view) : undefined;
        if (!dynamic) {
            return {
                ...heading,
                frame: separateFrame(quotedCard(cardFrame(layout.column, cardPadding(style)), layout.heading, {
                    quoted,
                    vertical: cardPadding(style).vertical
                }), height, style.spacing),
                height,
                reach: height,
                contentWidth: layout.column.width,
                bodyWidth: layout.column.width,
                startsGroup,
                radius: style.radius,
                avatar: layout.avatar,
                mediaViews: [],
                mediaRadius: undefined,
                mention
            };
        }
        var textView = layout.text ? nodes[layout.text.index]?.view : undefined;
        var text = textView ? layout.text.offset + await textWidth(objc, textView, nodes[layout.text.index].frame.width) : 0;
        // Discord already lays the content in by the inset, so the bubble's padding sits inside the body.
        var inset = readInset();
        var padding = style.horizontalPadding;
        var named = inside && layout.heading ? headingRoom(layout.heading, quoted ? await replyTextWidth(nodes, layout.heading.reply?.label) : 0, padding, quoted) : undefined;
        // On the user's own messages the name row shows only the short label, so it needs only that label's room.
        var room = named && ownHeading !== undefined && !quoted ? {
            ...named,
            minWidth: ownHeading + padding * 2
        } : named;
        var body = {
            ...layout.body,
            x: layout.body.x + inset,
            width: layout.body.width - inset * 2
        };
        var bodyWidth = Math.max(0, Math.max(text, layout.footerRight ?? 0, layout.labelRight ?? 0, layout.mediaRight) - inset);
        var contentWidth = Math.max(bodyWidth, room ? room.minWidth - padding * 2 : 0);
        var wrapped = bubbleFrame(body, contentWidth, {
            horizontal: padding,
            vertical: style.verticalPadding
        }, // The lift moves what the header draws, not its frame, so the snapshot still has it unlifted.
        inside || layout.headerBottom === undefined ? undefined : layout.headerBottom - lifted);
        // The name sits inside, so the bubble reaches up to the padding above it.
        var top = room ? room.top - style.verticalPadding : wrapped.y;
        var frame = {
            ...wrapped,
            y: top,
            height: wrapped.y + wrapped.height - top
        };
        var fitted = await media.fit(nodes, layout, frame, style);
        var hard = layout.media && {
            ...layout.media,
            padding
        };
        // A joined row has little room below, so the group's last bubble hangs its padding into the next group's first row, which has room for it.
        var floor = style.grouping === Grouping.joined ? Number.POSITIVE_INFINITY : height;
        return {
            ...heading,
            frame: separateFrame(fitted.frame, floor, style.spacing, hard),
            height,
            reach: Math.min(height, layout.reactionsTop ?? height),
            contentWidth,
            bodyWidth,
            startsGroup,
            radius: fitted.radius,
            avatar: layout.avatar,
            mediaViews: fitted.views,
            mediaRadius: fitted.mediaRadius,
            mention
        };
    };
}/**
 * @description Starts tracking a reused cell while its new message settles.
 * @returns A record that has not been placed and is not dirty.
 */ function startSettle() {
    return {
        placed: false,
        dirty: false
    };
}
/**
 * @description Records that the cell was placed, which covers every change made before it.
 * @param settle The cell's settle record, if it is still settling.
 */ function notePlaced(settle) {
    if (!settle) return;
    settle.placed = true;
    settle.dirty = false;
}
/**
 * @description Records a change to a cell, marking it dirty when it was already placed.
 * @param settle The cell's settle record, if it is still settling.
 * @returns Whether the caller should place the cell now, which is when it is not settling.
 */ function noteChange(settle) {
    if (!settle) return true;
    if (settle.placed) settle.dirty = true;
    return false;
}
/**
 * @description Decides whether the settle pass needs to place the cell again.
 * @param settle The cell's settle record.
 * @returns Whether the cell was never placed or changed after its last place.
 */ function needsSettle(settle) {
    return !settle.placed || settle.dirty;
}
/**
 * @description Remembers what each bubble was last drawn with, so an identical redraw can be skipped.
 * @returns `changed`, which records a drawing and reports whether it differs, plus `forget` and `clear`.
 */ function createDrawnSignatures() {
    var signatures = new Map();
    return {
        changed (key, drawn) {
            var signature = JSON.stringify(drawn);
            if (signatures.get(key) === signature) return false;
            signatures.set(key, signature);
            return true;
        },
        forget: (key)=>void signatures.delete(key),
        clear: ()=>signatures.clear()
    };
}var BUBBLE_TAG = 0x0b0b1e;
/** The own-message label's tag, as `ui-cell.ts` sets it. */ var OWN_LABEL_TAG = 0x0b0b2c;
var MAX_NESTED_CHECKS = 256;
var REUSE_SETTLE_MS = 150;
var PLACEMENT_WORKERS = 3;
var MEASURE_RETRIES = 3;
var MEASURE_RETRY_MS = 250;
function clearColor(objc) {
    return objc.call(objc.getClass('UIColor'), 'clearColor');
}
/**
 * @description Draws a rounded bubble behind each iOS message, sized to its text and media, or in the card layout one card behind its whole content column.
 * @param objc The Objective-C bridge.
 * @returns `refresh`, which repaints the bubbles on screen, and `dispose`, which removes them.
 */ var DEFAULT_AVATAR_WIDTH = 40;
var OWN_AVATAR_GAP = 8;
var OWN_LABEL_HEIGHT = 18;
/** Average width of a character of the 13 pt label, in points, with a little slack so the text never truncates. */ var OWN_LABEL_CHAR_WIDTH = 7.4;
/** The text of the label on the user's own messages: the time and "You", or just "You" without a time. */ function ownLabelText(time) {
    // Discord's timestamp can carry more after a bullet, such as the platform; the label keeps the time.
    var clock = time?.split(/\s+[•·]\s+/)[0]?.trim();
    return clock ? `${clock} · You` : 'You';
}
/** The label's width, estimated from its length. */ function ownLabelWidth(text) {
    return Math.ceil(text.length * OWN_LABEL_CHAR_WIDTH) + 4;
}
/** Swaps a `CACornerMask`'s left and right corners, for a bubble whose group lines up on the right. */ function mirrorCorners(mask) {
    var minXMinY = 1;
    var maxXMinY = 2;
    var minXMaxY = 4;
    var maxXMaxY = 8;
    return (mask & minXMinY ? maxXMinY : 0) | (mask & maxXMinY ? minXMinY : 0) | (mask & minXMaxY ? maxXMaxY : 0) | (mask & maxXMaxY ? minXMaxY : 0);
}
function drawIOSBubbles(param) {
    var objc = param.objc, ui = param.ui;
    var scope = ui.createScope();
    var bubbles = new Map();
    var pending = new Map();
    var placedSizes = new Map();
    var failedMeasures = new Map();
    var senders = new Map();
    var problems = new Map();
    var nested = new Map();
    var settlingReuse = new Map();
    var drawnBubbles = createDrawnSignatures();
    var neighbours = createNeighbours(objc, currentAppearance, (cell, key)=>schedule(cell, false, key));
    var media = createMediaCorners(objc);
    var highlight = createMentionHighlight(objc);
    var measure = createMeasure({
        objc,
        media,
        highlight,
        inset: ()=>rows.inset
    });
    var groups = createRowGroups(redrawMessages);
    var clear = clearColor(objc);
    var rows = {
        rooms: NO_ROW_ROOM,
        inset: 0,
        below: 0
    };
    /** The cells being placed, which wait in the queue until their current place ends. */ var placing = new Set();
    var workers = 0;
    var refreshQueued = false;
    var disposed = false;
    async function bubbleFor(key, cell) {
        var existing = bubbles.get(key);
        // A stopping instance's last draw can remove this bubble and keep its own, so a detached bubble is dropped for the cell's.
        var parent = existing ? await objc.invokeAsync(existing.bubble, 'superview', []) : null;
        if (existing && parent && objc.call(parent, 'isEqual:', cell)) return existing.bubble;
        bubbles.delete(key);
        drawnBubbles.forget(key);
        var adopted = await objc.invokeAsync(cell, 'viewWithTag:', [
            BUBBLE_TAG
        ]);
        if (adopted) {
            bubbles.set(key, {
                cell,
                bubble: adopted
            });
            return adopted;
        }
        var bubble = objc.alloc('UIView');
        bubbles.set(key, {
            cell,
            bubble
        });
        await objc.batch([
            {
                target: bubble,
                selector: 'setTag:',
                args: [
                    BUBBLE_TAG
                ]
            },
            {
                target: bubble,
                selector: 'setHidden:',
                args: [
                    true
                ]
            },
            {
                target: bubble,
                selector: 'setUserInteractionEnabled:',
                args: [
                    false
                ]
            },
            {
                target: cell,
                selector: 'insertSubview:atIndex:',
                args: [
                    bubble,
                    0
                ]
            }
        ]);
        if (disposed) await objc.invokeAsync(bubble, 'removeFromSuperview', []);
        return bubble;
    }
    async function isNested(key, cell) {
        var parent = await objc.invokeAsync(cell, 'superview', []);
        if (!parent) return false;
        var parentKey = viewKey(objc, parent);
        var known = nested.get(key);
        if (known && parentKey !== undefined && known.parent === parentKey) return known.nested;
        var _ref = _sliced_to_array(await objc.findViews(parent, IOSClass.messageCell, {
            direction: 'ancestors',
            maxDepth: 24,
            maxResults: 1,
            stopAtMatch: true
        }), 1), outer = _ref[0];
        nested.delete(key);
        nested.set(key, {
            parent: parentKey,
            nested: Boolean(outer)
        });
        if (nested.size > MAX_NESTED_CHECKS) nested.delete(nested.keys().next().value);
        return Boolean(outer);
    }
    // The content's offset counts too: the row grows first and its content moves down by half the room on a later layout.
    async function nameRowViews(cell) {
        var container = objc.getIvar(cell, '_usernameContainerView');
        var views = container ? await objc.invokeAsync(container, 'subviews', []) : null;
        return Array.isArray(views) ? views.length : 0;
    }
    async function sizeOf(cell) {
        var _ref = _sliced_to_array(await Promise.all([
            objc.batch([
                {
                    target: cell,
                    selector: 'bounds',
                    args: []
                },
                {
                    target: cell,
                    selector: 'contentView',
                    args: []
                },
                {
                    target: {
                        $nativeBatchResult: 1
                    },
                    selector: 'frame',
                    args: []
                }
            ]),
            nameRowViews(cell)
        ]), 2), _ref_ = _sliced_to_array(_ref[0], 3), bounds = _ref_[0], content = _ref_[2], nameViews = _ref[1];
        var _readRect = readRect$1(bounds), width = _readRect.width, height = _readRect.height;
        return `${Math.round(width)}x${Math.round(height)}@${Math.round(readRect$1(content).y)}#${nameViews}`;
    }
    /** Reads the cell's timestamp text, such as "12:57". */ /** Reads the cell's timestamp text, such as "12:57"; never throws, so placement always goes on. */ async function timeTextOf(cell) {
        try {
            var label = objc.getIvar(cell, '_timestampLabel');
            if (!label || !objc.respondsTo(label, 'text')) return undefined;
            var text = await objc.invokeAsync(label, 'text', []);
            return typeof text === 'string' ? text : undefined;
        } catch (unused) {
            // The label shows "You" alone.
            return undefined;
        }
    }
    async function senderOf(key, cell) {
        var known = senders.get(key);
        if (known) return known;
        // Discord's native message names no channel, and the chat on screen is the selected channel's.
        var info = await readNativeMessageInfo(cell, objc, ()=>SelectedChannelStore.getChannelId?.()).catch(()=>undefined);
        var own = messageOwnership(info?.messageId, info?.channelId);
        var author = messageAuthor(info?.messageId, info?.channelId);
        if (own === undefined || author === undefined) return {
            own: false,
            author: undefined
        };
        var sender = {
            own,
            author: `${info?.channelId ?? ''}/${author}`,
            messageId: info?.messageId,
            channelId: info?.channelId
        };
        senders.set(key, sender);
        return sender;
    }
    // A group's edges changed, such as when a new message joins it, so the rows showing those messages are placed again.
    function redrawMessages(ids) {
        var changed = new Set(ids);
        for (var ref of senders){
            var _ref = _sliced_to_array(ref, 2), key = _ref[0], sender = _ref[1];
            var cell = bubbles.get(key)?.cell;
            if (cell && sender.messageId && changed.has(sender.messageId)) schedule(cell, false, key);
        }
    }
    var checks = createBubbleChecks({
        objc,
        bubbles,
        pending: (key)=>pending.has(key),
        isNested,
        measure,
        cleared: neighbours.cleared
    });
    async function place(key, param) {
        var cell = param.cell, onlyWhenResized = param.onlyWhenResized;
        var size = await sizeOf(cell);
        if (onlyWhenResized && bubbles.has(key) && placedSizes.get(key) === size) return;
        placedSizes.set(key, size);
        notePlaced(settlingReuse.get(key));
        if (await isStandaloneCellAsync(objc, cell)) return;
        if (await isNested(key, cell)) {
            await objc.invokeAsync(cell, 'setBackgroundColor:', [
                clear
            ]);
            return;
        }
        var viewModel = objc.getIvar(cell, 'viewModel');
        var sender = await senderOf(key, cell);
        var appearance = currentAppearance();
        var ownRight = sender.own && appearance.ownRight && appearance.layout !== BubbleLayout.card;
        // On the user's own messages, "12:57 · You" replaces the name and badges; the bubble is measured to fit it.
        var ownText = ownRight && appearance.ownYou ? ownLabelText(await timeTextOf(cell)) : undefined;
        var measured = await measure(cell, ownText ? ownLabelWidth(ownText) : undefined);
        if (disposed) return;
        if (!measured) {
            var existing = bubbles.get(key);
            drawnBubbles.forget(key);
            if (existing) await objc.invokeAsync(existing.bubble, 'setHidden:', [
                true
            ]);
            retryMeasure(key, cell);
            return;
        }
        failedMeasures.delete(key);
        var measuredFrame = measured.frame, height = measured.height, reach = measured.reach, contentWidth = measured.contentWidth, startsGroup = measured.startsGroup, radius = measured.radius;
        await media.apply(measured.mediaViews, measured.mediaRadius);
        // The channel's data knows the messages off screen too, so it decides where a group ends; the rows on screen are the fallback.
        var data = groups.place(sender.channelId, sender.messageId);
        // Reactions sit between a bubble and the next one of its group, so the bubble stretches only down to them.
        var _ref = await neighbours.fit(key, cell, measuredFrame, height, data ?? {
            start: startsGroup
        }, reach), frame = _ref.frame, corners = _ref.corners, start = _ref.start, end = _ref.end, fillets = _ref.fillets;
        var style = currentAppearance();
        var edges = {
            start,
            end
        };
        var problem = bubbleProblem(frame, Number(size.split('x')[0]), contentWidth);
        if (problem) problems.set(key, problem);
        else problems.delete(key);
        var bubble = await bubbleFor(key, cell);
        if (disposed) return;
        // The user's own messages sit against the right edge: the content moves right by the room the bubble leaves there.
        var cellWidth = Number(size.split('x')[0]);
        var rightAligned = sender.own && style.ownRight && style.layout !== BubbleLayout.card;
        // With the avatar shown, it sits against the right edge and the bubbles line up beside it.
        var ownAvatar = rightAligned && !style.hideOwnAvatar;
        var avatarWidth = measured.avatar.width > 0 ? measured.avatar.width : DEFAULT_AVATAR_WIDTH;
        var rightRoom = style.ownMargin + (ownAvatar ? avatarWidth + OWN_AVATAR_GAP : 0);
        var contentShift = rightAligned ? Math.max(0, Math.round(cellWidth - rightRoom - (frame.x + frame.width))) : 0;
        var avatarShift = ownAvatar ? Math.round(cellWidth - style.ownMargin - avatarWidth - (measured.avatar.x + contentShift)) : 0;
        // The label sits in the bubble's top row, where measuring left room for it.
        var ownLabel = ownText && startsGroup && measured.inside && measured.heading && !measured.quoted ? {
            text: ownText,
            frame: {
                x: frame.width - style.horizontalPadding - ownLabelWidth(ownText),
                y: style.verticalPadding,
                width: ownLabelWidth(ownText),
                height: OWN_LABEL_HEIGHT
            }
        } : undefined;
        var tail = bubbleTail(style.tail, {
            start,
            end
        });
        var color = sender.own ? style.ownColor : style.color;
        var shape = cornerShape(radius, frame.width, frame.height, style.cornerCurve === CornerCurve.continuous);
        // A right-aligned group joins on its right side, so its corners mirror.
        var rounded = withoutTailCorner(rightAligned ? mirrorCorners(corners) : corners, tail);
        // Joined bubbles touch, so their joins stay square to meet as one shape.
        var squared = style.grouping === Grouping.joined ? 0 : shape.radius * SQUARED_CORNER_RATIO;
        var radii = cornerRadii(rounded, shape.radius, squared, tail);
        var tailSize = tail ? Math.min(style.tailSize, frame.height / 2) : 0;
        var drawn = {
            ...frame,
            x: frame.x + contentShift,
            // Under a label wider than the message, the text moves right too, to line up under the label's right edge.
            contentShift: contentShift + (ownLabel ? Math.max(0, Math.round(frame.width - style.horizontalPadding * 2 - measured.bodyWidth)) : 0),
            hideAvatar: rightAligned && style.hideOwnAvatar,
            cellWidth,
            ...shape,
            path: bubblePath(frame.width, frame.height, radii, shape.continuous, tail && {
                side: tail,
                size: tailSize
            }),
            corners: rounded,
            tailSize,
            // Fillets join a bubble to a wider neighbour on the right; a right-aligned group has none there.
            fillets: rightAligned ? {
                top: 0,
                bottom: 0
            } : fillets,
            blur: style.blur,
            ...measured.mention ? mentionPaint(color, measured.mention, style.mention) : {
                color
            },
            ...ownLabel ? {
                ownLabel
            } : {},
            paint: {
                ...cellPaint(measured, frame, headingPadding(style), color, style.avatarLast && sender.author !== undefined ? {
                    author: sender.author,
                    ...edges
                } : undefined),
                ...style.reply === ReplyStyle.bubble && !measured.quoted ? {
                    replyBubble: {
                        color,
                        radius: shape.radius * ReplyBubble.radiusRatio,
                        padding: ReplyBubble.padding
                    }
                } : {}
            }
        };
        if (avatarShift && drawn.paint.avatar) {
            drawn.paint.avatar = {
                ...drawn.paint.avatar,
                x: drawn.paint.avatar.x + avatarShift
            };
        }
        if (!drawnBubbles.changed(key, drawn)) return;
        ui.run(drawBubble, key, cell, bubble, viewModel, drawn);
    }
    // A cell never placed since it was reused shows no bubble while the list scrolls, so it goes before cells that only check their size.
    function takeNext() {
        var next;
        for (var entry of pending){
            if (placing.has(entry[0])) continue;
            if (!entry[1].onlyWhenResized || !placedSizes.has(entry[0])) {
                next = entry;
                break;
            }
            next ??= entry;
        }
        if (next) pending.delete(next[0]);
        return next;
    }
    // Several workers place cells at once, each waiting on the main thread in turn, so one slow cell holds up no other.
    async function work() {
        workers++;
        try {
            var _loop = async function(next) {
                var _next = _sliced_to_array(next, 2), key = _next[0], queued = _next[1];
                placing.add(key);
                await place(key, queued).catch((error)=>{
                    if (!isCancellation(error)) {
                        logger.error(`Failed to place a bubble:`, error);
                    }
                }).finally(()=>placing.delete(key));
            };
            for(var next = takeNext(); next && !disposed; next = takeNext())await _loop(next);
        } finally{
            workers--;
        }
    }
    function retryMeasure(key, cell) {
        var failures = (failedMeasures.get(key) ?? 0) + 1;
        failedMeasures.set(key, failures);
        if (failures > MEASURE_RETRIES) return;
        placedSizes.delete(key);
        setTimeout(()=>{
            if (!disposed) schedule(cell, false, key);
        }, MEASURE_RETRY_MS);
    }
    function schedule(cell) {
        var onlyWhenResized = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, key = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : viewKey(objc, cell);
        if (disposed || key === undefined) return;
        var queued = pending.get(key);
        pending.set(key, {
            cell,
            onlyWhenResized: onlyWhenResized && (queued?.onlyWhenResized ?? true)
        });
        if (workers < PLACEMENT_WORKERS) void work();
    }
    ui.run(installBubbleGuards, scope, {
        messageCell: IOSClass.messageCell,
        separatorCell: IOSClass.separatorCell,
        bubbleTag: BUBBLE_TAG
    }, ui.callback((key)=>{
        var cell = bubbles.get(key)?.cell;
        drawnBubbles.forget(key);
        if (cell) schedule(cell, false, key);
    }));
    ui.run(installRowPadding, scope, IOSClass.messageCell, IOSClass.contentView, [
        BUBBLE_TAG,
        AVATAR_TAG,
        // The "12:57 · You" label slides with swipe to reply too.
        OWN_LABEL_TAG
    ]);
    ui.run(installMovedTaps, scope, IOSClass.messageCell);
    var resizeQueued = false;
    ui.run(installMediaFit, scope, [
        IOSClass.attachment,
        IOSClass.mosaic
    ], IOSClass.messageCell, ui.callback(()=>{
        if (resizeQueued || disposed) return;
        resizeQueued = true;
        setTimeout(()=>{
            resizeQueued = false;
            if (disposed) return;
            resizeRows(objc).catch((error)=>{
                if (!isCancellation(error)) logger.error('Failed to resize rows for fitted media:', error);
            });
        }, 50);
    }));
    async function setRows(next) {
        if (JSON.stringify(next) === JSON.stringify(rows)) return;
        rows = next;
        ui.run(setRowRoom, next.rooms, packInset(next.inset, next.below));
        await resizeRows(objc).catch((error)=>{
            if (!isCancellation(error)) logger.error(`Failed to resize the chat rows:`, error);
        });
    }
    var hooks = [
        objc.hook(IOSClass.messageCell, 'layoutSubviews', {
            after: (param)=>{
                var self = param.self;
                var key = viewKey(objc, self);
                markSettlingDirty(key);
                schedule(self, true, key);
            }
        }, LATEST_CALL_PER_RECEIVER),
        ...textChangeHooks(),
        objc.hook(IOSClass.messageCell, 'prepareForReuse', {
            after: (param)=>{
                var self = param.self;
                var key = viewKey(objc, self);
                if (key === undefined) return;
                placedSizes.delete(key);
                drawnBubbles.forget(key);
                failedMeasures.delete(key);
                senders.delete(key);
                problems.delete(key);
                pending.delete(key);
                neighbours.forget(key);
                var settle = startSettle();
                settlingReuse.set(key, settle);
                setTimeout(()=>{
                    if (settlingReuse.get(key) === settle) settlingReuse.delete(key);
                    if (!disposed && needsSettle(settle)) schedule(self, false, key);
                }, REUSE_SETTLE_MS);
            }
        })
    ];
    function textChangeHooks() {
        return MESSAGE_TEXT_VIEW_CLASSES.flatMap((className)=>{
            try {
                return [
                    objc.hook(className, 'setAttributedText:', {
                        after: (param)=>{
                            var self = param.self;
                            return void scheduleOwningCell(self).catch(()=>undefined);
                        }
                    }, LATEST_CALL_PER_RECEIVER)
                ];
            } catch (unused) {
                return [];
            }
        });
    }
    async function scheduleOwningCell(view) {
        if (disposed) return;
        var _ref = _sliced_to_array(await objc.findViews(view, IOSClass.messageCell, {
            direction: 'ancestors',
            maxDepth: 24,
            maxResults: 1,
            stopAtMatch: true
        }), 1), cell = _ref[0];
        if (!cell) return;
        var key = viewKey(objc, cell);
        if (key === undefined) return;
        if (noteChange(settlingReuse.get(key))) schedule(cell, false, key);
    }
    function markSettlingDirty(key) {
        if (key !== undefined) noteChange(settlingReuse.get(key));
    }
    // The UI thread draws bubbles into cells this side never saw, so stopping also clears them from every cell on screen.
    async function removeUntracked() {
        for (var cell of (await findVisibleCells(objc, IOSClass.messageCell))){
            for(var bubble = await tagged(cell); bubble; bubble = await tagged(cell)){
                await objc.invokeAsync(bubble, 'removeFromSuperview', []);
            }
        }
    }
    async function tagged(cell) {
        return await objc.invokeAsync(cell, 'viewWithTag:', [
            BUBBLE_TAG
        ]);
    }
    // Settings change one key at a time, so a burst of changes refreshes once, after the last.
    function requestRefresh() {
        if (refreshQueued) return;
        refreshQueued = true;
        setTimeout(()=>{
            refreshQueued = false;
            if (!disposed) void refresh();
        }, 0);
    }
    // Rows resize before any bubble is measured, so none is fitted to a row Discord has not laid out again yet.
    async function refresh() {
        var style = currentAppearance();
        await setRows({
            rooms: rowRooms(style),
            inset: rowInset(style),
            below: accessoryGap(style)
        });
        if (disposed) return;
        ui.run(setCellFallback, cellFallback(style));
        ui.run(forgetBubbles);
        drawnBubbles.clear();
        nested.clear();
        for (var className of [
            IOSClass.messageCell,
            IOSClass.separatorCell
        ]){
            for (var cell of (await findVisibleCells(objc, className))){
                await objc.invokeAsync(cell, 'setBackgroundColor:', [
                    clear
                ]);
                if (className === IOSClass.messageCell) schedule(cell);
            }
        }
    }
    void refresh();
    return {
        placed: ()=>bubbles.size,
        settling: ()=>workers > 0 || pending.size > 0,
        problems: async ()=>[
                ...[
                    ...problems
                ].map((param)=>{
                    var _param = _sliced_to_array(param, 2), key = _param[0], problem = _param[1];
                    return `${key} ${problem}`;
                }),
                ...await checks.stale(),
                ...await checks.missing()
            ],
        refresh: requestRefresh,
        async dispose () {
            disposed = true;
            await setRows({
                rooms: NO_ROW_ROOM,
                inset: 0,
                below: 0
            });
            var cells = await findVisibleCells(objc, IOSClass.messageCell);
            ui.run(restoreCells, [
                ...cells,
                ...[
                    ...bubbles.values()
                ].map((param)=>{
                    var cell = param.cell;
                    return cell;
                })
            ]);
            ui.run(forgetBubbles);
            ui.run(unfitMedia, scope);
            await removeUntracked().catch(()=>undefined);
            scope.dispose();
            for (var hook of hooks)hook.remove();
            await removeContentInsets(objc, cells);
            await resizeRows(objc).catch(()=>undefined);
            pending.clear();
            placedSizes.clear();
            drawnBubbles.clear();
            failedMeasures.clear();
            senders.clear();
            problems.clear();
            nested.clear();
            settlingReuse.clear();
            neighbours.clear();
            await media.restore().catch(()=>undefined);
            await highlight.restore().catch(()=>undefined);
            await Promise.all([
                ...bubbles.values()
            ].map((param)=>{
                var bubble = param.bubble;
                return objc.invokeAsync(bubble, 'removeFromSuperview', []).catch(()=>undefined);
            }));
            bubbles.clear();
        }
    };
}var drawPlatformBubbles = unbound.native.definePlatform({
    ios: drawIOSBubbles,
    android: drawAndroidBubbles
});
var bubbles = null;
/**
 * @description Draws a rounded bubble behind each message, hooking the native message views of each platform.
 * Depends on the Theme, Message, User and SelectedChannel stores.
 * @param context The plugin's native bridge and granted capabilities.
 */ function drawBubbles(context) {
    if (!ensureCapabilities(context.native, context.capabilities)) return;
    bubbles = drawPlatformBubbles(context.native);
}
/**
 * @description Repaints the bubbles when the theme or a bubble setting changes, while they are drawn.
 */ function listenToAppearance() {
    watchAppearance(()=>bubbles?.refresh());
}
/**
 * @description Removes the native bubbles, which the scope cannot see; the appearance listener stops repainting first.
 * @returns A promise that settles once the native views are restored.
 */ async function removeBubbles() {
    var drawn = bubbles;
    bubbles = null;
    await drawn?.dispose();
}
/**
 * @description Checks that bubbles are on screen and drawn correctly, for the device matrix.
 * @returns `ok`, with how many bubbles are placed, or the first problems found.
 */ async function bubblesSelfTest() {
    if (!bubbles) {
        return {
            ok: false,
            detail: 'bubbles are not drawing'
        };
    }
    var found = await bubbles.problems();
    if (found.length) {
        return {
            ok: false,
            detail: `${found.length} bubbles look wrong: ${found.slice(0, 3).join('; ')}`
        };
    }
    var count = bubbles.placed();
    return {
        ok: true,
        detail: `${count} bubbles placed on screen`,
        ...count ? {} : {
            nothingDrawn: true
        },
        ...bubbles.settling() ? {
            settling: true
        } : {}
    };
}var MESSAGES = {
    layout: 'dynamic',
    radius: 16,
    horizontalPadding: 14,
    verticalPadding: 10,
    spacing: 6,
    opacity: 35,
    mediaCorners: 'none',
    cornerCurve: 'continuous',
    grouping: 'grouped',
    roundExposed: true,
    roundOuter: true,
    joinCurves: true,
    smoothSteps: true,
    groupSpacing: 4,
    roomyRows: true,
    tail: false,
    tailSize: 8,
    color: '',
    ownColor: ''
};
/** The looks offered at the top of the settings, in order; `messages` is the defaults. */ var PRESETS = {
    messages: MESSAGES,
    rounded: {
        ...MESSAGES,
        grouping: 'separate'
    },
    joined: {
        ...MESSAGES,
        grouping: 'joined'
    }
};
/**
 * @description Finds the preset the settings match, so the picker can show it as chosen.
 * @param read Reads one setting, its default applied.
 * @returns The matching preset, or `undefined` once any of its settings differs.
 */ function matchingPreset(read) {
    var same = (value, expected)=>typeof expected === 'string' ? String(value ?? '').toLowerCase() === expected.toLowerCase() : value === expected;
    return Object.keys(PRESETS).find((name)=>Object.entries(PRESETS[name]).every((param)=>{
            var _param = _sliced_to_array(param, 2), key = _param[0], expected = _param[1];
            return same(read(key), expected);
        }));
}var AVATAR_SIZE = 28;
// A factory, so the theme is read when the preview renders rather than when the plugin loads.
var useStyles = unbound.metro.components.Discord.createStyles(()=>({
        preview: {
            backgroundColor: unbound.metro.common.Theme.colors.CHANNEL_BACKGROUND_DEFAULT ?? unbound.metro.common.Theme.colors.BACKGROUND_BASE_LOWER,
            borderBottomColor: unbound.metro.common.Theme.colors.BORDER_SUBTLE,
            borderBottomWidth: 1,
            paddingHorizontal: 16,
            paddingVertical: 12
        },
        row: {
            flexDirection: 'row'
        },
        column: {
            flex: 1
        },
        avatar: {
            alignItems: 'center',
            borderRadius: AVATAR_SIZE / 2,
            height: AVATAR_SIZE,
            justifyContent: 'center',
            width: AVATAR_SIZE
        },
        avatarSlot: {
            marginRight: 8,
            width: AVATAR_SIZE
        },
        avatarLast: {
            alignSelf: 'flex-end'
        },
        initial: {
            color: 'white'
        },
        name: {
            marginBottom: 2
        },
        content: {
            alignSelf: 'flex-start'
        },
        bubble: {
            alignSelf: 'flex-start'
        },
        card: {
            alignSelf: 'stretch'
        },
        shape: {
            left: 0,
            position: 'absolute',
            top: 0
        },
        mention: {
            backgroundColor: 'rgba(88, 101, 242, 0.3)',
            color: '#C9CDFB',
            fontWeight: '600'
        }
    }));function BubbleShape(param) {
    var paint = param.paint;
    var styles = useStyles();
    if (!paint) return null;
    var _metro_common_SVG = unbound.metro.common.SVG, Svg = _metro_common_SVG.Svg, Path = _metro_common_SVG.Path;
    return /*#__PURE__*/ React.createElement(Svg, {
        width: paint.svgWidth,
        height: paint.height,
        style: [
            styles.shape,
            {
                left: -paint.left
            }
        ]
    }, /*#__PURE__*/ React.createElement(Path, {
        d: paint.fill,
        fill: paint.color
    }), paint.outline ? /*#__PURE__*/ React.createElement(Path, {
        d: paint.outline.path,
        fill: "none",
        stroke: paint.outline.color,
        strokeWidth: paint.outline.width
    }) : null);
}
/**
 * @description One sample message of the settings preview: its avatar, name and text in a bubble drawn like the chat's.
 * @param props The message, its place in its group, the look and the bubble's paint.
 * @returns The message row.
 */ function PreviewMessage(props) {
    useMessages();
    var author = props.author, avatarColor = props.avatarColor, start = props.start, end = props.end, gap = props.gap, style = props.style, paint = props.paint, onMeasure = props.onMeasure;
    var styles = useStyles();
    var card = style.layout === BubbleLayout.card;
    var tailRoom = style.tail === TailPosition.off ? 0 : style.tailSize;
    var showAvatar = style.avatarLast ? end : start;
    var name = /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.Text, {
        variant: "body-sm/semibold",
        style: styles.name
    }, author);
    var text = /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.Text, {
        variant: "body-sm/normal"
    }, props.mention ? /*#__PURE__*/ React.createElement(ReactNative.Text, {
        style: styles.mention
    }, "@", messages.PREVIEW_YOU) : null, props.mention ? ' ' : null, props.text);
    var avatar = /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: [
            styles.avatarSlot,
            style.avatarLast ? styles.avatarLast : null
        ]
    }, showAvatar ? /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: [
            styles.avatar,
            {
                backgroundColor: avatarColor
            }
        ]
    }, /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.Text, {
        variant: "body-sm/semibold",
        style: styles.initial
    }, author.charAt(0))) : null);
    // A card spans the text column and holds the name, a few points around the content, as in the chat.
    var inside = start && (card || namesInside(style));
    var _ref = card ? {
        horizontal: cardPadding(style).horizontal + rowInset(style),
        vertical: cardPadding(style).vertical
    } : {
        horizontal: style.horizontalPadding,
        vertical: style.verticalPadding
    }, horizontal = _ref.horizontal, vertical = _ref.vertical;
    var measure = (param)=>{
        var layout = param.nativeEvent.layout;
        return onMeasure(card ? {
            width: layout.width,
            height: layout.height
        } : {
            width: layout.width + horizontal * 2,
            height: layout.height + vertical * 2
        });
    };
    return /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: [
            styles.row,
            {
                marginTop: gap
            }
        ]
    }, /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: {
            marginRight: tailRoom
        }
    }, avatar), /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: styles.column
    }, start && !inside ? name : null, /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: [
            card ? styles.card : styles.bubble,
            paint && !card ? {
                minWidth: paint.width
            } : null
        ],
        onLayout: card ? measure : undefined
    }, /*#__PURE__*/ React.createElement(BubbleShape, {
        paint: paint
    }), /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: [
            styles.content,
            {
                marginHorizontal: horizontal,
                marginVertical: vertical
            }
        ],
        onLayout: card ? undefined : measure
    }, inside ? name : null, text))));
}// Discord's mention yellow, which the real bubbles fall back to as well.
var MENTION_BAR = {
    ...parseHexColor(BubbleStyle.mentionColor)};
function rgba(param) {
    var red = param.red, green = param.green, blue = param.blue, alpha = param.alpha;
    var channel = (value)=>Math.round(value * 255);
    return `rgba(${channel(red)}, ${channel(green)}, ${channel(blue)}, ${alpha})`;
}
// The right edges of each group's bubbles, widened like the chat does when joined bubbles smooth small steps.
function groupRights(bubbles, style) {
    var smooth = style.grouping === Grouping.joined && style.smoothSteps;
    var rights = [];
    var run = [];
    for (var bubble of bubbles){
        run.push(bubble.width);
        if (!bubble.end) continue;
        rights.push(...smooth ? snapRights(run, style.radius) : run);
        run = [];
    }
    return [
        ...rights,
        ...run
    ];
}
/**
 * @description Works out how the settings preview draws its sample bubbles, with the same corners, tails, joining curves and mention colors as the chat.
 * @param bubbles The sample messages, top to bottom, with their content's size.
 * @param style The bubbles' look.
 * @returns Each bubble's paint, in the same order.
 */ function previewPaints(bubbles, style) {
    var joined = style.grouping === Grouping.joined;
    var rights = groupRights(bubbles, style);
    var left = style.tail === TailPosition.off ? 0 : style.tailSize;
    return bubbles.map((bubble, index)=>{
        var start = bubble.start, end = bubble.end, height = bubble.height;
        var width = rights[index];
        var edges = {
            start,
            end,
            right: width,
            aboveRight: start ? undefined : rights[index - 1],
            belowRight: end ? undefined : rights[index + 1]
        };
        var corners = bubbleCorners(edges, {
            grouped: style.grouping !== Grouping.separate,
            roundExposed: style.roundExposed,
            roundOuter: style.roundOuter && !joined
        });
        var fillets = joined && style.joinCurves && style.roundExposed ? joinFillets(edges, style.radius) : {
            top: 0,
            bottom: 0
        };
        var shape = cornerShape(style.radius, width, height, style.cornerCurve === CornerCurve.continuous);
        var tail = bubbleTail(style.tail, {
            start,
            end
        });
        var squared = joined ? 0 : shape.radius * SQUARED_CORNER_RATIO;
        var radii = cornerRadii(withoutTailCorner(corners, tail), shape.radius, squared, tail);
        var pathTail = tail && {
            side: tail,
            size: Math.min(style.tailSize, height / 2)
        };
        var steps = bubblePath(width, height, radii, shape.continuous, pathTail);
        var frame = {
            x: left,
            y: 0,
            width,
            height
        };
        var outline = pathData(steps, frame, 1);
        var base = bubble.own ? style.ownColor : style.color;
        var painted = bubble.mention ? mentionPaint$1(base, MENTION_BAR, style.mention) : {
            color: base
        };
        return {
            width,
            height,
            left,
            svgWidth: left + width + style.radius,
            fill: [
                outline,
                filletData(frame, fillets, 1)
            ].filter(Boolean).join(' '),
            color: rgba(painted.color),
            ...'border' in painted && painted.border.width > 0 ? {
                outline: {
                    path: outline,
                    color: rgba(painted.border.color),
                    width: painted.border.width
                }
            } : {}
        };
    });
}// Built when the preview renders, so the sample follows the user's language.
function sampleGroups() {
    return [
        [
            {
                own: false,
                mention: false,
                text: messages.PREVIEW_FRIEND_FIRST
            },
            {
                own: false,
                mention: false,
                text: messages.PREVIEW_FRIEND_SECOND
            },
            {
                own: false,
                mention: true,
                text: messages.PREVIEW_FRIEND_THIRD
            }
        ],
        [
            {
                own: true,
                mention: false,
                text: messages.PREVIEW_YOU_FIRST
            },
            {
                own: true,
                mention: false,
                text: messages.PREVIEW_YOU_SECOND
            }
        ]
    ];
}
// Every setting the bubbles' look reads, so the preview follows each change.
var LOOK_KEYS = [
    'layout',
    'radius',
    'horizontalPadding',
    'verticalPadding',
    'spacing',
    'opacity',
    'blur',
    'mediaCorners',
    'cornerCurve',
    'grouping',
    'roundExposed',
    'roundOuter',
    'joinCurves',
    'smoothSteps',
    'groupSpacing',
    'roomyRows',
    'avatarLast',
    'nameInside',
    'reply',
    'tail',
    'tailSize',
    'color',
    'ownColor',
    'mentionColor',
    'mentionOpacity',
    'mentionTint',
    'mentionWidth'
];
function useAppearance() {
    var look = Object.fromEntries(LOOK_KEYS.map((key)=>[
            key,
            useSetting(key)
        ]));
    var style = bubbleAppearance((key)=>look[key], themeBubbleColor());
    // The chat reads the theme's mention color off Discord's bar; the preview has no bar, so it asks the theme.
    return {
        ...style,
        mention: {
            ...style.mention,
            color: style.mention.color ?? themeMentionColor()
        }
    };
}
function sameSize(a, b) {
    return a !== undefined && a.width === b.width && a.height === b.height;
}
/**
 * @description A short sample chat drawn with the plugin's current settings, so each change shows as it is made.
 * @returns The preview.
 */ function ChatPreview() {
    useMessages();
    var styles = useStyles();
    var style = useAppearance();
    var _useState = _sliced_to_array(React.useState([]), 2), sizes = _useState[0], setSizes = _useState[1];
    var groups = sampleGroups();
    var samples = groups.flatMap((group)=>group.map((sample, index)=>({
                ...sample,
                start: index === 0,
                end: index === group.length - 1
            })));
    var measured = samples.every((_, index)=>sizes[index] !== undefined);
    var paints = measured ? previewPaints(samples.map((sample, index)=>({
            ...sample,
            ...sizes[index]
        })), style) : [];
    var inside = style.grouping === Grouping.joined ? 0 : style.groupSpacing;
    function measure(index, size) {
        var rounded = {
            width: Math.round(size.width),
            height: Math.round(size.height)
        };
        setSizes((previous)=>{
            if (sameSize(previous[index], rounded)) return previous;
            var next = [
                ...previous
            ];
            next[index] = rounded;
            return next;
        });
    }
    return /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: styles.preview
    }, samples.map((sample, index)=>/*#__PURE__*/ React.createElement(PreviewMessage, {
            key: index,
            author: sample.own ? messages.PREVIEW_YOU : messages.PREVIEW_FRIEND,
            avatarColor: sample.own ? '#3BA55C' : '#5865F2',
            text: sample.text,
            mention: sample.mention,
            start: sample.start,
            end: sample.end,
            gap: index === 0 ? 0 : sample.start ? style.spacing : inside,
            style: style,
            paint: paints[index],
            onMeasure: (size)=>measure(index, size)
        })));
}var LIMITS = {
    radius: {
        fallback: BubbleStyle.radius,
        maximum: BubbleLimits.radius
    },
    horizontalPadding: {
        fallback: BubbleStyle.horizontalPadding,
        maximum: BubbleLimits.padding
    },
    verticalPadding: {
        fallback: BubbleStyle.verticalPadding,
        maximum: BubbleLimits.padding
    },
    spacing: {
        fallback: BubbleStyle.spacing,
        maximum: BubbleLimits.spacing
    },
    groupSpacing: {
        fallback: BubbleStyle.groupSpacing,
        maximum: BubbleLimits.spacing
    },
    opacity: {
        fallback: BubbleStyle.opacity,
        maximum: BubbleLimits.opacity
    },
    tailSize: {
        fallback: BubbleStyle.tailSize,
        maximum: BubbleLimits.tailSize
    },
    mentionOpacity: {
        fallback: BubbleStyle.mentionOpacity,
        maximum: BubbleLimits.opacity
    },
    mentionTint: {
        fallback: BubbleStyle.mentionTint,
        maximum: BubbleLimits.opacity
    },
    mentionWidth: {
        fallback: BubbleStyle.mentionWidth,
        maximum: BubbleLimits.mentionWidth,
        step: MENTION_WIDTH_STEP
    }
};
function storedNumber(value, param) {
    var fallback = param.fallback, maximum = param.maximum, _param_step = param.step, step = _param_step === void 0 ? 1 : _param_step;
    var number = Number(value);
    return Number.isFinite(number) ? Math.max(0, Math.min(maximum, Math.round(number / step) * step)) : fallback;
}
function storedColor(value) {
    return typeof value === 'string' && parseHexColor(value.trim()) ? value.trim() : undefined;
}
function themeColor() {
    return hexColor(themeBubbleColor());
}
function NumberRow(param) {
    var setting = param.setting, label = param.label, unit = param.unit;
    useMessages();
    var limits = LIMITS[setting];
    return /*#__PURE__*/ React.createElement(unbound.ui.SliderRow, {
        label: label,
        value: storedNumber(useSetting(setting), limits),
        defaultValue: limits.fallback,
        minimum: 0,
        maximum: limits.maximum,
        ...limits.step ? {
            step: limits.step
        } : {},
        unit: unit === 'points' ? messages.UNIT_POINTS : messages.UNIT_PERCENT,
        onChange: (value)=>{
            settings[setting] = value;
        }
    });
}
var OFF_BY_DEFAULT = new Set([
    'avatarLast',
    'tail'
]);
function SwitchRow(param) {
    var setting = param.setting, label = param.label, subLabel = param.subLabel, _param_disabled = param.disabled, disabled = _param_disabled === void 0 ? false : _param_disabled;
    var stored = useSetting(setting);
    var value = OFF_BY_DEFAULT.has(setting) ? stored === true : stored !== false;
    return /*#__PURE__*/ React.createElement(unbound.ui.SwitchRow, {
        label: label,
        subLabel: subLabel,
        value: value,
        disabled: disabled,
        onValueChange: (next)=>{
            settings[setting] = next;
        }
    });
}
function applyPreset(name) {
    Object.assign(settings, PRESETS[name]);
}
// A custom style matches no preset, so replacing it asks first.
async function pickPreset(name, custom) {
    if (!(name in PRESETS)) return;
    if (custom && !await unbound.dialogs.confirm('PRESET_REPLACE', {
        body: 'PRESET_REPLACE_BODY',
        confirm: 'PRESET_REPLACE_CONFIRM',
        destructive: true
    })) return;
    applyPreset(name);
}
function PresetPicker() {
    useMessages();
    // Every key of a preset is read here, so the picked preset follows each change.
    var look = Object.fromEntries(Object.keys(PRESETS.messages).map((key)=>[
            key,
            useSetting(key)
        ]));
    var picked = matchingPreset((key)=>look[key]);
    return /*#__PURE__*/ React.createElement(unbound.ui.RadioRow, {
        title: messages.PRESETS,
        description: messages.PRESETS_DESCRIPTION,
        value: picked ?? '',
        options: [
            {
                value: 'messages',
                label: messages.PRESET_MESSAGES,
                subLabel: messages.PRESET_MESSAGES_SUBTITLE
            },
            {
                value: 'rounded',
                label: messages.PRESET_ROUNDED,
                subLabel: messages.PRESET_ROUNDED_SUBTITLE
            },
            {
                value: 'joined',
                label: messages.PRESET_JOINED,
                subLabel: messages.PRESET_JOINED_SUBTITLE
            }
        ],
        onChange: (value)=>void pickPreset(value, picked === undefined)
    });
}
function LayoutPicker(param) {
    var layout = param.layout;
    useMessages();
    return /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.TableRadioGroup, {
        title: messages.LAYOUT,
        value: layout,
        onChange: (value)=>{
            settings.layout = bubbleLayout(value);
        }
    }, /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.TableRadioRow, {
        label: messages.LAYOUT_FIT,
        subLabel: messages.LAYOUT_FIT_SUBTITLE,
        value: BubbleLayout.dynamic
    }), /*#__PURE__*/ React.createElement(unbound.metro.components.Discord.TableRadioRow, {
        label: messages.LAYOUT_CARD,
        subLabel: messages.LAYOUT_CARD_SUBTITLE,
        value: BubbleLayout.card
    }));
}
function ColorsSection() {
    useMessages();
    var color = storedColor(useSetting('color'));
    var ownColor = storedColor(useSetting('ownColor'));
    var blur = choice(useSetting('blur'), BubbleBlur);
    var opaque = storedNumber(useSetting('opacity'), LIMITS.opacity) >= BubbleLimits.opacity;
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.COLORS
    }, /*#__PURE__*/ React.createElement(unbound.ui.ColorRow, {
        label: messages.BUBBLE_COLOR,
        color: color,
        fallbackColor: themeColor(),
        fallbackLabel: messages.BUBBLE_COLOR_FALLBACK,
        onChange: (value)=>{
            settings.color = value ?? '';
        }
    }), /*#__PURE__*/ React.createElement(unbound.ui.ColorRow, {
        label: messages.OWN_COLOR,
        color: ownColor,
        fallbackColor: color ?? themeColor(),
        fallbackLabel: messages.OWN_COLOR_FALLBACK,
        onChange: (value)=>{
            settings.ownColor = value ?? '';
        }
    }), /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "opacity",
        label: messages.OPACITY,
        unit: "percent"
    }), /*#__PURE__*/ React.createElement(unbound.ui.SegmentedRow, {
        label: messages.BLUR,
        subLabel: opaque ? messages.BLUR_NEEDS_OPACITY : messages.BLUR_SUBTITLE,
        value: blur,
        options: [
            {
                value: BubbleBlur.off,
                label: messages.BLUR_OFF
            },
            {
                value: BubbleBlur.light,
                label: messages.BLUR_LIGHT
            },
            {
                value: BubbleBlur.medium,
                label: messages.BLUR_MEDIUM
            },
            {
                value: BubbleBlur.strong,
                label: messages.BLUR_STRONG
            }
        ],
        onChange: (value)=>{
            settings.blur = choice(value, BubbleBlur);
        }
    }));
}
function ShapeSection() {
    useMessages();
    var cornerCurve = choice(useSetting('cornerCurve'), CornerCurve);
    var tail = useSetting('tail') === true;
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.SHAPE
    }, /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "radius",
        label: messages.CORNER_RADIUS,
        unit: "points"
    }), /*#__PURE__*/ React.createElement(unbound.ui.SegmentedRow, {
        label: messages.CORNER_CURVE,
        value: cornerCurve,
        options: [
            {
                value: CornerCurve.continuous,
                label: messages.CURVE_CONTINUOUS
            },
            {
                value: CornerCurve.circular,
                label: messages.CURVE_CIRCULAR
            }
        ],
        onChange: (value)=>{
            settings.cornerCurve = choice(value, CornerCurve);
        }
    }), /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "tail",
        label: messages.TAIL,
        subLabel: messages.TAIL_SUBTITLE
    }), !tail ? null : /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "tailSize",
        label: messages.TAIL_SIZE,
        unit: "points"
    }));
}
// Only the corner options the picked grouping uses are shown.
function GroupsSection() {
    useMessages();
    var grouping = choice(useSetting('grouping'), Grouping);
    var roundOuter = useSetting('roundOuter') !== false;
    var roundExposed = useSetting('roundExposed') !== false;
    var grouped = grouping === Grouping.grouped;
    var joined = grouping === Grouping.joined;
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.GROUPS
    }, /*#__PURE__*/ React.createElement(unbound.ui.SegmentedRow, {
        label: messages.GROUPING,
        subLabel: messages.GROUPING_SUBTITLE,
        value: grouping,
        options: [
            {
                value: Grouping.separate,
                label: messages.GROUPING_SEPARATE
            },
            {
                value: Grouping.grouped,
                label: messages.GROUPING_GROUPED
            },
            {
                value: Grouping.joined,
                label: messages.GROUPING_JOINED
            }
        ],
        onChange: (value)=>{
            settings.grouping = choice(value, Grouping);
        }
    }), grouped ? /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "roundOuter",
        label: messages.ROUND_OUTER,
        subLabel: messages.ROUND_OUTER_SUBTITLE
    }) : null, joined || grouped && !roundOuter ? /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "roundExposed",
        label: messages.ROUND_EXPOSED,
        subLabel: messages.ROUND_EXPOSED_SUBTITLE
    }) : null, joined && roundExposed ? /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "joinCurves",
        label: messages.JOIN_CURVES,
        subLabel: messages.JOIN_CURVES_SUBTITLE
    }) : null, joined ? /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "smoothSteps",
        label: messages.SMOOTH_STEPS,
        subLabel: messages.SMOOTH_STEPS_SUBTITLE
    }) : null);
}
// Quoting a reply needs room in the row, and in fitted bubbles the name inside too; otherwise it sits above.
function replyNote(fitted, roomyRows, nameInside) {
    if (!roomyRows) return messages.REPLY_NEEDS_ROOM;
    return fitted && !nameInside ? messages.REPLY_NEEDS_NAME : messages.REPLY_SUBTITLE;
}
function ReplyRow(param) {
    var fitted = param.fitted;
    useMessages();
    var roomyRows = useSetting('roomyRows') !== false;
    var nameInside = useSetting('nameInside') !== false;
    var reply = replyStyle(useSetting('reply'), useSetting('avatarLast') === true);
    var usable = roomyRows && (!fitted || nameInside);
    return /*#__PURE__*/ React.createElement(unbound.ui.SegmentedRow, {
        label: messages.REPLY,
        subLabel: replyNote(fitted, roomyRows, nameInside),
        value: !usable && reply === ReplyStyle.quote ? ReplyStyle.icon : reply,
        options: [
            ...usable ? [
                {
                    value: ReplyStyle.quote,
                    label: messages.REPLY_QUOTE
                }
            ] : [],
            {
                value: ReplyStyle.icon,
                label: messages.REPLY_ICON
            },
            {
                value: ReplyStyle.bubble,
                label: messages.REPLY_BUBBLE
            }
        ],
        onChange: (value)=>{
            settings.reply = choice(value, ReplyStyle);
        }
    });
}
function NameSection(param) {
    var fitted = param.fitted;
    useMessages();
    var roomyRows = useSetting('roomyRows') !== false;
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.NAME_AVATAR
    }, fitted ? /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "nameInside",
        label: messages.NAME_INSIDE,
        subLabel: roomyRows ? messages.NAME_INSIDE_SUBTITLE : messages.NAME_INSIDE_NEEDS_ROOM,
        disabled: !roomyRows
    }) : null, /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "avatarLast",
        label: messages.AVATAR_LAST,
        subLabel: messages.AVATAR_LAST_SUBTITLE
    }), /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "ownRight",
        label: messages.OWN_RIGHT,
        subLabel: messages.OWN_RIGHT_SUBTITLE
    }), /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "ownYou",
        label: messages.OWN_YOU,
        subLabel: messages.OWN_YOU_SUBTITLE,
        disabled: useSetting('ownRight') === false
    }), /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "hideOwnAvatar",
        label: messages.HIDE_OWN_AVATAR,
        subLabel: messages.HIDE_OWN_AVATAR_SUBTITLE,
        disabled: useSetting('ownRight') === false
    }), /*#__PURE__*/ React.createElement(ReplyRow, {
        fitted: fitted
    }));
}
function SpacingSection(param) {
    var fitted = param.fitted;
    useMessages();
    var joined = choice(useSetting('grouping'), Grouping) === Grouping.joined;
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.SPACING_SECTION
    }, /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "spacing",
        label: messages.SPACING,
        unit: "points"
    }), joined ? null : /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "groupSpacing",
        label: messages.GROUP_SPACING,
        unit: "points"
    }), fitted ? /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "horizontalPadding",
        label: messages.HORIZONTAL_PADDING,
        unit: "points"
    }) : null, fitted ? /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "verticalPadding",
        label: messages.VERTICAL_PADDING,
        unit: "points"
    }) : null, /*#__PURE__*/ React.createElement(SwitchRow, {
        setting: "roomyRows",
        label: messages.ROOMY_ROWS,
        subLabel: messages.ROOMY_ROWS_SUBTITLE
    }));
}
function MediaPicker() {
    useMessages();
    var mediaCorners = choice(useSetting('mediaCorners'), MediaCorners);
    return /*#__PURE__*/ React.createElement(unbound.ui.RadioRow, {
        title: messages.MEDIA_CORNERS,
        value: mediaCorners,
        options: [
            {
                value: MediaCorners.none,
                label: messages.MEDIA_NONE,
                subLabel: messages.MEDIA_NONE_SUBTITLE
            },
            {
                value: MediaCorners.concentric,
                label: messages.MEDIA_CONCENTRIC,
                subLabel: messages.MEDIA_CONCENTRIC_SUBTITLE
            },
            {
                value: MediaCorners.flush,
                label: messages.MEDIA_FLUSH,
                subLabel: messages.MEDIA_FLUSH_SUBTITLE
            },
            {
                value: MediaCorners.reround,
                label: messages.MEDIA_REROUND,
                subLabel: messages.MEDIA_REROUND_SUBTITLE
            }
        ],
        onChange: (value)=>{
            settings.mediaCorners = choice(value, MediaCorners);
        }
    });
}
function MentionsSection() {
    useMessages();
    var mentionColor = storedColor(useSetting('mentionColor'));
    return /*#__PURE__*/ React.createElement(unbound.ui.Section, {
        title: messages.MENTIONS
    }, /*#__PURE__*/ React.createElement(unbound.ui.ColorRow, {
        label: messages.MENTION_COLOR,
        color: mentionColor,
        fallbackColor: hexColor(themeMentionColor()),
        fallbackLabel: messages.MENTION_COLOR_FALLBACK,
        onChange: (value)=>{
            settings.mentionColor = value ?? '';
        }
    }), /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "mentionWidth",
        label: messages.MENTION_WIDTH,
        unit: "points"
    }), /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "mentionOpacity",
        label: messages.MENTION_OPACITY,
        unit: "percent"
    }), /*#__PURE__*/ React.createElement(NumberRow, {
        setting: "mentionTint",
        label: messages.MENTION_TINT,
        unit: "percent"
    }));
}
// The preview stays above the scrolling settings, so every change shows while it is made.
// The most changed settings come first: the style and colors, then shape and groups, then fine spacing.
function SettingsPanel() {
    var layout = bubbleLayout(useSetting('layout'));
    var fitted = layout === BubbleLayout.dynamic;
    return /*#__PURE__*/ React.createElement(ReactNative.View, {
        style: {
            flex: 1
        }
    }, /*#__PURE__*/ React.createElement(ChatPreview, null), /*#__PURE__*/ React.createElement(unbound.ui.Page, null, /*#__PURE__*/ React.createElement(PresetPicker, null), /*#__PURE__*/ React.createElement(LayoutPicker, {
        layout: layout
    }), /*#__PURE__*/ React.createElement(ColorsSection, null), /*#__PURE__*/ React.createElement(ShapeSection, null), /*#__PURE__*/ React.createElement(GroupsSection, null), /*#__PURE__*/ React.createElement(NameSection, {
        fitted: fitted
    }), /*#__PURE__*/ React.createElement(SpacingSection, {
        fitted: fitted
    }), fitted ? /*#__PURE__*/ React.createElement(MediaPicker, null) : null, /*#__PURE__*/ React.createElement(MentionsSection, null), /*#__PURE__*/ React.createElement(unbound.ui.ResetRow, {
        onReset: resetSettings
    })));
}function start(context) {
    drawBubbles(context);
    listenToAppearance();
    trackChatRows();
}
async function stop() {
    unbound.patcher.unpatchAll();
    await removeBubbles();
}
async function selfTest() {
    var rows = chatRowsSelfTest();
    return rows.ok ? bubblesSelfTest() : rows;
}
return {
  SettingsPanel: SettingsPanel,
  selfTest: selfTest,
  start: start,
  stop: stop
};
})();return this.__plugin;}})