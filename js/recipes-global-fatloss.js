/**
 * 全球料理扩充包（西式简餐 / 韩日料理 / 东南亚风味）+ 减脂餐专区营养数据库
 * 与 js/recipes.js 合并后共提供 125 道精选菜谱，其中 57 道为带精确热量与三大营养素标注的减脂餐！
 */
(function () {
  // 1. 为 recipes.js 中已有的 55 道菜补充菜系标签，并为天然低卡高蛋白的 19 道中式经典菜注入减脂营养数据
  const EXISTING_FATLOSS_PATCH = {
    'mushroom-tofu-chicken-roll-soup': {
      isFatLoss: true,
      nutrition: { kcal: 245, protein: 29, carbs: 11, fat: 8 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'spiced-cold-beef-shank': {
      isFatLoss: true,
      nutrition: { kcal: 260, protein: 38, carbs: 6, fat: 9 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'airfryer-crispy-chicken-breast': {
      isFatLoss: true,
      nutrition: { kcal: 255, protein: 36, carbs: 10, fat: 7 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'steamed-shiitake-chicken': {
      isFatLoss: true,
      nutrition: { kcal: 295, protein: 31, carbs: 9, fat: 13 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'poached-whole-shrimp': {
      isFatLoss: true,
      nutrition: { kcal: 195, protein: 34, carbs: 3, fat: 4 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'tomato-sour-fish-fillet': {
      isFatLoss: true,
      nutrition: { kcal: 265, protein: 32, carbs: 14, fat: 7 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'broccoli-shrimp': {
      isFatLoss: true,
      nutrition: { kcal: 230, protein: 30, carbs: 11, fat: 7 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'scrambled-egg-shrimp': {
      isFatLoss: true,
      nutrition: { kcal: 290, protein: 29, carbs: 6, fat: 16 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'celery-shrimp': {
      isFatLoss: true,
      nutrition: { kcal: 210, protein: 28, carbs: 8, fat: 6 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'steamed-fish': {
      isFatLoss: true,
      nutrition: { kcal: 250, protein: 37, carbs: 3, fat: 9 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese']
    },
    'tomato-tofu-enoki-pot': {
      isFatLoss: true,
      nutrition: { kcal: 225, protein: 17, carbs: 16, fat: 9 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'cucumber-woodear-egg': {
      isFatLoss: true,
      nutrition: { kcal: 220, protein: 15, carbs: 9, fat: 13 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'garlic-greens': {
      isFatLoss: true,
      nutrition: { kcal: 130, protein: 5, carbs: 10, fat: 8 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'steamed-egg': {
      isFatLoss: true,
      nutrition: { kcal: 185, protein: 15, carbs: 3, fat: 12 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'airfryer-sweet-potato': {
      isFatLoss: true,
      nutrition: { kcal: 215, protein: 3, carbs: 48, fat: 1 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'warm_chinese']
    },
    'smashed-cucumber': {
      isFatLoss: true,
      nutrition: { kcal: 115, protein: 3, carbs: 9, fat: 7 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'century-egg-tofu': {
      isFatLoss: true,
      nutrition: { kcal: 240, protein: 20, carbs: 7, fat: 14 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'cold-woodear-onion': {
      isFatLoss: true,
      nutrition: { kcal: 135, protein: 4, carbs: 14, fat: 7 },
      fatLossCats: ['low_cal', 'warm_chinese']
    },
    'winter-melon-ribs-soup': {
      isFatLoss: true,
      nutrition: { kcal: 285, protein: 24, carbs: 9, fat: 16 },
      fatLossCats: ['low_cal', 'warm_chinese']
    }
  };

  if (Array.isArray(window.DEFAULT_RECIPES)) {
    window.DEFAULT_RECIPES.forEach((r) => {
      if (!r.cuisine) {
        r.cuisine = r.id === 'japanese-gyudon-beef-roll' ? 'jp_kr' : 'chinese';
      }
      const patch = EXISTING_FATLOSS_PATCH[r.id];
      if (patch) {
        Object.assign(r, patch);
      }
    });
  }

  // 2. 新增 70 道全球料理（西式 / 韩日 / 东南亚）与减脂轻食特供菜谱
  const GLOBAL_AND_FATLOSS_RECIPES = [
    // ==================== 🍝 西式简餐与餐厅级料理 (22道) ====================
    {
      id: 'western-pan-seared-steak',
      name: '法式迷迭香香煎原切牛排（配芦笋口蘑）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 380, protein: 39, carbs: 8, fat: 21 },
      fatLossCats: ['high_protein', 'global_salad'],
      icon: '🥩',
      color: '#FFEFE5',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '进阶西餐',
      taste: '蒜香黑椒爆汁',
      desc: '高蛋白低碳西餐王牌！焦褐美拉德外壳锁住粉嫩肉汁，余油煎熟脆芦笋与口蘑。',
      ingredients: [
        { id: 'beef_steak', name: '原切牛排/牛仔骨', cutTip: '减脂推荐西冷（去肥边）或菲力，增香可选眼肉', amount: '1块（约200g）', role: 'main' },
        { id: 'asparagus', name: '芦笋', amount: '6根（去老根）', role: 'side' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', amount: '4朵（对半切）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '4瓣（不去皮拍裂）', role: 'aromatic' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', amount: '1支迷迭香（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '1小勺' },
        { name: '现磨黑胡椒', amount: '1小勺' },
        { name: '橄榄油', amount: '1勺' },
        { name: '黄油（减脂可免）', amount: '8g' }
      ],
      steps: [
        { text: '牛排提前回温20分钟，用厨房纸彻底吸干血水，双面撒海盐、黑胡椒和少许橄榄油抹匀。' },
        { text: '厚底平底锅大火烧至冒青烟，下牛排每面各煎75秒结出焦香脆壳，拍入大蒜和迷迭香（及小块黄油）淋油30秒。', timerSeconds: 150, timerLabel: '大火双面煎牛排' },
        { text: '夹出牛排在温盘上【静置醒肉5分钟】锁住肉汁（切开才不流血水！）。', timerSeconds: 300, timerLabel: '牛排静置锁汁' },
        { text: '利用锅中余油下芦笋和口蘑中火煎3分钟撒少许盐黑胡椒，切片摆盘即成！', timerSeconds: 180, timerLabel: '煎配菜芦笋口蘑' }
      ],
      tips: '煎完静置5分钟再切是西餐厅牛排粉嫩爆汁的核心秘诀！'
    },
    {
      id: 'western-bolognese-pasta',
      name: '意式经典番茄慢熬瘦牛肉酱意面',
      cuisine: 'western',
      icon: '🍝',
      color: '#FFEAE3',
      kitchenware: 'wok',
      time: '25分钟',
      difficulty: '新手必学',
      taste: '浓郁茄汁肉香',
      desc: '酸甜浓郁的手工番茄瘦牛肉酱挂满每一根弹牙意大利面，大人小孩都抗拒不了。',
      ingredients: [
        { id: 'pasta', name: '意大利面', amount: '120g（干意面）', role: 'main' },
        { id: 'beef_minced', name: '瘦牛肉末', altIds: ['pork_minced'], cutTip: '纯瘦牛肉末或牛猪混合肉末最正宗', amount: '150g', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '2个（去皮切碎丁）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切细碎丁）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '少许（切极细末增甜，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', amount: '少许碎（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '番茄酱/番茄膏', amount: '2.5勺' },
        { name: '橄榄油/食用油', amount: '1.5勺' },
        { name: '生抽', amount: '1勺（提鲜）' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '食盐', amount: '1.5小勺（1勺煮面+半勺调酱）' }
      ],
      steps: [
        { text: '汤锅水沸加1小勺盐，下意大利面按包装时间煮9分钟至弹牙无硬芯，留半碗煮面汤备用。', timerSeconds: 540, timerLabel: '盐水煮意面' },
        { text: '平底锅热油炒香蒜末、洋葱碎（和胡萝卜末），下瘦牛肉末大火炒散至微焦粒粒分明。' },
        { text: '倒入西红柿丁、番茄酱、生抽和留好的半碗煮面水，中小火熬煮6分钟成浓稠肉酱。', timerSeconds: 360, timerLabel: '慢熬番茄肉酱' },
        { text: '倒入沥干的意面、黑胡椒和半小勺盐翻拌裹满肉酱即可装盘！' }
      ],
      tips: '含淀粉的“煮面原汤”能让番茄肉酱乳化包裹在意面上，绝不水油分离！'
    },
    {
      id: 'western-creamy-bacon-mushroom-pasta',
      name: '意式奶香培根口蘑意面（牛奶轻负担版）',
      cuisine: 'western',
      icon: '🍝',
      color: '#FFF7E8',
      kitchenware: 'wok',
      time: '20分钟',
      difficulty: '新手友好',
      taste: '奶香浓郁咸鲜',
      desc: '不用买淡奶油！用纯牛奶加一片芝士就能熬出丝滑浓郁不腻口的白酱培根蘑菇意面。',
      ingredients: [
        { id: 'pasta', name: '意大利面', amount: '110g', role: 'main' },
        { id: 'cured_pork', name: '培根/腊肠/腊肉', altIds: ['sausage'], cutTip: '烟熏培根切宽片煎香最地道', amount: '3片', role: 'main' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', altIds: ['shiitake'], amount: '6朵（切片）', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', cutTip: '请用纯牛奶约200ml', amount: '1盒（200ml纯牛奶）', role: 'main' },
        { id: 'cheese', name: '芝士/奶酪', amount: '1片（浓缩白酱关键，可选）', role: 'optional' },
        { id: 'onion', name: '洋葱', amount: '1/4个（切丝）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切片）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '黑胡椒', amount: '1小勺' },
        { name: '食盐', amount: '1小勺' },
        { name: '橄榄油/黄油', amount: '1勺' }
      ],
      steps: [
        { text: '水开加盐煮意面8~9分钟至八九成熟捞出。', timerSeconds: 510, timerLabel: '煮意大利面' },
        { text: '平底锅少油煎香培根片和蒜片，下口蘑片与洋葱中火炒2分钟至口蘑变软出汁。', timerSeconds: 120, timerLabel: '煎香培根口蘑' },
        { text: '倒入200ml纯牛奶（和1片芝士），放入意面中小火煮2分钟收汁至奶酱浓稠挂面，撒黑胡椒和少许盐出锅！', timerSeconds: 120, timerLabel: '牛奶白酱收浓' }
      ],
      tips: '意面煮到八成熟就捞进牛奶里同煮2分钟，面条自带淀粉会自动把牛奶收成浓稠奶油酱！'
    },
    {
      id: 'western-garlic-olive-shrimp-pasta',
      name: '地中海蒜香橄榄油大虾意面 (Aglio e Olio)',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 410, protein: 29, carbs: 48, fat: 10 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🦐',
      color: '#FFF4E2',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '蒜香微辣清爽',
      desc: '风靡意大利的极简轻食意面！不加奶油不加厚酱，金黄蒜片橄榄油与弹牙大虾清爽绝配。',
      ingredients: [
        { id: 'pasta', name: '意大利面', amount: '90g', role: 'main' },
        { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '160g', role: 'main' },
        { id: 'broccoli', name: '西兰花', altIds: ['spinach', 'asparagus'], amount: '几小朵（或一把菠菜增纤）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '6瓣（切薄片）', role: 'aromatic' },
        { id: 'dried_chili', name: '干辣椒', amount: '2个（剪圈）', role: 'aromatic' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', amount: '少许欧芹碎（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '1.5勺' },
        { name: '海盐/食盐', amount: '1小勺' },
        { name: '黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '沸水加盐煮意面8分钟（最后1分钟可丢入西兰花同焯），留1勺煮面水捞出。', timerSeconds: 480, timerLabel: '煮意面' },
        { text: '冷锅下橄榄油和蒜片、干辣椒圈，小火慢煎2分钟熬出浓郁蒜香油，转中火下虾仁煎熟变红。', timerSeconds: 120, timerLabel: '慢熬蒜香油煎虾' },
        { text: '倒入意面和1勺煮面水大火快速摇锅乳化30秒，撒黑胡椒和欧芹装盘！' }
      ],
      tips: '意大利面本身属于低GI硬质小麦，搭配高蛋白虾仁和少许橄榄油是非常优质的运动后减脂餐！'
    },
    {
      id: 'western-black-pepper-beef-pasta',
      name: '西餐厅铁板风味黑椒洋葱牛柳意面',
      cuisine: 'western',
      icon: '🍝',
      color: '#FFEFE2',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '黑椒浓郁',
      desc: '中西合璧人气王！嫩滑牛里脊条配彩椒洋葱与浓香黑椒汁炒意面。',
      ingredients: [
        { id: 'pasta', name: '意大利面', amount: '120g', role: 'main' },
        { id: 'beef_tenderloin', name: '牛里脊/吊龙', altIds: ['beef_steak'], amount: '180g（切条）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝）', role: 'side' },
        { id: 'green_pepper', name: '青椒/彩椒', amount: '1个（切丝）', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' }
      ],
      seasonings: [
        { name: '黑胡椒碎', amount: '2小勺' },
        { name: '生抽', amount: '2勺' },
        { name: '蚝油', amount: '1.5勺' },
        { name: '老抽', amount: '半勺' },
        { name: '淀粉', amount: '半勺（腌牛肉）' }
      ],
      steps: [
        { text: '意面沸水加盐煮9分钟捞出拌少许油防粘；牛肉条加半勺生抽、淀粉封油腌5分钟。', timerSeconds: 540, timerLabel: '煮熟意面' },
        { text: '热锅滑熟牛柳25秒盛出；余油爆香蒜末、洋葱丝、彩椒丝。' },
        { text: '倒入意面、牛柳、生抽、老抽、蚝油和大量现磨黑胡椒大火翻炒45秒入味出锅！' }
      ],
      tips: '现磨粗粒黑胡椒在出锅前放，辛香扑鼻还原西餐厅铁板味！'
    },
    {
      id: 'western-pan-seared-salmon-asparagus',
      name: '北欧脆皮香煎三文鱼配柠檬芦笋',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 340, protein: 34, carbs: 6, fat: 19 },
      fatLossCats: ['high_protein', 'global_salad'],
      icon: '🐟',
      color: '#FFEAE2',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '鱼皮酥脆柠香',
      desc: '富含优质Omega-3健康油脂！不放一滴油靠三文鱼自身油脂煎出咔嚓脆皮，挤上柠檬汁绝了。',
      ingredients: [
        { id: 'salmon', name: '三文鱼', amount: '1块带皮三文鱼柳（约180g）', role: 'main' },
        { id: 'asparagus', name: '芦笋', altIds: ['broccoli', 'button_mushroom'], amount: '6~8根', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '半颗（切角挤汁）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '2瓣', role: 'aromatic' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '现磨黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '三文鱼吸干表面水分，四面均匀撒上海盐和现磨黑胡椒静置5分钟。' },
        { text: '不粘锅烧热（无需放油！），鱼皮朝下放入中小火慢煎3分钟至鱼皮金黄焦脆逼出鱼油。', timerSeconds: 180, timerLabel: '煎脆三文鱼皮' },
        { text: '翻面并将芦笋和拍扁的大蒜放入锅边鱼油中，各侧面再煎2分钟至中心嫩粉熟透，挤柠檬汁开吃！', timerSeconds: 120, timerLabel: '翻面同煎芦笋' }
      ],
      tips: '三文鱼千万别煎太久，侧面看到颜色由橙红变粉白达八成即可出锅，口感最润嫩！'
    },
    {
      id: 'western-airfryer-herb-salmon',
      name: '空气炸锅柠檬欧芹烤三文鱼南瓜拼盘',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 365, protein: 33, carbs: 22, fat: 16 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🐟',
      color: '#FFF2E4',
      kitchenware: 'air_fryer',
      time: '18分钟',
      difficulty: '零油烟减脂',
      taste: '清香粉糯',
      desc: '蛋白质+优质粗粮+膳食纤维一锅烤齐！下班回家零油烟搞定高颜值减脂晚餐。',
      ingredients: [
        { id: 'salmon', name: '三文鱼', altIds: ['cod_fish'], amount: '160g', role: 'main' },
        { id: 'pumpkin', name: '贝贝南瓜', altIds: ['sweet_potato', 'potato'], amount: '150g（带皮切薄角）', role: 'main' },
        { id: 'broccoli', name: '西兰花', altIds: ['asparagus'], amount: '100g（剪小朵）', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '2片', role: 'optional' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '半勺（拌蔬菜用）' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '贝贝南瓜切薄瓣拌少许盐和橄榄油，先入空气炸锅185℃烤8分钟至半熟。', timerSeconds: 480, timerLabel: '预烤贝贝南瓜' },
        { text: '放入抹好盐和黑胡椒的三文鱼（上铺柠檬片）以及西兰花朵，继续180℃合烤8分钟即可出锅！', timerSeconds: 480, timerLabel: '合烤三文鱼与时蔬' }
      ],
      tips: '南瓜比三文鱼难熟，先烤南瓜8分钟再放鱼和西兰花，出锅熟度刚刚好！'
    },
    {
      id: 'western-pan-seared-cod-lemon',
      name: '法式柠檬蒜香嫩煎真鳕鱼配菠菜',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 245, protein: 32, carbs: 6, fat: 9 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🐟',
      color: '#EAF7F5',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '鲜嫩低脂清香',
      desc: '不到250大卡的高端减脂晚餐！真鳕鱼几乎零脂肪高蛋白，蒜香嫩菠菜垫底清爽高级。',
      ingredients: [
        { id: 'cod_fish', name: '真鳕鱼/银鳕鱼', altIds: ['fish_fillet'], amount: '200g', role: 'main' },
        { id: 'spinach', name: '菠菜', amount: '150g（洗净）', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '半个', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '1勺' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '半小勺' }
      ],
      steps: [
        { text: '鳕鱼解冻后用厨房纸重压吸干水分（防煎散），双面撒海盐和黑胡椒。' },
        { text: '不粘锅1勺橄榄油中火煎鳕鱼，每面各煎2.5分钟至金黄熟透盛出。', timerSeconds: 300, timerLabel: '双面嫩煎鳕鱼' },
        { text: '锅底余油炒香蒜末，下菠菜炒30秒塌软垫在盘底，摆上鳕鱼挤入新鲜柠檬汁！' }
      ],
      tips: '鳕鱼含水量高，下锅前一定要彻底吸干水分且先别频繁翻动！'
    },
    {
      id: 'western-pan-seared-duck-breast',
      name: '法式脆皮香煎鸭胸配清爽生菜沙拉',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 330, protein: 31, carbs: 8, fat: 18 },
      fatLossCats: ['high_protein', 'global_salad'],
      icon: '🥩',
      color: '#FFEAE2',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '进阶西餐',
      taste: '皮酥肉嫩果香',
      desc: '冷锅下鸭胸逼出多余皮下油脂，鸭肉瘦嫩堪比菲力牛排，配酸甜沙拉高级感拉满。',
      ingredients: [
        { id: 'duck_breast', name: '鸭胸肉', amount: '1块（约200g，皮面划菱格花刀）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '1大把', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '少许切块（或小番茄）', role: 'optional' },
        { id: 'lemon', name: '柠檬', amount: '2片挤汁（或橙汁）', role: 'optional' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '香醋/黑醋', amount: '1勺（拌沙拉）' },
        { name: '蜂蜜（可选）', amount: '半小勺' }
      ],
      steps: [
        { text: '鸭胸皮面划菱形花刀（别划破肉），双面撒盐和黑胡椒；【冷锅不放油】鸭皮朝下小火慢煎6分钟逼出鸭油并倒掉！', timerSeconds: 360, timerLabel: '小火逼出鸭皮油脂' },
        { text: '翻面中小火再煎3分钟，取出静置5分钟醒肉后切薄片。', timerSeconds: 180, timerLabel: '翻面煎熟鸭胸' },
        { text: '生菜番茄拌入香醋、柠檬汁和少许黑胡椒，摆上脆皮鸭胸切片即可！' }
      ],
      tips: '冷锅小火慢煎鸭皮能把80%皮下脂肪逼出来倒掉，吃起来既酥脆又低脂！'
    },
    {
      id: 'western-gambas-al-ajillo',
      name: '西班牙橄榄油蒜香爆大虾 (Gambas)',
      cuisine: 'western',
      icon: '🦐',
      color: '#FFEDE0',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '浓郁蒜油鲜香',
      desc: '西班牙Tapas酒馆头牌！蒜香橄榄油滋滋包裹鲜虾与口蘑，用全麦吐司蘸锅底蒜油绝杀。',
      ingredients: [
        { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '220g（吸干水分）', role: 'main' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', amount: '5朵（切四瓣）', role: 'side' },
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '1~2片（烤脆蘸蒜油，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '8瓣（切厚蒜片）', role: 'aromatic' },
        { id: 'dried_chili', name: '干辣椒', amount: '2个', role: 'aromatic' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', amount: '少许欧芹碎（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '3勺' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '半小勺' }
      ],
      steps: [
        { text: '小煎锅倒入橄榄油、大量蒜片和干辣椒，小火慢熬2分钟至蒜片微黄冒泡。', timerSeconds: 120, timerLabel: '小火熬蒜油' },
        { text: '下口蘑块中火煎2分钟出香，放入擦干的虾仁、海盐和黑胡椒大火翻煎90秒变红蜷曲即关火！', timerSeconds: 90, timerLabel: '蒜油爆大虾' }
      ],
      tips: '烤脆的面包片蘸锅里融合了虾鲜和蘑菇汁的橄榄油，一口封神！'
    },
    {
      id: 'western-borscht-beef-soup',
      name: '海派/西式经典牛腩蔬菜罗宋汤',
      cuisine: 'western',
      icon: '🍲',
      color: '#FFE7E2',
      kitchenware: 'pot',
      time: '65分钟',
      difficulty: '进阶家常',
      taste: '酸甜浓醇暖身',
      desc: '牛腩搭配西红柿、土豆、胡萝卜、卷心菜与西芹一锅慢炖，酸甜浓郁营养拉满！',
      ingredients: [
        { id: 'beef_brisket', name: '牛腩', altIds: ['sausage'], amount: '350g（切小方块）', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '3个（去皮切块）', role: 'main' },
        { id: 'cabbage', name: '包菜/紫甘蓝', amount: '1/4颗（切块）', role: 'side' },
        { id: 'potato', name: '土豆', amount: '1个（切丁）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '半根（切丁）', role: 'optional' },
        { id: 'onion', name: '洋葱', amount: '半个（切丁）', role: 'optional' },
        { id: 'celery', name: '芹菜/西芹', amount: '1根（切丁，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '番茄酱', amount: '3勺' },
        { name: '黄油/食用油', amount: '1.5勺' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '食盐', amount: '1.5小勺' },
        { name: '白糖', amount: '半勺' }
      ],
      steps: [
        { text: '牛腩小丁冷水焯水3分钟洗净，加足量开水小火先炖40分钟至软烂。', timerSeconds: 2400, timerLabel: '炖煮牛腩汤底' },
        { text: '炒锅融化黄油炒香洋葱和西红柿加3勺番茄酱炒成红酱，连同土豆、胡萝卜丁倒入牛腩汤中煮12分钟。', timerSeconds: 720, timerLabel: '合煮番茄土豆' },
        { text: '放入包菜片（和西芹丁）再煮6分钟至软甜，加盐、糖、黑胡椒调味即成浓汤！', timerSeconds: 360, timerLabel: '煮软卷心菜' }
      ],
      tips: '罗宋汤隔夜复热后蔬菜与牛肉风味进一步融合，甚至比刚煮好更浓醇！'
    },
    {
      id: 'western-creamy-pumpkin-soup',
      name: '法式丝滑牛奶贝贝南瓜浓汤（免奶油低卡版）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 210, protein: 8, carbs: 32, fat: 5 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🎃',
      color: '#FFF4DC',
      kitchenware: 'pot',
      time: '20分钟',
      difficulty: '新手必学',
      taste: '奶香绵密清甜',
      desc: '西餐厅38元一碗的金黄南瓜浓汤，用贝贝南瓜和纯牛奶就能做出丝滑低卡版！',
      ingredients: [
        { id: 'pumpkin', name: '贝贝南瓜', amount: '250g（去籽切块）', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '200ml纯牛奶', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '1/4个（切碎炒甜，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '少许（一点点盐更衬甜味）' },
        { name: '黑胡椒', amount: '少许' }
      ],
      steps: [
        { text: '贝贝南瓜去皮切小块上锅蒸12分钟（或加少许水煮软）至叉子一压即成泥。', timerSeconds: 720, timerLabel: '蒸熟贝贝南瓜' },
        { text: '用勺子或料理机将熟南瓜与200ml热牛奶充分压拌成顺滑浓羹，小锅小火微沸1分钟，撒一撮盐和黑胡椒即可！' }
      ],
      tips: '贝贝南瓜粉糯自带板栗甜香，不加一粒糖也不加淡奶油就足够绵密丝滑！'
    },
    {
      id: 'western-creamy-mushroom-soup',
      name: '西式黑椒口蘑牛奶浓汤（低卡刷脂版）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 215, protein: 10, carbs: 18, fat: 9 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🍄',
      color: '#F6F2EC',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '菌香奶浓黑椒',
      desc: '用少许燕麦或淀粉代替黄油面粉炒糊，热量直降一半，菌香浓郁暖胃饱腹！',
      ingredients: [
        { id: 'button_mushroom', name: '口蘑/白蘑菇', amount: '8~10朵（切片）', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '220ml纯牛奶', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '1/4个（切细碎丁）', role: 'side' },
        { id: 'oats', name: '燕麦片', amount: '1勺（天然增稠代替面粉，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '2瓣（切末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '黑胡椒', amount: '1小勺' },
        { name: '食盐', amount: '半小勺' },
        { name: '橄榄油/黄油', amount: '半勺' }
      ],
      steps: [
        { text: '小锅半勺油炒香洋葱碎和蒜末，倒入切薄片的口蘑中火炒4分钟至变褐缩水出浓汁。', timerSeconds: 240, timerLabel: '炒出口蘑浓香' },
        { text: '倒入纯牛奶、半碗清水（和1勺燕麦片或半勺水淀粉），小火慢煮5分钟至微稠，加盐和现磨黑胡椒出锅！', timerSeconds: 300, timerLabel: '慢熬蘑菇奶汤' }
      ],
      tips: '口蘑一定要充分炒褐脱水浓缩风味，煮出来的蘑菇汤才像西餐厅一样香浓！'
    },
    {
      id: 'western-airfryer-rosemary-lamb',
      name: '法式迷迭香蒜香烤小羊排配薯角',
      cuisine: 'western',
      icon: '🍖',
      color: '#FFECE0',
      kitchenware: 'air_fryer',
      time: '30分钟',
      difficulty: '零油烟西餐',
      taste: '香草蒜香多汁',
      desc: '纪念日或周末西餐大菜！迷迭香与黑椒橄榄油腌制法式小羊排，空气炸锅零失败。',
      ingredients: [
        { id: 'lamb_chop', name: '羊排', amount: '400g（法式小羊排）', role: 'main' },
        { id: 'potato', name: '土豆', amount: '1个（带皮切薯角垫底）', role: 'side' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', amount: '2支迷迭香或百里香', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '5瓣（拍碎）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '1.5勺' },
        { name: '海盐/食盐', amount: '1小勺' },
        { name: '黑胡椒碎', amount: '1.5小勺' },
        { name: '生抽（可选）', amount: '半勺' }
      ],
      steps: [
        { text: '羊排擦干血水，加迷迭香叶、蒜瓣、橄榄油、海盐、黑胡椒抓匀腌制20分钟。', timerSeconds: 1200, timerLabel: '香草腌制羊排' },
        { text: '土豆切角拌少许油盐先入空气炸锅190℃烤8分钟铺底，摆上羊排继续195℃烤12分钟（中途翻面）即成！', timerSeconds: 720, timerLabel: '烤法式羊排薯角' }
      ],
      tips: '法式小羊排烤到内部略带粉嫩八分熟时肉汁最丰盈！'
    },
    {
      id: 'western-baked-sweet-potato-cheese',
      name: '空气炸锅拉丝芝士焗红薯',
      cuisine: 'western',
      icon: '🧀',
      color: '#FFF3DF',
      kitchenware: 'air_fryer',
      time: '35分钟',
      difficulty: '新手必学',
      taste: '奶香拉丝香甜',
      desc: '甜品级下午茶或主食！香甜红薯泥拌入牛奶，表面铺满焦香拉丝马苏里拉芝士。',
      ingredients: [
        { id: 'sweet_potato', name: '红薯/紫薯', altIds: ['pumpkin'], amount: '2个中等红薯', role: 'main' },
        { id: 'cheese', name: '芝士/奶酪', amount: '60g马苏里拉芝士碎（或2片芝士）', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '3勺纯牛奶', role: 'optional' },
        { id: 'corn', name: '甜玉米', amount: '少许玉米粒（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖/蜂蜜（红薯够甜可免）', amount: '少许' }
      ],
      steps: [
        { text: '红薯洗净入空气炸锅200℃先烤25分钟至熟软（或蒸熟）。', timerSeconds: 1500, timerLabel: '烤熟红薯' },
        { text: '对半剖开挖出果肉（留红薯皮做小船），拌入3勺牛奶压成细腻薯泥填回皮中，铺满芝士碎。' },
        { text: '放回空气炸锅185℃焗烤6分钟至表面芝士融化起焦斑拉丝！', timerSeconds: 360, timerLabel: '芝士焗烤上色' }
      ],
      tips: '红薯泥拌一点牛奶，烤完像冰淇淋一样绵润不噎人！'
    },
    {
      id: 'western-shakshuka-tomato-eggs',
      name: '地中海北非蛋 Shakshuka（浓茄汁彩椒水波蛋）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 265, protein: 16, carbs: 16, fat: 14 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🍳',
      color: '#FFE9E2',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '异域茄香流心',
      desc: '风靡欧美的超人气Brunch减脂餐！在滚烫香料番茄彩椒酱里焖出流心蛋，颜值满分。',
      ingredients: [
        { id: 'tomato', name: '西红柿', amount: '2~3个（切小丁）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2~3个', role: 'main' },
        { id: 'green_pepper', name: '青椒/彩椒', amount: '半个（切丁）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '半个（切丁）', role: 'side' },
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '1片（蘸流心茄汁，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '少许点缀（或欧芹）', role: 'optional' }
      ],
      seasonings: [
        { name: '孜然粉', amount: '半小勺（北非风味灵魂！）' },
        { name: '辣椒面/甜椒粉', amount: '半小勺' },
        { name: '橄榄油', amount: '1勺' },
        { name: '食盐', amount: '1小勺' },
        { name: '黑胡椒', amount: '少许' }
      ],
      steps: [
        { text: '平底锅1勺橄榄油炒香洋葱丁、彩椒丁和蒜末，倒入西红柿丁、盐、半小勺孜然粉和辣椒面熬煮4分钟成浓稠红酱。', timerSeconds: 240, timerLabel: '熬浓北非番茄底' },
        { text: '用勺子在番茄酱里挖2~3个小坑，分别打入整颗鸡蛋。' },
        { text: '盖上锅盖转小火焖4分钟至蛋白凝固、蛋黄呈溏心半熟状态，撒黑胡椒和香菜整锅端上桌！', timerSeconds: 240, timerLabel: '小火焖流心北非蛋' }
      ],
      tips: '那半小勺孜然粉能瞬间让普通的番茄鸡蛋变身浓郁异域地中海Brunch！'
    },
    {
      id: 'western-mushroom-spinach-omelette',
      name: '法式口蘑菠菜芝士嫩滑欧姆蛋卷',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 285, protein: 21, carbs: 5, fat: 19 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🥚',
      color: '#FFF8DF',
      kitchenware: 'wok',
      time: '10分钟',
      difficulty: '新手友好',
      taste: '松软奶香低碳',
      desc: '生酮与减脂早餐宠儿！松软金黄的鸡蛋饼包裹着黑椒口蘑与嫩菠菜，低碳高饱腹。',
      ingredients: [
        { id: 'egg', name: '鸡蛋', amount: '3个', role: 'main' },
        { id: 'spinach', name: '菠菜', amount: '1小把', role: 'side' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', amount: '3朵（切片）', role: 'side' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '2勺牛奶（打入蛋液更松软，可选）', role: 'optional' },
        { id: 'cheese', name: '芝士/奶酪', amount: '半片（夹心，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '半小勺' },
        { name: '橄榄油', amount: '1勺' }
      ],
      steps: [
        { text: '不粘锅半勺油先把口蘑片和菠菜炒软杀水盛出；鸡蛋加盐（及2勺牛奶）打匀。' },
        { text: '小火润油倒入蛋液摊成半凝固嫩蛋饼，在一侧铺上菠菜口蘑（和芝士），将另一半蛋皮对折合拢煎30秒即可装盘！' }
      ],
      tips: '菠菜和口蘑一定要先单独炒出水分再包进蛋卷，欧姆蛋才干爽滑嫩！'
    },
    {
      id: 'western-roast-chicken-veggies',
      name: '空气炸锅地中海烤去皮鸡腿彩椒时蔬盘',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 355, protein: 36, carbs: 24, fat: 12 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🍗',
      color: '#FFF1E2',
      kitchenware: 'air_fryer',
      time: '25分钟',
      difficulty: '零油烟减脂',
      taste: '焦香彩虹时蔬',
      desc: '撕去鸡皮的鸡腿肉热量几乎等同鸡胸却嫩滑十倍！搭配南瓜彩椒西兰花一盘搞定营养正餐。',
      ingredients: [
        { id: 'chicken_leg', name: '琵琶大鸡腿', altIds: ['chicken_breast', 'chicken_drumette'], cutTip: '减脂期将外层鸡皮撕掉切块，脂肪立减60%且依然多汁', amount: '2个（去皮去骨切块）', role: 'main' },
        { id: 'broccoli', name: '西兰花', amount: '100g', role: 'side' },
        { id: 'green_pepper', name: '青椒/彩椒', amount: '1个（切块）', role: 'side' },
        { id: 'pumpkin', name: '贝贝南瓜', altIds: ['potato', 'sweet_potato'], amount: '120g（切块作主食）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '4瓣', role: 'aromatic' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '1勺' },
        { name: '生抽', amount: '1.5勺' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '海盐/食盐', amount: '半小勺' }
      ],
      steps: [
        { text: '去皮鸡腿块与南瓜块、蒜瓣拌入生抽、盐、黑胡椒和橄榄油腌10分钟，先入空气炸锅190℃烤12分钟。', timerSeconds: 720, timerLabel: '烤鸡腿与南瓜' },
        { text: '拉出加入西兰花和彩椒块翻匀，再烤6分钟至时蔬微焦飘香即可！', timerSeconds: 360, timerLabel: '合烤西兰花彩椒' }
      ],
      tips: '去皮鸡腿肉每100g仅约130大卡，是吃腻干柴鸡胸肉时的最佳减脂救星！'
    },
    {
      id: 'western-pan-garlic-button-mushrooms',
      name: '西式鲜掉眉毛黑椒煎口蘑爆汁盅',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 145, protein: 8, carbs: 9, fat: 8 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🍄',
      color: '#F5EFE8',
      kitchenware: 'wok',
      time: '10分钟',
      difficulty: '有手就会',
      taste: '原汁鲜甜爆汁',
      desc: '不加一滴水！口蘑倒扣在平底锅里自己渗出一整窝堪比鸡汤的纯正鲜汁！',
      ingredients: [
        { id: 'button_mushroom', name: '口蘑/白蘑菇', amount: '10~12朵（掰掉菌柄形成小碗）', role: 'main' },
        { id: 'garlic', name: '大蒜', amount: '2瓣（切碎粒）', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '少许葱花或欧芹', role: 'optional' }
      ],
      seasonings: [
        { name: '橄榄油/黄油', amount: '1勺' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '半小勺' }
      ],
      steps: [
        { text: '口蘑洗净旋转掰下蘑菇腿（切碎备用），平底锅刷1勺油，先将蘑菇盖【菌盖朝下、开口朝下】煎2分钟上色。', timerSeconds: 120, timerLabel: '煎香蘑菇盖' },
        { text: '将口蘑翻过来【开口朝上成小碗状】，每个小碗里撒一点盐，转中小火静煎4分钟，蘑菇碗里会渐渐蓄满清亮鲜汤！', timerSeconds: 240, timerLabel: '慢煎蓄满蘑菇鲜汁' },
        { text: '锅边空隙炒熟蒜粒和蘑菇腿碎，撒黑胡椒和葱花，小心夹起先喝汤再吃菇！' }
      ],
      tips: '开口朝上撒一丁点盐，渗透压会让鲜甜的蘑菇原汁源源不断涌满小蘑菇碗！'
    },
    {
      id: 'western-beef-patty-burger-bowl',
      name: '美式健身解构汉堡碗（瘦牛肉饼+生菜烤薯角）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 390, protein: 35, carbs: 28, fat: 14 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🍔',
      color: '#FFF2E5',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '美式肉香清爽',
      desc: '去掉高热量精制汉堡胚和蛋黄酱！纯瘦牛肉饼配脆生菜、番茄与烤土豆，满足感爆棚的刷脂餐。',
      ingredients: [
        { id: 'beef_minced', name: '瘦牛肉末', amount: '160g', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '2大片（撕碎垫底）', role: 'main' },
        { id: 'potato', name: '土豆', altIds: ['sweet_potato'], amount: '1个小土豆（切丁煎烤作碳水）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '半个（切块）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '1/4个（一半拌肉饼一半切碎）', role: 'optional' },
        { id: 'cheese', name: '芝士/奶酪', amount: '半片低脂芝士（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '黑胡椒', amount: '1小勺' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '番茄酱（低糖）', amount: '1勺' },
        { name: '橄榄油', amount: '1勺' }
      ],
      steps: [
      { text: '瘦牛肉末加洋葱碎、盐、黑胡椒顺时针摔打上劲压成厚圆牛肉饼。' },
        { text: '平底锅1勺油先把小土豆丁煎6分钟至外焦里软盛出；同锅下牛肉饼每面中火煎2.5分钟至焦香熟透。', timerSeconds: 300, timerLabel: '双面香煎牛肉饼' },
        { text: '大碗底铺满脆生菜和西红柿，摆上烤土豆丁和切开的爆汁牛肉饼，挤1勺番茄酱开吃！' }
      ],
      tips: '吃腻了水煮减脂餐时做这一碗，像在吃手工美式汉堡却只有不到400大卡！'
    },
    {
      id: 'western-tuna-shrimp-pasta-salad',
      name: '意式彩虹虾仁甜玉米冷意面轻食碗',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 350, protein: 27, carbs: 42, fat: 8 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🥗',
      color: '#EDF9F0',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '酸爽Q弹缤纷',
      desc: '很适合提前做好带去办公室的便当轻食！冷却后的意面抗性淀粉增加，更利于控糖减脂。',
      ingredients: [
        { id: 'pasta', name: '意大利面', amount: '80g（螺旋意面或直面）', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '140g', role: 'main' },
        { id: 'corn', name: '甜玉米', altIds: ['edamame'], amount: '1小把熟玉米粒', role: 'side' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切丁）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '半个（或6颗圣女果对切）', role: 'optional' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '1把', role: 'optional' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '半勺' },
        { name: '香醋/黑醋/柠檬汁', amount: '1.5勺' },
        { name: '生抽', amount: '1勺' },
        { name: '黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '意面煮9分钟（最后1分钟下虾仁和玉米粒同煮熟），捞出过凉白开沥干。', timerSeconds: 540, timerLabel: '煮意面与虾仁' },
        { text: '拌入黄瓜丁、番茄、生菜，淋上橄榄油+香醋+生抽+黑胡椒调成的油醋汁摇匀即可！' }
      ],
      tips: '意面煮熟放凉后会产生更多“抗性淀粉”，饱腹感持久且升糖更慢！'
    },
    {
      id: 'western-french-toast-milk',
      name: '香煎牛奶鸡蛋全麦法式西多士',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 295, protein: 17, carbs: 34, fat: 9 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🍞',
      color: '#FFF6E0',
      kitchenware: 'wok',
      time: '8分钟',
      difficulty: '新手必学',
      taste: '奶香软嫩如布丁',
      desc: '把干硬粗糙的全麦吐司浸泡在牛奶蛋液里小火慢煎，秒变外焦里嫩如布丁的元气减脂早餐！',
      ingredients: [
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '2片', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1~2个', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '60ml纯牛奶', role: 'main' }
      ],
      seasonings: [
        { name: '橄榄油/黄油', amount: '半小勺润锅' },
        { name: '蜂蜜/零卡糖（可选）', amount: '少许' }
      ],
      steps: [
        { text: '鸡蛋与牛奶充分搅匀倒入平盘，放入全麦吐司正反面浸泡吸饱奶蛋液。' },
        { text: '不粘锅刷薄油，小火每面煎90秒至表面呈金黄焦香虎皮纹即可出锅！', timerSeconds: 180, timerLabel: '小火双面煎吐司' }
      ],
      tips: '觉得全麦面包干硬难咽的朋友一定要试这个做法，软嫩得像蛋挞芯！'
    },

    // ==================== 🇯🇵 韩日料理精选 (18道) ====================
    {
      id: 'jp-sukiyaki-beef-pot',
      name: '日式关东寿喜烧肥牛豆腐娃娃菜锅',
      cuisine: 'jp_kr',
      icon: '🍲',
      color: '#FFF1E4',
      kitchenware: 'pot',
      time: '20分钟',
      difficulty: '新手友好',
      taste: '甜鲜和风暖锅',
      desc: '冬日幸福感天花板！肥牛卷、煎豆腐、香菇、金针菇与白菜在日式甜酱油高汤里咕嘟飘香。',
      ingredients: [
        { id: 'beef_roll', name: '肥牛卷', amount: '300g', role: 'main' },
        { id: 'napa_cabbage', name: '白菜/娃娃菜', amount: '半颗（切段）', role: 'main' },
        { id: 'tofu', name: '豆腐', amount: '1块（老豆腐略煎更佳）', role: 'side' },
        { id: 'shiitake', name: '香菇', altIds: ['enoki', 'king_oyster'], amount: '4朵（表面划十字花刀）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝垫底）', role: 'optional' },
        { id: 'udon', name: '日式乌冬面', altIds: ['vermicelli'], amount: '1包（吸汤可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根大葱斜切片', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽（日式酱油）', amount: '4勺' },
        { name: '料酒/味淋', amount: '3勺' },
        { name: '白糖', amount: '1.5勺' },
        { name: '清水', amount: '1.5碗' }
      ],
      steps: [
        { text: '自调免买寿喜烧汁：4勺生抽 + 3勺料酒 + 1.5勺白糖 + 1.5碗水搅匀。' },
        { text: '浅汤锅少油先煎香洋葱丝和大葱片（可先煎两片肥牛激出牛油香盛出）。' },
        { text: '整齐码入娃娃菜、豆腐、香菇和肥牛卷，淋入寿喜烧汁中火煮8分钟至蔬菜软甜入味即可开涮！', timerSeconds: 480, timerLabel: '寿喜锅咕嘟入味' }
      ],
      tips: '娃娃菜和洋葱受热会出大量甜汁，寿喜烧底汁不用加太多水才浓郁地道！'
    },
    {
      id: 'jp-teriyaki-chicken-leg-rice',
      name: '日式居酒屋照烧脆皮鸡腿排盖饭',
      cuisine: 'jp_kr',
      icon: '🍗',
      color: '#FFECDF',
      kitchenware: 'wok',
      time: '20分钟',
      difficulty: '新手必学',
      taste: '甜咸照烧爆汁',
      desc: '鸡腿去骨煎出金黄脆皮，裹满亮晶晶的琥珀照烧酱切片铺在热米饭上，完胜日式简餐店！',
      ingredients: [
        { id: 'chicken_leg', name: '琵琶大鸡腿', amount: '2只（用剪刀剪开去骨成整块鸡腿排）', role: 'main' },
        { id: 'rice', name: '米饭', altIds: ['quinoa_brown_rice'], amount: '1~2碗', role: 'main' },
        { id: 'broccoli', name: '西兰花', amount: '几朵（焯水摆盘，可选）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' },
        { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '料酒/味淋', amount: '2勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '蜂蜜/白糖', amount: '1.5勺' },
        { name: '黑胡椒', amount: '少许' }
      ],
      steps: [
        { text: '鸡腿顺骨剪开剔除骨头，用刀背拍平并扎几个小孔防回缩，抹少许盐和黑胡椒。' },
        { text: '调万能照烧汁：2.5勺生抽 + 2勺料酒 + 1勺蚝油 + 1.5勺蜂蜜/糖 + 半碗清水搅匀。' },
        { text: '平底锅【不放油】鸡皮朝下中小火压煎5分钟逼出鸡油至表皮金黄酥脆，翻面再煎2分钟，倒掉多余鸡油。', timerSeconds: 300, timerLabel: '无油煎脆鸡腿皮' },
        { text: '倒入照烧汁和姜片，盖盖焖4分钟后大火收浓汤汁，切条铺在米饭上淋汁撒白芝麻！', timerSeconds: 240, timerLabel: '照烧汁焖煮收浓' }
      ],
      tips: '煎出鸡油后用厨房纸吸掉多余油脂再倒照烧汁，酱汁才能亮泽包裹鸡排而不油腻！'
    },
    {
      id: 'jp-oyakodon-chicken-egg',
      name: '日式治愈系亲子丼（洋葱滑蛋去皮鸡腿饭）',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 420, protein: 35, carbs: 46, fat: 10 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🥚',
      color: '#FFF7E0',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '鲜甜滑嫩',
      desc: '几乎不用一滴食用油的高蛋白日式盖饭！嫩鸡肉与半熟滑蛋在清甜洋葱汁里交融。',
      ingredients: [
        { id: 'chicken_leg', name: '琵琶大鸡腿', altIds: ['chicken_breast'], cutTip: '去皮鸡腿肉或鸡胸肉切一口大薄块', amount: '180g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个（轻轻挑破搅3下即可，保留蛋白蛋黄层次）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切细丝）', role: 'main' },
        { id: 'rice', name: '米饭', altIds: ['quinoa_brown_rice'], amount: '1小碗（减脂推荐杂粮饭）', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '料酒/味淋', amount: '1.5勺' },
        { name: '白糖', amount: '半勺' },
        { name: '清水', amount: '大半碗' }
      ],
      steps: [
        { text: '小平底锅直接倒入大半碗清水、生抽、料酒、白糖和洋葱丝煮沸2分钟至洋葱变软。', timerSeconds: 120, timerLabel: '无油煮软甜洋葱' },
        { text: '均匀放入鸡肉块中小火煮3分钟至全熟。', timerSeconds: 180, timerLabel: '滑煮嫩鸡肉' },
        { text: '先淋入2/3蛋液盖盖焖30秒定型，再淋入剩余1/3蛋液和葱花立刻关火余温焖20秒，滑入米饭碗中！' }
      ],
      tips: '蛋液分两次淋且不要过度搅打，就能做出日料店半凝流心的绝美亲子丼！'
    },
    {
      id: 'jp-ginger-pork-yaki',
      name: '日式深夜食堂姜汁烧梅花猪肉',
      cuisine: 'jp_kr',
      icon: '🥩',
      color: '#FFF0E4',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '姜香微甜下饭',
      desc: '日本家庭出镜率第一的猪肉料理！磨碎的姜泥搭配甜咸酱汁裹住薄切梅花肉，配包菜丝绝了。',
      ingredients: [
        { id: 'pork_collar', name: '梅花/前腿肉', altIds: ['pork_roll', 'pork_lean'], amount: '250g（切薄大片）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝）', role: 'side' },
        { id: 'cabbage', name: '包菜/紫甘蓝', amount: '少许（切极细生包菜丝垫盘解腻，可选）', role: 'optional' },
        { id: 'ginger', name: '生姜', amount: '1块（磨成细姜泥是灵魂！）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '料酒/味淋', amount: '2勺' },
        { name: '白糖/蜂蜜', amount: '1勺' },
        { name: '淀粉', amount: '薄薄拍一层在肉片上锁汁' }
      ],
      steps: [
        { text: '梅花肉薄片表面拍极薄一层干淀粉；姜泥与生抽、料酒、白糖调成姜汁碗。' },
        { text: '平底锅少油中大火把肉片两面煎变色，下洋葱丝同炒1分钟变软。', timerSeconds: 60, timerLabel: '煎香梅花肉片' },
        { text: '淋入调好的姜汁大火收汁40秒至酱汁浓亮挂满肉片即可出锅！' }
      ],
      tips: '肉片表面拍薄粉能让姜汁瞬间挂在肉片上且口感格外滑嫩！'
    },
    {
      id: 'jp-nikujaga-potato-beef',
      name: '日式和风土豆胡萝卜炖肥牛（肉じゃが）',
      cuisine: 'jp_kr',
      icon: '🥔',
      color: '#FFF4E2',
      kitchenware: 'pot',
      time: '25分钟',
      difficulty: '新手必学',
      taste: '清甜松软入味',
      desc: '日剧里妈妈的味道！不用慢炖1小时，用肥牛卷搭配土豆洋葱胡萝卜20分钟就绵软入味。',
      ingredients: [
        { id: 'beef_roll', name: '肥牛卷', altIds: ['pork_roll'], amount: '250g', role: 'main' },
        { id: 'potato', name: '土豆', amount: '2个（切滚刀块倒圆边角防碎）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '1个（切宽瓣）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '半根（切块）', role: 'side' },
        { id: 'edamame', name: '毛豆仁/青豆', amount: '少许点缀翠绿（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '3勺' },
        { name: '料酒/味淋', amount: '2勺' },
        { name: '白糖', amount: '1.5勺' }
      ],
      steps: [
        { text: '锅少油先炒香洋葱瓣、土豆块和胡萝卜块2分钟。' },
        { text: '冲入刚没过蔬菜一半的清水，加生抽、料酒、白糖，上面铺上肥牛卷盖盖中小火焖15分钟至土豆粉糯收汁！', timerSeconds: 900, timerLabel: '和风焖土豆牛肉' }
      ],
      tips: '水量只需到食材高度的2/3，利用洋葱水汽半蒸半炖土豆最粉糯入味！'
    },
    {
      id: 'jp-miso-tofu-mushroom-soup',
      name: '日式暖胃鲜菌嫩豆腐滑蛋清汤',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 155, protein: 13, carbs: 8, fat: 8 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🍲',
      color: '#F7F5EE',
      kitchenware: 'pot',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '清鲜低卡暖腹',
      desc: '仅150大卡的晚间轻断食热汤！豆腐滑嫩、双菇鲜美，喝完胃里超熨帖。',
      ingredients: [
        { id: 'tofu', name: '豆腐', amount: '半盒嫩豆腐（切小丁）', role: 'main' },
        { id: 'shiitake', name: '香菇', altIds: ['button_mushroom', 'enoki'], amount: '4朵（切薄片）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（打散淋蛋花）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '味增酱（或1勺生抽+少许黄豆酱）', amount: '1勺' },
        { name: '香油', amount: '几滴' }
      ],
      steps: [
        { text: '小锅2碗水烧开，下香菇片和嫩豆腐丁中火煮4分钟出菌鲜味。', timerSeconds: 240, timerLabel: '煮菌菇豆腐' },
        { text: '转小火化开1勺味增酱（或生抽），淋入蛋花关火撒葱花即可！' }
      ],
      tips: '如果用味增酱一定要关火前再化开，久沸会让豆香挥发发酸。'
    },
    {
      id: 'jp-curry-beef-udon',
      name: '日式浓香咖喱肥牛乌冬面',
      cuisine: 'jp_kr',
      icon: '🍜',
      color: '#FFF3DC',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '咖喱浓滑弹牙',
      desc: '粗圆滑溜的乌冬面裹满金黄浓稠咖喱汤与肥牛卷，15分钟快手一人食王者！',
      ingredients: [
        { id: 'udon', name: '日式乌冬面', altIds: ['noodles'], amount: '1~2袋熟乌冬面', role: 'main' },
        { id: 'beef_roll', name: '肥牛卷', amount: '180g', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '少许切薄片（可选）', role: 'optional' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '3勺牛奶（让咖喱更柔和奶香，可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '日式咖喱块', amount: '1~2小块' },
        { name: '生抽', amount: '1勺' }
      ],
      steps: [
        { text: '小锅少油炒软洋葱丝（和胡萝卜薄片），冲入1.5碗开水煮2分钟，关小火放入咖喱块搅拌融化。' },
        { text: '放入乌冬面煮2分钟散开，再下肥牛卷（及3勺牛奶）烫煮30秒变色，撒葱花开吃！', timerSeconds: 120, timerLabel: '咖喱煮乌冬面' }
      ],
      tips: '咖喱汤底最后加2~3勺纯牛奶，口感立刻像日料店一样丝滑醇厚！'
    },
    {
      id: 'jp-yaki-udon-pork-cabbage',
      name: '日式街头酱香五花肉包菜炒乌冬',
      cuisine: 'jp_kr',
      icon: '🍜',
      color: '#FFF1E4',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '锅气酱香Q弹',
      desc: '乌冬面炒着吃更上头！五花肉卷与脆甜包菜大火爆炒，面条Q弹入味。',
      ingredients: [
        { id: 'udon', name: '日式乌冬面', amount: '2袋', role: 'main' },
        { id: 'pork_roll', name: '五花肉卷', altIds: ['pork_belly', 'beef_roll', 'sausage'], amount: '150g', role: 'main' },
        { id: 'cabbage', name: '包菜/紫甘蓝', amount: '1/4颗（切粗丝）', role: 'main' },
        { id: 'carrot', name: '胡萝卜', amount: '少许切丝（可选）', role: 'optional' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '老抽', amount: '半勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '黑胡椒', amount: '少许' }
      ],
      steps: [
        { text: '乌冬面用沸水烫30秒自然散开后沥干（千万别用铲子硬戳冷乌冬防断！）。' },
        { text: '锅中煎香五花肉卷出油，下洋葱、包菜丝大火炒1分钟至半软。', timerSeconds: 60, timerLabel: '爆炒包菜肉卷' },
        { text: '倒入乌冬面、生抽、老抽、蚝油用筷子大火快速翻抖1分钟挂汁出锅！' }
      ],
      tips: '袋装乌冬面直接下锅炒容易断碎，热水泡散30秒再炒根根完整Q弹！'
    },
    {
      id: 'jp-cold-soba-shrimp-cucumber',
      name: '和风低GI大虾黄瓜鸡丝冷拌荞麦面',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 315, protein: 28, carbs: 39, fat: 5 },
      fatLossCats: ['high_protein', 'low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🍜',
      color: '#EAF8EF',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '清爽低脂控糖',
      desc: '减脂期想吃面首选低GI荞麦面！搭配鲜虾仁与清脆黄瓜丝，仅315大卡饱腹又清爽。',
      ingredients: [
        { id: 'soba_noodles', name: '荞麦面', amount: '70g（干荞麦面）', role: 'main' },
        { id: 'shrimp', name: '虾仁', altIds: ['chicken_breast', 'egg'], amount: '140g', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切细丝）', role: 'side' },
        { id: 'sesame', name: '白芝麻', amount: '1小勺（或海苔碎）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '2瓣（切末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '香醋/陈醋', amount: '1.5勺' },
        { name: '香油', amount: '半小勺' },
        { name: '凉白开', amount: '2勺（调和日式冷面汁）' }
      ],
      steps: [
        { text: '水开下荞麦面煮4~5分钟（最后1分钟下虾仁同焯熟），捞出立即过两遍冰凉白开让面条爽滑劲道！', timerSeconds: 270, timerLabel: '煮荞麦面与虾仁' },
        { text: '沥干荞麦面摆上黄瓜丝和熟虾仁，浇入生抽+醋+蒜末+香油+2勺凉白开调成的低卡冷面汁，撒白芝麻拌匀！' }
      ],
      tips: '荞麦面煮好必须过凉白开洗去表面黏糊淀粉，吃起来才清爽筋道不粘坨！'
    },
    {
      id: 'jp-salmon-ochazuke-quinoa',
      name: '和风嫩煎三文鱼毛豆杂粮能量饭',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 395, protein: 34, carbs: 35, fat: 13 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🐟',
      color: '#FFF2EA',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '海苔鲜香均衡',
      desc: '把香煎三文鱼按成大块鱼肉碎拌入藜麦糙米饭与翠绿毛豆仁，每一口都充满幸福感！',
      ingredients: [
        { id: 'salmon', name: '三文鱼', amount: '150g', role: 'main' },
        { id: 'quinoa_brown_rice', name: '藜麦/糙米杂粮饭', altIds: ['rice'], amount: '1小碗（约130g熟饭）', role: 'main' },
        { id: 'edamame', name: '毛豆仁/青豆', altIds: ['cucumber', 'broccoli'], amount: '1小把（焯熟）', role: 'side' },
        { id: 'sesame', name: '白芝麻', amount: '1勺（加海苔碎更香）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽（低盐酱油）', amount: '1勺' },
        { name: '海盐/黑胡椒', amount: '少许' }
      ],
      steps: [
        { text: '三文鱼撒少许盐黑胡椒，不粘锅无油双面煎5分钟至全熟，用铲子轻轻压成大块松散鱼肉块；毛豆仁沸水煮3分钟捞出。', timerSeconds: 300, timerLabel: '无油煎熟三文鱼' },
        { text: '温热的杂粮饭上铺满三文鱼块、毛豆仁、葱花、白芝麻（及海苔碎），淋1勺低盐酱油拌匀开吃！' }
      ],
      tips: '三文鱼压成大块拌进糙米饭里，完全消除杂粮饭的粗糙感，香到停不下来！'
    },
    {
      id: 'kr-kimchi-beef-tofu-stew',
      name: '韩式滚烫泡菜肥牛嫩豆腐汤',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 315, protein: 29, carbs: 14, fat: 15 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🍲',
      color: '#FFE8E2',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '酸辣滚烫开胃',
      desc: '韩剧同款暖锅！泡菜自带发酵益生菌与酸辣浓味，几乎不用额外油脂就能煮出超浓红汤。',
      ingredients: [
        { id: 'kimchi', name: '韩式泡菜', amount: '150g（连同泡菜汁）', role: 'main' },
        { id: 'tofu', name: '豆腐', amount: '1盒嫩豆腐（用勺子挖大块）', role: 'main' },
        { id: 'beef_roll', name: '肥牛卷', altIds: ['pork_roll', 'shrimp'], amount: '180g', role: 'main' },
        { id: 'enoki', name: '金针菇', altIds: ['zucchini'], amount: '1小把（可选）', role: 'optional' },
        { id: 'egg', name: '鸡蛋', amount: '1个（最后打在汤面焖溏心，可选）', role: 'optional' },
        { id: 'onion', name: '洋葱', amount: '1/4个（切丝）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '韩式辣酱（无辣酱可用半勺辣椒面）', amount: '1勺' },
        { name: '生抽', amount: '1勺' },
        { name: '香油', amount: '半小勺' }
      ],
      steps: [
        { text: '小砂锅半小勺香油把韩式泡菜和洋葱丝煸炒2分钟激出酸香，冲入2碗开水和1勺韩式辣酱、1勺生抽煮沸。', timerSeconds: 120, timerLabel: '煸香韩式泡菜' },
        { text: '放入嫩豆腐（和金针菇）中火煮5分钟入味。', timerSeconds: 300, timerLabel: '煮嫩豆腐入味' },
        { text: '铺入肥牛卷（可打1颗鸡蛋）烫煮45秒变色，撒葱花连锅上桌！' }
      ],
      tips: '泡菜先下锅干炒2分钟再加水，汤底浓醇度立刻提升一个档次！'
    },
    {
      id: 'kr-army-stew-sausage-ramen',
      name: '韩式芝士年糕午餐肉肥牛部队锅',
      cuisine: 'jp_kr',
      icon: '🧀',
      color: '#FFECE2',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '有手就会',
      taste: '芝士甜辣过瘾',
      desc: '聚会气氛组担当！泡菜、年糕、午餐肉、肥牛与拉丝芝士一锅咕嘟冒泡，快乐拉满。',
      ingredients: [
        { id: 'kimchi', name: '韩式泡菜', amount: '150g', role: 'main' },
        { id: 'sausage', name: '火腿肠/午餐肉', amount: '150g（切厚片）', role: 'main' },
        { id: 'rice_cake', name: '韩式年糕', altIds: ['noodles', 'udon'], amount: '150g', role: 'side' },
        { id: 'tofu', name: '豆腐', amount: '半盒（切片）', role: 'optional' },
        { id: 'enoki', name: '金针菇', altIds: ['shiitake'], amount: '1把（可选）', role: 'optional' },
        { id: 'beef_roll', name: '肥牛卷', amount: '120g（可选）', role: 'optional' },
        { id: 'cheese', name: '芝士/奶酪', amount: '1~2片芝士片（铺顶融化）', role: 'optional' }
      ],
      seasonings: [
        { name: '韩式辣酱', amount: '2勺' },
        { name: '生抽', amount: '1.5勺' },
        { name: '白糖', amount: '半勺' },
        { name: '蒜末', amount: '1勺' }
      ],
      steps: [
        { text: '浅锅四周整齐围一圈泡菜、午餐肉、年糕、豆腐、金针菇，中央放上2勺韩式辣酱+生抽+糖+蒜末。' },
        { text: '倒入没过食材的开水大火烧沸转中火煮6分钟至年糕软糯。', timerSeconds: 360, timerLabel: '部队锅煮软年糕' },
        { text: '顶部铺上肥牛卷和芝士片再焖45秒融化即可开吃！' }
      ],
      tips: '一片黄芝士融进韩式辣汤里能让辣味变得柔和奶香！'
    },
    {
      id: 'kr-bibimbap-veggie-beef',
      name: '韩式五彩时蔬牛肉太阳蛋拌饭（可选杂粮减脂）',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 430, protein: 30, carbs: 46, fat: 13 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🍚',
      color: '#FFF4E2',
      kitchenware: 'wok',
      time: '20分钟',
      difficulty: '新手友好',
      taste: '芝麻香辣均衡',
      desc: '一次吃够5种彩虹蔬菜+高蛋白牛肉与鸡蛋！换成糙米饭并控制拌饭酱就是满分减脂餐。',
      ingredients: [
        { id: 'quinoa_brown_rice', name: '藜麦/糙米杂粮饭', altIds: ['rice'], amount: '1碗熟饭', role: 'main' },
        { id: 'beef_tenderloin', name: '牛里脊/吊龙', altIds: ['beef_minced', 'beef_roll'], amount: '120g（切丝或肉末）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（煎单面流心太阳蛋）', role: 'main' },
        { id: 'spinach', name: '菠菜', amount: '1把（焯水挤干）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '半根（切丝）', role: 'side' },
        { id: 'zucchini', name: '西葫芦', altIds: ['shiitake', 'cucumber'], amount: '半根（切丝）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
      ],
      seasonings: [
        { name: '韩式辣酱', amount: '1.5勺' },
        { name: '生抽', amount: '1勺' },
        { name: '香油', amount: '半勺' },
        { name: '雪碧/凉白开', amount: '2勺（稀释拌饭酱更好拌）' }
      ],
      steps: [
        { text: '菠菜沸水焯40秒挤干；平底锅刷薄油分别将胡萝卜丝、西葫芦丝炒软，再炒熟牛肉并煎1颗流心太阳蛋。' },
        { text: '大碗盛杂粮饭，表面按颜色扇形摆满各色蔬菜与牛肉，正中放太阳蛋。' },
        { text: '韩式辣酱+生抽+香油+2勺水调匀淋入，撒白芝麻戳破流心蛋黄拌匀开炫！' }
      ],
      tips: '韩式辣酱直接拌太干稠，加2勺凉白开和半勺生抽稀释后热量更低且拌得超匀！'
    },
    {
      id: 'kr-spicy-pork-belly-lettuce',
      name: '韩式烤肉店辣炒五花肉配生菜包',
      cuisine: 'jp_kr',
      icon: '🥓',
      color: '#FFEAE0',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '焦香甜辣解腻',
      desc: '用脆嫩生菜叶包上一片滋滋冒油的辣炒五花肉、蒜片和青椒圈，一口塞进嘴里太爽了！',
      ingredients: [
        { id: 'pork_belly', name: '五花肉', altIds: ['pork_roll', 'pork_collar'], amount: '300g（切薄片）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '1颗（洗净甩干作包肉生菜）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝）', role: 'side' },
        { id: 'green_pepper', name: '青椒/彩椒', amount: '1个（切圈夹生菜吃）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '5瓣（切片夹肉吃）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '韩式辣酱', amount: '2勺' },
        { name: '生抽', amount: '1.5勺' },
        { name: '蜂蜜/白糖', amount: '1勺' },
        { name: '香油', amount: '半勺' }
      ],
      steps: [
        { text: '平底锅不放油下五花肉片中火煎3分钟至双面金黄焦脆，用厨房纸吸走多余猪油。', timerSeconds: 180, timerLabel: '煎焦脆五花肉' },
        { text: '倒入洋葱丝、韩式辣酱、生抽、糖和2勺水大火翻炒90秒收汁裹满肉片，包入生菜叶配生蒜片享用！' }
      ],
      tips: '包肉生菜一定要彻底甩干冰水，脆生生包裹热辣五花肉口感绝妙！'
    },
    {
      id: 'kr-tteokbokki-cheese',
      name: '韩式街头甜辣鱼饼/火腿芝士炒年糕',
      cuisine: 'jp_kr',
      icon: '🍡',
      color: '#FFE9E2',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '软糯甜辣浓稠',
      desc: '糯叽叽星人必做！Q弹年糕条裹满甜辣浓酱，配水煮蛋和包菜丝超地道。',
      ingredients: [
        { id: 'rice_cake', name: '韩式年糕', amount: '250g', role: 'main' },
        { id: 'cabbage', name: '包菜/紫甘蓝', amount: '2大片（切块）', role: 'side' },
        { id: 'sausage', name: '火腿肠/午餐肉', amount: '1根（切片，可选）', role: 'optional' },
        { id: 'egg', name: '鸡蛋', amount: '1~2个（提前煮熟剥壳同煮，可选）', role: 'optional' },
        { id: 'cheese', name: '芝士/奶酪', amount: '1片（可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '韩式辣酱', amount: '2勺' },
        { name: '番茄酱', amount: '1勺（色泽红亮酸甜关键）' },
        { name: '生抽', amount: '1勺' },
        { name: '白糖', amount: '1勺' }
      ],
      steps: [
        { text: '锅中倒入1.5碗清水，化开韩式辣酱、番茄酱、生抽、白糖烧开。' },
        { text: '放入年糕条、包菜、火腿片（和熟鸡蛋）中小火不断翻动煮7分钟至年糕软糯、酱汁收浓挂壁即可！', timerSeconds: 420, timerLabel: '慢煮软糯年糕' }
      ],
      tips: '加1勺番茄酱是韩国路边摊炒年糕红亮不呛喉的小秘密！'
    },
    {
      id: 'kr-kimchi-fried-rice',
      name: '韩式铁板泡菜培根太阳蛋炒饭',
      cuisine: 'jp_kr',
      icon: '🍳',
      color: '#FFEDE3',
      kitchenware: 'wok',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '酸辣焦香',
      desc: '清剩米饭天花板之一！酸辣脆爽的泡菜丁与焦香培根炒饭，顶上一颗流心蛋。',
      ingredients: [
        { id: 'rice', name: '米饭', amount: '1大碗隔夜冷米饭', role: 'main' },
        { id: 'kimchi', name: '韩式泡菜', amount: '120g（用剪刀剪成细碎）', role: 'main' },
        { id: 'cured_pork', name: '培根/腊肠/腊肉', altIds: ['sausage', 'pork_belly'], amount: '2~3片（切丁）', role: 'side' },
        { id: 'egg', name: '鸡蛋', amount: '1个（单面煎太阳蛋铺顶）', role: 'side' },
        { id: 'sesame', name: '白芝麻', amount: '1勺（加海苔碎更佳）', role: 'optional' }
      ],
      seasonings: [
        { name: '泡菜原汁', amount: '2勺' },
        { name: '生抽', amount: '1勺' },
        { name: '香油', amount: '半勺（出锅淋）' }
      ],
      steps: [
        { text: '先煎1颗流心太阳蛋盛出；同锅炒出培根丁油脂，倒入剪碎的泡菜中火炒90秒出红油香味。', timerSeconds: 90, timerLabel: '炒香泡菜培根' },
        { text: '倒入冷米饭、2勺泡菜汁和1勺生抽大火翻炒2分钟至粒粒红润干香，淋半勺香油装盘盖上太阳蛋！' }
      ],
      tips: '最后出锅关火淋那半勺香油，香气瞬间堪比韩料店铁板炒饭！'
    },
    {
      id: 'kr-zucchini-shrimp-pancake',
      name: '韩式无面粉低卡西葫芦虾仁鸡蛋饼',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 245, protein: 25, carbs: 8, fat: 12 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🥒',
      color: '#EAF8EE',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '清甜鲜嫩低碳',
      desc: '不加一克精白面粉！纯靠鸡蛋抱合脆甜西葫芦丝与Q弹大虾仁，低碳减脂期解馋神饼。',
      ingredients: [
        { id: 'zucchini', name: '西葫芦', amount: '1根（擦丝）', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '120g（切大丁或整只）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
        { id: 'carrot', name: '胡萝卜', amount: '少许擦丝配色（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '半小勺' },
        { name: '黑胡椒/白胡椒粉', amount: '半小勺' },
        { name: '橄榄油', amount: '1小勺刷锅' }
      ],
      steps: [
        { text: '西葫芦丝加半小勺盐腌3分钟挤去多余水分，拌入打散的2个鸡蛋、虾仁丁和黑胡椒。', timerSeconds: 180, timerLabel: '西葫芦丝杀水' },
        { text: '不粘锅刷薄油，舀入蔬菜虾仁蛋糊摊成小圆饼，中小火每面煎2分钟至金黄熟透即可！', timerSeconds: 240, timerLabel: '双面煎虾仁蛋饼' }
      ],
      tips: '西葫芦提前挤掉水分，即使不加面粉煎出来也紧实成型不会散！'
    },
    {
      id: 'kr-cold-spicy-soba-beef',
      name: '韩式冰爽卤牛腱黄瓜酸甜拌荞麦冷面',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 345, protein: 32, carbs: 40, fat: 6 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🍜',
      color: '#FFF1EB',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '冰爽酸甜微辣',
      desc: '高蛋白卤牛腱片+水煮蛋+低GI荞麦面，酸甜冰爽一碗只有345大卡，夏天运动后吃爽翻天！',
      ingredients: [
        { id: 'soba_noodles', name: '荞麦面', amount: '70g', role: 'main' },
        { id: 'beef_shank', name: '牛腱子', altIds: ['chicken_breast'], cutTip: '用现成卤牛腱切片或撕熟鸡胸肉皆宜', amount: '100g（熟卤牛腱切片）', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切丝）', role: 'side' },
        { id: 'kimchi', name: '韩式泡菜', amount: '少许（提味可选）', role: 'optional' },
        { id: 'egg', name: '鸡蛋', amount: '半个水煮蛋（可选）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
      ],
      seasonings: [
        { name: '韩式辣酱', amount: '1勺' },
        { name: '香醋/白醋', amount: '2勺' },
        { name: '生抽', amount: '1.5勺' },
        { name: '冰水/雪碧', amount: '3勺' }
      ],
      steps: [
        { text: '荞麦面水开煮4.5分钟捞出过冰水搓洗沥干。', timerSeconds: 270, timerLabel: '煮荞麦冷面' },
        { text: '码上卤牛腱片、黄瓜丝（及泡菜水煮蛋），淋入韩式辣酱+醋+生抽+冰水调成的冷面汁拌匀！' }
      ],
      tips: '备一块卤好的牛腱子在冰箱冷藏，平时切片拌荞麦面5分钟就是一顿顶配增肌减脂餐！'
    },

    // ==================== 🌴 东南亚风味料理 (10道) ====================
    {
      id: 'thai-basil-minced-pork',
      name: '泰式街头打抛猪肉饭（配脆边太阳蛋）',
      cuisine: 'southeast_asian',
      icon: '🌴',
      color: '#FFEFE2',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '咸辣青柠罗勒香',
      desc: '曼谷街头国民快餐！焦香猪肉末碰撞大蒜小米辣与罗勒/青柠香，12分钟拯救没胃口。',
      ingredients: [
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['beef_minced'], amount: '200g', role: 'main' },
        { id: 'rice', name: '米饭', amount: '1碗', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（煎脆边流心蛋）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '6颗小番茄对切（或半个番茄丁，增色解腻）', role: 'optional' },
        { id: 'green_beans', name: '豆角/四季豆', amount: '3根切小粒（泰式地道配菜，可选）', role: 'optional' },
        { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', altIds: ['cilantro'], cutTip: '泰式打抛叶或九层塔/罗勒最佳，没有可用香菜或小葱替代', amount: '1把', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '半颗（出锅挤汁）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '5瓣（剁粗末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '3~4个（切碎）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽（或鱼露1勺+生抽1勺）', amount: '2勺' },
        { name: '老抽', amount: '半勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '白糖', amount: '半小勺' }
      ],
      steps: [
        { text: '热锅先煎1颗边缘焦脆的太阳蛋盛出铺在米饭旁。' },
        { text: '锅底油爆香大量蒜末和小米辣，倒入肉末大火炒3分钟至水分收干散出焦香（有豆角粒同炒熟）。', timerSeconds: 180, timerLabel: '大火煸干肉末' },
        { text: '加生抽、老抽、蚝油、白糖（和小番茄）快炒30秒，关火前扔入一大把罗勒叶翻两下挤少许柠檬汁即盖饭！' }
      ],
      tips: '罗勒叶（九层塔）一遇热就出香，关火前最后5秒放才能保持翠绿不发黑！'
    },
    {
      id: 'thai-basil-beef-lettuce-wrap',
      name: '泰式青柠打抛瘦牛肉脆生菜包（低碳刷脂）',
      cuisine: 'southeast_asian',
      isFatLoss: true,
      nutrition: { kcal: 275, protein: 32, carbs: 8, fat: 12 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🥗',
      color: '#E9F8EE',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '酸辣浓香零负担',
      desc: '用冰脆生菜盏代替白米饭包裹酸辣浓香的泰式打抛瘦牛肉末，重口味减脂党福音！',
      ingredients: [
        { id: 'beef_minced', name: '瘦牛肉末', altIds: ['chicken_breast', 'pork_tenderloin'], amount: '180g', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '6~8片完整球生菜叶（修成小碗盏）', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '半个（挤青柠汁）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '半个（切小丁）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '4瓣（切末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '2个（切圈）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', altIds: ['basil_parsley'], amount: '2根（切碎）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '蚝油', amount: '半勺' },
        { name: '橄榄油', amount: '半勺' }
      ],
      steps: [
        { text: '不粘锅半勺油爆香蒜末小米辣，下瘦牛肉末大火炒散变色至干香。', timerSeconds: 120, timerLabel: '快炒瘦牛肉末' },
        { text: '拌入番茄丁、生抽、蚝油翻匀关火，挤入半颗新鲜柠檬汁和香菜/罗勒碎，舀入冰脆生菜盏中一口一个！' }
      ],
      tips: '减肥最怕水煮菜没味道难以坚持，这道泰式牛肉生菜包酸辣过瘾却不到280大卡！'
    },
    {
      id: 'thai-tom-yum-shrimp-mushroom',
      name: '泰式家常版冬阴功酸辣柠檬鲜虾菌菇汤',
      cuisine: 'southeast_asian',
      isFatLoss: true,
      nutrition: { kcal: 235, protein: 28, carbs: 13, fat: 7 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🦐',
      color: '#FFEAE2',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '酸辣鲜香浓郁',
      desc: '没有买冬阴功酱也能做！靠煎虾头红油+西红柿+牛奶+新鲜柠檬汁还原90%泰式餐厅风味。',
      ingredients: [
        { id: 'whole_shrimp', name: '鲜活大虾', altIds: ['shrimp'], cutTip: '带头鲜大虾煎出虾脑红油汤底最鲜', amount: '250g（虾头与虾身分离去线）', role: 'main' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', altIds: ['shiitake', 'enoki'], amount: '6朵（对切）', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '1~2个（切块）', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '1个（挤出3勺鲜柠檬汁）', role: 'side' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '4勺纯牛奶（平替椰浆增浓奶白感）', role: 'optional' },
        { id: 'millet_chili', name: '小米辣', amount: '3个', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '3片', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '2根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽（或鱼露）', amount: '1.5勺' },
        { name: '番茄酱', amount: '1勺' },
        { name: '食盐', amount: '1小勺' },
        { name: '食用油', amount: '半勺' }
      ],
      steps: [
        { text: '小锅半勺油放入虾头和姜片小火按压煸炒2分钟逼出浓郁金红虾油，冲入2.5碗开水煮2分钟后夹出虾头。', timerSeconds: 120, timerLabel: '熬浓鲜红虾油汤' },
        { text: '放入西红柿、口蘑、小米辣和1勺番茄酱煮4分钟。', timerSeconds: 240, timerLabel: '熬煮菌菇番茄' },
        { text: '下大虾仁煮90秒熟透，关火前倒入4勺牛奶、生抽、盐，【关火后】挤入新鲜柠檬汁和香菜即成！', timerSeconds: 90, timerLabel: '烫熟大虾' }
      ],
      tips: '新鲜柠檬汁一定要关火后再挤进去，且不要把带白瓤的柠檬皮丢进去久煮以免发苦！'
    },
    {
      id: 'thai-steamed-lemon-fish',
      name: '泰式青柠蒜辣清蒸鲈鱼（零油刷脂大菜）',
      cuisine: 'southeast_asian',
      isFatLoss: true,
      nutrition: { kcal: 240, protein: 38, carbs: 6, fat: 6 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🐟',
      color: '#EAF8F0',
      kitchenware: 'steamer',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '柠檬酸辣极鲜',
      desc: '连一滴泼鱼的热油都省了！纯靠青柠汁、蒜蓉香菜与小米辣激发鱼肉鲜甜，整条吃完也不胖！',
      ingredients: [
        { id: 'fish', name: '整条鲜鱼(鲈鱼)', altIds: ['cod_fish', 'fish_fillet'], amount: '1条鲈鱼（或300g鱼柳）', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '1颗（半颗挤汁+半颗去籽切薄片）', role: 'main' },
        { id: 'garlic', name: '大蒜', amount: '6瓣（切细蒜末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '3个（切碎）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '3根（切碎末）', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '4片（垫底蒸鱼去腥）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽/鱼露', amount: '2.5勺' },
        { name: '白糖', amount: '半小勺（柔和柠檬尖酸）' },
        { name: '料酒', amount: '1勺' }
      ],
      steps: [
        { text: '鲜鱼划刀抹料酒垫姜片，蒸锅水沸后大火蒸8分钟熟透，取出【倒掉盘底腥汤】。', timerSeconds: 480, timerLabel: '大火清蒸鲈鱼' },
        { text: '碗中用半颗鲜柠檬汁 + 2.5勺生抽 + 半小勺糖 + 蒜末 + 小米辣 + 香菜碎搅匀成泰式青柠汁。' },
        { text: '鱼身摆上去籽柠檬薄片，均匀浇满泰式青柠蒜辣汁即可开吃！' }
      ],
      tips: '零油泼鱼却鲜爽得让人舔盘子，是减脂期聚餐最拿得出手的硬菜！'
    },
    {
      id: 'thai-lime-spicy-shrimp-salad',
      name: '泰式青柠酸辣凉拌鲜虾黄瓜',
      cuisine: 'southeast_asian',
      isFatLoss: true,
      nutrition: { kcal: 195, protein: 27, carbs: 9, fat: 4 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🦐',
      color: '#E8F9EE',
      kitchenware: 'pot',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '冰爽酸辣超低卡',
      desc: '一整盘不到200大卡却有27g纯蛋白质！冰镇弹牙虾仁配青柠黄瓜洋葱丝，刷脂神器。',
      ingredients: [
        { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '200g', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '1根（拍块或切片）', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '1个（挤汁+3片去籽）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '少许紫洋葱丝（可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '4瓣（切末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '3个（切圈）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '2根（切段）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '香醋', amount: '1勺' },
        { name: '白糖/代糖', amount: '半小勺' }
      ],
      steps: [
        { text: '水开加姜片下虾仁煮90秒至熟透蜷曲，捞出泡冰凉白开2分钟沥干让口感更脆弹！', timerSeconds: 90, timerLabel: '汆熟大虾仁' },
        { text: '虾仁与黄瓜、洋葱丝、去籽柠檬片、蒜末小米辣香菜放一起，淋柠檬汁+生抽+香醋抓拌均匀即成！' }
      ],
      tips: '熟虾仁过一遍冰水再拌，口感脆爽度翻倍！'
    },
    {
      id: 'se-curry-chicken-potato',
      name: '南洋奶香咖喱土豆胡萝卜炖鸡腿',
      cuisine: 'southeast_asian',
      icon: '🍛',
      color: '#FFF4DC',
      kitchenware: 'pot',
      time: '30分钟',
      difficulty: '零失败必成',
      taste: '咖喱奶香浓郁',
      desc: '厨房小白也能做出餐厅水准！金黄浓稠的咖喱酱汁浇在米饭上，能连吃两大碗。',
      ingredients: [
        { id: 'chicken_leg', name: '琵琶大鸡腿', altIds: ['chicken_drumette', 'chicken_breast'], amount: '2个（去骨切块）', role: 'main' },
        { id: 'potato', name: '土豆', amount: '2个（切块）', role: 'main' },
        { id: 'carrot', name: '胡萝卜', amount: '1根（切滚刀块）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '半个（切块）', role: 'side' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '100ml纯牛奶（或椰浆，浓郁灵魂）', role: 'optional' }
      ],
      seasonings: [
        { name: '咖喱块', amount: '2~3小块（约50g）' },
        { name: '食用油', amount: '1.5勺' }
      ],
      steps: [
        { text: '锅热油先下洋葱块和鸡腿肉块中大火翻炒3分钟至鸡肉表皮微黄紧致。', timerSeconds: 180, timerLabel: '煎炒鸡腿洋葱' },
        { text: '倒入土豆块、胡萝卜块翻炒1分钟，冲入没过食材的开水盖盖中火煮12分钟至土豆软熟。', timerSeconds: 720, timerLabel: '炖煮土豆胡萝卜' },
        { text: '【先关火】放入咖喱块搅拌至完全融化（开大火放咖喱块极易糊底！），再开小火倒入牛奶不停搅拌煮3分钟收浓即可！', timerSeconds: 180, timerLabel: '小火收浓咖喱' }
      ],
      tips: '先关火融化咖喱块、再开小火搅动收汁，绝不粘锅糊底！'
    },
    {
      id: 'se-curry-beef-brisket',
      name: '港泰风味金牌浓咖喱土豆焖牛腩',
      cuisine: 'southeast_asian',
      icon: '🍛',
      color: '#FFF1DA',
      kitchenware: 'pot',
      time: '65分钟',
      difficulty: '进阶硬菜',
      taste: '咖喱醇厚酥烂',
      desc: '茶餐厅58元一份的招牌咖喱牛腩煲！牛腩炖到酥软化渣，裹满椰奶/牛奶咖喱汁。',
      ingredients: [
        { id: 'beef_brisket', name: '牛腩', amount: '500g', role: 'main' },
        { id: 'potato', name: '土豆', amount: '2个（切大块）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个', role: 'side' },
        { id: 'carrot', name: '胡萝卜', amount: '1根（可选）', role: 'optional' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '100ml牛奶或椰浆（可选）', role: 'optional' },
        { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' }
      ],
      seasonings: [
        { name: '咖喱块/咖喱酱', amount: '3块' },
        { name: '料酒', amount: '1.5勺' }
      ],
      steps: [
        { text: '牛腩切块冷水加姜片料酒焯水3分钟洗净，加足量开水小火先慢炖45分钟至酥烂。', timerSeconds: 2700, timerLabel: '慢炖牛腩酥烂' },
        { text: '放入炒香的洋葱、土豆、胡萝卜块继续煮12分钟。', timerSeconds: 720, timerLabel: '合煮土豆蔬菜' },
        { text: '关火化开咖喱块，倒入牛奶开小火边搅边煮4分钟至浓稠油亮即成！' }
      ],
      tips: '一定等牛腩先用清汤炖烂后再放咖喱块，如果一开始就放咖喱炖1小时必定糊锅！'
    },
    {
      id: 'viet-lemongrass-garlic-wings',
      name: '越式青柠蒜香空气炸锅脆烤鸡翅',
      cuisine: 'southeast_asian',
      icon: '🍗',
      color: '#FFF3E0',
      kitchenware: 'air_fryer',
      time: '30分钟',
      difficulty: '零油烟懒人',
      taste: '青柠蒜香焦脆',
      desc: '东南亚度假风味！青柠皮屑与蒜香蜂蜜腌入鸡翅中，烤完挤上鲜柠汁清爽不腻。',
      ingredients: [
        { id: 'chicken_wings', name: '鸡翅中', altIds: ['chicken_drumette'], amount: '8~10个', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '1颗（擦少许表皮黄屑增香+半颗出锅挤汁）', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '5瓣（蒜蓉）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '少许根茎拍碎同腌更地道（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽（或鱼露）', amount: '2勺' },
        { name: '蜂蜜/白糖', amount: '1勺' },
        { name: '黑胡椒', amount: '半小勺' }
      ],
      steps: [
        { text: '鸡翅划刀，加蒜蓉、柠檬黄皮屑、生抽、蜂蜜、黑胡椒抓腌20分钟。', timerSeconds: 1200, timerLabel: '青柠蒜香腌翅' },
        { text: '空气炸锅180℃正反面共烤16分钟至金黄焦香，出锅趁热挤上新鲜柠檬汁！', timerSeconds: 960, timerLabel: '炸锅烘烤鸡翅' }
      ],
      tips: '腌肉时只放柠檬皮屑不急着放过多柠檬汁，出锅再挤汁既清香又不会把肉酸柴！'
    },
    {
      id: 'viet-cold-vermicelli-shrimp',
      name: '越式清爽青柠大虾生菜拌绿豆粉丝（檬粉平替）',
      cuisine: 'southeast_asian',
      isFatLoss: true,
      nutrition: { kcal: 295, protein: 26, carbs: 38, fat: 4 },
      fatLossCats: ['high_protein', 'low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🍜',
      color: '#EAF9F0',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '酸甜清爽低脂',
      desc: '绿豆粉丝GI值远低于大米白面！拌入脆生菜、黄瓜丝、鲜虾与酸甜青柠汁，清爽无油烟。',
      ingredients: [
        { id: 'vermicelli', name: '绿豆粉丝', amount: '1把（约55g干绿豆粉丝）', role: 'main' },
        { id: 'shrimp', name: '虾仁', altIds: ['chicken_breast', 'beef_tenderloin'], amount: '150g', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '3片（切粗丝）', role: 'side' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切丝）', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '半颗（挤汁）', role: 'optional' },
        { id: 'peanuts', name: '花生/坚果', amount: '几颗压碎撒顶（灵魂点睛，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '2个', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽（或鱼露）', amount: '2勺' },
        { name: '香醋/白醋', amount: '1.5勺' },
        { name: '白糖', amount: '半小勺' },
        { name: '温水', amount: '2勺' }
      ],
      steps: [
        { text: '水开先下绿豆粉丝煮2分钟捞出过凉水剪短；同锅水下虾仁煮90秒捞出过凉。', timerSeconds: 120, timerLabel: '煮绿豆粉丝' },
        { text: '大碗放入粉丝、生菜丝、黄瓜丝、熟虾仁，浇上柠檬汁+醋+生抽+糖+蒜末小米辣+2勺水调成的越式捞汁拌匀！' }
      ],
      tips: '纯绿豆粉丝升糖指数（GI仅约30）非常低，是夏天减脂期绝佳的主食替代品！'
    },
    {
      id: 'thai-pineapple-tomato-shrimp-rice',
      name: '南洋咖喱鲜虾毛豆玉米炒饭',
      cuisine: 'southeast_asian',
      icon: '🍚',
      color: '#FFF6DE',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '咖喱鲜甜缤纷',
      desc: '金黄诱人的东南亚风味炒饭，虾仁Q弹、玉米毛豆清甜爽口。',
      ingredients: [
        { id: 'rice', name: '米饭', amount: '1大碗冷米饭', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '140g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'side' },
        { id: 'corn', name: '甜玉米', altIds: ['edamame'], amount: '1小把', role: 'optional' },
        { id: 'peanuts', name: '花生/坚果', amount: '少许腰果或花生（可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '咖喱块（切碎末）或咖喱粉', amount: '半块（或1.5小勺咖喱粉）' },
        { name: '生抽', amount: '1勺' },
        { name: '食盐', amount: '少许' }
      ],
      steps: [
        { text: '热油滑熟虾仁和鸡蛋碎，下玉米粒和切碎的半块咖喱小火炒融化出香。' },
        { text: '倒入冷米饭中大火翻炒2分钟至每粒米染上金黄咖喱色，加1勺生抽和葱花出锅！', timerSeconds: 120, timerLabel: '大火炒咖喱饭' }
      ],
      tips: '把半小块咖喱直接用刀刮成细粉末炒饭，无需加水就能均匀裹满每粒米！'
    },

    // ==================== 🥗 减脂轻食王牌专区特供 (20道中西轻食碗/三明治/燕麦粥/无米炒饭) ====================
    {
      id: 'fatloss-caesar-chicken-salad',
      name: '经典低卡酸奶凯撒嫩煎鸡胸沙拉',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 290, protein: 36, carbs: 14, fat: 9 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🥗',
      color: '#E9F8EE',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '奶香黑椒清爽',
      desc: '用无糖酸奶自调低卡凯撒酱代替高油蛋黄酱！嫩煎爆汁鸡胸配脆生菜和烤吐司丁，越吃越瘦。',
      ingredients: [
        { id: 'chicken_breast', name: '鸡胸肉', amount: '180g（横向片成两片薄排）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '150g（撕大片）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（水煮蛋切四瓣，可选）', role: 'optional' },
        { id: 'tomato', name: '西红柿', amount: '几颗圣女果或番茄块（可选）', role: 'optional' },
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '半片（切丁干锅烘脆作面包丁，可选）', role: 'optional' },
        { id: 'milk', name: '牛奶/无糖酸奶', cutTip: '用浓稠无糖酸奶2勺调低卡凯撒酱，无酸奶可换油醋汁', amount: '2勺无糖酸奶（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '现磨黑胡椒', amount: '1小勺' },
        { name: '柠檬汁/白醋', amount: '1勺' },
        { name: '橄榄油', amount: '半勺' }
      ],
      steps: [
        { text: '鸡胸肉横向片成薄片用刀背拍松，抹盐、黑胡椒和半勺橄榄油；不粘锅中火每面煎2分钟盖盖焖1分钟，鲜嫩爆汁切片！', timerSeconds: 240, timerLabel: '锁汁嫩煎鸡胸排' },
        { text: '调低卡凯撒酱：2勺无糖酸奶 + 1勺柠檬汁/醋 + 少许蒜泥盐黑胡椒搅匀（或用1勺生抽+1勺醋做油醋汁）。' },
        { text: '大碗铺满洗净甩干的生菜、番茄、水煮蛋和鸡胸肉条，淋酱拌匀！' }
      ],
      tips: '鸡胸肉片薄、中火每面只煎2分钟关火余温焖熟，口感嫩得完全不像鸡胸肉！'
    },
    {
      id: 'fatloss-avocado-shrimp-egg-salad',
      name: '牛油果黑虎虾水煮蛋轻食大沙拉',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 320, protein: 30, carbs: 11, fat: 17 },
      fatLossCats: ['high_protein', 'low_cal', 'global_salad'],
      icon: '🥑',
      color: '#EAF8EC',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '绵密清新油醋',
      desc: 'Wagas轻食店48元同款！优质不饱和脂肪牛油果+高蛋白虾仁鸡蛋，饱腹感撑满一整个下午。',
      ingredients: [
        { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '150g', role: 'main' },
        { id: 'avocado', name: '牛油果', amount: '半个（切块）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', altIds: ['spinach', 'cucumber'], amount: '150g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（水煮7分钟溏心蛋）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '半个切块（或小番茄）', role: 'optional' },
        { id: 'corn', name: '甜玉米', amount: '少许（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '香醋/苹果醋/黑醋', amount: '1.5勺' },
        { name: '生抽', amount: '1勺' },
        { name: '橄榄油', amount: '半小勺' },
        { name: '黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '水沸放入洗净的带壳鸡蛋煮7分钟捞出过凉剥壳对切；同锅水下虾仁烫90秒捞出过凉。', timerSeconds: 420, timerLabel: '7分钟煮溏心蛋' },
        { text: '沙拉碗铺生菜，摆上牛油果块、大虾仁、溏心蛋和番茄，淋上醋+生抽+黑胡椒油醋汁即可！' }
      ],
      tips: '牛油果一次吃半个（约70g）就足够补充优质脂肪，剩下半个留核滴柠檬汁保鲜膜紧贴冷藏不发黑！'
    },
    {
      id: 'fatloss-hawaiian-salmon-poke-bowl',
      name: '夏威夷三文鱼牛油果毛豆藜麦波奇碗 (Poke Bowl)',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 425, protein: 35, carbs: 36, fat: 15 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🥑',
      color: '#FFF2EA',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '鲜香清爽超满足',
      desc: '全球健身博主最爱的超级食物能量碗！煎熟的三文鱼骰子粒配牛油果、毛豆与杂粮饭。',
      ingredients: [
        { id: 'salmon', name: '三文鱼', altIds: ['shrimp', 'chicken_breast'], amount: '140g（切2厘米骰子块）', role: 'main' },
        { id: 'quinoa_brown_rice', name: '藜麦/糙米杂粮饭', altIds: ['rice'], amount: '1小碗（约120g）', role: 'main' },
        { id: 'avocado', name: '牛油果', amount: '半个（切块）', role: 'side' },
        { id: 'edamame', name: '毛豆仁/青豆', altIds: ['corn', 'broccoli'], amount: '1小把（焯熟）', role: 'side' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切片）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '香醋/柠檬汁', amount: '1勺' },
        { name: '香油', amount: '几滴' },
        { name: '黑胡椒', amount: '半小勺' }
      ],
      steps: [
        { text: '三文鱼块撒黑胡椒，不粘锅无油四面煎3分钟至外焦里嫩；毛豆仁沸水煮3分钟捞出。', timerSeconds: 180, timerLabel: '香煎三文鱼粒' },
        { text: '碗底盛温热藜麦糙米饭，分区整齐摆上三文鱼粒、牛油果、毛豆仁、黄瓜片，淋入生抽+柠檬汁+几滴香油拌吃！' }
      ],
      tips: '家常制作把三文鱼切成骰子块煎熟，比生食更安全卫生且焦香十足！'
    },
    {
      id: 'fatloss-steak-quinoa-power-bowl',
      name: '黑椒原切牛排烤南瓜西兰花藜麦能量碗',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 440, protein: 38, carbs: 38, fat: 14 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🥩',
      color: '#FFF1E5',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '满足感爆棚增肌碗',
      desc: '增肌刷脂期黄金正餐配比！38g优质牛肉蛋白+低GI藜麦南瓜复合碳水+十字花科西兰花。',
      ingredients: [
        { id: 'beef_steak', name: '原切牛排/牛仔骨', altIds: ['beef_tenderloin'], amount: '160g', role: 'main' },
        { id: 'quinoa_brown_rice', name: '藜麦/糙米杂粮饭', altIds: ['pumpkin', 'sweet_potato'], amount: '100g熟杂粮饭', role: 'main' },
        { id: 'broccoli', name: '西兰花', amount: '100g', role: 'side' },
        { id: 'pumpkin', name: '贝贝南瓜', altIds: ['corn', 'carrot'], amount: '80g（蒸熟或煎熟，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '生抽', amount: '1勺' },
        { name: '橄榄油', amount: '半勺' }
      ],
      steps: [
        { text: '西兰花（和南瓜块）焯水或蒸熟铺在杂粮饭碗边。' },
        { text: '原切牛排吸干血水抹盐黑胡椒，大火每面煎75秒静置4分钟后切厚片码在碗顶，淋少许黑椒生抽汁！', timerSeconds: 150, timerLabel: '大火香煎牛排' }
      ],
      tips: '力量训练后来一碗，铁元素与肌酸拉满，恢复体力又掉秤！'
    },
    {
      id: 'fatloss-avocado-egg-toast',
      name: 'Brunch牛油果黑椒滑蛋全麦开放三明治',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 315, protein: 17, carbs: 26, fat: 15 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🥑',
      color: '#EDF8EE',
      kitchenware: 'wok',
      time: '8分钟',
      difficulty: '新手必学',
      taste: '外脆里绵奶滑',
      desc: '8分钟高颜值减脂早餐！烘脆的全麦吐司抹上绵密牛油果泥，叠上嫩滑牛奶炒蛋。',
      ingredients: [
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '1~2片', role: 'main' },
        { id: 'avocado', name: '牛油果', amount: '半个', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '1勺牛奶（打入蛋液，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '海盐/食盐', amount: '少许' },
        { name: '现磨黑胡椒', amount: '半小勺' },
        { name: '柠檬汁（防氧化可选）', amount: '几滴' }
      ],
      steps: [
        { text: '平底锅无油先把全麦吐司两面烘烤90秒至焦脆；半个牛油果用叉子压成粗泥加一撮盐黑胡椒抹在吐司上。' },
        { text: '鸡蛋打散，不粘锅小火推成半凝固云朵嫩滑蛋铺在牛油果泥上，撒现磨黑胡椒开吃！' }
      ],
      tips: '绵润的牛油果泥完美替代黄油和沙拉酱，热量可控又护心健康！'
    },
    {
      id: 'fatloss-chicken-breast-sandwich',
      name: '高蛋白嫩煎鸡胸生菜番茄全麦厚三明治',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 340, protein: 35, carbs: 30, fat: 8 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'global_salad'],
      icon: '🥪',
      color: '#FFF5E5',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '层层爽脆饱腹',
      desc: '上班上学便携减脂午餐！保鲜膜裹紧对半切开，横截面五彩斑斓，35g蛋白质顶饱一上午。',
      ingredients: [
        { id: 'whole_wheat_bread', name: '全麦吐司', amount: '2片', role: 'main' },
        { id: 'chicken_breast', name: '鸡胸肉', amount: '130g（片成薄片）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '3~4大片（折厚叠起）', role: 'side' },
        { id: 'tomato', name: '西红柿', amount: '2片厚横切片', role: 'side' },
        { id: 'egg', name: '鸡蛋', amount: '1个（无油荷包蛋，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '1勺（腌鸡胸）' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '番茄酱/黄芥末酱', amount: '半勺' }
      ],
      steps: [
        { text: '鸡胸薄片抹1勺生抽和黑胡椒，不粘锅每面煎2分钟熟嫩（可顺便煎个全熟蛋）并把吐司烘脆。', timerSeconds: 240, timerLabel: '香煎鸡胸排' },
        { text: '保鲜膜铺底放1片吐司，依次叠上厚生菜、西红柿片、鸡胸排（和煎蛋）、另一片吐司。' },
        { text: '用保鲜膜四角拉紧包实，从中间一刀对半切开即可！' }
      ],
      tips: '保鲜膜包紧再切，哪怕塞满生菜也不会散架，切面像咖啡馆橱窗一样漂亮！'
    },
    {
      id: 'fatloss-savory-chicken-mushroom-oats',
      name: '中国胃刷脂神粥：香菇青菜鸡胸肉咸口燕麦粥',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 285, protein: 30, carbs: 29, fat: 5 },
      fatLossCats: ['high_protein', 'low_cal', 'low_gi_bowl', 'warm_chinese'],
      icon: '🍲',
      color: '#EDF8EF',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '鲜香软糯暖胃',
      desc: '吃不惯甜燕麦和冰沙拉？试试这碗热乎乎的咸口菌菇鸡丝燕麦粥！像广式生滚粥一样鲜美却低GI高纤维！',
      ingredients: [
        { id: 'oats', name: '燕麦片', amount: '40g（纯燕麦片，不要含糖水果麦片）', role: 'main' },
        { id: 'chicken_breast', name: '鸡胸肉', altIds: ['shrimp', 'pork_tenderloin'], amount: '120g（切细丝）', role: 'main' },
        { id: 'shiitake', name: '香菇', altIds: ['button_mushroom'], amount: '3朵（切薄片）', role: 'side' },
        { id: 'greens', name: '青菜/上海青', altIds: ['spinach', 'lettuce'], amount: '2棵（切碎）', role: 'side' },
        { id: 'ginger', name: '生姜', amount: '2片（切极细丝）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '食盐', amount: '1小勺' },
        { name: '白胡椒粉', amount: '半小勺（鲜味灵魂！）' },
        { name: '生抽', amount: '半勺' },
        { name: '香油', amount: '几滴' }
      ],
      steps: [
        { text: '鸡胸细丝加半勺生抽、姜丝抓匀；小汤锅少许油或无油干炒香菇片1分钟，冲入2碗开水煮2分钟出菌汤。', timerSeconds: 120, timerLabel: '熬煮香菇鲜汤' },
        { text: '倒入40g纯燕麦片中小火煮3分钟至浓稠如米粥，滑入鸡胸肉丝和青菜碎再煮60秒变白熟透。', timerSeconds: 180, timerLabel: '煮浓咸燕麦粥' },
        { text: '加盐、白胡椒粉和两滴香油即可热乎乎开喝！' }
      ],
      tips: '燕麦富含β-葡聚糖，煮成咸粥口感和皮蛋瘦肉粥一模一样，但饱腹感比白米粥强3倍！'
    },
    {
      id: 'fatloss-shrimp-spinach-oat-porridge',
      name: '鲜甜低GI虾仁菠菜鸡蛋咸燕麦粥',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 275, protein: 27, carbs: 27, fat: 7 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'warm_chinese'],
      icon: '🦐',
      color: '#EAF8F2',
      kitchenware: 'pot',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '海鲜清甜绵滑',
      desc: '10分钟一锅出的快手减脂晚餐！虾仁鲜甜、蛋花金黄，喝完浑身舒畅零罪恶感。',
      ingredients: [
        { id: 'oats', name: '燕麦片', amount: '35g纯燕麦片', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '120g', role: 'main' },
        { id: 'spinach', name: '菠菜', altIds: ['greens'], amount: '1把（切段）', role: 'side' },
        { id: 'egg', name: '鸡蛋', amount: '1个（打散）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '半小勺' },
        { name: '白胡椒粉', amount: '半小勺' },
        { name: '香油', amount: '几滴' }
      ],
      steps: [
        { text: '水开先焯菠菜30秒去草酸捞出；锅中重新烧开1.8碗水，下虾仁和燕麦片煮3分钟。', timerSeconds: 180, timerLabel: '煮虾仁燕麦' },
        { text: '放入菠菜段、淋入鸡蛋花，加盐和白胡椒粉搅匀即出锅！' }
      ],
      tips: '菠菜快速焯水30秒去除涩味草酸，煮进粥里清甜爽口还促进钙铁吸收！'
    },
    {
      id: 'fatloss-tofu-no-rice-fried-rice',
      name: '无米低碳神仙餐：老豆腐虾仁毛豆“伪炒饭”',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 265, protein: 29, carbs: 10, fat: 12 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese'],
      icon: '🧊',
      color: '#FFF7E0',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '粒粒干香媲美炒饭',
      desc: '刷脂期平台期突破神器！把北豆腐压碎炒干水分，口感像极了松散米粒，零精制碳水却巨香！',
      ingredients: [
        { id: 'tofu', name: '豆腐', cutTip: '必须用质地紧实的北豆腐/老豆腐（嫩豆腐水太多炒不成饭粒）', amount: '200g老豆腐', role: 'main' },
        { id: 'shrimp', name: '虾仁', altIds: ['chicken_breast'], amount: '100g（切大丁）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个', role: 'side' },
        { id: 'edamame', name: '毛豆仁/青豆', altIds: ['corn', 'carrot', 'broccoli'], amount: '1小把', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '蚝油', amount: '半勺' },
        { name: '黑胡椒/白胡椒粉', amount: '少许' },
        { name: '食用油', amount: '1小勺' }
      ],
      steps: [
        { text: '老豆腐用叉子压成米粒大小碎粒，放入【无油不粘锅】中大火干炒4分钟蒸发水汽至像松散米饭一样干爽！', timerSeconds: 240, timerLabel: '无油炒干豆腐米' },
        { text: '拨到锅边，加1小勺油炒熟虾仁丁、鸡蛋液（和焯熟的毛豆胡萝卜丁）。' },
        { text: '与豆腐碎合炒，淋生抽、蚝油、胡椒粉和葱花大火翻匀1分钟出锅！' }
      ],
      tips: '老豆腐碎一定要先无油干炒4分钟收干水分，吃起来才真假难辨像蛋炒饭一样香！'
    },
    {
      id: 'fatloss-shredded-king-oyster-chicken',
      name: '免炒低脂双丝：手撕杏鲍菇鸡胸丝凉拌黄瓜',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 215, protein: 32, carbs: 11, fat: 4 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese'],
      icon: '🍄',
      color: '#EAF8EE',
      kitchenware: 'steamer',
      time: '18分钟',
      difficulty: '新手必学',
      taste: '酸辣爽滑筋道',
      desc: '杏鲍菇蒸熟手撕成丝口感像极了鲍鱼肉丝！搭配鸡胸丝和黄瓜丝，仅215大卡饱腹感拉满。',
      ingredients: [
        { id: 'chicken_breast', name: '鸡胸肉', amount: '150g', role: 'main' },
        { id: 'king_oyster', name: '杏鲍菇', amount: '1根中等杏鲍菇', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '半根（切丝）', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
        { id: 'millet_chili', name: '小米辣', amount: '2个（不吃辣可免）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '陈醋/香醋', amount: '2勺' },
        { name: '香油', amount: '半小勺' }
      ],
      steps: [
        { text: '鸡胸肉和整根杏鲍菇一起放入蒸锅（或水煮），水开大火蒸12分钟至熟透取出放温。', timerSeconds: 720, timerLabel: '同蒸鸡胸与杏鲍菇' },
        { text: '顺着纹理把杏鲍菇和鸡胸肉都撕成细长条，挤干杏鲍菇多余汁水以便吸味。' },
        { text: '拌入黄瓜丝、蒜末、小米辣、香菜、生抽、陈醋和半小勺香油抓匀开吃！' }
      ],
      tips: '手撕杏鲍菇有着惊艳的肉质咀嚼感，把鸡胸肉衬托得格外水润爽滑！'
    },
    {
      id: 'fatloss-airfryer-pumpkin-broccoli-shrimp',
      name: '空气炸锅一锅出：黑椒蒜香烤南瓜西兰花大虾',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 275, protein: 28, carbs: 26, fat: 6 },
      fatLossCats: ['high_protein', 'low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🎃',
      color: '#FFF3E0',
      kitchenware: 'air_fryer',
      time: '18分钟',
      difficulty: '零油烟减脂',
      taste: '焦香清甜免洗锅',
      desc: '懒人减脂天花板！优质碳水（南瓜）+高蛋白（虾仁）+高纤维（西兰花）一盘烤完连锅都不用洗。',
      ingredients: [
        { id: 'shrimp', name: '虾仁', altIds: ['chicken_breast'], amount: '160g', role: 'main' },
        { id: 'pumpkin', name: '贝贝南瓜', altIds: ['sweet_potato'], amount: '150g（切薄块）', role: 'main' },
        { id: 'broccoli', name: '西兰花', amount: '120g（剪小朵）', role: 'main' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切蒜粒）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '橄榄油', amount: '半勺' },
        { name: '海盐/食盐', amount: '半小勺' },
        { name: '黑胡椒', amount: '1小勺' }
      ],
      steps: [
        { text: '贝贝南瓜块拌少许盐和油先入空气炸锅185℃烤8分钟。', timerSeconds: 480, timerLabel: '预烤南瓜块' },
        { text: '倒入拌好蒜粒、盐、黑胡椒的虾仁和西兰花，继续180℃烤7分钟至虾仁粉红焦嫩即可！', timerSeconds: 420, timerLabel: '合烤虾仁西兰花' }
      ],
      tips: '垫一张硅油纸或锡纸盘，吃完直接丢掉纸都不用刷锅！'
    },
    {
      id: 'fatloss-tomato-beef-soba-soup',
      name: '低GI热乎刷脂面：浓郁番茄肥牛青菜荞麦汤面',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 365, protein: 29, carbs: 42, fat: 9 },
      fatLossCats: ['high_protein', 'low_gi_bowl', 'warm_chinese'],
      icon: '🍜',
      color: '#FFEAE3',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '茄汁酸爽暖胃',
      desc: '把普通精白挂面换成黑荞麦面，再配80g汆过血油的肥牛卷和小青菜，大口吃汤面也能瘦！',
      ingredients: [
        { id: 'soba_noodles', name: '荞麦面', amount: '65g干荞麦面', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '2个（切小丁）', role: 'main' },
        { id: 'beef_roll', name: '肥牛卷', altIds: ['beef_tenderloin', 'shrimp'], cutTip: '减脂期将肥牛卷先沸水汆烫10秒洗去浮油，热量直降30%！', amount: '120g', role: 'main' },
        { id: 'greens', name: '青菜/上海青', altIds: ['spinach', 'lettuce'], amount: '3棵', role: 'side' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '食盐', amount: '1小勺' },
        { name: '白胡椒粉', amount: '少许' }
      ],
      steps: [
        { text: '水开先烫肥牛卷10秒去浮油捞出；接着煮荞麦面4分钟捞出过温水备用。', timerSeconds: 240, timerLabel: '煮熟荞麦面' },
        { text: '锅刷极少油把西红柿丁炒2分钟成浓红酱，冲入2碗开水、生抽、盐烧开，放入青菜煮1分钟。', timerSeconds: 120, timerLabel: '熬浓番茄汤底' },
        { text: '放回荞麦面和去油肥牛卷烫热20秒，撒葱花胡椒粉开吃！' }
      ],
      tips: '肥牛卷提前沸水涮掉表面牛油沫再入番茄清汤，既过足了肥牛瘾又控住了脂肪！'
    },
    {
      id: 'fatloss-black-pepper-king-oyster-beef',
      name: '黑椒杏鲍菇彩椒滑牛柳（低油高蛋白小炒）',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 265, protein: 30, carbs: 13, fat: 10 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese'],
      icon: '🥩',
      color: '#FFF0E5',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手友好',
      taste: '黑椒嫩滑Q弹',
      desc: '切成骰子丁的杏鲍菇与瘦牛里脊同炒，两者的口感都是弹嫩多汁，一口下去全是满足感！',
      ingredients: [
        { id: 'beef_tenderloin', name: '牛里脊/吊龙', altIds: ['beef_steak', 'chicken_breast'], amount: '160g（切2厘米丁）', role: 'main' },
        { id: 'king_oyster', name: '杏鲍菇', altIds: ['button_mushroom'], amount: '1根（切2厘米骰子丁）', role: 'main' },
        { id: 'green_pepper', name: '青椒/彩椒', amount: '1个（切块）', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '4瓣（切片）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '现磨黑胡椒', amount: '1.5小勺' },
        { name: '淀粉', amount: '半勺（腌牛肉）' },
        { name: '橄榄油/食用油', amount: '1勺' }
      ],
      steps: [
        { text: '牛肉丁加半勺生抽、黑胡椒、淀粉抓匀腌8分钟。', timerSeconds: 480, timerLabel: '腌制牛肉丁' },
        { text: '不粘锅1勺油先下杏鲍菇丁和蒜片中火煎炒3分钟至表面金黄微焦。', timerSeconds: 180, timerLabel: '煎香杏鲍菇丁' },
        { text: '下牛肉丁和彩椒块大火快炒45秒变色，加1勺生抽、蚝油和黑胡椒翻匀即出锅！' }
      ],
      tips: '用不粘锅只需1勺油就能把杏鲍菇煎得焦黄喷香！'
    },
    {
      id: 'fatloss-spinach-egg-shrimp-soup',
      name: '晚间大餐后清肠汤：菠菜口蘑虾仁蛋花汤',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 175, protein: 23, carbs: 6, fat: 6 },
      fatLossCats: ['low_cal', 'warm_chinese'],
      icon: '🍲',
      color: '#EAF8EE',
      kitchenware: 'pot',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '极鲜清润',
      desc: '中午吃多了晚上喝这一大碗！仅175大卡却有23g优质蛋白质，口蘑+虾仁双重提鲜不放鸡精也巨好喝。',
      ingredients: [
        { id: 'shrimp', name: '虾仁', amount: '100g', role: 'main' },
        { id: 'spinach', name: '菠菜', amount: '150g', role: 'main' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', altIds: ['shiitake', 'enoki'], amount: '4朵（切片）', role: 'side' },
        { id: 'egg', name: '鸡蛋', amount: '1个（打散）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '1小勺' },
        { name: '白胡椒粉', amount: '少许' },
        { name: '香油', amount: '2滴' }
      ],
      steps: [
        { text: '水开先焯菠菜30秒去草酸捞出；汤锅几滴油干煎口蘑片2分钟出鲜汁，冲入2碗开水。', timerSeconds: 120, timerLabel: '煎口蘑熬鲜汤' },
        { text: '放入虾仁煮90秒变红，下菠菜并淋入蛋花，加盐和白胡椒粉关火！' }
      ],
      tips: '口蘑切片干煎到边缘微黄再冲开水，汤底鲜度不输老母鸡汤！'
    },
    {
      id: 'fatloss-steamed-pumpkin-egg-custard',
      name: '免糖治愈甜品主食：贝贝南瓜盅蒸牛奶蛋羹',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 210, protein: 12, carbs: 26, fat: 6 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'warm_chinese'],
      icon: '🎃',
      color: '#FFF6DE',
      kitchenware: 'steamer',
      time: '25分钟',
      difficulty: '新手友好',
      taste: '奶香板栗甜滑',
      desc: '减脂期嘴馋想吃布丁甜品就做它！不加一粒糖，全靠贝贝南瓜的天然板栗甜融合嫩滑奶蛋羹。',
      ingredients: [
        { id: 'pumpkin', name: '贝贝南瓜', amount: '1个迷你贝贝南瓜（约250g）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个', role: 'main' },
        { id: 'milk', name: '牛奶/无糖酸奶', amount: '80ml纯牛奶', role: 'main' }
      ],
      seasonings: [
        { name: '无需任何糖盐', amount: '天然奶香清甜' }
      ],
      steps: [
        { text: '贝贝南瓜洗净切开顶盖挖去瓜瓤成南瓜盅，先上蒸锅大火空蒸15分钟至八成熟。', timerSeconds: 900, timerLabel: '预蒸贝贝南瓜盅' },
        { text: '鸡蛋与纯牛奶搅匀过筛倒入热南瓜盅内，继续中小火蒸10分钟至奶蛋凝固，切瓣连皮带羹一起吃！', timerSeconds: 600, timerLabel: '蒸嫩牛奶蛋羹' }
      ],
      tips: '先空蒸南瓜15分钟再倒奶蛋液，否则南瓜熟了蛋液早就蒸老起蜂窝了！'
    },
    {
      id: 'fatloss-blanched-lettuce-garlic',
      name: '五分钟百卡绿叶菜：广式少油蒜蓉白灼生菜',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 95, protein: 3, carbs: 8, fat: 5 },
      fatLossCats: ['low_cal', 'warm_chinese'],
      icon: '🥬',
      color: '#E6F9EE',
      kitchenware: 'pot',
      time: '5分钟',
      difficulty: '有手就会',
      taste: '脆嫩爽口不吸油',
      desc: '炒生菜吸油多，白灼生菜整盘不到100大卡！沸水烫15秒锁住咔嚓清脆与翠绿。',
      ingredients: [
        { id: 'lettuce', name: '生菜/沙拉菜', amount: '1大颗球生菜或罗马生菜', role: 'main' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切蒜末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '蚝油', amount: '半勺' },
        { name: '食用油', amount: '半勺' }
      ],
      steps: [
        { text: '锅中水沸加半小勺盐，放入洗净的生菜【默数15秒】立刻捞出沥干装盘（久烫必发黑软烂）！', timerSeconds: 15, timerLabel: '白灼生菜15秒' },
        { text: '小锅半勺油炒香蒜末，加生抽、蚝油和2勺水煮沸淋在脆生菜上即成！' }
      ],
      tips: '球生菜白灼时间千万别超过20秒，断生即捞最脆甜！'
    },
    {
      id: 'fatloss-winter-melon-shrimp-soup',
      name: '轻体消水肿刷脂汤：冬瓜甜玉米鲜虾仁清汤',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 165, protein: 24, carbs: 12, fat: 2 },
      fatLossCats: ['low_cal', 'warm_chinese'],
      icon: '🍈',
      color: '#E9F8F3',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '清甜消肿高蛋白',
      desc: '冬瓜含丙醇二酸与高钾利水消肿，搭配鲜甜玉米和虾仁，脂肪含量仅2g！',
      ingredients: [
        { id: 'winter_melon', name: '冬瓜', amount: '300g（去皮切薄片）', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '130g', role: 'main' },
        { id: 'corn', name: '甜玉米', amount: '半根切小段（或1把玉米粒）', role: 'side' },
        { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '食盐', amount: '1小勺' },
        { name: '白胡椒粉', amount: '少许' }
      ],
      steps: [
        { text: '汤锅2碗水放入姜片、冬瓜片和甜玉米中火煮8分钟至冬瓜半透明。', timerSeconds: 480, timerLabel: '煮透冬瓜甜玉米' },
        { text: '下虾仁煮90秒变红熟透，加盐、白胡椒粉和葱花即可清爽开喝！', timerSeconds: 90, timerLabel: '汆熟鲜虾仁' }
      ],
      tips: '几乎零油却靠甜玉米和虾仁煮出天然甘甜鲜汤！'
    },
    {
      id: 'fatloss-broccoli-tofu-salad',
      name: '日式焙煎芝麻风味：西兰花拌老豆腐高钙轻食',
      cuisine: 'jp_kr',
      isFatLoss: true,
      nutrition: { kcal: 215, protein: 18, carbs: 12, fat: 11 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🥦',
      color: '#EAF8ED',
      kitchenware: 'pot',
      time: '10分钟',
      difficulty: '新手必学',
      taste: '芝麻醇香清爽',
      desc: '日本主妇常备的高钙高纤维素食小菜！焯熟的老豆腐压碎裹在碧绿西兰花上，香醇不寡淡。',
      ingredients: [
        { id: 'broccoli', name: '西兰花', amount: '200g（剪小朵）', role: 'main' },
        { id: 'tofu', name: '豆腐', amount: '150g北豆腐/老豆腐', role: 'main' },
        { id: 'sesame', name: '白芝麻', amount: '1勺（用擀面杖压碎香气翻十倍！）', role: 'side' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '香醋', amount: '1勺' },
        { name: '香油', amount: '半勺' }
      ],
      steps: [
        { text: '沸水先下老豆腐煮2分钟捞出沥干压成粗块；同锅水下西兰花焯1分钟捞出沥干。', timerSeconds: 120, timerLabel: '焯熟豆腐与西兰花' },
        { text: '将熟白芝麻压碎，拌入生抽、香醋、香油，与温热的豆腐碎和西兰花抓拌均匀即可！' }
      ],
      tips: '熟白芝麻稍微碾碎再拌豆腐，不用买高热量的瓶装焙煎芝麻酱也有超浓芝麻香！'
    },
    {
      id: 'fatloss-zucchini-mushroom-chicken',
      name: '清爽低卡小炒：西葫芦口蘑滑炒鸡胸肉片',
      cuisine: 'chinese',
      isFatLoss: true,
      nutrition: { kcal: 235, protein: 31, carbs: 10, fat: 7 },
      fatLossCats: ['high_protein', 'low_cal', 'warm_chinese'],
      icon: '🥒',
      color: '#EAF8EF',
      kitchenware: 'wok',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '清甜滑嫩下饭',
      desc: '清炒家常味减脂菜！西葫芦清甜多汁、口蘑鲜美、鸡胸片滑嫩，配一小碗杂粮饭超舒服。',
      ingredients: [
        { id: 'chicken_breast', name: '鸡胸肉', amount: '150g（切薄片）', role: 'main' },
        { id: 'zucchini', name: '西葫芦', amount: '半根（切薄半圆片）', role: 'main' },
        { id: 'button_mushroom', name: '口蘑/白蘑菇', altIds: ['shiitake', 'wood_ear'], amount: '4朵（切片）', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（切片）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '食盐', amount: '半小勺' },
        { name: '淀粉', amount: '半勺（鸡片上浆锁嫩）' },
        { name: '食用油', amount: '1小勺' }
      ],
      steps: [
        { text: '鸡胸薄片加半勺生抽、半勺淀粉和1勺清水抓匀上浆；水开将鸡片滑烫30秒变白捞出（免油滑肉法！）。' },
        { text: '不粘锅1小勺油爆蒜片，下口蘑片和西葫芦片大火炒90秒变软，倒回嫩鸡片加盐和1勺生抽翻匀出锅！', timerSeconds: 90, timerLabel: '快炒西葫芦口蘑' }
      ],
      tips: '用“沸水滑烫30秒”代替传统“宽油滑肉”，省下200大卡油脂且鸡胸肉片一样嫩滑如豆腐！'
    },
    {
      id: 'fatloss-cabbage-tomato-fatburn-soup',
      name: '高蛋白升级版欧美刷脂蔬菜浓汤（番茄包菜西芹鸡胸汤）',
      cuisine: 'western',
      isFatLoss: true,
      nutrition: { kcal: 195, protein: 24, carbs: 16, fat: 4 },
      fatLossCats: ['low_cal', 'global_salad', 'warm_chinese'],
      icon: '🍲',
      color: '#FFEAE3',
      kitchenware: 'pot',
      time: '20分钟',
      difficulty: '新手必学',
      taste: '酸甜鲜蔬饱腹',
      desc: '在经典欧美蔬菜刷脂汤基础上加入鸡胸肉丁补充蛋白质，掉秤不掉肌肉，一大锅吃到撑不到200大卡！',
      ingredients: [
        { id: 'tomato', name: '西红柿', amount: '2个（切块）', role: 'main' },
        { id: 'cabbage', name: '包菜/紫甘蓝', amount: '1/4颗（切块）', role: 'main' },
        { id: 'chicken_breast', name: '鸡胸肉', altIds: ['shrimp', 'tofu'], amount: '100g（切丁）', role: 'main' },
        { id: 'celery', name: '芹菜/西芹', amount: '1根（切丁）', role: 'side' },
        { id: 'onion', name: '洋葱', amount: '1/4个（切块）', role: 'optional' }
      ],
      seasonings: [
        { name: '食盐', amount: '1小勺' },
        { name: '黑胡椒', amount: '1小勺' },
        { name: '橄榄油', amount: '半小勺' }
      ],
      steps: [
        { text: '汤锅半小勺油炒香洋葱和西红柿2分钟出红汁，冲入2.5碗开水，放入包菜和西芹丁中火煮10分钟至软甜。', timerSeconds: 600, timerLabel: '熬煮刷脂蔬菜汤' },
        { text: '下鸡胸肉丁再煮2分钟熟嫩，加盐和大量现磨黑胡椒即可热乎开喝！', timerSeconds: 120, timerLabel: '滑熟鸡胸肉丁' }
      ],
      tips: '平台期晚餐连续两三天喝这碗高纤高蛋白蔬菜汤，身体轻盈感肉眼可见！'
    }
  ];

  window.DEFAULT_RECIPES = (window.DEFAULT_RECIPES || []).concat(GLOBAL_AND_FATLOSS_RECIPES);
})();
