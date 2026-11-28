/**
 * 翻墙者博客 (fanqiangzhe.blog) - 核心交互脚本
 * 纯原生 Vanilla JS | 秒开无依赖 | 严格相对路径支持
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. 移动端菜单折叠切换
  var menuBtn = document.querySelector('.menu-toggle');
  var mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      mainNav.classList.toggle('open');
      var expanded = mainNav.classList.contains('open');
      menuBtn.setAttribute('aria-expanded', expanded);
    });
  }

  // 1.1 联络我们下拉弹窗交互
  var contactToggleBtn = document.getElementById('btn-contact-toggle');
  var contactWrapper = document.getElementById('nav-contact-wrapper');
  if (contactToggleBtn && contactWrapper) {
    contactToggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      contactWrapper.classList.toggle('active');
      var isOpen = contactWrapper.classList.contains('active');
      contactToggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // 点击页面其他区域自动收起弹窗
    document.addEventListener('click', function (e) {
      if (!contactWrapper.contains(e.target)) {
        contactWrapper.classList.remove('active');
        contactToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. 简易搜索筛选功能 (如果在页面中存在 search-input)
  var searchInput = document.getElementById('airport-filter-input');
  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      var query = e.target.value.toLowerCase().trim();
      var cards = document.querySelectorAll('.airport-card, .table-row-item');
      cards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        if (text.indexOf(query) !== -1) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // 3. 比较页面核心工具交互 (如果存在 compare-app 容器)
  initCompareApp();
});

/**
 * 机场横向比较系统前端交互 (纯原生)
 */
