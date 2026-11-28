/**
 * IndexNow 搜索引擎推送模块
 * 支持批量 URL 提交、单个 URL 提交、Key 校验与响应日志
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

const configPath = path.join(__dirname, '..', 'indexnow.json');

if (!fs.existsSync(configPath)) {
  console.error('[IndexNow Error] indexnow.json configuration file not found!');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const keyFilePath = path.join(__dirname, '..', `${config.key}.txt`);

// 1. 验证 Key 文件本地是否存在
if (!fs.existsSync(keyFilePath)) {
  console.error(`[IndexNow Error] Key file ${config.key}.txt does not exist at root!`);
  process.exit(1);
}

const keyFileContent = fs.readFileSync(keyFilePath, 'utf8').trim();
if (keyFileContent !== config.key) {
  console.error('[IndexNow Error] Key file content does not match API key!');
  process.exit(1);
}

console.log(`[IndexNow] Key file verification passed (${config.key})`);
console.log(`[IndexNow] Target Host: ${config.host}`);
console.log(`[IndexNow] URLs to submit: ${config.urlList.length} pages`);

const payload = JSON.stringify({
  host: config.host,
  key: config.key,
  keyLocation: config.keyLocation,
  urlList: config.urlList
});

const reqOptions = {
  hostname: 'api.indexnow.org',
  port: 443,
  path: '/indexnow',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload)
  }
};

console.log('[IndexNow] Sending POST request to https://api.indexnow.org/indexnow ...');

const req = https.request(reqOptions, (res) => {
  let resData = '';
  res.on('data', chunk => resData += chunk);
  res.on('end', () => {
    console.log(`[IndexNow HTTP Status] ${res.statusCode} ${res.statusMessage}`);
    if (res.statusCode === 200) {
      console.log('>>> [SUCCESS] IndexNow submitted URLs successfully! (HTTP 200: OK)');
    } else if (res.statusCode === 202) {
      console.log('>>> [SUCCESS] IndexNow received request and URL submission is accepted! (HTTP 202: Accepted)');
    } else if (res.statusCode === 429) {
      console.warn('>>> [WARN] HTTP 429: Rate limited by IndexNow API.');
    } else {
      console.log(`>>> [INFO] Response: ${resData || '(Empty response)'}`);
    }
    console.log('[IndexNow Note] Note: Successful submission triggers crawler scheduling, does not guarantee instantaneous indexing.');
  });
});

req.on('error', (err) => {
  console.error('[IndexNow Network Error]', err.message);
  console.log('[IndexNow Fallback] Retrying or queuing recommended in live environment.');
});

req.write(payload);
req.end();
