const fs = require('fs');

let code = fs.readFileSync('generator.js', 'utf8');

// 1. 更新 guides
const targetGuideOld = `  // 30 篇系统教程详情页
  guides.forEach(g => {
    ensureDir(\`guides/\${g.slug}\`);
    const rel = '../../';`;

const targetGuideNew = `  // 30 篇系统教程详情页
  guides.forEach((g, idx) => {
    ensureDir(\`guides/\${g.slug}\`);
    const rel = '../../';

    const prevGuide = idx > 0 ? guides[idx - 1] : guides[guides.length - 1];
    const nextGuide = idx < guides.length - 1 ? guides[idx + 1] : guides[0];

    const prevNextHtml = \`
      <div class="article-nav-wrapper">
        <a href="\${rel}guides/\${prevGuide.slug}/index.html" class="article-nav-card prev">
          <span class="nav-sub">← 上一篇教程</span>
          <span class="nav-title">\${prevGuide.title}</span>
        </a>
        <a href="\${rel}guides/\${nextGuide.slug}/index.html" class="article-nav-card next">
          <span class="nav-sub">下一篇教程 →</span>
          <span class="nav-title">\${nextGuide.title}</span>
        </a>
      </div>
    \`;`;

if (code.includes(targetGuideOld)) {
  code = code.replace(targetGuideOld, targetGuideNew);
  console.log('Matched and replaced targetGuideOld');
} else {
  console.log('Failed to match targetGuideOld');
}

const targetGuideEndOld = `              <li><a href="\${rel}compare/index.html">使用机场横向比较工具对比全站参数</a></li>
            </ul>
          </div>`;

const targetGuideEndNew = `              <li><a href="\${rel}compare/index.html">使用机场横向比较工具对比全站参数</a></li>
            </ul>

            \${prevNextHtml}
          </div>`;

if (code.includes(targetGuideEndOld)) {
  code = code.replace(targetGuideEndOld, targetGuideEndNew);
  console.log('Matched and replaced targetGuideEndOld');
} else {
  console.log('Failed to match targetGuideEndOld');
}

// 2. 更新 blogs
const targetBlogOld = `  // 100 篇博客详情
  blogs.forEach(b => {
    ensureDir(\`blog/\${b.slug}\`);
    const rel = '../../';`;

const targetBlogNew = `  // 100 篇博客详情
  blogs.forEach((b, idx) => {
    ensureDir(\`blog/\${b.slug}\`);
    const rel = '../../';

    const prevBlog = idx > 0 ? blogs[idx - 1] : blogs[blogs.length - 1];
    const nextBlog = idx < blogs.length - 1 ? blogs[idx + 1] : blogs[0];

    const prevNextHtml = \`
      <div class="article-nav-wrapper">
        <a href="\${rel}blog/\${prevBlog.slug}/index.html" class="article-nav-card prev">
          <span class="nav-sub">← 上一篇专栏文章</span>
          <span class="nav-title">\${prevBlog.title}</span>
        </a>
        <a href="\${rel}blog/\${nextBlog.slug}/index.html" class="article-nav-card next">
          <span class="nav-sub">下一篇专栏文章 →</span>
          <span class="nav-title">\${nextBlog.title}</span>
        </a>
      </div>
    \`;`;

if (code.includes(targetBlogOld)) {
  code = code.replace(targetBlogOld, targetBlogNew);
  console.log('Matched and replaced targetBlogOld');
} else {
  console.log('Failed to match targetBlogOld');
}

const targetBlogEndOld = `            <div class="alert-box alert-success" style="margin-top:28px;">
              <strong>推荐下一步操作：</strong>
              <ul>
                <li><a href="\${rel}ranking/overall/index.html">查看 2026 全网综合实力排行榜 (1-14名)</a></li>
                <li><a href="\${rel}compare/index.html">使用机场横向对比工具对比 2-4 家参数细节</a></li>
                <li><a href="\${rel}recommend/budget/index.html">查看低预算平价机场精选方案</a></li>
                <li><a href="\${rel}guides/index.html">前往教程中心查阅客户端配置</a></li>
              </ul>
            </div>
          </article>`;

const targetBlogEndNew = `            <div class="alert-box alert-success" style="margin-top:28px;">
              <strong>推荐下一步操作：</strong>
              <ul>
                <li><a href="\${rel}ranking/overall/index.html">查看 2026 全网综合实力排行榜 (1-14名)</a></li>
                <li><a href="\${rel}compare/index.html">使用机场横向比较工具对比 2-4 家参数细节</a></li>
                <li><a href="\${rel}recommend/budget/index.html">查看低预算平价机场精选方案</a></li>
                <li><a href="\${rel}guides/index.html">前往教程中心查阅客户端配置</a></li>
              </ul>
            </div>

            \${prevNextHtml}
          </article>`;

if (code.includes(targetBlogEndOld)) {
  code = code.replace(targetBlogEndOld, targetBlogEndNew);
  console.log('Matched and replaced targetBlogEndOld');
} else {
  console.log('Failed to match targetBlogEndOld');
}

fs.writeFileSync('generator.js', code, 'utf8');
console.log('Done!');
