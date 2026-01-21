const axios = require('axios');
const cheerio = require('cheerio');

exports.scraping = async (url) => {
    try {
        const response = await axios.get(url, {
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Referer': 'https://central.zplay1.in/',
                'Origin': 'https://central.zplay1.in'
            },
            timeout: 30000,
            validateStatus: function (status) {
                return status >= 200 && status < 500;
            }
        });
        
        if (response.status >= 400) {
            throw new Error(`API returned status ${response.status}: ${JSON.stringify(response.data)}`);
        }
        
        return response?.data || null;
    } catch (error) {
        if (error.response) {
            throw {
                message: `Request failed with status code ${error.response.status}`,
                status: error.response.status,
                data: error.response.data,
                url: url
            };
        } else if (error.request) {
            throw {
                message: 'No response received from server',
                url: url
            };
        } else {
            throw {
                message: error.message,
                url: url
            };
        }
    }
}