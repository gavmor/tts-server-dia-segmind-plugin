// Please set the API key in "More options" -> "Variables" after clicking save.
let key = ttsrv.userVars['segmind_api_key'] || ''

let sampleRate = 24000 // Assuming 24kHz output, need to verify from Segmind.
let isNeedDecode = true // The output is likely a compressed format like mp3.

let PluginJS = {
    "name": "Segmind DIA",
    "id": "com.segmind.dia",
    "author": "TTS Server",
    "description": "A plugin for Segmind's DIA text-to-speech API.",
    "version": 1,
    "vars": { // Declare variables to be set by the user.
        segmind_api_key: {label: "Segmind API Key"},
    },

    "onLoad": function () {
      checkKey()
    },

    "getAudio": function (text, locale, voice, rate, volume, pitch) {
        // map rate (0-100) to speed_factor (e.g., 0.5-1.5, where lower is faster)
        // rate 50 -> speed_factor 1.0
        // rate 100 -> speed_factor 0.5 (faster)
        // rate 0 -> speed_factor 1.5 (slower)
        let speed_factor = 1.5 - (rate / 100.0);

        return getAudioInternal(text, speed_factor.toFixed(2));
    },
}

function checkKey() {
    key = (ttsrv.userVars['segmind_api_key'] || '').trim()
    if (key === '') {
        throw "Please set the Segmind API Key in the plugin variables."
    }
}

const ttsUrl = "https://api.segmind.com/v1/dia";

function getAudioInternal(text, speed_factor) {
    // The ttsrv environment may not have a built-in FormData object,
    // so we construct the multipart/form-data body manually.
    const boundary = "----WebKitFormBoundary" + new Date().getTime().toString(16);
    
    const fields = {
        'text': text,
        'top_p': '0.95',
        'cfg_scale': '4',
        'temperature': '1.3',
        'speed_factor': speed_factor,
        'max_new_tokens': '3072',
        'cfg_filter_top_k': '35',
        'seed': '',
        'input_audio': ''
    };

    let body = '';
    for (const name in fields) {
        if (fields[name]) {
            body += '--' + boundary + '\r\n';
            body += 'Content-Disposition: form-data; name="' + name + '"\r\n\r\n';
            body += fields[name] + '\r\n';
        }
    }
    body += '--' + boundary + '--\r\n';

    let headers = {
        'x-api-key': key,
        'Content-Type': 'multipart/form-data; boundary=' + boundary,
    }
    let resp = ttsrv.httpPost(ttsUrl, body, headers)
    if (resp.code() !== 200) {
        throw "Audio generation failed: HTTP-" + resp.code() + " " + resp.body().string();
    }

    return resp.body().byteStream()
}

// The Segmind API (as of this writing) does not provide options for multiple voices,
// so the editor functionality is simplified to reflect this.
let EditorJS = {
    "getAudioSampleRate": function (locale, voice) {
        return sampleRate
    },

    "isNeedDecode": function (locale, voice) {
        return isNeedDecode
    },

    "getLocales": function () {
        // The reference doesn't specify locales, assuming English.
        return ["en-US"]
    },

    "getVoices": function (locale) {
        // The reference doesn't specify voices.
        return {"default": "Default"}
    },

    "onLoadData": function () {
        // No voice data to load from network or cache.
    },

    "onLoadUI": function (ctx, linerLayout) {
        // No custom UI needed as there are no selectable options like style or role.
    },

    "onVoiceChanged": function (locale, voiceCode) {
        // No actions needed when voice changes as there's only one.
    }
}
