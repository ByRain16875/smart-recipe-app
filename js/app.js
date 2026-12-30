/**
 * 今日小厨 · 选菜配菜小程序核心交互逻辑
 * 功能：智能凑菜分级匹配、配菜与调料清单、缺料采购清单、多任务步骤倒计时、收藏夹与自建私房菜谱
 */
(function () {
  // 旧版移动浏览器兼容兜底 (Polyfills)
  if (typeof NodeList !== 'undefined' && NodeList.prototype && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
  }
  if (typeof Element !== 'undefined' && !Element.prototype.matches) {
    Element.prototype.matches =
      Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
  }
  if (typeof Element !== 'undefined' && !Element.prototype.closest) {
    Element.prototype.closest = function (s) {
      var el = this;
      do {
        if (el.matches && el.matches(s)) return el;
        el = el.parentElement || el.parentNode;
      } while (el !== null && el.nodeType === 1);
      return null;
    };
  }

  const STORAGE_KEYS = {
    CUSTOM_INGREDIENTS: 'smart_recipe_custom_ingredients_v1',
    CUSTOM_RECIPES: 'smart_recipe_custom_recipes_v1',
    FAVORITES: 'smart_recipe_favorites_v1',
    SHOPPING_LIST: 'smart_recipe_shopping_v1',
    ASSUME_AROMATICS: 'smart_recipe_assume_aromatics_v1',
    FATLOSS_PLAN: 'smart_recipe_fatloss_plan_v1'
  };

  const ROLE_LABELS = {
    main: { text: '主料', cls: 'role-main' },
    side: { text: '关键配菜', cls: 'role-side' },
    optional: { text: '可选配菜', cls: 'role-optional' },
    aromatic: { text: '葱姜蒜小料', cls: 'role-aromatic' }
  };

  // ==================== 全局应用状态 ====================
  const state = {
    activeTab: 'match',
    // 食材与选菜状态
    customIngredients: loadJSON(STORAGE_KEYS.CUSTOM_INGREDIENTS, []),
    selectedIds: new Set(),
    ingCategory: 'all',
    meatSubCategory: 'all',
    stapleSubCategory: 'all',
    ingSearch: '',
    assumeAromatics: loadJSON(STORAGE_KEYS.ASSUME_AROMATICS, true),

    // 匹配筛选状态
    matchCuisine: 'all',
    matchOnlyFatLoss: false,
    matchKitchenware: 'all',
    matchTier: 'all',

    // 面食面点 & 家常甜点专区状态
    psCategory: 'all',
    psKitchenware: 'all',
    psSearch: '',
    psOnlyFridge: false,

    // 减脂餐专区状态
    flCategory: 'all',
    flKitchenware: 'all',
    flSearch: '',
    flOnlyFridge: false,
    fatLossPlanIds: loadJSON(STORAGE_KEYS.FATLOSS_PLAN, []),

    // 菜谱大全状态
    customRecipes: loadJSON(STORAGE_KEYS.CUSTOM_RECIPES, []),
    libCuisine: 'all',
    libOnlyFatLoss: false,
    libKitchenware: 'all',
    libSearch: '',

    // 收藏与采购清单
    favorites: new Set(loadJSON(STORAGE_KEYS.FAVORITES, [])),
    favSubTab: 'fav',
    shoppingList: loadJSON(STORAGE_KEYS.SHOPPING_LIST, []),

    // 当前查看详情的菜谱ID
    activeDetailId: null,

    // 新建菜谱草稿
    draftIngredients: [],
    draftSeasonings: [],

    // 多任务倒计时列表 [{ id, label, totalSec, remainSec, paused, done }]
    timers: [],
    timerIntervalId: null,
    audioCtx: null
  };

  // ==================== 工具函数 ====================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function on(idOrEl, eventName, handler) {
    const el = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
    if (el) el.addEventListener(eventName, handler);
  }

  function escapeHTML(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function copyTextSafe(text) {
    return new Promise((resolve) => {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(() => resolve(true))
          .catch(() => resolve(execCommandCopyFallback(text)));
      } else {
        resolve(execCommandCopyFallback(text));
      }
    });
  }

  function execCommandCopyFallback(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2200);
  }

  function getAllIngredients() {
    return [...window.RecipeAppConfig.DEFAULT_INGREDIENTS, ...state.customIngredients];
  }

  function getIngredientMap() {
    const map = new Map();
    getAllIngredients().forEach((ing) => map.set(ing.id, ing));
    return map;
  }

  function getAllRecipes() {
    return [...state.customRecipes, ...window.DEFAULT_RECIPES];
  }

  function getKitchenwareInfo(kwId) {
    return (
      window.RecipeAppConfig.KITCHENWARE.find((k) => k.id === kwId) || {
        id: kwId,
        name: '家常厨具',
        icon: '🍳'
      }
    );
  }

  function getCuisineInfo(cuisineId) {
    return (
      (window.RecipeAppConfig.CUISINES || []).find((c) => c.id === cuisineId) || {
        id: 'chinese',
        name: '中式家常',
        icon: '🇨🇳'
      }
    );
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  // ==================== 智能凑菜核心匹配算法（支持肉卷与不同部位兼容替代） ====================
  function evaluateRecipeMatch(recipe) {
    const selected = state.selectedIds;
    const assumeAromatics = state.assumeAromatics;
    const ingMap = getIngredientMap();

    const matchedSelected = [];
    const missingRequired = [];
    const mainItems = [];
    const sideAndOtherItems = [];

    let matchedMainCount = 0;
    let totalMainCount = 0;
    let exactCutMatchCount = 0;

    recipe.ingredients.forEach((ing) => {
      const exactMatch = selected.has(ing.id);
      const altMatchId = !exactMatch
        ? (ing.altIds || []).find((aid) => selected.has(aid))
        : null;
      const matchedAltIng = altMatchId ? ingMap.get(altMatchId) : null;
      const hasInFridge = exactMatch || Boolean(altMatchId);
      const isAssumedAromatic = !hasInFridge && ing.role === 'aromatic' && assumeAromatics;

      if (hasInFridge) {
        matchedSelected.push(ing);
        if (exactMatch) exactCutMatchCount++;
      }

      const enrichedItem = {
        ...ing,
        hasInFridge,
        exactMatch,
        matchedAltName: matchedAltIng ? matchedAltIng.name : null,
        isAssumedAromatic
      };

      if (ing.role === 'main') {
        totalMainCount++;
        if (hasInFridge) matchedMainCount++;
        mainItems.push(enrichedItem);
      } else {
        sideAndOtherItems.push(enrichedItem);
      }

      const isRequired =
        ing.role === 'main' ||
        ing.role === 'side' ||
        (ing.role === 'aromatic' && !assumeAromatics);

      if (isRequired && !hasInFridge) {
        missingRequired.push(ing);
      }
    });

    const isMatched = matchedSelected.length > 0;
    let tier = 'none';
    if (isMatched) {
      if (missingRequired.length === 0) {
        tier = 'ready';
      } else if (missingRequired.length <= 2) {
        tier = 'almost';
      } else {
        tier = 'idea';
      }
    }

    const allMainReady = totalMainCount > 0 && matchedMainCount === totalMainCount;
    const ratio =
      matchedSelected.length / Math.max(1, matchedSelected.length + missingRequired.length);

    return {
      recipe,
      isMatched,
      tier,
      matchedSelected,
      exactCutMatchCount,
      missingRequired,
      mainItems,
      sideAndOtherItems,
      allMainReady,
      ratio
    };
  }

  function getSortedMatchedEvaluations() {
    const tierOrder = { ready: 0, almost: 1, idea: 2 };
    const evals = getAllRecipes()
      .filter((r) => {
        if (state.matchKitchenware !== 'all' && r.kitchenware !== state.matchKitchenware) return false;
        if (state.matchCuisine !== 'all' && (r.cuisine || 'chinese') !== state.matchCuisine) return false;
        if (state.matchOnlyFatLoss && !r.isFatLoss) return false;
        return true;
      })
      .map((r) => evaluateRecipeMatch(r))
      .filter((ev) => ev.isMatched);

    evals.sort((a, b) => {
      if (tierOrder[a.tier] !== tierOrder[b.tier]) {
        return tierOrder[a.tier] - tierOrder[b.tier];
      }
      if (a.tier === 'ready') {
        if (b.matchedSelected.length !== a.matchedSelected.length) {
          return b.matchedSelected.length - a.matchedSelected.length;
        }
        // 首选部位精准匹配排在兼容替代部位前面
        return b.exactCutMatchCount - a.exactCutMatchCount;
      }
      if (a.tier === 'almost') {
        if (a.missingRequired.length !== b.missingRequired.length) {
          return a.missingRequired.length - b.missingRequired.length;
        }
        if (a.allMainReady !== b.allMainReady) {
          return a.allMainReady ? -1 : 1;
        }
        if (b.matchedSelected.length !== a.matchedSelected.length) {
          return b.matchedSelected.length - a.matchedSelected.length;
        }
        return b.exactCutMatchCount - a.exactCutMatchCount;
      }
      if (b.ratio !== a.ratio) {
        return b.ratio - a.ratio;
      }
      return b.matchedSelected.length - a.matchedSelected.length;
    });

    return evals;
  }

  // ==================== 渲染：快捷组合、食材分类与网格 ====================
  function renderQuickCombos() {
    const wrap = document.getElementById('quick-combo-list');
    if (!wrap) return;
    wrap.innerHTML = window.RecipeAppConfig.QUICK_COMBOS.map(
      (c, idx) => `
        <button type="button" class="combo-chip" data-combo-idx="${idx}">
          <span>${escapeHTML(c.icon)}</span>
          <strong>${escapeHTML(c.name)}</strong>
          <small>${escapeHTML(c.desc)}</small>
        </button>
      `
    ).join('');
  }

  function renderCategoryTabs() {
    const wrap = document.getElementById('ingredient-category-tabs');
    if (!wrap) return;
    wrap.innerHTML = window.RecipeAppConfig.CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="cat-tab ${state.ingCategory === cat.id ? 'active' : ''}"
          data-cat="${escapeHTML(cat.id)}"
        >
          ${escapeHTML(cat.icon)} ${escapeHTML(cat.name)}
        </button>
      `
    ).join('');

    renderMeatSubTabs();
    renderStapleSubTabs();
  }

  function renderStapleSubTabs() {
    const subWrap = document.getElementById('staple-subcategory-tabs');
    if (!subWrap) return;
    const showBar = state.ingCategory === 'staple';
    subWrap.classList.toggle('hidden', !showBar);
    if (!showBar) return;

    const subCats = window.RecipeAppConfig.STAPLE_SUBCATEGORIES || [];
    subWrap.innerHTML = subCats
      .map(
        (sc) => `
          <button
            type="button"
            class="meat-subtab ${state.stapleSubCategory === sc.id ? 'active' : ''}"
            data-staple-sub="${escapeHTML(sc.id)}"
          >
            ${escapeHTML(sc.icon)} ${escapeHTML(sc.name)}
          </button>
        `
      )
      .join('');
  }

  function renderMeatSubTabs() {
    const subWrap = document.getElementById('meat-subcategory-tabs');
    if (!subWrap) return;

    // 在“全部食材”和“肉禽水产”下都展示肉类部位快捷条，方便随时切到“涮烤肉卷 / 猪肉部位 / 牛肉部位”
    const showBar = state.ingCategory === 'meat' || state.ingCategory === 'all';
    subWrap.classList.toggle('hidden', !showBar);
    if (!showBar) return;

    const subCats = window.RecipeAppConfig.MEAT_SUBCATEGORIES || [];
    subWrap.innerHTML = subCats
      .map((sc) => {
        const isActive =
          state.ingCategory === 'meat' && state.meatSubCategory === sc.id;
        return `
          <button
            type="button"
            class="meat-subtab ${isActive ? 'active' : ''}"
            data-meat-sub="${escapeHTML(sc.id)}"
          >
            ${escapeHTML(sc.icon)} ${escapeHTML(sc.name)}
          </button>
        `;
      })
      .join('');
  }

  function buildIngredientBtnHTML(ing) {
    const isSel = state.selectedIds.has(ing.id);
    return `
      <button
        type="button"
        class="ing-btn ${isSel ? 'selected' : ''}"
        data-ing-id="${escapeHTML(ing.id)}"
        aria-pressed="${isSel}"
        title="${escapeHTML(ing.name + (ing.cutHint ? ' · ' + ing.cutHint : ''))}"
      >
        <span class="ing-emoji">${escapeHTML(ing.icon)}</span>
        <span class="ing-text-col">
          <span class="ing-name">${escapeHTML(ing.name)}</span>
          ${ing.cutHint ? `<span class="ing-cut-hint">${escapeHTML(ing.cutHint)}</span>` : ''}
        </span>
      </button>
    `;
  }

  function renderIngredientGrid() {
    const grid = document.getElementById('ingredient-grid');
    const clearSearchBtn = document.getElementById('btn-clear-ing-search');
    if (!grid) return;

    const kw = state.ingSearch.trim().toLowerCase();
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', kw.length === 0);
    }

    const list = getAllIngredients().filter((ing) => {
      if (!kw) {
        if (state.ingCategory !== 'all' && ing.category !== state.ingCategory) {
          return false;
        }
        if (state.ingCategory === 'meat' && state.meatSubCategory !== 'all') {
          if (state.meatSubCategory === 'rolls') {
            if (!ing.isRoll) return false;
          } else if (ing.subCategory !== state.meatSubCategory) {
            return false;
          }
        }
        if (state.ingCategory === 'staple' && state.stapleSubCategory !== 'all') {
          if (ing.subCategory !== state.stapleSubCategory) return false;
        }
        return true;
      }
      const inName = ing.name.toLowerCase().includes(kw);
      const inHint = (ing.cutHint || '').toLowerCase().includes(kw);
      const inAlias = (ing.aliases || []).some((a) => a.toLowerCase().includes(kw));
      return inName || inHint || inAlias;
    });

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 20px 10px;">
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 10px;">
            未找到“${escapeHTML(state.ingSearch.trim())}”
          </p>
          <button type="button" class="btn-pill btn-primary-soft" id="btn-quick-create-searched-ing">
            ➕ 将“${escapeHTML(state.ingSearch.trim())}”加入冰箱食材库并选中
          </button>
        </div>
      `;
      const quickBtn = document.getElementById('btn-quick-create-searched-ing');
      if (quickBtn) {
        quickBtn.addEventListener('click', () => {
          const name = state.ingSearch.trim();
          if (!name) return;
          const newIng = ensureIngredientByName(name, 'veg', '🥬');
          state.selectedIds.add(newIng.id);
          state.ingSearch = '';
          document.getElementById('ingredient-search-input').value = '';
          renderAllMatchView();
          showToast(`已添加并选中「${newIng.name}」`);
        });
      }
      return;
    }

    // 在“全部肉类”或“全部食材”（且无搜索词）时，使用清晰的部位分组标题展示！
    const useGroupedSections =
      !kw &&
      (state.ingCategory === 'all' ||
        (state.ingCategory === 'meat' && state.meatSubCategory === 'all') ||
        (state.ingCategory === 'staple' && state.stapleSubCategory === 'all'));

    if (!useGroupedSections) {
      grid.innerHTML = list.map((ing) => buildIngredientBtnHTML(ing)).join('');
      return;
    }

    const sectionDefs = [
      { title: '🍥 涮烤肉卷（肥牛/羊肉/五花/乌鸡卷）', match: (i) => i.category === 'meat' && i.isRoll },
      { title: '🐷 猪肉细分部位', match: (i) => i.category === 'meat' && !i.isRoll && i.subCategory === 'pork' },
      { title: '🐮 牛肉细分部位', match: (i) => i.category === 'meat' && !i.isRoll && i.subCategory === 'beef' },
      { title: '🐑 羊肉细分部位', match: (i) => i.category === 'meat' && !i.isRoll && i.subCategory === 'lamb' },
      { title: '🐔 鸡禽细分部位', match: (i) => i.category === 'meat' && !i.isRoll && i.subCategory === 'poultry' },
      { title: '🦐 鱼虾水产与熟食', match: (i) => i.category === 'meat' && !i.isRoll && (!i.subCategory || i.subCategory === 'seafood') },
      { title: '🍜 各种面条与米粉', match: (i) => i.category === 'staple' && i.subCategory === 'noodle_type' },
      { title: '🥟 面粉 / 饺子皮 / 蛋挞手抓饼皮', match: (i) => i.category === 'staple' && i.subCategory === 'flour_wrapper' },
      { title: '🍚 米饭 / 吐司与低GI粗粮', match: (i) => i.category === 'staple' && (!i.subCategory || i.subCategory === 'grain_bread') },
      { title: '🥬 蔬果沙拉（含甜点水果）', match: (i) => i.category === 'veg' },
      { title: '🥚 蛋豆菌奶 & 烘焙甜品料', match: (i) => i.category === 'egg_bean' },
      { title: '🧄 葱姜蒜与西式香草', match: (i) => i.category === 'aromatic' }
    ];

    const htmlChunks = [];
    sectionDefs.forEach((sec) => {
      const items = list.filter(sec.match);
      if (items.length > 0) {
        htmlChunks.push(`<div class="grid-group-header"><span>${escapeHTML(sec.title)}</span><span>${items.length}种</span></div>`);
        items.forEach((ing) => htmlChunks.push(buildIngredientBtnHTML(ing)));
      }
    });

    grid.innerHTML = htmlChunks.join('');
  }

  function renderSelectedBasket() {
    const wrap = document.getElementById('selected-chips-wrap');
    const clearBtn = document.getElementById('btn-clear-selected');
    const jumpBtn = document.getElementById('btn-mobile-jump-results');
    const toggle = document.getElementById('toggle-assume-aromatics');
    if (toggle) toggle.checked = state.assumeAromatics;

    const ingMap = getIngredientMap();
    const selArray = Array.from(state.selectedIds)
      .map((id) => ingMap.get(id))
      .filter(Boolean);

    if (clearBtn) {
      clearBtn.classList.toggle('hidden', selArray.length === 0);
    }

    if (selArray.length === 0) {
      wrap.innerHTML = `<span class="empty-basket-hint">👆 点击上方食材开始组合（例如点选“西红柿”+“鸡蛋”）</span>`;
      if (jumpBtn) jumpBtn.classList.add('hidden');
      return;
    }

    wrap.innerHTML = selArray
      .map(
        (ing) => `
          <span class="selected-chip">
            ${escapeHTML(ing.icon)} ${escapeHTML(ing.name)}
            <button type="button" data-remove-ing="${escapeHTML(ing.id)}" aria-label="移除${escapeHTML(ing.name)}">✕</button>
          </span>
        `
      )
      .join('');

    if (jumpBtn) {
      const matchCount = getSortedMatchedEvaluations().length;
      jumpBtn.textContent = `查看匹配出的 ${matchCount} 道菜谱 ↓`;
      jumpBtn.classList.remove('hidden');
    }
  }

  function renderKitchenwareBar(containerId, currentVal) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    bar.innerHTML = window.RecipeAppConfig.KITCHENWARE.map(
      (kw) => `
        <button
          type="button"
          class="kw-chip ${currentVal === kw.id ? 'active' : ''}"
          data-kw="${escapeHTML(kw.id)}"
        >
          ${escapeHTML(kw.icon)} ${escapeHTML(kw.name)}
        </button>
      `
    ).join('');
  }

  function renderCuisineBar(containerId, currentCuisine, onlyFatLoss) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const cuisinesHTML = (window.RecipeAppConfig.CUISINES || [])
      .map(
        (c) => `
          <button
            type="button"
            class="kw-chip ${currentCuisine === c.id ? 'active' : ''}"
            data-cuisine="${escapeHTML(c.id)}"
          >
            ${escapeHTML(c.icon)} ${escapeHTML(c.name)}
          </button>
        `
      )
      .join('');

    const flChipHTML = `
      <button
        type="button"
        class="kw-chip fl-chip ${onlyFatLoss ? 'active' : ''}"
        data-toggle-only-fl="1"
      >
        🥗 只看减脂低卡
      </button>
    `;

    bar.innerHTML = cuisinesHTML + flChipHTML;
  }

  // ==================== 渲染：菜谱卡片 ====================
  function buildRecipeCardHTML(ev, mode) {
    const { recipe, tier, matchedSelected, missingRequired, mainItems, sideAndOtherItems } = ev;
    const kwInfo = getKitchenwareInfo(recipe.kitchenware);
    const cuisineInfo = getCuisineInfo(recipe.cuisine || 'chinese');
    const isFav = state.favorites.has(recipe.id);
    const isCustom = Boolean(recipe.isCustom);
    const inPlan = state.fatLossPlanIds.includes(recipe.id);

    let statusBannerHTML = '';
    if ((mode === 'match' || mode === 'fatloss' || mode === 'pastry') && state.selectedIds.size > 0 && ev.isMatched) {
      if (tier === 'ready') {
        const comboPraise =
          matchedSelected.length >= 2
            ? `完美组合！用上 ${matchedSelected.length} 样已选食材，直接开做`
            : `主配菜已备齐，可直接开做`;
        statusBannerHTML = `
          <div class="match-status-banner status-ready">
            <span>✅ ${escapeHTML(comboPraise)}</span>
          </div>
        `;
      } else if (tier === 'almost') {
        const missingNames = missingRequired.map((i) => i.name).join('、');
        const onlyMissingSide = missingRequired.every((i) => i.role !== 'main');
        const labelPrefix = onlyMissingSide
          ? `🔸 主料已齐！仅差 ${missingRequired.length} 样配菜：`
          : `🔸 仅差 ${missingRequired.length} 样食材：`;
        statusBannerHTML = `
          <div class="match-status-banner status-almost">
            <span>${escapeHTML(labelPrefix + missingNames)}</span>
            <button type="button" class="btn-mini-shop" data-shop-missing="${escapeHTML(recipe.id)}">+ 缺料进清单</button>
          </div>
        `;
      } else if (tier === 'idea') {
        const missingNames = missingRequired
          .slice(0, 3)
          .map((i) => i.name)
          .join('、');
        const suffix = missingRequired.length > 3 ? '等' : '';
        statusBannerHTML = `
          <div class="match-status-banner status-idea">
            <span>💡 还需搭配：${escapeHTML(missingNames + suffix)}</span>
            <button type="button" class="btn-mini-shop" data-shop-missing="${escapeHTML(recipe.id)}">+ 缺料进清单</button>
          </div>
        `;
      }
    }

    let nutritionStripHTML = '';
    if (recipe.isFatLoss && recipe.nutrition) {
      const n = recipe.nutrition;
      nutritionStripHTML = `
        <div class="nutrition-strip">
          <div>
            <span class="nutri-kcal">🔥 ${escapeHTML(n.kcal)} kcal</span>
            <span class="nutri-macros"> · 蛋白 ${escapeHTML(n.protein)}g · 碳水 ${escapeHTML(n.carbs)}g · 脂肪 ${escapeHTML(n.fat)}g</span>
          </div>
          <button
            type="button"
            class="btn-add-plan ${inPlan ? 'in-plan' : ''}"
            data-toggle-plan="${escapeHTML(recipe.id)}"
            title="加入今日减脂餐单自动累计热量与蛋白质"
          >
            ${inPlan ? '✓ 已在餐单' : '+ 减脂餐单'}
          </button>
        </div>
      `;
    }

    // 主料胶囊（支持显示已选兼容替代部位，如“✓ 梅花/前腿肉(替猪里脊)”）
    const mainPillsHTML = mainItems
      .map((item) => {
        if (state.selectedIds.size > 0) {
          if (item.hasInFridge) {
            const label = item.matchedAltName
              ? `✓ ${item.matchedAltName}(替${item.name})`
              : `✓ ${item.name}`;
            return `<span class="mini-ing-tag tag-have">${escapeHTML(label)}</span>`;
          }
          return `<span class="mini-ing-tag tag-missing">缺 ${escapeHTML(item.name)}</span>`;
        }
        return `<span class="mini-ing-tag tag-neutral">${escapeHTML(item.name)}</span>`;
      })
      .join('');

    // 配菜与小料胶囊
    let sidePillsHTML = '';
    if (sideAndOtherItems.length === 0) {
      sidePillsHTML = `<span class="mini-ing-tag tag-neutral">无需额外配菜</span>`;
    } else {
      sidePillsHTML = sideAndOtherItems
        .map((item) => {
          const optTag = item.role === 'optional' ? '(可选)' : '';
          if (state.selectedIds.size > 0) {
            if (item.hasInFridge) {
              const label = item.matchedAltName
                ? `✓ ${item.matchedAltName}(替${item.name})`
                : `✓ ${item.name}`;
              return `<span class="mini-ing-tag tag-have">${escapeHTML(label)}</span>`;
            }
            if (item.role === 'side' || (item.role === 'aromatic' && !state.assumeAromatics)) {
              return `<span class="mini-ing-tag tag-missing">需配菜:${escapeHTML(item.name)}</span>`;
            }
          }
          return `<span class="mini-ing-tag tag-neutral">${escapeHTML(item.name + optTag)}</span>`;
        })
        .join('');
    }

    const seasoningsSummary = (recipe.seasonings || []).map((s) => s.name).join('、') || '家常基础调味';
    const timerStepsCount = (recipe.steps || []).filter((s) => s.timerSeconds > 0).length;

    return `
      <article
        class="recipe-card ${mode === 'match' && tier === 'ready' ? 'card-tier-ready' : ''}"
        data-recipe-id="${escapeHTML(recipe.id)}"
      >
        <div class="recipe-card-top">
          <div class="dish-avatar" style="background: ${escapeHTML(recipe.color || '#FFF0EC')}">
            ${escapeHTML(recipe.icon || '🍲')}
          </div>
          <div class="dish-head-info">
            <div class="dish-title-row">
              <h3 class="dish-title">${escapeHTML(recipe.name)}</h3>
              ${
                recipe.pastryDessertCat === 'rice_cooker_sweet'
                  ? '<span class="badge-pastry">🍚 电饭煲甜点</span>'
                  : recipe.pastryDessertCat === 'airfryer_oven_sweet'
                  ? '<span class="badge-pastry">🍟 炸锅/烤箱甜点</span>'
                  : recipe.pastryDessertCat === 'bao_dumpling'
                  ? '<span class="badge-pastry">🥟 传统面点</span>'
                  : ''
              }
              ${recipe.isFatLoss ? '<span class="badge-fatloss">🥗 减脂</span>' : ''}
              ${isCustom ? '<span class="badge-custom">私房自建</span>' : ''}
            </div>
            <div class="dish-meta-tags">
              <span class="badge-cuisine">${escapeHTML(cuisineInfo.icon)} ${escapeHTML(cuisineInfo.name)}</span>
              <span class="meta-pill">${escapeHTML(kwInfo.icon)} ${escapeHTML(kwInfo.name)}</span>
              <span class="meta-pill">⏱ ${escapeHTML(recipe.time || '15分钟')}</span>
              <span class="meta-pill">${escapeHTML(recipe.taste || '家常咸鲜')}</span>
            </div>
          </div>
          <button
            type="button"
            class="btn-fav"
            data-fav-toggle="${escapeHTML(recipe.id)}"
            title="${isFav ? '取消收藏' : '收藏菜谱'}"
            aria-label="收藏"
          >
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>

        ${nutritionStripHTML}
        ${statusBannerHTML}

        <div class="card-ing-breakdown">
          <div class="ing-row-line">
            <span class="ing-row-label">🥩 主料：</span>
            <div class="ing-pills-inline">${mainPillsHTML}</div>
          </div>
          <div class="ing-row-line">
            <span class="ing-row-label">🥬 配菜：</span>
            <div class="ing-pills-inline">${sidePillsHTML}</div>
          </div>
          <div class="seasoning-preview-line">
            🧂 调料：${escapeHTML(seasoningsSummary)}
          </div>
        </div>

        <div class="card-footer-row">
          <span>共 ${(recipe.steps || []).length} 步${timerStepsCount > 0 ? ` · 含 ${timerStepsCount} 个计时器` : ''}</span>
          <span class="view-recipe-link">查看做法与配菜 →</span>
        </div>
      </article>
    `;
  }

  function renderMatchResults() {
    renderCuisineBar('match-cuisine-bar', state.matchCuisine, state.matchOnlyFatLoss);
    renderKitchenwareBar('match-kitchenware-bar', state.matchKitchenware);

    const listEl = document.getElementById('matched-recipes-list');
    const summaryEl = document.getElementById('results-summary-text');
    const headingEl = document.getElementById('results-heading');
    const tierTabsEl = document.getElementById('match-tier-tabs');

    // 未选任何食材时：显示温馨引导 + 精选全球与家常快手菜预览
    if (state.selectedIds.size === 0) {
      const totalCount = getAllRecipes().length;
      headingEl.textContent = `🌟 人气菜谱预览（内置库共 ${totalCount} 道中西日泰菜谱）`;
      summaryEl.textContent =
        '在左侧（或上方）点选现有食材，立刻为你智能计算“直接能做”与“差1~2样配菜”！';
      document.getElementById('count-tier-all').textContent = '0';
      document.getElementById('count-tier-ready').textContent = '0';
      document.getElementById('count-tier-almost').textContent = '0';
      document.getElementById('count-tier-idea').textContent = '0';

      const starterList = getAllRecipes()
        .filter((r) => {
          if (state.matchKitchenware !== 'all' && r.kitchenware !== state.matchKitchenware) return false;
          if (state.matchCuisine !== 'all' && (r.cuisine || 'chinese') !== state.matchCuisine) return false;
          if (state.matchOnlyFatLoss && !r.isFatLoss) return false;
          return true;
        })
        .slice(0, 10)
        .map((r) => evaluateRecipeMatch(r));

      listEl.innerHTML = starterList.map((ev) => buildRecipeCardHTML(ev, 'preview')).join('');
      return;
    }

    const allMatched = getSortedMatchedEvaluations();
    const readyList = allMatched.filter((e) => e.tier === 'ready');
    const almostList = allMatched.filter((e) => e.tier === 'almost');
    const ideaList = allMatched.filter((e) => e.tier === 'idea');

    headingEl.textContent = `🍲 为你匹配出 ${allMatched.length} 道可做菜谱`;
    summaryEl.textContent = `已选 ${state.selectedIds.size} 样食材：其中 ${readyList.length} 道食材齐备可直接做，${almostList.length} 道仅差 1~2 样配菜`;

    document.getElementById('count-tier-all').textContent = String(allMatched.length);
    document.getElementById('count-tier-ready').textContent = String(readyList.length);
    document.getElementById('count-tier-almost').textContent = String(almostList.length);
    document.getElementById('count-tier-idea').textContent = String(ideaList.length);

    if (tierTabsEl) {
      tierTabsEl.querySelectorAll('.tier-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tier === state.matchTier);
      });
    }

    let displayEvals = allMatched;
    if (state.matchTier === 'ready') displayEvals = readyList;
    else if (state.matchTier === 'almost') displayEvals = almostList;
    else if (state.matchTier === 'idea') displayEvals = ideaList;

    if (displayEvals.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-state-icon">🥣</div>
          <h3>当前筛选下暂无匹配菜谱</h3>
          <p>试试多点选一两样蔬菜/肉蛋，或切换上方的“全部匹配 / 全部厨具”，也可以自己新建一道专属私房菜谱！</p>
          <button type="button" class="btn-pill btn-primary-soft" id="btn-empty-reset-filter">查看全部匹配分级</button>
        </div>
      `;
      const resetBtn = document.getElementById('btn-empty-reset-filter');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.matchTier = 'all';
          state.matchKitchenware = 'all';
          renderMatchResults();
        });
      }
      return;
    }

    listEl.innerHTML = displayEvals.map((ev) => buildRecipeCardHTML(ev, 'match')).join('');
  }

  function renderAllMatchView() {
    renderCategoryTabs();
    renderIngredientGrid();
    renderSelectedBasket();
    renderMatchResults();
  }

  // ==================== 渲染：面食面点 & 家常甜点专区 (Tab 2) ====================
  function renderPastryDessertView() {
    const allPsRecipes = getAllRecipes().filter(
      (r) => Boolean(r.pastryDessertCat) || r.cuisine === 'dessert'
    );
    const subEl = document.getElementById('pastry-count-subtitle');
    if (subEl) {
      subEl.textContent = `共精选 ${allPsRecipes.length} 道面条米粉、包子馒头水饺与电饭煲/空气炸锅/烤箱家常甜点，零专业设备轻松复刻`;
    }

    const catBar = document.getElementById('pastry-category-bar');
    if (catBar) {
      catBar.innerHTML = (window.RecipeAppConfig.PASTRY_DESSERT_FILTERS || [])
        .map(
          (f) => `
            <button
              type="button"
              class="kw-chip ps-chip ${state.psCategory === f.id ? 'active' : ''}"
              data-ps-cat="${escapeHTML(f.id)}"
            >
              ${escapeHTML(f.icon)} ${escapeHTML(f.name)}
            </button>
          `
        )
        .join('');
    }

    renderKitchenwareBar('pastry-kitchenware-bar', state.psKitchenware);

    const psToggle = document.getElementById('toggle-ps-only-fridge');
    if (psToggle) psToggle.checked = state.psOnlyFridge;

    const clearBtn = document.getElementById('btn-clear-ps-search');
    const kw = state.psSearch.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle('hidden', kw.length === 0);

    let evals = allPsRecipes
      .filter((r) => {
        if (state.psKitchenware !== 'all' && r.kitchenware !== state.psKitchenware) return false;
        if (state.psCategory !== 'all') {
          if (r.pastryDessertCat !== state.psCategory) return false;
        }
        if (kw) {
          const hay = [
            r.name,
            r.taste,
            r.desc,
            ...(r.ingredients || []).map((i) => i.name)
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      })
      .map((r) => evaluateRecipeMatch(r));

    if (state.psOnlyFridge && state.selectedIds.size > 0) {
      evals = evals.filter((e) => e.isMatched);
    }

    if (state.selectedIds.size > 0) {
      const rankOrder = { ready: 0, almost: 1, idea: 2, none: 3 };
      evals.sort((a, b) => {
        if (rankOrder[a.tier] !== rankOrder[b.tier]) {
          return rankOrder[a.tier] - rankOrder[b.tier];
        }
        return b.matchedSelected.length - a.matchedSelected.length;
      });
    }

    const listEl = document.getElementById('pastry-recipes-list');
    if (evals.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-state-icon">🥟</div>
          <h3>当前筛选下暂无匹配的面点或甜点</h3>
          <p>试试切换上方分类标签（如“电饭煲做甜点”或“全部厨具”）浏览全部 ${allPsRecipes.length} 道面点与甜品。</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = evals.map((ev) => buildRecipeCardHTML(ev, 'pastry')).join('');
  }

  // ==================== 渲染：减脂餐专区 (Tab 3) ====================
  function toggleFatLossPlanItem(recipeId) {
    const idx = state.fatLossPlanIds.indexOf(recipeId);
    if (idx >= 0) {
      state.fatLossPlanIds.splice(idx, 1);
      showToast('已从今日减脂餐单移除');
    } else {
      state.fatLossPlanIds.push(recipeId);
      showToast('🥗 已加入今日减脂餐单！热量已自动累计');
    }
    saveJSON(STORAGE_KEYS.FATLOSS_PLAN, state.fatLossPlanIds);
    updateBadges();
    refreshActiveViews();
  }

  function autoGenerateDailyFatLossPlan() {
    const allFl = getAllRecipes().filter((r) => r.isFatLoss && r.nutrition);
    if (allFl.length < 3) return;

    // 早餐候选：吐司/燕麦/蒸蛋/欧姆蛋/红薯/南瓜
    const breakfasts = allFl.filter((r) =>
      /吐司|三明治|燕麦|蒸蛋|欧姆蛋|西多士|鸡蛋饼|红薯/.test(r.name)
    );
    // 午餐候选：带优质主食或高蛋白正餐 (300~450 kcal)
    const lunches = allFl.filter(
      (r) =>
        !breakfasts.includes(r) &&
        r.nutrition.kcal >= 290 &&
        r.nutrition.kcal <= 450 &&
        r.nutrition.protein >= 26
    );
    // 晚餐候选：清爽低卡刷脂 (<= 270 kcal)
    const dinners = allFl.filter(
      (r) =>
        !breakfasts.includes(r) &&
        !lunches.includes(r) &&
        r.nutrition.kcal <= 270 &&
        r.nutrition.protein >= 20
    );

    const pickOne = (arr, fallback) =>
      arr.length > 0
        ? arr[Math.floor(Math.random() * arr.length)]
        : fallback[Math.floor(Math.random() * fallback.length)];

    const b = pickOne(breakfasts, allFl);
    const l = pickOne(lunches, allFl.filter((x) => x.id !== b.id));
    const d = pickOne(dinners, allFl.filter((x) => x.id !== b.id && x.id !== l.id));

    state.fatLossPlanIds = [b.id, l.id, d.id];
    saveJSON(STORAGE_KEYS.FATLOSS_PLAN, state.fatLossPlanIds);
    updateBadges();
    renderFatLossView();
    const sumKcal = (b.nutrition.kcal || 0) + (l.nutrition.kcal || 0) + (d.nutrition.kcal || 0);
    const sumP = (b.nutrition.protein || 0) + (l.nutrition.protein || 0) + (d.nutrition.protein || 0);
    showToast(`✨ 已生成今日三餐（共 ${sumKcal} kcal · 蛋白质 ${sumP}g）`);
  }

  function renderFatLossMealPlanBox() {
    const box = document.getElementById('fatloss-mealplan-box');
    if (!box) return;

    const allMap = new Map(getAllRecipes().map((r) => [r.id, r]));
    const planRecipes = state.fatLossPlanIds.map((id) => allMap.get(id)).filter(Boolean);

    if (planRecipes.length === 0) {
      box.innerHTML = `
        <div class="mealplan-top">
          <span style="font-size: 13.5px; color: var(--text-secondary);">
            🎯 <strong>今日减脂餐单计算器：</strong>点击右上角「智能搭配今日减脂三餐」或任意菜谱上的「+ 减脂餐单」，自动计算全天总大卡与蛋白质！
          </span>
        </div>
      `;
      return;
    }

    let totalKcal = 0;
    let totalP = 0;
    let totalC = 0;
    let totalF = 0;
    planRecipes.forEach((r) => {
      const n = r.nutrition || { kcal: 250, protein: 20, carbs: 20, fat: 8 };
      totalKcal += Number(n.kcal || 0);
      totalP += Number(n.protein || 0);
      totalC += Number(n.carbs || 0);
      totalF += Number(n.fat || 0);
    });

    const targetKcal = 1300;
    const pct = Math.min(100, Math.round((totalKcal / targetKcal) * 100));
    const mealLabels = ['🌅 早餐', '☀️ 午餐', '🌙 晚餐', '🍏 加餐'];

    const chipsHTML = planRecipes
      .map((r, idx) => {
        const prefix = idx < 3 ? mealLabels[idx] : `${ mealLabels[3] }`;
        const kcalVal = r.nutrition && r.nutrition.kcal ? r.nutrition.kcal : 250;
        return `
          <span class="plan-dish-chip" data-open-plan-dish="${escapeHTML(r.id)}">
            <span>${prefix}：${escapeHTML(r.name)}</span>
            <small>${escapeHTML(kcalVal)}kcal</small>
            <button type="button" data-rm-plan-dish="${escapeHTML(r.id)}" title="移除">✕</button>
          </span>
        `;
      })
      .join('');

    box.innerHTML = `
      <div class="mealplan-top">
        <div class="mealplan-macros">
          <span class="macro-stat">🔥 今日总热量 <strong>${totalKcal}</strong> / ${targetKcal} kcal</span>
          <span class="macro-stat">💪 蛋白质 <strong>${totalP}g</strong></span>
          <span class="macro-stat">🌾 碳水 <strong>${totalC}g</strong></span>
          <span class="macro-stat">🥑 脂肪 <strong>${totalF}g</strong></span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-pill btn-primary-soft" id="btn-plan-to-shopping">🛒 餐单食材进清单</button>
          <button type="button" class="btn-pill btn-ghost" id="btn-clear-fatloss-plan">清空餐单</button>
        </div>
      </div>
      <div class="kcal-bar-track">
        <div class="kcal-bar-fill ${totalKcal > 1500 ? 'over-target' : ''}" style="width: ${pct}%;"></div>
      </div>
      <div class="mealplan-items-row">${chipsHTML}</div>
    `;

    on('btn-clear-fatloss-plan', 'click', () => {
      state.fatLossPlanIds = [];
      saveJSON(STORAGE_KEYS.FATLOSS_PLAN, []);
      updateBadges();
      renderFatLossView();
    });

    on('btn-plan-to-shopping', 'click', () => {
      let added = 0;
      planRecipes.forEach((r) => {
        (r.ingredients || []).forEach((ing) => {
          if (ing.role === 'aromatic' && state.assumeAromatics) return;
          if (!state.selectedIds.has(ing.id)) {
            addItemToShoppingList(ing.name, ing.amount, `减脂餐:${r.name}`);
            added++;
          }
        });
      });
      showToast(`🛒 已将今日减脂餐单所需的 ${added} 项食材汇总进买菜清单！`);
    });
  }

  function renderFatLossView() {
    const allFlRecipes = getAllRecipes().filter((r) => r.isFatLoss);
    const subEl = document.getElementById('fatloss-count-subtitle');
    if (subEl) {
      subEl.textContent = `共精选 ${allFlRecipes.length} 道带热量与蛋白质标注的中西日泰低卡美味，支持一键生成减脂三餐并联动冰箱食材`;
    }

    renderFatLossMealPlanBox();

    // 渲染减脂细分场景条
    const catBar = document.getElementById('fatloss-category-bar');
    if (catBar) {
      catBar.innerHTML = (window.RecipeAppConfig.FATLOSS_FILTERS || [])
        .map(
          (f) => `
            <button
              type="button"
              class="kw-chip fl-chip ${state.flCategory === f.id ? 'active' : ''}"
              data-fl-cat="${escapeHTML(f.id)}"
            >
              ${escapeHTML(f.icon)} ${escapeHTML(f.name)}
            </button>
          `
        )
        .join('');
    }

    renderKitchenwareBar('fatloss-kitchenware-bar', state.flKitchenware);

    const flToggle = document.getElementById('toggle-fl-only-fridge');
    if (flToggle) flToggle.checked = state.flOnlyFridge;

    const clearBtn = document.getElementById('btn-clear-fl-search');
    const kw = state.flSearch.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle('hidden', kw.length === 0);

    let evals = allFlRecipes
      .filter((r) => {
        if (state.flKitchenware !== 'all' && r.kitchenware !== state.flKitchenware) return false;
        if (state.flCategory !== 'all') {
          const cats = r.fatLossCats || [];
          const n = r.nutrition || {};
          if (state.flCategory === 'high_protein' && !(cats.includes('high_protein') || n.protein >= 28)) return false;
          if (state.flCategory === 'low_cal' && !(cats.includes('low_cal') || n.kcal <= 320)) return false;
          if (
            ['low_gi_bowl', 'global_salad', 'warm_chinese'].includes(state.flCategory) &&
            !cats.includes(state.flCategory)
          ) {
            return false;
          }
        }
        if (kw) {
          const hay = [
            r.name,
            r.taste,
            r.desc,
            ...(r.ingredients || []).map((i) => i.name)
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      })
      .map((r) => evaluateRecipeMatch(r));

    if (state.flOnlyFridge) {
      if (state.selectedIds.size > 0) {
        evals = evals.filter((e) => e.isMatched);
      }
    }

    // 如果用户在首页选了食材，自动把已选食材能直接做的减脂餐排到最前面！
    if (state.selectedIds.size > 0) {
      const rankOrder = { ready: 0, almost: 1, idea: 2, none: 3 };
      evals.sort((a, b) => {
        if (rankOrder[a.tier] !== rankOrder[b.tier]) {
          return rankOrder[a.tier] - rankOrder[b.tier];
        }
        return b.matchedSelected.length - a.matchedSelected.length;
      });
    }

    const listEl = document.getElementById('fatloss-recipes-list');
    if (evals.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-state-icon">🥗</div>
          <h3>当前筛选下暂无匹配的减脂餐</h3>
          <p>${
            state.flOnlyFridge && state.selectedIds.size === 0
              ? '你开启了“只看已选食材能做”，请先去「选菜配菜」页勾选冰箱里的食材，或关闭该开关浏览全部 50+ 道减脂餐！'
              : '试试切换上方减脂分类或厨具筛选。'
          }</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = evals.map((ev) => buildRecipeCardHTML(ev, 'fatloss')).join('');
  }

  // ==================== 渲染：菜谱大全 (Tab 3) ====================
  function renderLibraryView() {
    const all = getAllRecipes();
    const titleEl = document.getElementById('library-title-heading');
    if (titleEl) {
      titleEl.textContent = `📖 全球与家常菜谱大全（共 ${all.length} 道）`;
    }

    renderCuisineBar('library-cuisine-bar', state.libCuisine, state.libOnlyFatLoss);
    renderKitchenwareBar('library-kitchenware-bar', state.libKitchenware);
    const listEl = document.getElementById('library-recipes-list');
    const clearBtn = document.getElementById('btn-clear-lib-search');
    const kw = state.libSearch.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle('hidden', kw.length === 0);

    const filtered = all.filter((r) => {
      if (state.libKitchenware !== 'all' && r.kitchenware !== state.libKitchenware) return false;
      if (state.libCuisine !== 'all' && (r.cuisine || 'chinese') !== state.libCuisine) return false;
      if (state.libOnlyFatLoss && !r.isFatLoss) return false;
      if (!kw) return true;
      const kwInfo = getKitchenwareInfo(r.kitchenware);
      const cuisineInfo = getCuisineInfo(r.cuisine || 'chinese');
      const haystack = [
        r.name,
        r.taste,
        r.desc,
        kwInfo.name,
        cuisineInfo.name,
        ...(r.ingredients || []).map((i) => i.name),
        ...(r.seasonings || []).map((s) => s.name)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(kw);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-state-icon">📖</div>
          <h3>没有搜到相关菜谱</h3>
          <p>可以点击右上角“添加私房菜谱”录入你喜欢的拿手菜。</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((r) => buildRecipeCardHTML(evaluateRecipeMatch(r), 'library'))
      .join('');
  }

  // ==================== 渲染：买菜采购清单 (Tab 3) ====================
  function updateBadges() {
    const unboughtCount = state.shoppingList.filter((i) => !i.bought).length;
    const shopBadge = document.getElementById('badge-shopping-count');
    if (shopBadge) {
      shopBadge.textContent = String(unboughtCount);
      shopBadge.classList.toggle('hidden', unboughtCount === 0);
    }

    const favCount = state.favorites.size;
    const favBadge = document.getElementById('badge-fav-count');
    if (favBadge) {
      favBadge.textContent = String(favCount);
      favBadge.classList.toggle('hidden', favCount === 0);
    }

    const planCount = state.fatLossPlanIds.length;
    const planBadge = document.getElementById('badge-plan-count');
    if (planBadge) {
      planBadge.textContent = String(planCount);
      planBadge.classList.toggle('hidden', planCount === 0);
    }
  }

  function addItemToShoppingList(name, amount, fromDish) {
    const cleanName = name.trim();
    if (!cleanName) return;

    const existing = state.shoppingList.find(
      (item) => item.name === cleanName && !item.bought
    );
    if (existing) {
      if (fromDish && !existing.sources.includes(fromDish)) {
        existing.sources.push(fromDish);
      }
      if (amount && !existing.amount.includes(amount)) {
        existing.amount = existing.amount ? `${existing.amount} + ${amount}` : amount;
      }
    } else {
      state.shoppingList.unshift({
        id: 'shop_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        name: cleanName,
        amount: amount || '',
        sources: fromDish ? [fromDish] : [],
        bought: false
      });
    }
    saveJSON(STORAGE_KEYS.SHOPPING_LIST, state.shoppingList);
    updateBadges();
    if (state.activeTab === 'shopping') {
      renderShoppingView();
    }
  }

  function addMissingForRecipe(recipeId) {
    const recipe = getAllRecipes().find((r) => r.id === recipeId);
    if (!recipe) return;
    const ev = evaluateRecipeMatch(recipe);
    if (ev.missingRequired.length === 0) {
      showToast('这道菜的主配菜都已经备齐啦！');
      return;
    }
    ev.missingRequired.forEach((ing) => {
      addItemToShoppingList(ing.name, ing.amount, recipe.name);
    });
    showToast(`已将 ${ev.missingRequired.length} 样缺料加入买菜清单 🛒`);
  }

  function renderShoppingView() {
    const container = document.getElementById('shopping-list-container');
    if (!container) return;

    if (state.shoppingList.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box" style="border: none; padding: 32px 16px;">
          <div class="empty-state-icon">🛒</div>
          <h3>买菜清单还是空的</h3>
          <p>在选菜配菜时，点击“+ 缺料进清单”或菜谱详情里的配菜/调料加购按钮，就会自动汇总到这里。</p>
        </div>
      `;
      return;
    }

    // 未买的排前面，已买的排后面
    const sorted = [...state.shoppingList].sort((a, b) => Number(a.bought) - Number(b.bought));

    container.innerHTML = sorted
      .map((item) => {
        const metaParts = [];
        if (item.amount) metaParts.push(`用量：${item.amount}`);
        if (item.sources && item.sources.length > 0) {
          metaParts.push(`用于：${item.sources.join('、')}`);
        }
        return `
          <div class="shopping-item-row ${item.bought ? 'bought' : ''}">
            <label class="shop-check-label">
              <input type="checkbox" data-toggle-shop="${escapeHTML(item.id)}" ${item.bought ? 'checked' : ''} />
              <div class="shop-item-text">
                <span class="shop-item-name">${escapeHTML(item.name)}</span>
                ${metaParts.length > 0 ? `<span class="shop-item-meta">${escapeHTML(metaParts.join('  ·  '))}</span>` : ''}
              </div>
            </label>
            <button type="button" class="btn-icon-circle" data-del-shop="${escapeHTML(item.id)}" title="移除">✕</button>
          </div>
        `;
      })
      .join('');
  }

  // ==================== 渲染：收藏与自建 (Tab 4) ====================
  function renderFavoritesView() {
    const favCountEl = document.getElementById('fav-sub-count');
    const customCountEl = document.getElementById('custom-sub-count');
    if (favCountEl) favCountEl.textContent = String(state.favorites.size);
    if (customCountEl) customCountEl.textContent = String(state.customRecipes.length);

    document.querySelectorAll('#fav-sub-tabs .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sub === state.favSubTab);
    });

    const listEl = document.getElementById('favorites-recipes-list');
    const all = getAllRecipes();
    const list =
      state.favSubTab === 'fav'
        ? all.filter((r) => state.favorites.has(r.id))
        : state.customRecipes;

    if (list.length === 0) {
      listEl.innerHTML =
        state.favSubTab === 'fav'
          ? `
            <div class="empty-state-box">
              <div class="empty-state-icon">❤️</div>
              <h3>还没有收藏菜谱</h3>
              <p>点击任意菜谱卡片右上角的小爱心，把喜欢的家常菜收进你的专属菜单吧！</p>
            </div>
          `
          : `
            <div class="empty-state-box">
              <div class="empty-state-icon">👩‍🍳</div>
              <h3>还没有创建私房菜谱</h3>
              <p>把家里独门拿手菜录进来，以后选菜时也能自动匹配配菜和步骤！</p>
              <button type="button" class="btn-solid-primary" id="btn-empty-create-custom">➕ 立即新建菜谱</button>
            </div>
          `;
      const btn = document.getElementById('btn-empty-create-custom');
      if (btn) btn.addEventListener('click', openCreateRecipeModal);
      return;
    }

    listEl.innerHTML = list
      .map((r) => buildRecipeCardHTML(evaluateRecipeMatch(r), 'favorites'))
      .join('');
  }

  // ==================== 菜谱详情弹窗（配菜对照 + 加购 + 步骤计时器） ====================
  function openRecipeDetail(recipeId) {
    const recipe = getAllRecipes().find((r) => r.id === recipeId);
    if (!recipe) return;
    state.activeDetailId = recipeId;

    const ev = evaluateRecipeMatch(recipe);
    const kwInfo = getKitchenwareInfo(recipe.kitchenware);
    const cuisineInfo = getCuisineInfo(recipe.cuisine || 'chinese');
    const isFav = state.favorites.has(recipe.id);
    const inPlan = state.fatLossPlanIds.includes(recipe.id);

    const topActions = document.getElementById('detail-top-actions');
    topActions.innerHTML = `
      ${
        recipe.isCustom
          ? `<button type="button" class="btn-pill btn-ghost" id="btn-delete-custom-recipe" style="color:#C8332B;">🗑️ 删除自建</button>`
          : ''
      }
      ${
        recipe.isFatLoss
          ? `<button type="button" class="btn-pill ${inPlan ? 'btn-solid-green' : 'btn-ghost'}" id="btn-detail-plan" style="${inPlan ? 'padding:7px 14px;font-size:13px;' : ''}">
              ${inPlan ? '✓ 已在减脂餐单' : '🥗 +今日减脂餐单'}
            </button>`
          : ''
      }
      <button type="button" class="btn-pill ${isFav ? 'btn-primary-soft' : 'btn-ghost'}" id="btn-detail-fav">
        ${isFav ? '❤️ 已收藏' : '🤍 收藏菜谱'}
      </button>
    `;

    // 配菜与主料明细表（支持部位挑选贴士与替代部位命中提示）
    const ingMap = getIngredientMap();
    const ingRowsHTML = (recipe.ingredients || [])
      .map((ing) => {
        const roleObj = ROLE_LABELS[ing.role] || ROLE_LABELS.side;
        const exactMatch = state.selectedIds.has(ing.id);
        const altMatchId = !exactMatch
          ? (ing.altIds || []).find((aid) => state.selectedIds.has(aid))
          : null;
        const altIng = altMatchId ? ingMap.get(altMatchId) : null;
        const isAssumed = !exactMatch && !altIng && ing.role === 'aromatic' && state.assumeAromatics;

        let statusBadge = '';
        if (exactMatch) {
          statusBadge = `<span class="status-pill-have">✓ 已选该部位</span>`;
        } else if (altIng) {
          statusBadge = `<span class="status-pill-have">✓ 已用「${escapeHTML(altIng.name)}」替代</span>`;
        } else if (isAssumed) {
          statusBadge = `<span style="font-size:12px;color:var(--text-muted);">家常默认有</span>`;
        }

        return `
          <div class="ing-detail-row">
            <div class="ing-detail-left">
              <div class="ing-detail-title-line">
                <span class="role-badge ${roleObj.cls}">${escapeHTML(roleObj.text)}</span>
                <strong>${escapeHTML(ing.name)}</strong>
                ${statusBadge}
              </div>
              ${ing.cutTip ? `<span class="cut-tip-note">💡 部位建议：${escapeHTML(ing.cutTip)}</span>` : ''}
            </div>
            <div class="ing-detail-right">
              <span class="ing-amount-text">${escapeHTML(ing.amount || '适量')}</span>
              <button
                type="button"
                class="btn-add-one-shop"
                data-add-single-shop="${escapeHTML(ing.name)}"
                data-add-single-amt="${escapeHTML(ing.amount || '')}"
              >
                + 清单
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    const seasoningsHTML = (recipe.seasonings || [])
      .map(
        (s) => `
          <div class="seasoning-card">
            <div>
              <strong>${escapeHTML(s.name)}</strong>
              <span> · ${escapeHTML(s.amount || '适量')}</span>
            </div>
            <button
              type="button"
              class="btn-add-one-shop"
              data-add-single-shop="${escapeHTML(s.name)}"
              data-add-single-amt="${escapeHTML(s.amount || '')}"
              title="家里缺这味调料？加入买菜清单"
            >
              +清单
            </button>
          </div>
        `
      )
      .join('');

    const stepsHTML = (recipe.steps || [])
      .map((st, idx) => {
        const hasTimer = st.timerSeconds && st.timerSeconds > 0;
        const tLabel = st.timerLabel || `${recipe.name}·步骤${idx + 1}`;
        return `
          <div class="step-item">
            <span class="step-num">${idx + 1}</span>
            <div class="step-content">
              <p class="step-text">${escapeHTML(st.text)}</p>
              ${
                hasTimer
                  ? `
                    <button
                      type="button"
                      class="btn-step-timer"
                      data-start-timer-sec="${Number(st.timerSeconds)}"
                      data-start-timer-label="${escapeHTML(`${recipe.name} · ${tLabel}`)}"
                    >
                      ⏱️ 启动倒计时 ${formatDuration(st.timerSeconds)}（${escapeHTML(tLabel)}）
                    </button>
                  `
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    const missingCount = ev.missingRequired.length;
    const contentEl = document.getElementById('recipe-detail-content');
    contentEl.innerHTML = `
      <div class="detail-hero">
        <div class="detail-avatar" style="background: ${escapeHTML(recipe.color || '#FFF0EC')}">
          ${escapeHTML(recipe.icon || '🍲')}
        </div>
        <div class="detail-hero-text">
          <h2 id="detail-modal-title">${escapeHTML(recipe.name)}</h2>
          <p class="detail-desc">${escapeHTML(recipe.desc || '美味家常做法，主配菜分明轻松上手。')}</p>
          <div class="dish-meta-tags" style="margin-top: 8px;">
            <span class="badge-cuisine">${escapeHTML(cuisineInfo.icon)} ${escapeHTML(cuisineInfo.name)}</span>
            <span class="meta-pill">${escapeHTML(kwInfo.icon)} ${escapeHTML(kwInfo.name)}</span>
            <span class="meta-pill">⏱ ${escapeHTML(recipe.time || '15分钟')}</span>
            <span class="meta-pill">🔥 ${escapeHTML(recipe.taste || '家常味')}</span>
            <span class="meta-pill">🏅 ${escapeHTML(recipe.difficulty || '家常易做')}</span>
          </div>
          ${
            recipe.isFatLoss && recipe.nutrition
              ? `<div class="nutrition-strip" style="margin-top: 10px;">
                  <span class="nutri-kcal">🥗 减脂营养参考（每份）：🔥 ${escapeHTML(recipe.nutrition.kcal)} kcal</span>
                  <span class="nutri-macros">蛋白质 ${escapeHTML(recipe.nutrition.protein)}g · 碳水 ${escapeHTML(recipe.nutrition.carbs)}g · 脂肪 ${escapeHTML(recipe.nutrition.fat)}g</span>
                </div>`
              : ''
          }
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-header">
          <h3>🥬 主料与所需配菜清单</h3>
          ${
            missingCount > 0
              ? `<button type="button" class="btn-pill btn-primary-soft" id="btn-detail-add-all-missing">🛒 一键把所缺 ${missingCount} 样主配菜加入清单</button>`
              : `<span style="font-size:12.5px;color:var(--ready-green);font-weight:700;">✅ 所选食材已覆盖全部必需主配菜</span>`
          }
        </div>
        <div class="ing-detail-table">${ingRowsHTML}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-header">
          <h3>🧂 所需调料配比</h3>
          <span class="hint-text">缺哪味调料可点“+清单”补货</span>
        </div>
        <div class="seasonings-grid">${seasoningsHTML}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-header">
          <h3>👩‍🍳 详细烹饪步骤</h3>
          <span class="hint-text">点击橙色计时按钮可开启多任务提醒</span>
        </div>
        <div class="steps-timeline">${stepsHTML}</div>
      </div>

      ${
        recipe.tips
          ? `<div class="chef-tips-box"><strong>💡 大厨小贴士：</strong>${escapeHTML(recipe.tips)}</div>`
          : ''
      }
    `;

    const modal = document.getElementById('recipe-detail-modal');
    modal.classList.remove('hidden');

    // 绑定详情内事件
    on('btn-detail-fav', 'click', () => {
      toggleFavorite(recipe.id);
      openRecipeDetail(recipe.id);
    });

    on('btn-detail-plan', 'click', () => {
      toggleFatLossPlanItem(recipe.id);
      openRecipeDetail(recipe.id);
    });

    on('btn-delete-custom-recipe', 'click', () => {
      state.customRecipes = state.customRecipes.filter((r) => r.id !== recipe.id);
      saveJSON(STORAGE_KEYS.CUSTOM_RECIPES, state.customRecipes);
      state.favorites.delete(recipe.id);
      saveJSON(STORAGE_KEYS.FAVORITES, Array.from(state.favorites));
      closeModal('recipe-detail-modal');
      refreshActiveViews();
      updateBadges();
      showToast(`已删除自建菜谱「${recipe.name}」`);
    });

    on('btn-detail-add-all-missing', 'click', () => {
      ev.missingRequired.forEach((ing) => {
        addItemToShoppingList(ing.name, ing.amount, recipe.name);
      });
      showToast(`已把 ${ev.missingRequired.length} 样所缺主配菜加入买菜清单 🛒`);
    });

    contentEl.querySelectorAll('[data-add-single-shop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.addSingleShop;
        const amt = btn.dataset.addSingleAmt;
        addItemToShoppingList(name, amt, recipe.name);
        btn.textContent = '✓ 已加';
        showToast(`已将「${name}」加入买菜清单`);
      });
    });

    contentEl.querySelectorAll('[data-start-timer-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.startTimerSec);
        const label = btn.dataset.startTimerLabel;
        startCookingTimer(label, sec);
      });
    });
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  }

  // ==================== 多任务烹饪倒计时器 & Web Audio 提示音 ====================
  function ensureAudioContext() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!state.audioCtx) {
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx.state === 'suspended') {
        state.audioCtx.resume();
      }
      return state.audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playKitchenChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const notes = [1046.5, 1318.5, 1567.98, 2093.0]; // C6 E6 G6 C7 清脆厨房叮咚铃
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.14);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.45);
      });
    } catch (_) {
      // ignore audio playback exceptions
    }
  }

  function startCookingTimer(label, seconds) {
    ensureAudioContext();
    const id = 'tm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    state.timers.push({
      id,
      label,
      totalSec: seconds,
      remainSec: seconds,
      paused: false,
      done: false
    });
    ensureTimerLoop();
    renderTimersDock();
    showToast(`⏱️ 已开启倒计时：${label}`);
  }

  function ensureTimerLoop() {
    if (state.timerIntervalId) return;
    state.timerIntervalId = setInterval(() => {
      let changed = false;
      state.timers.forEach((t) => {
        if (!t.paused && !t.done) {
          t.remainSec -= 1;
          changed = true;
          if (t.remainSec <= 0) {
            t.remainSec = 0;
            t.done = true;
            playKitchenChime();
            showToast(`🔔 时间到啦！${t.label}`);
          }
        }
      });
      if (changed) renderTimersDock();
      if (state.timers.length === 0) {
        clearInterval(state.timerIntervalId);
        state.timerIntervalId = null;
      }
    }, 1000);
  }

  function renderTimersDock() {
    const dock = document.getElementById('floating-timer-dock');
    if (!dock) return;
    if (state.timers.length === 0) {
      dock.classList.add('hidden');
      dock.innerHTML = '';
      return;
    }
    dock.classList.remove('hidden');
    dock.innerHTML = state.timers
      .map((t) => {
        const pct = t.totalSec > 0 ? Math.round(((t.totalSec - t.remainSec) / t.totalSec) * 100) : 100;
        return `
          <div class="timer-widget ${t.done ? 'timer-done' : ''}">
            <div class="timer-top">
              <span class="timer-label">${t.done ? '🔔 时间到：' : '⏱️ '}${escapeHTML(t.label)}</span>
              <span class="timer-clock">${formatDuration(t.remainSec)}</span>
            </div>
            <div class="timer-progress-track">
              <div class="timer-progress-bar" style="width: ${pct}%;"></div>
            </div>
            <div class="timer-controls">
              ${
                !t.done
                  ? `<button type="button" class="btn-timer-ctrl" data-timer-act="toggle" data-timer-id="${t.id}">${
                      t.paused ? '▶ 继续' : '⏸ 暂停'
                    }</button>`
                  : ''
              }
              <button type="button" class="btn-timer-ctrl" data-timer-act="plus60" data-timer-id="${t.id}">+1分钟</button>
              <button type="button" class="btn-timer-ctrl" data-timer-act="close" data-timer-id="${t.id}">${
                t.done ? '✓ 知道了' : '✕ 关闭'
              }</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ==================== 收藏夹与自建私房菜谱 ====================
  function toggleFavorite(recipeId) {
    if (state.favorites.has(recipeId)) {
      state.favorites.delete(recipeId);
      showToast('已移出收藏夹');
    } else {
      state.favorites.add(recipeId);
      showToast('❤️ 已加入我的收藏');
    }
    saveJSON(STORAGE_KEYS.FAVORITES, Array.from(state.favorites));
    updateBadges();
    refreshActiveViews();
  }

  function ensureIngredientByName(name, category = 'veg', icon = '🥬', extra = {}) {
    const clean = name.trim();
    const existing = getAllIngredients().find(
      (i) => i.name === clean || (i.aliases || []).includes(clean)
    );
    if (existing) return existing;

    const newIng = {
      id: 'custom_ing_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: clean,
      icon,
      category,
      ...extra,
      aliases: []
    };
    state.customIngredients.push(newIng);
    saveJSON(STORAGE_KEYS.CUSTOM_INGREDIENTS, state.customIngredients);
    return newIng;
  }

  function openCreateRecipeModal() {
    state.draftIngredients = [];
    state.draftSeasonings = [];
    document.getElementById('form-create-recipe').reset();

    // 填充现有食材 datalist
    const dl = document.getElementById('existing-ingredients-datalist');
    if (dl) {
      dl.innerHTML = getAllIngredients()
        .map((i) => `<option value="${escapeHTML(i.name)}"></option>`)
        .join('');
    }

    // 渲染快捷调料按钮
    const quickSea = document.getElementById('cr-quick-seasonings');
    if (quickSea) {
      quickSea.innerHTML = window.RecipeAppConfig.COMMON_SEASONINGS.map(
        (s) => `<button type="button" class="sea-pick-chip" data-pick-sea="${escapeHTML(s)}">+ ${escapeHTML(s)}</button>`
      ).join('');
    }

    // 默认两步输入框
    const stepsWrap = document.getElementById('cr-steps-container');
    stepsWrap.innerHTML = '';
    appendCreateStepRow();
    appendCreateStepRow();

    renderDraftIngredients();
    renderDraftSeasonings();
    document.getElementById('create-recipe-modal').classList.remove('hidden');
  }

  function renderDraftIngredients() {
    const wrap = document.getElementById('cr-ingredients-list');
    if (state.draftIngredients.length === 0) {
      wrap.innerHTML = `<span class="hint-text">尚未添加食材（请至少添加 1 样核心主料）</span>`;
      return;
    }
    wrap.innerHTML = state.draftIngredients
      .map((item, idx) => {
        const rText = (ROLE_LABELS[item.role] && ROLE_LABELS[item.role].text) || '配菜';
        return `
          <span class="draft-tag">
            <strong>[${escapeHTML(rText)}]</strong> ${escapeHTML(item.name)} ${escapeHTML(item.amount)}
            <button type="button" data-rm-draft-ing="${idx}">✕</button>
          </span>
        `;
      })
      .join('');
  }

  function renderDraftSeasonings() {
    const wrap = document.getElementById('cr-seasonings-list');
    if (state.draftSeasonings.length === 0) {
      wrap.innerHTML = `<span class="hint-text">点击上方常用调料标签可一键添加</span>`;
      return;
    }
    wrap.innerHTML = state.draftSeasonings
      .map(
        (item, idx) => `
          <span class="draft-tag">
            ${escapeHTML(item.name)} · ${escapeHTML(item.amount)}
            <button type="button" data-rm-draft-sea="${idx}">✕</button>
          </span>
        `
      )
      .join('');
  }

  function appendCreateStepRow() {
    const wrap = document.getElementById('cr-steps-container');
    const stepNum = wrap.children.length + 1;
    const row = document.createElement('div');
    row.className = 'cr-step-row';
    row.innerHTML = `
      <span class="step-num" style="margin-top:8px;">${stepNum}</span>
      <textarea placeholder="填写第 ${stepNum} 步操作说明..." required></textarea>
      <input type="number" min="0" max="360" class="cr-step-timer-input" placeholder="计时(分)" title="选填：这步如果需要倒计时，输入分钟数（支持小数如0.5）" step="0.5" />
    `;
    wrap.appendChild(row);
  }

  // ==================== 视图统一刷新与事件绑定 ====================
  function switchTab(target) {
    state.activeTab = target;
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${target}`);
    });
    document.querySelectorAll('.tabbar-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === target);
    });
    refreshActiveViews();
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  }

  function refreshActiveViews() {
    if (state.activeTab === 'match') renderAllMatchView();
    else if (state.activeTab === 'pastry') renderPastryDessertView();
    else if (state.activeTab === 'fatloss') renderFatLossView();
    else if (state.activeTab === 'library') renderLibraryView();
    else if (state.activeTab === 'shopping') renderShoppingView();
    else if (state.activeTab === 'favorites') renderFavoritesView();
  }

  function bindEvents() {
    // 底部 TabBar
    document.querySelectorAll('.tabbar-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.target));
    });

    // 顶部随机吃啥 & 自建菜谱
    on('btn-random-recipe', 'click', () => {
      const pool =
        state.selectedIds.size > 0 && getSortedMatchedEvaluations().length > 0
          ? getSortedMatchedEvaluations().map((e) => e.recipe)
          : getAllRecipes();
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        showToast(`🎲 今日灵感推荐：${pick.name}`);
        openRecipeDetail(pick.id);
      }
    });

    on('btn-open-create-recipe', 'click', openCreateRecipeModal);
    on('btn-library-create-recipe', 'click', openCreateRecipeModal);

    // 快捷组合点击
    on('quick-combo-list', 'click', (e) => {
      const chip = e.target.closest('[data-combo-idx]');
      if (!chip) return;
      const combo = window.RecipeAppConfig.QUICK_COMBOS[Number(chip.dataset.comboIdx)];
      if (!combo) return;
      state.selectedIds = new Set(combo.items);
      state.matchTier = 'all';
      renderAllMatchView();
      showToast(`✨ 已填入组合：${combo.desc}`);
    });

    // 食材分类切换
    on('ingredient-category-tabs', 'click', (e) => {
      const tab = e.target.closest('[data-cat]');
      if (!tab) return;
      state.ingCategory = tab.dataset.cat;
      if (state.ingCategory !== 'meat') {
        state.meatSubCategory = 'all';
      }
      if (state.ingCategory !== 'staple') {
        state.stapleSubCategory = 'all';
      }
      renderCategoryTabs();
      renderIngredientGrid();
    });

    // 肉类二级部位切换（支持在“全部食材”下直接点击切入对应肉卷/猪/牛/羊部位）
    on('meat-subcategory-tabs', 'click', (e) => {
      const subBtn = e.target.closest('[data-meat-sub]');
      if (!subBtn) return;
      state.ingCategory = 'meat';
      state.meatSubCategory = subBtn.dataset.meatSub;
      renderCategoryTabs();
      renderIngredientGrid();
    });

    // 主食面条/面粉烘焙二级切换
    on('staple-subcategory-tabs', 'click', (e) => {
      const subBtn = e.target.closest('[data-staple-sub]');
      if (!subBtn) return;
      state.ingCategory = 'staple';
      state.stapleSubCategory = subBtn.dataset.stapleSub;
      renderCategoryTabs();
      renderIngredientGrid();
    });

    // 食材搜索
    const ingSearchInput = document.getElementById('ingredient-search-input');
    on(ingSearchInput, 'input', () => {
      state.ingSearch = ingSearchInput.value;
      renderIngredientGrid();
    });
    on('btn-clear-ing-search', 'click', () => {
      state.ingSearch = '';
      if (ingSearchInput) ingSearchInput.value = '';
      renderIngredientGrid();
    });

    // 食材点选切换
    on('ingredient-grid', 'click', (e) => {
      const btn = e.target.closest('[data-ing-id]');
      if (!btn) return;
      const id = btn.dataset.ingId;
      if (state.selectedIds.has(id)) {
        state.selectedIds.delete(id);
      } else {
        state.selectedIds.add(id);
      }
      renderIngredientGrid();
      renderSelectedBasket();
      renderMatchResults();
    });

    // 已选食材篮操作
    on('selected-chips-wrap', 'click', (e) => {
      const rmBtn = e.target.closest('[data-remove-ing]');
      if (!rmBtn) return;
      state.selectedIds.delete(rmBtn.dataset.removeIng);
      renderAllMatchView();
    });

    on('btn-clear-selected', 'click', () => {
      state.selectedIds.clear();
      state.matchTier = 'all';
      renderAllMatchView();
    });

    on('toggle-assume-aromatics', 'change', (e) => {
      state.assumeAromatics = e.target.checked;
      saveJSON(STORAGE_KEYS.ASSUME_AROMATICS, state.assumeAromatics);
      renderMatchResults();
    });

    on('btn-mobile-jump-results', 'click', () => {
      const anchor = document.getElementById('match-results-anchor');
      if (anchor) {
        try {
          anchor.scrollIntoView({ behavior: 'smooth' });
        } catch (_) {
          anchor.scrollIntoView();
        }
      }
    });

    // 选菜区菜系、厨具与智能分级筛选
    on('match-cuisine-bar', 'click', (e) => {
      const cChip = e.target.closest('[data-cuisine]');
      if (cChip) {
        state.matchCuisine = cChip.dataset.cuisine;
        renderMatchResults();
        return;
      }
      const flChip = e.target.closest('[data-toggle-only-fl]');
      if (flChip) {
        state.matchOnlyFatLoss = !state.matchOnlyFatLoss;
        renderMatchResults();
      }
    });

    on('match-kitchenware-bar', 'click', (e) => {
      const chip = e.target.closest('[data-kw]');
      if (!chip) return;
      state.matchKitchenware = chip.dataset.kw;
      renderMatchResults();
    });

    on('match-tier-tabs', 'click', (e) => {
      const tab = e.target.closest('[data-tier]');
      if (!tab) return;
      state.matchTier = tab.dataset.tier;
      renderMatchResults();
    });

    // 面食面点 & 家常甜点专区事件
    on('pastry-category-bar', 'click', (e) => {
      const chip = e.target.closest('[data-ps-cat]');
      if (!chip) return;
      state.psCategory = chip.dataset.psCat;
      renderPastryDessertView();
    });

    on('pastry-kitchenware-bar', 'click', (e) => {
      const chip = e.target.closest('[data-kw]');
      if (!chip) return;
      state.psKitchenware = chip.dataset.kw;
      renderPastryDessertView();
    });

    const psSearch = document.getElementById('pastry-search-input');
    on(psSearch, 'input', () => {
      state.psSearch = psSearch.value;
      renderPastryDessertView();
    });
    on('btn-clear-ps-search', 'click', () => {
      state.psSearch = '';
      if (psSearch) psSearch.value = '';
      renderPastryDessertView();
    });
    on('toggle-ps-only-fridge', 'change', (e) => {
      state.psOnlyFridge = e.target.checked;
      renderPastryDessertView();
    });

    // 减脂餐专区交互事件
    on('btn-auto-fatloss-plan', 'click', autoGenerateDailyFatLossPlan);

    on('fatloss-mealplan-box', 'click', (e) => {
      const rmBtn = e.target.closest('[data-rm-plan-dish]');
      if (rmBtn) {
        e.stopPropagation();
        toggleFatLossPlanItem(rmBtn.dataset.rmPlanDish);
        return;
      }
      const chip = e.target.closest('[data-open-plan-dish]');
      if (chip) {
        openRecipeDetail(chip.dataset.openPlanDish);
      }
    });

    on('fatloss-category-bar', 'click', (e) => {
      const chip = e.target.closest('[data-fl-cat]');
      if (!chip) return;
      state.flCategory = chip.dataset.flCat;
      renderFatLossView();
    });

    on('fatloss-kitchenware-bar', 'click', (e) => {
      const chip = e.target.closest('[data-kw]');
      if (!chip) return;
      state.flKitchenware = chip.dataset.kw;
      renderFatLossView();
    });

    const flSearch = document.getElementById('fatloss-search-input');
    on(flSearch, 'input', () => {
      state.flSearch = flSearch.value;
      renderFatLossView();
    });
    on('btn-clear-fl-search', 'click', () => {
      state.flSearch = '';
      if (flSearch) flSearch.value = '';
      renderFatLossView();
    });
    on('toggle-fl-only-fridge', 'change', (e) => {
      state.flOnlyFridge = e.target.checked;
      renderFatLossView();
    });

    // 菜谱卡片点击委托（详情、收藏、缺料进清单、加入减脂餐单）
    ['matched-recipes-list', 'pastry-recipes-list', 'fatloss-recipes-list', 'library-recipes-list', 'favorites-recipes-list'].forEach((listId) => {
      on(listId, 'click', (e) => {
        const favBtn = e.target.closest('[data-fav-toggle]');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(favBtn.dataset.favToggle);
          return;
        }
        const shopBtn = e.target.closest('[data-shop-missing]');
        if (shopBtn) {
          e.stopPropagation();
          addMissingForRecipe(shopBtn.dataset.shopMissing);
          return;
        }
        const planBtn = e.target.closest('[data-toggle-plan]');
        if (planBtn) {
          e.stopPropagation();
          toggleFatLossPlanItem(planBtn.dataset.togglePlan);
          return;
        }
        const card = e.target.closest('[data-recipe-id]');
        if (card) {
          openRecipeDetail(card.dataset.recipeId);
        }
      });
    });

    // 菜谱大全搜索、菜系与厨具过滤
    on('library-cuisine-bar', 'click', (e) => {
      const cChip = e.target.closest('[data-cuisine]');
      if (cChip) {
        state.libCuisine = cChip.dataset.cuisine;
        renderLibraryView();
        return;
      }
      const flChip = e.target.closest('[data-toggle-only-fl]');
      if (flChip) {
        state.libOnlyFatLoss = !state.libOnlyFatLoss;
        renderLibraryView();
      }
    });
    const libSearch = document.getElementById('library-search-input');
    on(libSearch, 'input', () => {
      state.libSearch = libSearch.value;
      renderLibraryView();
    });
    on('btn-clear-lib-search', 'click', () => {
      state.libSearch = '';
      if (libSearch) libSearch.value = '';
      renderLibraryView();
    });
    on('library-kitchenware-bar', 'click', (e) => {
      const chip = e.target.closest('[data-kw]');
      if (!chip) return;
      state.libKitchenware = chip.dataset.kw;
      renderLibraryView();
    });

    // 采购清单事件
    on('form-add-shopping', 'submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('input-shopping-name');
      const val = input.value.trim();
      if (!val) return;
      addItemToShoppingList(val, '', '手动添加');
      input.value = '';
      renderShoppingView();
      showToast(`已将「${val}」加入清单`);
    });

    on('shopping-list-container', 'click', (e) => {
      const delBtn = e.target.closest('[data-del-shop]');
      if (delBtn) {
        state.shoppingList = state.shoppingList.filter((i) => i.id !== delBtn.dataset.delShop);
        saveJSON(STORAGE_KEYS.SHOPPING_LIST, state.shoppingList);
        updateBadges();
        renderShoppingView();
        return;
      }
      const chk = e.target.closest('[data-toggle-shop]');
      if (chk) {
        const target = state.shoppingList.find((i) => i.id === chk.dataset.toggleShop);
        if (target) {
          target.bought = chk.checked;
          saveJSON(STORAGE_KEYS.SHOPPING_LIST, state.shoppingList);
          updateBadges();
          renderShoppingView();
        }
      }
    });

    on('btn-clear-bought', 'click', () => {
      const before = state.shoppingList.length;
      state.shoppingList = state.shoppingList.filter((i) => !i.bought);
      if (state.shoppingList.length === before) {
        showToast('暂无已勾选的已买项');
        return;
      }
      saveJSON(STORAGE_KEYS.SHOPPING_LIST, state.shoppingList);
      updateBadges();
      renderShoppingView();
      showToast('🧹 已清除所有已买食材');
    });

    on('btn-copy-shopping', 'click', async () => {
      const pending = state.shoppingList.filter((i) => !i.bought);
      if (pending.length === 0) {
        showToast('清单中没有待买食材哦');
        return;
      }
      const lines = pending.map((item, idx) => {
        const amt = item.amount ? `（${item.amount}）` : '';
        const src = item.sources && item.sources.length ? ` [做${item.sources.join('/')}用]` : '';
        return `${idx + 1}. ⬜ ${item.name}${amt}${src}`;
      });
      const text = `🛒 今日小厨·买菜采购清单：\n${lines.join('\n')}`;
      const ok = await copyTextSafe(text);
      if (ok) {
        showToast('📋 买菜清单已复制，可直接粘贴到微信！');
      } else {
        window.prompt('请全选复制以下买菜清单：', text);
      }
    });

    // 收藏与自建子标签切换
    on('fav-sub-tabs', 'click', (e) => {
      const btn = e.target.closest('[data-sub]');
      if (!btn) return;
      state.favSubTab = btn.dataset.sub;
      renderFavoritesView();
    });

    // 悬浮倒计时控制
    on('floating-timer-dock', 'click', (e) => {
      const btn = e.target.closest('[data-timer-act]');
      if (!btn) return;
      const act = btn.dataset.timerAct;
      const id = btn.dataset.timerId;
      const t = state.timers.find((x) => x.id === id);
      if (!t) return;

      if (act === 'toggle') {
        t.paused = !t.paused;
      } else if (act === 'plus60') {
        t.remainSec += 60;
        t.totalSec += 60;
        t.done = false;
      } else if (act === 'close') {
        state.timers = state.timers.filter((x) => x.id !== id);
      }
      renderTimersDock();
    });

    // 关闭各弹窗
    on('btn-close-detail', 'click', () => closeModal('recipe-detail-modal'));
    on('btn-close-create', 'click', () => closeModal('create-recipe-modal'));
    on('btn-cancel-create', 'click', () => closeModal('create-recipe-modal'));
    on('btn-close-custom-ing', 'click', () => closeModal('custom-ing-modal'));

    ['recipe-detail-modal', 'create-recipe-modal', 'custom-ing-modal'].forEach((mid) => {
      on(mid, 'click', (e) => {
        if (e.target.id === mid) closeModal(mid);
      });
    });

    // 自定义新食材弹窗
    on('btn-add-custom-ingredient', 'click', () => {
      document.getElementById('form-custom-ing').reset();
      document.getElementById('custom-ing-modal').classList.remove('hidden');
    });

    on('form-custom-ing', 'submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ci-name').value.trim();
      const rawCat = document.getElementById('ci-category').value;
      const icon = document.getElementById('ci-icon').value;
      const hintEl = document.getElementById('ci-hint');
      const cutHint = hintEl ? hintEl.value.trim() : '';
      if (!name) return;

      let cat = rawCat;
      const extra = {};
      if (cutHint) extra.cutHint = cutHint;
      if (rawCat.startsWith('meat:')) {
        cat = 'meat';
        const sub = rawCat.split(':')[1];
        if (sub === 'rolls') {
          extra.isRoll = true;
          extra.subCategory = 'beef';
        } else {
          extra.subCategory = sub;
        }
      }

      const ing = ensureIngredientByName(name, cat, icon, extra);
      state.selectedIds.add(ing.id);
      closeModal('custom-ing-modal');
      renderAllMatchView();
      showToast(`已添加并选中食材「${ing.name}」`);
    });

    // 新建菜谱弹窗内部交互
    on('btn-cr-add-ing', 'click', () => {
      const nameInput = document.getElementById('cr-ing-name');
      const amtInput = document.getElementById('cr-ing-amount');
      const roleSelect = document.getElementById('cr-ing-role');
      const name = nameInput.value.trim();
      if (!name) {
        showToast('请先输入食材或配菜名称');
        nameInput.focus();
        return;
      }
      const role = roleSelect.value;
      const defaultCat = role === 'aromatic' ? 'aromatic' : 'veg';
      const ingObj = ensureIngredientByName(name, defaultCat, role === 'main' ? '🥘' : '🥬');
      state.draftIngredients.push({
        id: ingObj.id,
        name: ingObj.name,
        amount: amtInput.value.trim() || '适量',
        role
      });
      nameInput.value = '';
      amtInput.value = '';
      renderDraftIngredients();
    });

    on('cr-ingredients-list', 'click', (e) => {
      const btn = e.target.closest('[data-rm-draft-ing]');
      if (!btn) return;
      state.draftIngredients.splice(Number(btn.dataset.rmDraftIng), 1);
      renderDraftIngredients();
    });

    on('cr-quick-seasonings', 'click', (e) => {
      const chip = e.target.closest('[data-pick-sea]');
      if (!chip) return;
      const name = chip.dataset.pickSea;
      if (!state.draftSeasonings.some((s) => s.name === name)) {
        state.draftSeasonings.push({ name, amount: '适量' });
        renderDraftSeasonings();
      }
    });

    on('btn-cr-add-sea', 'click', () => {
      const nameEl = document.getElementById('cr-sea-name');
      const amtEl = document.getElementById('cr-sea-amount');
      const name = nameEl.value.trim();
      if (!name) return;
      state.draftSeasonings.push({
        name,
        amount: amtEl.value.trim() || '适量'
      });
      nameEl.value = '';
      amtEl.value = '';
      renderDraftSeasonings();
    });

    on('cr-seasonings-list', 'click', (e) => {
      const btn = e.target.closest('[data-rm-draft-sea]');
      if (!btn) return;
      state.draftSeasonings.splice(Number(btn.dataset.rmDraftSea), 1);
      renderDraftSeasonings();
    });

    on('btn-cr-add-step', 'click', appendCreateStepRow);

    on('form-create-recipe', 'submit', (e) => {
      e.preventDefault();
      const dishName = document.getElementById('cr-name').value.trim();
      if (!dishName) return;

      // 如果用户在输入框填了食材但忘了点“+ 添加”，自动帮他收进来
      const pendingIngName = document.getElementById('cr-ing-name').value.trim();
      if (pendingIngName) {
        const ingObj = ensureIngredientByName(pendingIngName, 'veg', '🥘');
        state.draftIngredients.push({
          id: ingObj.id,
          name: ingObj.name,
          amount: document.getElementById('cr-ing-amount').value.trim() || '适量',
          role: document.getElementById('cr-ing-role').value
        });
      }

      if (state.draftIngredients.length === 0) {
        showToast('请至少添加 1 样主料或食材哦！');
        document.getElementById('cr-ing-name').focus();
        return;
      }

      const stepRows = Array.from(document.querySelectorAll('#cr-steps-container .cr-step-row'));
      const steps = stepRows
        .map((row, idx) => {
          const text = row.querySelector('textarea').value.trim();
          const mins = parseFloat(row.querySelector('.cr-step-timer-input').value);
          if (!text) return null;
          const stepObj = { text };
          if (!isNaN(mins) && mins > 0) {
            stepObj.timerSeconds = Math.round(mins * 60);
            stepObj.timerLabel = `第${idx + 1}步计时`;
          }
          return stepObj;
        })
        .filter(Boolean);

      if (steps.length === 0) {
        showToast('请填写至少 1 步做法说明');
        return;
      }

      const flEl = document.getElementById('cr-is-fatloss');
      const isFl = flEl && flEl.value === 'yes';
      const kcalEl = document.getElementById('cr-kcal');
      const customKcal = parseInt(kcalEl ? kcalEl.value : '', 10) || 280;
      const cuisineEl = document.getElementById('cr-cuisine');
      const chosenCuisine = cuisineEl ? cuisineEl.value : 'chinese';
      const chosenKw = document.getElementById('cr-kitchenware').value;
      let autoPastryCat = undefined;
      if (chosenCuisine === 'dessert') {
        autoPastryCat =
          chosenKw === 'rice_cooker'
            ? 'rice_cooker_sweet'
            : chosenKw === 'air_fryer'
            ? 'airfryer_oven_sweet'
            : 'no_oven_sweet';
      } else if (/面|粉|米线|乌冬/.test(dishName)) {
        autoPastryCat = 'noodles';
      } else if (/包|馒头|花卷|饺|馄饨|饼|烧麦/.test(dishName)) {
        autoPastryCat = 'bao_dumpling';
      }

      const newRecipe = {
        id: 'custom_recipe_' + Date.now(),
        isCustom: true,
        cuisine: chosenCuisine,
        ...(autoPastryCat ? { pastryDessertCat: autoPastryCat } : {}),
        isFatLoss: isFl,
        ...(isFl
          ? {
              nutrition: { kcal: customKcal, protein: 25, carbs: 20, fat: 8 },
              fatLossCats: customKcal <= 320 ? ['low_cal'] : []
            }
          : {}),
        name: dishName,
        icon: document.getElementById('cr-icon').value,
        color: isFl ? '#EAF8EE' : '#FFF0E8',
        kitchenware: document.getElementById('cr-kitchenware').value,
        time: document.getElementById('cr-time').value.trim() || '15分钟',
        difficulty: '私房拿手',
        taste: document.getElementById('cr-taste').value.trim() || '家常咸鲜',
        desc: document.getElementById('cr-desc').value.trim() || '自家录入的私房美味菜谱。',
        ingredients: state.draftIngredients,
        seasonings:
          state.draftSeasonings.length > 0
            ? state.draftSeasonings
            : [{ name: '食盐', amount: '适量' }, { name: '食用油', amount: '适量' }],
        steps,
        tips: document.getElementById('cr-tips').value.trim()
      };

      state.customRecipes.unshift(newRecipe);
      saveJSON(STORAGE_KEYS.CUSTOM_RECIPES, state.customRecipes);
      closeModal('create-recipe-modal');
      refreshActiveViews();
      updateBadges();
      showToast(`🎉 已保存私房菜谱「${newRecipe.name}」！`);
      openRecipeDetail(newRecipe.id);
    });
  }

  // ==================== 启动初始化 ====================
  function init() {
    renderQuickCombos();
    renderAllMatchView();
    updateBadges();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
