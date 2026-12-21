({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"STATUS_NAME":"Status name","STATUS_NAME_SUBTITLE":"Shown as \"Listening to …\". Use {title}, {artist} or {album} to fill in the song.","STATUS_DISPLAY":"Member list shows","STATUS_DISPLAY_SUBTITLE":"What appears after \"Listening to\" in the member list and DMs.","STATUS_DISPLAY_NAME":"Status name","STATUS_DISPLAY_ARTIST":"Artist","STATUS_DISPLAY_TRACK":"Song title","SHOW_ALBUM_ART":"Album art","SHOW_ALBUM_ART_SUBTITLE":"Looks the cover up on the iTunes Store.","SHOW_BUTTON":"Open in Apple Music button","SHOW_BUTTON_SUBTITLE":"Adds a button others can tap to open the song.","SHOW_WHEN_PAUSED":"Keep status while paused","SHOW_WHEN_PAUSED_SUBTITLE":"Off clears your status as soon as you pause.","POLL_SECONDS":"Check every (seconds)","POLL_SECONDS_SUBTITLE":"How often to read Apple Music. Lower is snappier.","APPLICATION_ID":"Discord application ID","APPLICATION_ID_SUBTITLE":"The app the status is posted as. Leave as is unless you made your own.","PERMISSION_DENIED":"Apple Music access is off","PERMISSION_DENIED_BODY":"Turn on Media & Apple Music for LiveContainer in iOS Settings, then restart Discord.","MUSIC_UNAVAILABLE":"Couldn't reach Apple Music on this device"});
const messages = locales.messages;
const format = locales.format;
const useMessages = locales.useMessages;const predicates = {};
let actions = {};
const defined = unbound.storage.define({
	"kind": "settings",
	"properties": {
		"statusName": {
			"kind": "string",
			"displayAs": "input",
			"title": "STATUS_NAME",
			"subtitle": "STATUS_NAME_SUBTITLE",
			"default": "Apple Music"
		},
		"statusDisplay": {
			"kind": "choice",
			"displayAs": "radio",
			"title": "STATUS_DISPLAY",
			"subtitle": "STATUS_DISPLAY_SUBTITLE",
			"default": "artist",
			"options": [
				{
					"const": "name",
					"title": "STATUS_DISPLAY_NAME"
				},
				{
					"const": "artist",
					"title": "STATUS_DISPLAY_ARTIST"
				},
				{
					"const": "track",
					"title": "STATUS_DISPLAY_TRACK"
				}
			]
		},
		"showAlbumArt": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "SHOW_ALBUM_ART",
			"subtitle": "SHOW_ALBUM_ART_SUBTITLE",
			"default": true
		},
		"showButton": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "SHOW_BUTTON",
			"subtitle": "SHOW_BUTTON_SUBTITLE",
			"default": true
		},
		"showWhenPaused": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "SHOW_WHEN_PAUSED",
			"subtitle": "SHOW_WHEN_PAUSED_SUBTITLE",
			"default": false
		},
		"pollSeconds": {
			"kind": "integer",
			"displayAs": "slider",
			"title": "POLL_SECONDS",
			"subtitle": "POLL_SECONDS_SUBTITLE",
			"default": 5,
			"minimum": 2,
			"maximum": 30
		},
		"applicationId": {
			"kind": "string",
			"displayAs": "input",
			"title": "APPLICATION_ID",
			"subtitle": "APPLICATION_ID_SUBTITLE",
			"default": "1108588077900898414"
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
}/** What the Music app reports for the current song. */ /**
 * @description A key that changes when the song or play state does, so the status is only resent then.
 */ function songKey(song) {
    return [
        song.title,
        song.artist,
        song.album,
        song.playing
    ].join('\u0000');
}
/**
 * @description Where the song started, in ms since epoch, given its position now.
 */ function startedAt(song, now) {
    return Math.round(now - song.position * 1000);
}
/**
 * @description Whether the user scrubbed: the start time moved by more than `toleranceMs`.
 */ function seeked(previousStart, currentStart) {
    var toleranceMs = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 3000;
    return Math.abs(previousStart - currentStart) > toleranceMs;
}var LISTENING = 2;
var INSTANCE_FLAG = 1;
var DISPLAY_TYPE = {
    name: 0,
    artist: 1,
    track: 2
};
/** Fills `{title}`, `{artist}` and `{album}` in the status name. */ function formatName(template, song) {
    var name = template.replaceAll('{title}', song.title).replaceAll('{artist}', song.artist).replaceAll('{album}', song.album).trim();
    return name || 'Apple Music';
}
/** Discord caps activity text at 128 characters. */ var clip = (value)=>value && value.length > 128 ? `${value.slice(0, 127)}…` : value || undefined;
/**
 * @description Builds a Listening activity for the song.
 * @param now The current time in ms, for the progress bar.
 */ function buildActivity(song, store, options, now) {
    var start = startedAt(song, now);
    var button = options.showButton && store.trackUrl;
    return {
        application_id: options.applicationId,
        name: clip(formatName(options.statusName, song)),
        type: LISTENING,
        flags: INSTANCE_FLAG,
        status_display_type: DISPLAY_TYPE[options.statusDisplay],
        details: clip(song.title),
        details_url: store.trackUrl,
        state: clip(song.artist),
        state_url: store.artistUrl,
        timestamps: song.playing && song.duration > 0 ? {
            start,
            end: Math.round(start + song.duration * 1000)
        } : undefined,
        assets: options.largeImage ? {
            large_image: options.largeImage,
            large_text: clip(song.album),
            large_url: store.albumUrl
        } : undefined,
        buttons: button ? [
            'Open in Apple Music'
        ] : undefined,
        metadata: button ? {
            button_urls: [
                store.trackUrl
            ]
        } : undefined
    };
}var cache = new Map();
/** Turns iTunes' 100px artwork link into a 600px one. */ function largeArtwork(url) {
    return url?.replace(/\/\d+x\d+(bb)?\.(jpg|png)$/, '/600x600bb.jpg');
}
/** Builds the iTunes lookup or search URL for a song. */ function lookupUrl(song) {
    if (song.storeId) {
        return `https://itunes.apple.com/lookup?id=${encodeURIComponent(song.storeId)}&entity=song`;
    }
    var term = encodeURIComponent(`${song.artist} ${song.title}`.trim());
    return `https://itunes.apple.com/search?term=${term}&entity=song&limit=1`;
}
/**
 * @description Finds the song's cover and links on the iTunes Store, cached per song.
 * @returns What was found; empty when the store has nothing or the request fails.
 */ async function fetchStoreInfo(song) {
    var key = song.storeId ?? `${song.artist}\u0000${song.title}`;
    var hit = cache.get(key);
    if (hit) return hit;
    var info = {};
    try {
        var res = await fetch(lookupUrl(song));
        var json = await res.json();
        var result = json.results?.find((r)=>r.trackViewUrl) ?? json.results?.[0];
        if (result) {
            info = {
                artworkUrl: largeArtwork(result.artworkUrl100),
                trackUrl: result.trackViewUrl,
                artistUrl: result.artistViewUrl,
                albumUrl: result.collectionViewUrl
            };
        }
    } catch (error) {
        logger.warn(`Failed to look up ${song.title} on iTunes:`, error);
    }
    cache.set(key, info);
    return info;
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
}/** MPMediaLibraryAuthorizationStatus values. */ var AUTH = {
    notDetermined: 0,
    denied: 1,
    restricted: 2,
    authorized: 3
};
/** MPMusicPlaybackState values that count as playing. */ var PLAYING_STATES = new Set([
    1,
    4,
    5
]);
var MEDIA_PLAYER_PATH = '/System/Library/Frameworks/MediaPlayer.framework';
/**
 * @description Makes sure MediaPlayer.framework is loaded; Discord may not link it.
 * @returns Whether `MPMusicPlayerController` is available.
 */ function loadMediaPlayer(objc) {
    if (objc.getClass('MPMusicPlayerController')) return true;
    var NSBundle = objc.getClass('NSBundle');
    if (!NSBundle) return false;
    var bundle = objc.call(NSBundle, 'bundleWithPath:', MEDIA_PLAYER_PATH);
    if (bundle && typeof bundle === 'object') {
        objc.call(bundle, 'load');
    }
    return Boolean(objc.getClass('MPMusicPlayerController'));
}
/** @returns The current MPMediaLibraryAuthorizationStatus. */ function authorizationStatus(objc) {
    var MPMediaLibrary = objc.getClass('MPMediaLibrary');
    if (!MPMediaLibrary) return AUTH.denied;
    return Number(objc.call(MPMediaLibrary, 'authorizationStatus') ?? AUTH.denied);
}
/**
 * @description Shows iOS's "Allow access to Apple Music" prompt.
 * @returns The status the user picked.
 */ function requestAuthorization(objc) {
    var MPMediaLibrary = objc.getClass('MPMediaLibrary');
    if (!MPMediaLibrary) return Promise.resolve(AUTH.denied);
    return new Promise((resolve)=>{
        var done = objc.block({
            returnType: 'void',
            args: [
                'i64'
            ]
        }, (status)=>{
            resolve(Number(status));
        });
        objc.call(MPMediaLibrary, 'requestAuthorization:', done);
    });
}
/**
 * @description Gets the shared system player, the one the Music app drives. Created on the main thread.
 */ async function getSystemPlayer(objc) {
    var Player = objc.getClass('MPMusicPlayerController');
    if (!Player) return undefined;
    var player = await objc.invokeAsync(Player, 'systemMusicPlayer', []);
    return player && typeof player === 'object' ? player : undefined;
}
var text = (value)=>typeof value === 'string' && value.trim() ? value : undefined;
var num = (value)=>{
    var n = Number(value);
    return Number.isFinite(n) ? n : 0;
};
/**
 * @description Reads what the Music app is playing, in two main-thread passes.
 * @returns The song, or `undefined` when nothing is loaded.
 */ async function readNowPlaying(objc, player) {
    var _ref = _sliced_to_array(await objc.batch([
        {
            target: player,
            selector: 'nowPlayingItem',
            args: []
        },
        {
            target: player,
            selector: 'playbackState',
            args: []
        },
        {
            target: player,
            selector: 'currentPlaybackTime',
            args: []
        }
    ]), 3), item = _ref[0], state = _ref[1], position = _ref[2];
    if (!item || typeof item !== 'object') return undefined;
    var handle = item;
    var _ref1 = _sliced_to_array(await objc.batch([
        {
            target: handle,
            selector: 'title',
            args: []
        },
        {
            target: handle,
            selector: 'artist',
            args: []
        },
        {
            target: handle,
            selector: 'albumTitle',
            args: []
        },
        {
            target: handle,
            selector: 'playbackDuration',
            args: []
        },
        {
            target: handle,
            selector: 'playbackStoreID',
            args: []
        }
    ]), 5), title = _ref1[0], artist = _ref1[1], album = _ref1[2], duration = _ref1[3], storeId = _ref1[4];
    var name = text(title);
    if (!name) return undefined;
    return {
        title: name,
        artist: text(artist) ?? '',
        album: text(album) ?? '',
        duration: num(duration),
        position: num(position),
        playing: PLAYING_STATES.has(num(state)),
        storeId: text(storeId) && storeId !== '0' ? storeId : undefined
    };
}var ios=/*#__PURE__*/Object.freeze({__proto__:null,AUTH:AUTH,authorizationStatus:authorizationStatus,getSystemPlayer:getSystemPlayer,loadMediaPlayer:loadMediaPlayer,readNowPlaying:readNowPlaying,requestAuthorization:requestAuthorization});/** Apple Music access; iOS only. */ var music = unbound.native.definePlatform({
    ios
});var SOCKET_ID = 'AppleMusicPresence';
var lastKey;
var lastStart = 0;
var active = false;
var busy = false;
function setActivity(activity) {
    void unbound.flux.dispatch({
        type: 'LOCAL_ACTIVITY_UPDATE',
        activity,
        socketId: SOCKET_ID
    });
}
/** Removes the status, if this plugin set one. */ function clearActivity() {
    lastKey = undefined;
    if (!active) return;
    active = false;
    setActivity(null);
}
async function coverAsset(url) {
    if (!url || !settings.showAlbumArt) return undefined;
    var Assets = unbound.metro.findByProps('fetchAssetIds');
    if (!Assets) {
        logger.warn('Album art skipped: Discord moved fetchAssetIds.');
        return undefined;
    }
    try {
        return (await Assets.fetchAssetIds(settings.applicationId, [
            url
        ]))[0];
    } catch (error) {
        logger.warn('Failed to register album art:', error);
        return undefined;
    }
}
async function publish(song) {
    var store = await fetchStoreInfo(song);
    var largeImage = await coverAsset(store.artworkUrl);
    setActivity(buildActivity(song, store, {
        applicationId: settings.applicationId,
        statusName: settings.statusName,
        statusDisplay: settings.statusDisplay,
        showButton: settings.showButton,
        largeImage
    }, Date.now()));
    active = true;
}
async function tick(objc, player) {
    if (busy) return;
    busy = true;
    try {
        var song = await music.readNowPlaying(objc, player);
        if (!song || !song.playing && !settings.showWhenPaused) {
            clearActivity();
            return;
        }
        var key = songKey(song);
        var start = startedAt(song, Date.now());
        var changed = key !== lastKey || song.playing && seeked(lastStart, start);
        if (!changed) return;
        lastKey = key;
        lastStart = start;
        await publish(song);
    } catch (error) {
        logger.error('Failed to read Apple Music:', error);
    } finally{
        busy = false;
    }
}
async function ensureAccess(objc) {
    var status = music.authorizationStatus(objc);
    if (status === music.AUTH.notDetermined) {
        status = await music.requestAuthorization(objc);
    }
    if (status === music.AUTH.authorized) return true;
    unbound.toasts.show({
        title: format('PERMISSION_DENIED'),
        content: format('PERMISSION_DENIED_BODY')
    });
    return false;
}
/**
 * @description Reads Apple Music on a timer and mirrors it to the Discord status.
 */ async function startPresence(objc) {
    if (!music.loadMediaPlayer(objc)) {
        unbound.toasts.warning('MUSIC_UNAVAILABLE');
        return;
    }
    if (!await ensureAccess(objc)) return;
    var player = await music.getSystemPlayer(objc);
    if (!player) {
        unbound.toasts.warning('MUSIC_UNAVAILABLE');
        return;
    }
    void tick(objc, player);
    setInterval(()=>void tick(objc, player), settings.pollSeconds * 1000);
}function start(context) {
    void startPresence(context.native.objc);
}
function stop() {
    clearActivity();
}
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})