function initCompareApp() {
  var compareApp = document.getElementById('compare-app');
  if (!compareApp || typeof window.AIRPORT_DATABASE === 'undefined') return;

  var db = window.AIRPORT_DATABASE;
  // 默认选中排名前3家
  var selectedSlugs = ['breezenet', 'muguang', 'feimaoyun'];

  var selectorSelect = document.getElementById('compare-select');
  var addBtn = document.getElementById('btn-add-compare');
  var selectedTagsContainer = document.getElementById('compare-selected-tags');
  var tableHeadRow = document.getElementById('compare-table-head-row');
  var tableBody = document.getElementById('compare-table-body');
  var emptyState = document.getElementById('compare-empty-state');
  var tableWrapper = document.getElementById('compare-table-wrapper');

  // 初始化下拉选项
  if (selectorSelect) {
    selectorSelect.innerHTML = '<option value="">-- 选择要加入对比的机场 --</option>';
    db.forEach(function (item) {
      var opt = document.createElement('option');
      opt.value = item.slug;
      opt.textContent = item.name + ' (起步 ￥' + item.startingPrice + '/月)';
      selectorSelect.appendChild(opt);
    });

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var slug = selectorSelect.value;
        if (!slug) return;
        if (selectedSlugs.indexOf(slug) !== -1) {
          alert('该机场已经在对比列表中');
          return;
        }
        if (selectedSlugs.length >= 4) {
          alert('最多支持同时对比 4 家机场');
          return;
        }
        selectedSlugs.push(slug);
        render();
      });
    }
  }

  function render() {
    // 渲染标签
    if (selectedTagsContainer) {
      selectedTagsContainer.innerHTML = '';
      selectedSlugs.forEach(function (slug) {
        var item = db.find(function (x) { return x.slug === slug; });
        if (!item) return;
        var tag = document.createElement('span');
        tag.className = 'compare-tag';
        tag.innerHTML = '<strong>' + item.name + '</strong> <span class="remove-btn" data-slug="' + slug + '">&times;</span>';
        selectedTagsContainer.appendChild(tag);
      });

      // 绑定删除按钮
      var removeBtns = selectedTagsContainer.querySelectorAll('.remove-btn');
      removeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = this.getAttribute('data-slug');
          selectedSlugs = selectedSlugs.filter(function (x) { return x !== s; });
          render();
        });
      });
    }

    // 渲染表格
    if (selectedSlugs.length === 0) {
      if (tableWrapper) tableWrapper.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (tableWrapper) tableWrapper.style.display = 'block';
    if (emptyState) emptyState.style.display = 'none';

    var currentItems = selectedSlugs.map(function (slug) {
      return db.find(function (x) { return x.slug === slug; });
    }).filter(Boolean);

    // 表头
    if (tableHeadRow) {
      tableHeadRow.innerHTML = '<th style="width: 160px;">对比维度</th>';
      currentItems.forEach(function (item) {
        var th = document.createElement('th');
        th.innerHTML = '<div style="font-size: 16px; font-weight: bold;">' + item.name + '</div><div style="font-size: 12px; color: var(--text-muted); font-weight: normal;">' + (item.testStatus === 'tested' ? '已核验' : '官方公开资料') + '</div>';
        tableHeadRow.appendChild(th);
      });
    }

    // 表体行维度
    var dimensions = [
      { key: 'startingPrice', label: '起步价格', fn: function (item) { return '<span style="color:var(--primary); font-weight:bold;">￥' + item.startingPrice + ' / 月</span>'; } },
      { key: 'coupon', label: '专属优惠码', fn: function (item) { return item.coupon ? '<span style="color:#be123c; font-weight:bold;">' + item.coupon + '</span>' : '特价无需券'; } },
      { key: 'planTraffic', label: '基础套餐流量', fn: function (item) { return item.plans && item.plans[0] ? item.plans[0].traffic : '尚未核实'; } },
      { key: 'unitPrice', label: '预估单GB成本', fn: function (item) {
        if (!item.plans || !item.plans[0]) return '尚未核实';
        var p = item.plans[0];
        var gb = parseInt(p.traffic);
        if (gb && p.price) {
          return '约 ￥' + (p.price / gb).toFixed(3) + ' / GB';
        }
        return '尚未核实';
      }},
      { key: 'protocols', label: '支持协议', fn: function (item) { return item.protocols.join(', '); } },
      { key: 'regions', label: '节点覆盖', fn: function (item) { return item.regions.join(', '); } },
      { key: 'deviceLimit', label: '设备同时在线', fn: function (item) { return item.deviceLimit || '尚未核实'; } },
      { key: 'aiSupport', label: 'AI 工具支持', fn: function (item) { return (item.aiSupport && item.aiSupport.length) ? '支持 (' + item.aiSupport.join(', ') + ')' : '尚未核实'; } },
      { key: 'streamingSupport', label: '流媒体解锁', fn: function (item) { return (item.streamingSupport && item.streamingSupport.length) ? item.streamingSupport.join(', ') : '尚未核实'; } },
      { key: 'advantages', label: '主要优势', fn: function (item) { return '<ul style="padding-left:16px; margin:0; font-size:13px;">' + item.advantages.map(function(a){return '<li>'+a+'</li>';}).join('') + '</ul>'; } },
      { key: 'disadvantages', label: '注意事项/短板', fn: function (item) { return '<ul style="padding-left:16px; margin:0; font-size:13px; color:var(--text-muted);">' + item.disadvantages.map(function(d){return '<li>'+d+'</li>';}).join('') + '</ul>'; } },
      { key: 'suitableFor', label: '最适合人群', fn: function (item) { return item.suitableFor.join('、'); } },
      { key: 'actions', label: '评测与官网', fn: function (item) {
        return '<div style="display:flex; gap:6px; flex-wrap:wrap;">' +
               '<a href="../review/' + item.slug + '/index.html" class="btn-card-detail" style="padding:4px 8px; font-size:12px;">测评</a>' +
               '<a href="' + item.affiliateUrl + '" target="_blank" rel="noopener noreferrer nofollow" class="btn-card-go" style="padding:4px 8px; font-size:12px;">直达官网</a>' +
               '</div>';
      }}
    ];

    if (tableBody) {
      tableBody.innerHTML = '';
      dimensions.forEach(function (dim) {
        var tr = document.createElement('tr');
        var tdLabel = document.createElement('td');
        tdLabel.style.fontWeight = '700';
        tdLabel.style.backgroundColor = 'var(--bg-subtle)';
        tdLabel.textContent = dim.label;
        tr.appendChild(tdLabel);

        currentItems.forEach(function (item) {
          var td = document.createElement('td');
          td.innerHTML = dim.fn(item);
          tr.appendChild(td);
        });
        tableBody.appendChild(tr);
      });
    }
  }

  // 初始渲染
  render();
}
