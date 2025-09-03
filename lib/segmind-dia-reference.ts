const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const api_key = "YOUR_API_KEY";
const url = "https://api.segmind.com/v1/dia";

(async () => {
  const formData = new FormData();

formData.append('seed', null);
  formData.append('text', "[S1] Segmind lets you build powerful image and video workflows — no code needed. \n [S2] Over 200 open and closed models. Just drag, drop, and deploy. \n [S1] Wait, seriously? Even custom models? \n [S2] Yup. Even fine-tuned ones. (chuckles) \n [S1] That's wild. I’ve spent weeks writing code for this. \n [S2] Now you can do it in minutes. Go try Segmind on the cloud. \n  [S1] I'm sold. Let’s go. (laughs)");
  formData.append('top_p', 0.95);
  formData.append('cfg_scale', 4);
  formData.append('temperature', 1.3);
  formData.append('input_audio', null);
  formData.append('speed_factor', 0.94);
  formData.append('max_new_tokens', 3072);
  formData.append('cfg_filter_top_k', 35);

  try {
    const response = await axios.post(url, formData, {
      headers: {
        'x-api-key': api_key,
        ...formData.getHeaders(),
      },
    });
    console.log(response.data);  // The response is the generated image
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})();const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const api_key = "YOUR_API_KEY";
const url = "https://api.segmind.com/v1/dia";

(async () => {
  const formData = new FormData();

formData.append('seed', null);
  formData.append('text', "[S1] Segmind lets you build powerful image and video workflows — no code needed. \n [S2] Over 200 open and closed models. Just drag, drop, and deploy. \n [S1] Wait, seriously? Even custom models? \n [S2] Yup. Even fine-tuned ones. (chuckles) \n [S1] That's wild. I’ve spent weeks writing code for this. \n [S2] Now you can do it in minutes. Go try Segmind on the cloud. \n  [S1] I'm sold. Let’s go. (laughs)");
  formData.append('top_p', 0.95);
  formData.append('cfg_scale', 4);
  formData.append('temperature', 1.3);
  formData.append('input_audio', null);
  formData.append('speed_factor', 0.94);
  formData.append('max_new_tokens', 3072);
  formData.append('cfg_filter_top_k', 35);

  try {
    const response = await axios.post(url, formData, {
      headers: {
        'x-api-key': api_key,
        ...formData.getHeaders(),
      },
    });
    console.log(response.data);  // The response is the generated image
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})();