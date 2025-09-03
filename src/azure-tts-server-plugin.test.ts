// This is a test script meant to be run in the TTS-Server environment.

function runAzurePluginTests() {
    // --- Test Setup ---
    console.log("Running Azure Plugin Tests...");

    // The test assumes the plugin file (azure-tts-server-plugin.ts) is loaded
    // into the global context before this test script runs.

    // Mock dependencies
    const originalHttpPost = ttsrv.httpPost;
    let httpPostArgs = null;

    ttsrv.httpPost = function(url, body, headers) {
        httpPostArgs = { url, body, headers };
        return {
            code: function() { return 200; },
            body: function() {
                return {
                    byteStream: function() { return "fake-audio-bytes"; }
                };
            }
        };
    };

    // Set up plugin variables
    ttsrv.userVars['key'] = 'test-azure-key';
    ttsrv.userVars['region'] = 'test-region';
    
    // Manually trigger the plugin's internal variable setup
    key = ttsrv.userVars['key'];
    region = ttsrv.userVars['region'];
    ttsUrl = 'https://' + region + '.tts.speech.microsoft.com/cognitiveservices/v1';


    // --- Test Case 1: Test getAudio ---
    console.log("Test Case 1: getAudio constructs correct SSML and HTTP request");

    // Input for getAudio
    const text = "Hello world";
    const locale = "en-US";
    const voice = "en-US-JennyNeural";
    const rate = 50; // normal
    const volume = 100; // normal
    const pitch = 50; // normal
    ttsrv.tts.data = {
        'style': 'chat',
        'styleDegree': '1.0',
        'role': 'default'
    };

    // Execute the function to be tested
    const result = PluginJS.getAudio(text, locale, voice, rate, volume, pitch);

    // --- Assertions ---
    let success = true;

    if (result !== "fake-audio-bytes") {
        console.error("Assertion failed: getAudio did not return the expected mock audio data.");
        success = false;
    }

    if (!httpPostArgs) {
        console.error("Assertion failed: ttsrv.httpPost was not called.");
        success = false;
    } else {
        const expectedUrl = 'https://test-region.tts.speech.microsoft.com/cognitiveservices/v1';
        if (httpPostArgs.url !== expectedUrl) {
            console.error(`Assertion failed: URL mismatch. Expected ${expectedUrl}, got ${httpPostArgs.url}`);
            success = false;
        }

        if (httpPostArgs.headers['Ocp-Apim-Subscription-Key'] !== 'test-azure-key') {
            console.error("Assertion failed: API key is incorrect in headers.");
            success = false;
        }

        const expectedSSMLPart = `<voice name="en-US-JennyNeural">`;
        if (!httpPostArgs.body.includes(expectedSSMLPart)) {
            console.error("Assertion failed: SSML body does not contain the correct voice.");
            success = false;
        }

        const expectedTextPart = `>Hello world</`;
        if (!httpPostArgs.body.includes(expectedTextPart)) {
            console.error("Assertion failed: SSML body does not contain the correct text.");
            success = false;
        }
    }


    // --- Teardown ---
    ttsrv.httpPost = originalHttpPost; // Restore original function

    if (success) {
        console.log("Test Case 1: PASSED");
    } else {
        console.error("Test Case 1: FAILED");
    }

    return success;
}

// Run the tests
runAzurePluginTests();
