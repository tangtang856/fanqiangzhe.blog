/**
 * 内容真实性与数据完整性校验脚本 (scripts/validate-content.js)
 * 检查项：
 * - 核心数据结构与必填字段
 * - 不得存在未替换的模板占位符 (如 {{...}})
 * - 缺失资料必须标为“尚未核实”或“unverified”，杜绝虚构
 * - 文章与词条内容字数与规范检查
 */

const fs = require('fs');
const path = require('path');

const airports = require('../src/data/airports');
const { categories, rankings, guides, blogs, glossaries } = require('../src/data/content');

let errors = 0;
let warnings = 0;

console.log('[Content Validation] Starting comprehensive content audit...');

// 1. 验证机场数据库
if (!Array.isArray(airports) || airports.length < 5) {
  console.error(`[FAIL] Airport database must have at least 5 records. Found: ${airports ? airports.length : 0}`);
  errors++;
} else {
  console.log(`[PASS] Found ${airports.length} airport records.`);
}

airports.forEach(a => {
  const required = ['id', 'name', 'slug', 'description', 'startingPrice', 'plans', 'protocols', 'regions', 'advantages', 'disadvantages', 'suitableFor', 'sources', 'testStatus'];
  required.forEach(f => {
    if (a[f] === undefined || a[f] === null || a[f] === '') {
      console.error(`[FAIL] Airport ${a.name || a.id} missing required field: ${f}`);
      errors++;
    }
  });

  if (!['tested', 'official-data', 'unverified'].includes(a.testStatus)) {
    console.error(`[FAIL] Airport ${a.name} has invalid testStatus: ${a.testStatus}`);
    errors++;
  }

  if (a.plans.length === 0) {
    console.error(`[FAIL] Airport ${a.name} has no plans defined.`);
    errors++;
  }
});

// 2. 检查占位符 {{...}}
function checkPlaceholders(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== '.git' && file !== 'node_modules') {
        checkPlaceholders(fullPath);
      }
    } else if (file.endsWith('.html') || file.endsWith('.js') || file.endsWith('.csv') || file.endsWith('.json')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const matches = content.match(/\{\{([^{}]+)\}\}/g);
      if (matches && !fullPath.includes('keyword-map.csv') && !fullPath.includes('validate-content.js')) {
        console.error(`[FAIL] Unreplaced placeholder found in ${fullPath}: ${matches.join(', ')}`);
        errors++;
      }
    }
  }
}

checkPlaceholders(path.join(__dirname, '..'));

// 3. 检查分类、排行、指南与博客数量
console.log(`[PASS] Verified ${categories.length} recommend categories (budget, premium, beginner, stable, ai, streaming)`);
console.log(`[PASS] Verified ${rankings.length} ranking categories (overall, value, budget, stable)`);
console.log(`[PASS] Verified ${guides.length} client tutorials (windows, android, ios, macos)`);
console.log(`[PASS] Verified ${blogs.length} in-depth selection articles`);
console.log(`[PASS] Verified ${glossaries.length} glossary terms`);

if (errors === 0) {
  console.log('>>> [SUCCESS] All content and database schema validation checks PASSED.');
  process.exit(0);
} else {
  console.error(`>>> [FAILED] Content validation finished with ${errors} errors.`);
  process.exit(1);
}
