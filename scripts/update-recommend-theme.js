const fs = require('fs');

let code = fs.readFileSync('generator.js', 'utf8');

// 1. 重构 recommend/index.html：打造专属的【场景智选决策中心】风格
const oldRecommendIndex = `  // 推荐专题总览页 /recommend/index.html
  const indexContent = \`
    <div class="container" style="padding-top:20px;">
      <div class="section-header">
        <div class="section-tag">Category Overview</div>
        <h1 class="section-title">2026 场景化机场推荐与加速方案</h1>
        <p class="section-desc">根据你的具体使用目的，挑选经过严格筛选与核验的专属网络节点方案。</p>
      </div>

      <div class="airport-grid">
        \${categories.map(c => \`
          <div class="airport-card">
            <div class="card-top">
              <h2 class="card-title" style="font-size:18px;">\${c.title}</h2>
              <span class="badge-tag badge-official">场景专题</span>
            </div>
            <p class="card-desc">\${c.desc}</p>
            <div class="card-bottom">
              <a href="\${c.slug}/index.html" class="btn-card-go" style="text-align:center;">查看专题详情 &rarr;</a>
            </div>
          </div>
        \`).join('')}
      </div>
    </div>
  \`;`;

const newRecommendIndex = `  // 推荐专题总览页 /recommend/index.html (全新专属【场景智选决策中心】UI风格)
  const categoryIcons = {
    budget: "💰",
    premium: "🚀",
    beginner: "🌱",
    stable: "🛡️",
    ai: "🤖",
    streaming: "🎬"
  };

  const indexContent = \`
    <div class="container" style="padding-top:24px;">
      <!-- 专属定制特色 Banner -->
      <div class="recommend-hero-box">
        <div class="rec-hero-tag">专属定制方案 · 精准场景直达</div>
        <h1 class="rec-hero-title">2026 精选出海场景专属加速定制方案</h1>
        <p class="rec-hero-subtitle">告别千篇一律的通用推介！我们针对<strong>低预算预算党、物理内网专线、新手零门槛、特殊时期防失联、ChatGPT/Claude大模型以及4K影音流媒体</strong>，深入定制了6套独立的专属选型决策引擎。</p>
      </div>

      <!-- 专属场景大卡片矩阵 (与首页风格完全差异化) -->
      <div class="scenario-portal-grid">
        \${categories.map(c => {
          const icon = categoryIcons[c.slug] || '✨';
          return \`
            <div class="scenario-portal-card">
              <div class="sp-card-top">
                <div class="sp-icon-wrap">\${icon}</div>
                <div>
                  <h2 class="sp-card-title"><a href="\${c.slug}/index.html">\${c.title}</a></h2>
                  <span class="sp-card-badge">针对性优化方案</span>
                </div>
              </div>
              <p class="sp-card-desc">\${c.desc}</p>
              
              <div class="sp-features-list">
                <div class="sp-feat-item">✓ 核心攻坚意图：\${c.keyword}</div>
                <div class="sp-feat-item">✓ 专配机房：根据场景自动甄选低延迟与原生IP机房</div>
                <div class="sp-feat-item">✓ 严选节点：剔除虚高倍率与不稳定公网中继</div>
              </div>

              <div class="sp-card-footer">
                <a href="\${c.slug}/index.html" class="btn-sp-action">
                  进入专属定制方案 &rarr;
                </a>
              </div>
            </div>
          \`;
        }).join('')}
      </div>

      <!-- 场景选型决策指引表格 -->
      <div style="margin: 48px 0 24px;">
        <div class="section-header">
          <div class="section-tag">Decision Matrix</div>
          <h2 class="section-title">6大场景核心选型维度对照矩阵</h2>
          <p class="section-desc">不知道选哪个场景？参考下方场景与选型核心指标的对照关系：</p>
        </div>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>加速场景</th>
                <th>最关键选型指标</th>
                <th>推荐协议与线路</th>
                <th>预算区间参考</th>
                <th>对应专题</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>💰 低预算学生党</strong></td>
                <td>单GB单价极低、低门槛月付、不限时备用</td>
                <td>Shadowsocks / VLESS 公网优化</td>
                <td>￥4.9 - ￥10 / 月</td>
                <td><a href="budget/index.html">低预算平价方案 &rarr;</a></td>
              </tr>
              <tr>
                <td><strong>🚀 高端物理专线</strong></td>
                <td>IPLC物理专线、不经GFW、抖动&lt;2ms</td>
                <td>Shadowsocks / Trojan 纯内网</td>
                <td>￥24 - ￥48 / 月</td>
                <td><a href="premium/index.html">高端专线方案 &rarr;</a></td>
              </tr>
              <tr>
                <td><strong>🌱 新手小白入门</strong></td>
                <td>傻瓜式一键客户端导入、贴心售后工单</td>
                <td>BGP智能中继 / VLESS</td>
                <td>￥15 - ￥25 / 月</td>
                <td><a href="beginner/index.html">新手入门方案 &rarr;</a></td>
              </tr>
              <tr>
                <td><strong>🛡️ 稳定优先防失联</strong></td>
                <td>多地多线入口灾备、敏感时期高可用率</td>
                <td>IEPL / 多线BGP</td>
                <td>￥20 - ￥35 / 月</td>
                <td><a href="stable/index.html">长效高稳定方案 &rarr;</a></td>
              </tr>
              <tr>
                <td><strong>🤖 AI大模型交互</strong></td>
                <td>原生住宅IP、无Access Denied风控报错</td>
                <td>VLESS / Hysteria2 原生IP</td>
                <td>￥20 - ￥30 / 月</td>
                <td><a href="ai/index.html">AI专用方案 &rarr;</a></td>
              </tr>
              <tr>
                <td><strong>🎬 4K/8K 流媒体</strong></td>
                <td>超大下行带宽、全区非自制剧解锁、低缓冲</td>
                <td>IEPL专线大突发带宽</td>
                <td>￥15 - ￥30 / 月</td>
                <td><a href="streaming/index.html">流媒体全区解锁 &rarr;</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  \`;`;

if (code.includes(oldRecommendIndex)) {
  code = code.replace(oldRecommendIndex, newRecommendIndex);
  console.log('Successfully replaced oldRecommendIndex');
} else {
  console.log('oldRecommendIndex not found');
}

fs.writeFileSync('generator.js', code, 'utf8');
console.log('generator.js updated!');
