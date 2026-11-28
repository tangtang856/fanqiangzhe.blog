/**
 * 链接与相对路径专项检查脚本 (scripts/check-links.js)
 * 严格执行规则：
 * 1. 站内所有 CSS、JS、图片及超链接必须为标准的相对路径 (无以 / 开头的根路径)
 * 2. 检查所有相对跳转目标文件是否存在，确保本地直接双击 file:// 协议不报错、线上部署零 404
 */

const fs = require('fs');
const path = require('path');

let errors = 0;
let checkedLinksCount = 0;
const rootDir = path.join(__dirname, '..');

function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      if (file !== '.git' && file !== 'node_modules') {
        results = results.concat(getHtmlFiles(filePath));
      }
    } else if (file.endsWith('.html')) {
      results.push(filePath);
    }
  });
  return results;
}

const htmlFiles = getHtmlFiles(rootDir);
console.log(`[Link Checker] Scanning ${htmlFiles.length} HTML files for relative path compliance and broken internal links...`);

htmlFiles.forEach(filePath => {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const fileDir = path.dirname(filePath);
  const relPathToFile = path.relative(rootDir, filePath);

  // 提取 href 与 src
  const linkRegex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = linkRegex.exec(fileContent)) !== null) {
    const rawUrl = match[1].trim();
    checkedLinksCount++;

    // 忽略外部链接、锚点、邮件、电话、javascript:
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('//') ||
        rawUrl.startsWith('#') || rawUrl.startsWith('mailto:') || rawUrl.startsWith('tel:') || rawUrl.startsWith('javascript:')) {
      continue;
    }

    // 检查 1: 绝对禁止以 / 开头的根路径 (如 href="/css/style.css" 或 href="/recommend/")
    if (rawUrl.startsWith('/')) {
      console.error(`[FAIL - Root Path Forbidden] In ${relPathToFile}: Link "${rawUrl}" starts with a leading slash! Must use standard relative path.`);
      errors++;
      continue;
    }

    // 检查 2: 目标本地文件解析验证
    // 去除 query 参数与 hash
    const cleanUrl = rawUrl.split('?')[0].split('#')[0];
    if (!cleanUrl) continue;

    const targetLocalPath = path.resolve(fileDir, cleanUrl);

    // 判断目标是文件还是目录（如果是目录，检查目录下的 index.html）
    let exists = fs.existsSync(targetLocalPath);
    if (exists) {
      const targetStat = fs.statSync(targetLocalPath);
      if (targetStat.isDirectory()) {
        const indexInDir = path.join(targetLocalPath, 'index.html');
        if (!fs.existsSync(indexInDir)) {
          console.error(`[FAIL - Broken Directory] In ${relPathToFile}: Directory "${cleanUrl}" has no index.html!`);
          errors++;
        }
      }
    } else {
      console.error(`[FAIL - 404 Broken Link] In ${relPathToFile}: Cannot find target "${cleanUrl}" (Resolved to: ${targetLocalPath})`);
      errors++;
    }
  }
});

console.log(`[Link Checker] Inspected ${checkedLinksCount} link/resource references.`);

if (errors === 0) {
  console.log('>>> [SUCCESS] All internal links strictly use standard relative paths and target files exist!');
  process.exit(0);
} else {
  console.error(`>>> [FAILED] Found ${errors} path or link errors!`);
  process.exit(1);
}
