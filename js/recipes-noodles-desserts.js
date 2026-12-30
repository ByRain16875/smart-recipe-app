/**
 * 面食大全（汤面/拌面/炒面/扯面/米粉）+ 传统面点（包子/馒头/花卷/水饺/煎饺/馄饨/烙饼）
 * + 家常零失败甜点（电饭煲蛋糕甜羹 / 空气炸锅&烤箱蛋挞巴斯克烤奶苹果派 / 平底锅免烤甜品）
 * 共新增 50 道保姆级配方，并为原有面食/甜点打通专区分类标签！
 */
(function () {
  // 1. 为已有菜谱中的面条类与烤甜品类补充面点甜品专区分类标签 pastryDessertCat
  const EXISTING_PASTRY_PATCH = {
    'tomato-egg-noodles': 'noodles',
    'braised-noodles-beans': 'noodles',
    'western-bolognese-pasta': 'noodles',
    'western-creamy-bacon-mushroom-pasta': 'noodles',
    'western-garlic-olive-shrimp-pasta': 'noodles',
    'western-black-pepper-beef-pasta': 'noodles',
    'jp-curry-beef-udon': 'noodles',
    'jp-yaki-udon-pork-cabbage': 'noodles',
    'jp-cold-soba-shrimp-cucumber': 'noodles',
    'kr-cold-spicy-soba-beef': 'noodles',
    'fatloss-tomato-beef-soba-soup': 'noodles',
    'western-baked-sweet-potato-cheese': 'airfryer_oven_sweet',
    'airfryer-sweet-potato': 'airfryer_oven_sweet',
    'fatloss-steamed-pumpkin-egg-custard': 'no_oven_sweet',
    'western-french-toast-milk': 'no_oven_sweet'
  };

  if (Array.isArray(window.DEFAULT_RECIPES)) {
    window.DEFAULT_RECIPES.forEach((r) => {
      if (EXISTING_PASTRY_PATCH[r.id]) {
        r.pastryDessertCat = EXISTING_PASTRY_PATCH[r.id];
      }
    });
  }

  // 2. 新增 50 道面条、包子馒头水饺面点与电饭煲/空气炸锅/烤箱家常甜点
  const NOODLES_PASTRIES_DESSERTS = [
    // ==================== 🍜 各种面条与米粉大全 (14道) ====================
    {
      id: 'noodle-old-beijing-zhajiang',
      name: '老北京小碗干炸五花肉丁炸酱面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFF1E2',
      kitchenware: 'wok',
      time: '25分钟',
      difficulty: '经典名面',
      taste: '酱香浓郁筋道',
      desc: '半肥半瘦五花肉丁小火慢炸出油润肉酱，配爽脆黄瓜胡萝卜菜码拌手擀面或鲜切面，香绝了！',
      ingredients: [
        { id: 'noodles', name: '挂面/鲜切面', altIds: ['wide_noodles', 'alkaline_noodles'], cutTip: '手擀面或粗鲜切面最筋道，挂面煮至八分熟亦可', amount: '250g', role: 'main' },
        { id: 'pork_belly', name: '五花肉', altIds: ['pork_minced', 'pork_collar'], cutTip: '去皮三层五花肉手切黄豆大小肉丁最香', amount: '200g（切小丁）', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '1根（切细丝做菜码）', role: 'side' },
        { id: 'carrot', name: '胡萝卜', altIds: ['edamame'], amount: '半根（切丝或焯熟青豆，可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '3根（大量葱花是灵魂！）', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '2片（切细末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '黄豆酱/干黄酱', amount: '3勺' },
        { name: '甜面酱', amount: '2勺' },
        { name: '白糖', amount: '1勺（中和咸味提亮酱色）' },
        { name: '料酒', amount: '1勺' },
        { name: '食用油', amount: '2勺' }
      ],
      steps: [
        { text: '碗中把3勺黄豆酱+2勺甜面酱+半碗清水提前澥开搅匀。' },
        { text: '锅热油下五花肉丁中小火煸炒4分钟逼出透明猪油至肉丁微焦，下姜末和一半葱花爆香烹入料酒。', timerSeconds: 240, timerLabel: '煸香五花肉丁' },
        { text: '倒入调好的酱汁和1勺白糖，转最小火边搅边咕嘟熬炸8分钟，直到酱油分离、红褐油亮，关火撒入剩余生葱花激出葱香！', timerSeconds: 480, timerLabel: '小火慢熬炸酱' },
        { text: '另起锅沸水下面条煮熟捞出（喜凉爽可过凉白开），码上黄瓜丝，浇两大勺浓香肉丁炸酱拌匀开吃！' }
      ],
      tips: '炸酱灵魂两步：①黄豆酱和甜面酱 3:2 混合 ②一半葱花先炸香，另一半生葱花在关火瞬间撒入余温焖香！'
    },
    {
      id: 'noodle-shaanxi-youpo-wide',
      name: '陕西油泼辣子宽扯面 / Biangbiang面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFEAE2',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '蒜香酸辣过瘾',
      desc: '滚油“滋啦”一声泼在粗辣椒面和蒜末葱花上，香味瞬间穿透整间厨房！（附现成宽面&自揉扯面法）',
      ingredients: [
        {
          id: 'wide_noodles',
          name: '宽面/刀削/扯面',
          altIds: ['flour', 'noodles'],
          cutTip: '买现成裤带宽面/刀削面10分钟搞定；若用面粉自制：面粉200g+水105g+盐2g揉光抹油醒30分钟即可拉扯成宽带面！',
          amount: '200g',
          role: 'main'
        },
        { id: 'greens', name: '青菜/上海青', altIds: ['napa_cabbage', 'spinach'], amount: '3棵', role: 'side' },
        { id: 'garlic', name: '大蒜', amount: '5瓣（剁成细蒜末堆面顶！）', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切葱花）', role: 'aromatic' },
        { id: 'sesame', name: '白芝麻', amount: '1勺（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '粗细辣椒面', amount: '1.5勺（秦椒辣椒面最香不燥辣）' },
        { name: '生抽', amount: '2勺（垫碗底）' },
        { name: '陈醋/香醋', amount: '2勺（垫碗底）' },
        { name: '食盐', amount: '半小勺' },
        { name: '菜籽油/食用油', amount: '2.5勺（烧热泼油）' }
      ],
      steps: [
        { text: '大深碗底先放入2勺生抽、2勺陈醋和半小勺盐打底。' },
        { text: '宽面沸水下锅煮3~4分钟（出锅前40秒丢入小青菜同烫断生），捞入调好底汁的大碗中。', timerSeconds: 210, timerLabel: '煮筋道宽面' },
        { text: '在热面条正中央集中堆上小山状的：葱花 + 大量蒜末 + 白芝麻 + 1.5勺辣椒面！' },
        { text: '小锅将2.5勺油烧至微微冒烟（约八成热），分两次“滋啦——”均匀浇在辣椒面和蒜末上，立刻趁热拌匀开炫！' }
      ],
      tips: '生抽和陈醋一定要先垫在碗底，千万别堆在顶上直接拿热油泼酱油醋（会发苦）！'
    },
    {
      id: 'noodle-shanghai-scallion-oil',
      name: '老上海焦香葱油开洋拌面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFF4E0',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '葱香咸甜浓郁',
      desc: '一把小葱熬出可以用一周的万能本帮葱油汁！裹在筋道细面上根根油亮喷香。',
      ingredients: [
        { id: 'noodles', name: '挂面/鲜切面', altIds: ['alkaline_noodles'], amount: '180g（细圆面最佳）', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', cutTip: '必须选细绿香葱（主要取葱绿部分切长段）', amount: '1大把小葱（约100g）', role: 'main' },
        { id: 'shrimp', name: '虾仁', amount: '少许（或干虾米开洋增鲜，可选）', role: 'optional' },
        { id: 'egg', name: '鸡蛋', amount: '1个（煎荷包蛋搭面，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '3勺' },
        { name: '老抽', amount: '1.5勺' },
        { name: '白糖', amount: '1勺（提鲜灵魂）' },
        { name: '食用油', amount: '4勺' }
      ],
      steps: [
        { text: '小葱洗净【彻底擦干水分】切长段；碗中调好酱汁：3勺生抽 + 1.5勺老抽 + 1勺白糖搅匀。' },
        { text: '冷锅倒入4勺油和葱段，中小火耐心慢熬6分钟至小葱变为深褐焦脆（别烧糊发黑）。', timerSeconds: 360, timerLabel: '小火慢熬焦香葱油' },
        { text: '转最小火倒入调好的酱油糖汁，咕嘟冒泡熬1分钟关火即成浓郁葱油酱！' },
        { text: '细面条沸水煮3分钟捞出沥干，舀上2~3大勺葱油酱和焦脆葱段拌匀即成！', timerSeconds: 180, timerLabel: '煮细面条' }
      ],
      tips: '小葱下油锅前一定要擦干水防溅油；熬到深褐色微脆时立刻转最小火倒酱油！'
    },
    {
      id: 'noodle-chongqing-xiaomian',
      name: '山城街头麻辣鲜香重庆小面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🌶️',
      color: '#FFE8E0',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手友好',
      taste: '麻辣鲜香红亮',
      desc: '重庆小面的灵魂全在碗底那勺复合麻辣红油佐料！配脆花生和空心菜/小青菜巴适得板。',
      ingredients: [
        { id: 'alkaline_noodles', name: '碱水面/热干面', altIds: ['noodles'], cutTip: '重庆水叶子碱水面最地道，普通鲜面或挂面亦可', amount: '160g', role: 'main' },
        { id: 'greens', name: '青菜/上海青', altIds: ['lettuce', 'spinach'], amount: '3棵', role: 'side' },
        { id: 'peanuts', name: '花生/坚果', amount: '1小把熟花生米（压碎）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（捣成蒜泥水！）', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '1片（切细末）', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '油泼辣子/辣椒油', amount: '2勺' },
        { name: '花椒粉/花椒油', amount: '1小勺' },
        { name: '生抽', amount: '2勺' },
        { name: '猪油或香油（增香灵魂）', amount: '半勺' },
        { name: '芝麻酱（可选增醇）', amount: '半小勺' },
        { name: '食盐', amount: '少许' }
      ],
      steps: [
        { text: '蒜泥加2勺温水泡成姜蒜水；面碗底放入：姜蒜水、2勺生抽、2勺红油辣子、花椒粉、半勺猪油/香油、花生碎和葱花。' },
        { text: '锅中水沸先舀大半碗滚烫面汤冲入调料碗激出香味。' },
        { text: '下碱水面和青菜大火煮2.5分钟断生（小面讲究略带筋骨不煮烂），挑入红汤碗中即可开嗦！', timerSeconds: 150, timerLabel: '快煮碱水面' }
      ],
      tips: '用“姜蒜水”代替干蒜粒，蒜香能均匀融入每一口红汤而不呛口！'
    },
    {
      id: 'noodle-wuhan-reganmian',
      name: '武汉过早浓醇芝麻酱热干面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFF2DF',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '麻酱浓香挂面',
      desc: '掌握芝麻酱澥开的黄金顺滑秘诀，在家也能拌出根根裹满浓酱、干香劲道的武汉热干面！',
      ingredients: [
        { id: 'alkaline_noodles', name: '碱水面/热干面', altIds: ['noodles'], amount: '180g', role: 'main' },
        { id: 'sesame_paste', name: '芝麻酱/花生酱', amount: '2.5大勺纯芝麻酱', role: 'main' },
        { id: 'carrot', name: '胡萝卜', altIds: ['cucumber', 'green_beans'], amount: '少许切脆丁（或酸豆角萝卜干，可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '香油', amount: '1.5勺（澥芝麻酱不干坨秘诀！）' },
        { name: '生抽', amount: '2勺' },
        { name: '老抽', amount: '半勺（正宗深褐酱色关键）' },
        { name: '香醋', amount: '半勺' },
        { name: '白糖', amount: '半小勺' },
        { name: '辣椒油（可选）', amount: '1勺' }
      ],
      steps: [
        { text: '澥顺滑麻酱：2.5勺芝麻酱先加1.5勺香油顺时针搅匀（以油化酱最丝滑），再分次加入2勺生抽、半勺老抽、白糖和3勺温水搅成酸奶状。' },
        { text: '碱水面沸水下锅煮至八成熟（约2~3分钟，中间留一点点白芯最劲道），捞出沥干拌半勺油抖散防粘。', timerSeconds: 160, timerLabel: '煮八分熟热干面' },
        { text: '趁滚烫浇满澥好的芝麻酱、半勺香醋、辣椒油和大量葱花，迅速上下挑拌5秒让每根面裹满麻酱！' }
      ],
      tips: '热干面拌好后一定要在30秒内趁热吃，放久了麻酱凝固就拌不开啦！'
    },
    {
      id: 'noodle-taiwan-braised-beef',
      name: '眷村风味浓汤大块红烧牛腩面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🥩',
      color: '#FFEAE0',
      kitchenware: 'pot',
      time: '65分钟',
      difficulty: '进阶名面',
      taste: '浓汤酥肉微辣',
      desc: '广告片里梦想中的大块红烧牛肉面！牛腩炖到一咬爆汁，汤底醇厚鲜香。',
      ingredients: [
        { id: 'wide_noodles', name: '宽面/刀削/扯面', altIds: ['noodles'], amount: '200g', role: 'main' },
        { id: 'beef_brisket', name: '牛腩', altIds: ['beef_shank'], amount: '450g（切大麻将块）', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '1个（炒化进汤底解腻增鲜，可选）', role: 'optional' },
        { id: 'greens', name: '青菜/上海青', amount: '4棵', role: 'side' },
        { id: 'ginger', name: '生姜', amount: '5片', role: 'aromatic' },
        { id: 'garlic', name: '大蒜', amount: '4瓣', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '3根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '豆瓣酱/黄豆酱', amount: '1.5勺' },
        { name: '生抽', amount: '3勺' },
        { name: '老抽', amount: '1勺' },
        { name: '冰糖', amount: '10g' },
        { name: '料酒', amount: '2勺' },
        { name: '八角/香叶', amount: '各1个' }
      ],
      steps: [
        { text: '牛腩大块冷水焯水3分钟温水洗净；锅热油炒香姜蒜葱和1.5勺豆瓣酱（及西红柿块），下牛腩、冰糖、生抽、老抽炒上色。', timerSeconds: 180, timerLabel: '牛腩焯水' },
        { text: '冲入4大碗开水和八角香叶，盖盖小火慢炖55分钟至牛腩酥烂浓汤飘香。', timerSeconds: 3300, timerLabel: '慢炖红烧牛肉汤' },
        { text: '另起清水锅煮熟宽面和青菜捞入大碗，浇入滚烫红烧牛腩原汤与大块牛肉，撒葱花开吃！' }
      ],
      tips: '一定用另一个清水锅单独煮面条，不要把生面条直接丢进红烧牛肉原汤里煮浑！'
    },
    {
      id: 'noodle-sichuan-dandan',
      name: '成都老字号红油肉末花生担担面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFE9E0',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '酥香麻辣咸鲜',
      desc: '煸得酥脆干香的猪肉末臊子，盖在吸满麻酱红油汁的细面上，每一口都香迷糊了！',
      ingredients: [
        { id: 'alkaline_noodles', name: '碱水面/热干面', altIds: ['noodles'], amount: '160g（细面最佳）', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', amount: '120g', role: 'main' },
        { id: 'greens', name: '青菜/上海青', amount: '2棵', role: 'side' },
        { id: 'peanuts', name: '花生/坚果', amount: '1把熟花生压碎', role: 'optional' },
        { id: 'sesame_paste', name: '芝麻酱/花生酱', amount: '半勺（增香挂汁，可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣（蒜泥）', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '香醋', amount: '1勺' },
        { name: '辣椒油', amount: '2勺' },
        { name: '花椒粉', amount: '半小勺' },
        { name: '料酒', amount: '1勺' }
      ],
      steps: [
        { text: '炒酥肉臊：锅少油下猪肉末中火炒3分钟逼干水汽至微黄酥脆，烹1勺料酒和1勺生抽炒香盛出。', timerSeconds: 180, timerLabel: '煸炒酥香肉臊' },
        { text: '调担担碗底：1.5勺生抽 + 1勺香醋 + 2勺辣椒油 + 花椒粉 + 蒜泥（+半勺麻酱）+ 3勺热面汤搅匀。' },
        { text: '细面与青菜煮2.5分钟捞入碗中，铺上酥肉臊、花生碎和葱花拌匀开吃！' }
      ],
      tips: '担担面的肉末一定要把水分彻底炒干炒酥（四川叫“脆臊”），拌面才香！'
    },
    {
      id: 'noodle-cantonese-beef-chow-fun',
      name: '广式酒楼猛火干炒牛河',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🥢',
      color: '#FFF0E2',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '进阶家常',
      taste: '锅气酱香滑嫩',
      desc: '掌握“筷子抖散不用铲切”的秘诀，在家不粘锅也能炒出不断粉、油亮够镬气的干炒牛河！',
      ingredients: [
        { id: 'rice_noodles', name: '米粉/米线/河粉', cutTip: '选新鲜宽沙河粉（提前用手逐条撕开不要拿水泡）', amount: '350g鲜河粉', role: 'main' },
        { id: 'beef_tenderloin', name: '牛里脊/吊龙', altIds: ['beef_roll'], amount: '180g（逆纹切大片）', role: 'main' },
        { id: 'onion', name: '洋葱', amount: '半个（切丝增香）', role: 'side' },
        { id: 'chives', name: '韭菜', altIds: ['scallion'], amount: '1小把（切长段，或葱段豆芽）', role: 'side' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '老抽', amount: '1勺（红亮酱色核心）' },
        { name: '蚝油', amount: '1勺' },
        { name: '白糖', amount: '半小勺' },
        { name: '淀粉', amount: '1勺（腌牛肉）' },
        { name: '食用油', amount: '2.5勺' }
      ],
      steps: [
        { text: '牛肉片加半勺生抽、半勺蚝油、1勺淀粉和1勺油腌8分钟；鲜河粉用手轻轻撕散成单条。', timerSeconds: 480, timerLabel: '腌嫩牛肉片' },
        { text: '热锅滑炒牛肉片20秒至七八成熟盛出。' },
        { text: '余油大火炒香洋葱丝，倒入河粉，沿锅边淋入生抽和老抽，【用长筷子】快速挑抖翻拌90秒上色（用锅铲硬铲会把河粉铲碎！）。', timerSeconds: 90, timerLabel: '大火筷子抖炒河粉' },
        { text: '倒回牛肉片、韭菜/葱段和半小勺糖大火合抖20秒断生出锅！' }
      ],
      tips: '炒河粉全程用筷子挑抖代替锅铲翻切，河粉完整不断、根根挂满酱色！'
    },
    {
      id: 'noodle-nightmarket-fried-chowmein',
      name: '夜市大排档锅气鸡蛋火腿包菜炒面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFF3E0',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '焦香爽滑下饭',
      desc: '深夜校门口路边摊同款铁板炒面！面条干爽不粘锅，鸡蛋包菜火腿香溢满屋。',
      ingredients: [
        { id: 'alkaline_noodles', name: '碱水面/热干面', altIds: ['noodles', 'instant_ramen'], amount: '200g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
        { id: 'cabbage', name: '包菜/紫甘蓝', altIds: ['greens'], amount: '1/4颗（切丝）', role: 'main' },
        { id: 'sausage', name: '火腿肠/午餐肉', altIds: ['cured_pork'], amount: '1~2根（斜切片）', role: 'optional' },
        { id: 'carrot', name: '胡萝卜', amount: '少许切丝（可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '老抽', amount: '半勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '孜然粉/辣椒面（夜摊灵魂可选）', amount: '半小勺' },
        { name: '食用油', amount: '2.5勺' }
      ],
      steps: [
        { text: '炒面不粘锅第一秘诀：面条水开下锅只煮到【七成熟】（约90秒），捞出立即过冷水冲凉沥干，拌1勺食用油抖散！', timerSeconds: 90, timerLabel: '七分熟煮面过凉' },
        { text: '热锅热油先把鸡蛋炒成焦香块，下火腿肠片和包菜丝大火炒1分钟至半软。' },
        { text: '倒入拌过油的面条，淋生抽、老抽、蚝油（及半小勺孜然粉），用筷子大火抖炒90秒干香出锅！', timerSeconds: 90, timerLabel: '猛火抖炒入味' }
      ],
      tips: '面条七分熟捞出过凉水并拌1勺油，哪怕普通铁锅炒也根根分明绝不粘底！'
    },
    {
      id: 'noodle-jiangnan-yangchun',
      name: '江南五分钟极简葱香阳春面（配溏心荷包蛋）',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFF8E6',
      kitchenware: 'pot',
      time: '8分钟',
      difficulty: '有手就会',
      taste: '汤清酱鲜暖胃',
      desc: '最考验返璞归真功力的早餐清汤面，碗底一勺熟油酱油冲入滚沸开水，鲜香扑鼻。',
      ingredients: [
        { id: 'noodles', name: '挂面/鲜切面', amount: '120g龙须细挂面', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个', role: 'optional' },
        { id: 'greens', name: '青菜/上海青', amount: '1~2棵（可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切细葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺' },
        { name: '猪油或香油（阳春面灵魂）', amount: '半勺' },
        { name: '食盐', amount: '少许' },
        { name: '白胡椒粉', amount: '少许' }
      ],
      steps: [
        { text: '大面碗放入细葱花、2勺生抽、半勺猪油（或香油）、少许盐和白胡椒粉；先冲入1大碗刚烧开的【纯沸水】化开汤底（别用浑浊煮面汤！）。' },
        { text: '锅中沸水下面条（及荷包蛋、青菜）煮2.5分钟，将面条挑起整齐折叠卧入清亮酱汤碗中即可！', timerSeconds: 150, timerLabel: '煮细挂面' }
      ],
      tips: '用“纯沸开水”冲汤底，面条单独煮好捞进去，汤色才会像镜子一样清亮红润不粘糊！'
    },
    {
      id: 'noodle-shredded-chicken-sesame-cold',
      name: '川味消暑麻酱红油鸡丝黄瓜凉面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#EDF9F0',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '冰爽麻酱酸辣',
      desc: '夏天没胃口救星！风扇吹凉的筋道油亮凉面，盖满嫩鸡胸丝与脆黄瓜丝，浇上蒜水麻酱红油绝了。',
      ingredients: [
        { id: 'alkaline_noodles', name: '碱水面/热干面', altIds: ['noodles', 'soba_noodles'], amount: '180g', role: 'main' },
        { id: 'chicken_breast', name: '鸡胸肉', altIds: ['chicken_leg'], amount: '150g', role: 'main' },
        { id: 'cucumber', name: '黄瓜', amount: '1根（切丝）', role: 'main' },
        { id: 'sesame_paste', name: '芝麻酱/花生酱', amount: '1.5勺（可选）', role: 'optional' },
        { id: 'peanuts', name: '花生/坚果', amount: '少许花生碎（可选）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '4瓣（切末泡2勺凉白开成蒜水）', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '陈醋/香醋', amount: '2勺' },
        { name: '白糖', amount: '半勺' },
        { name: '辣椒油', amount: '1.5勺' },
        { name: '熟菜籽油/香油', amount: '1.5勺（扇凉拌面用）' }
      ],
      steps: [
        { text: '鸡胸肉冷水加姜葱煮10分钟熟透捞出泡凉撕成细鸡丝。', timerSeconds: 600, timerLabel: '煮嫩鸡胸肉' },
        { text: '面条水开煮2.5分钟至刚断生捞出，拌入1.5勺熟油用筷子对着风扇不断挑起抖散扇凉（四川传统扇凉面不泡水最劲道！）。' },
        { text: '面条铺上鸡丝黄瓜丝，浇上澥开的麻酱+蒜水+生抽+陈醋+白糖+辣椒油拌匀！' }
      ],
      tips: '正宗川味凉面不过冷水，趁热拌熟油用风扇吹凉，面条又Q又吸汁！'
    },
    {
      id: 'noodle-mushroom-pork-topping',
      name: '江南浓鲜香菇肉丝浇头汤面',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍄',
      color: '#FFF5E5',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '菌香肉嫩鲜美',
      desc: '现炒一碗滑嫩多汁的香菇肉丝“过桥浇头”盖在清汤细面上，鲜得眉毛都要掉下来！',
      ingredients: [
        { id: 'noodles', name: '挂面/鲜切面', amount: '180g', role: 'main' },
        { id: 'pork_tenderloin', name: '猪里脊', altIds: ['pork_lean', 'pork_collar'], amount: '150g（切细丝）', role: 'main' },
        { id: 'shiitake', name: '香菇', altIds: ['king_oyster', 'wood_ear'], amount: '5朵（切丝）', role: 'main' },
        { id: 'greens', name: '青菜/上海青', amount: '2棵', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '2.5勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '淀粉', amount: '1勺（腌肉丝）' },
        { name: '白糖', amount: '少许提鲜' }
      ],
      steps: [
        { text: '肉丝加1勺生抽、1勺淀粉封少许油腌5分钟；热油滑炒肉丝与香菇丝2分钟，加蚝油和半碗水咕嘟1分钟盛出作浇头。', timerSeconds: 180, timerLabel: '炒香菇肉丝浇头' },
        { text: '煮熟细面与青菜盛入放了1勺生抽和清汤的面碗，顶上盖满连汤带汁的香菇肉丝浇头！' }
      ],
      tips: '炒浇头时留小半碗浓郁菌菇肉汁，浇进面汤里一碗面瞬间升华！'
    },
    {
      id: 'noodle-yunnan-tomato-beef-ricenoodle',
      name: '云南风味酸爽番茄肉酱肥牛米线',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍜',
      color: '#FFEAE3',
      kitchenware: 'pot',
      time: '18分钟',
      difficulty: '新手友好',
      taste: '酸爽浓醇滑溜',
      desc: '爽滑Q弹的米线吸饱浓郁番茄肉末红汤，铺上嫩肥牛和韭菜生菜，酸辣开胃一滴汤不剩！',
      ingredients: [
        { id: 'rice_noodles', name: '米粉/米线/河粉', amount: '200g米线（干米线需提前泡软）', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '2个（切碎丁）', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['beef_roll', 'beef_minced'], amount: '120g（或肥牛卷）', role: 'main' },
        { id: 'lettuce', name: '生菜/沙拉菜', altIds: ['chives', 'enoki'], amount: '1把（或韭菜段）', role: 'optional' },
        { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '豆瓣酱（不吃辣可换番茄酱）', amount: '1勺' },
        { name: '生抽', amount: '2勺' },
        { name: '食盐', amount: '1小勺' }
      ],
      steps: [
        { text: '汤锅热油炒散肉末和蒜末，加1勺豆瓣酱炒出红油，下西红柿丁炒2分钟成浓红肉酱汤底，冲入2.5碗开水烧沸。', timerSeconds: 120, timerLabel: '熬浓番茄肉酱汤' },
        { text: '放入泡软的米线煮3~4分钟至软滑（出锅前30秒烫熟生菜/韭菜），撒葱花开嗦！', timerSeconds: 210, timerLabel: '煮滑溜米线' }
      ],
      tips: '干米线提前温水泡30分钟，下锅只需煮3分钟就软弹爽滑不断条！'
    },
    {
      id: 'noodle-hk-spam-egg-instant',
      name: '港式茶餐厅葱油餐蛋拌公仔面（神级泡面吃法）',
      cuisine: 'chinese',
      pastryDessertCat: 'noodles',
      icon: '🍳',
      color: '#FFF4DF',
      kitchenware: 'wok',
      time: '10分钟',
      difficulty: '有手就会',
      taste: '葱香焦脆流心',
      desc: '把三块钱一包的方便面做出香港冰室38港币的招牌水准！厚切焦脆午餐肉+流心蛋+灵魂绿葱姜茸。',
      ingredients: [
        { id: 'instant_ramen', name: '方便面/公仔面', altIds: ['noodles'], amount: '1~2块方便面饼（丢掉粉包不用或只用1/4！）', role: 'main' },
        { id: 'sausage', name: '火腿肠/午餐肉', amount: '2片厚切午餐肉', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个', role: 'main' },
        { id: 'greens', name: '青菜/上海青', amount: '2棵（可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '3根（剁成极细葱末）', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '2片（剁成极细姜蓉）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1.5勺' },
        { name: '蚝油', amount: '半勺' },
        { name: '食用油', amount: '2勺（烧热泼葱姜茸！）' }
      ],
      steps: [
        { text: '制港式葱姜油：小碗放细葱花和姜蓉、半小勺盐，泼入2勺滚热食用油激出浓郁翡翠葱油！' },
        { text: '平底锅将厚切午餐肉两面煎至焦脆，顺便煎1颗单面流心太阳蛋。' },
        { text: '水开下方便面饼只煮90秒至刚散开带硬劲立即捞出沥干，拌入1.5勺生抽、半勺蚝油和1勺葱姜油，码上午餐肉流心蛋与整勺翠绿葱姜茸！', timerSeconds: 90, timerLabel: '90秒快煮公仔面' }
      ],
      tips: '公仔面千万不能煮软烂，水开90秒刚散开捞出来拌汁口感最爽弹！'
    },

    // ==================== 🥟 包子 / 馒头 / 花卷 / 水饺 / 煎饺 / 馄饨 / 烙饼 (14道) ====================
    {
      id: 'pastry-milk-white-mantou',
      name: '一次发酵零失败！奶香白胖水光肌刀切大馒头',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#FBF8F1',
      kitchenware: 'steamer',
      time: '65分钟',
      difficulty: '保姆级面点',
      taste: '奶香暄软微甜',
      desc: '省去二次揉面！掌握“面粉:牛奶=2:1”与“一次醒发到位+关火焖3分钟”，新手也能蒸出不塌不缩的光滑白胖馒头！',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', cutTip: '必须用普通中筋面粉（家里最常见的包饺子馒头面粉）', amount: '300g普通中筋面粉', role: 'main' },
        { id: 'yeast', name: '酵母粉', amount: '3g干酵母（约1平小勺）', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', cutTip: '温纯牛奶155g~160g（没有牛奶用等量35℃温水一样白胖！）', amount: '155g温牛奶（不烫手约35℃）', role: 'side' }
      ],
      seasonings: [
        { name: '白糖', amount: '15g（约1.5勺，喂养酵母加速发酵且微甜）' },
        { name: '食用油/猪油（可选）', amount: '5g（揉进面里蒸出镜面水光肌！）' }
      ],
      steps: [
        { text: '黄金化酵母：155g微温牛奶（千万别超过40℃以免烫死酵母！）加15g白糖和3g酵母粉静置3分钟化开。' },
        { text: '倒入300g面粉（和5g油）先用筷子搅成棉絮状，再下手揉8分钟至“三光”光滑面团（若觉得费力，揉成团盖盖松弛5分钟再揉1分钟立刻变光滑！）。' },
        { text: '【一次成型法】不等发面，直接将面团擀成长方形大片卷成紧实圆柱长条，快刀切成6~8个均等刀切馒头胚！' },
        { text: '蒸屉垫湿笼布或刷油，摆入馒头胚留出膨胀间距，锅底放45℃温水盖盖【醒发35~45分钟】至体积明显变大1.5倍、手指轻按缓慢回弹拿在手里轻飘飘！', timerSeconds: 2400, timerLabel: '温水醒发馒头胚' },
        { text: '直接开中大火蒸15分钟，【关火后千万别马上揭盖，必须虚焖3分钟】再开盖，个个白胖水光肌绝不塌陷回缩！', timerSeconds: 900, timerLabel: '大火蒸馒头15分钟' }
      ],
      tips: '馒头不塌陷三大铁律：①面粉:水/奶 ≈ 2:1 偏硬一点更好成型 ②醒发到拿起来像棉花一样轻盈再开火 ③关火焖满3分钟防骤冷收缩！'
    },
    {
      id: 'pastry-scallion-huajuan',
      name: '层层咸香松软老式葱油花卷',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#F5FBF6',
      kitchenware: 'steamer',
      time: '70分钟',
      difficulty: '家常面点',
      taste: '葱香多层宣软',
      desc: '不配菜也能空口吃两个！小葱加一点点小苏打或晚放盐，蒸出来依然碧绿清香不发黄。',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '300g普通中筋面粉', role: 'main' },
        { id: 'yeast', name: '酵母粉', amount: '3g', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', amount: '1大把小葱（切细葱花）', role: 'main' }
      ],
      seasonings: [
        { name: '温水（约35℃）', amount: '160g' },
        { name: '食用油', amount: '2勺（拌葱花防出水变黄）' },
        { name: '食盐', amount: '1小勺' },
        { name: '花椒粉/五香粉（灵魂可选）', amount: '半小勺' },
        { name: '白糖', amount: '1小勺（促发酵）' }
      ],
      steps: [
        { text: '300g面粉 + 3g酵母 + 1小勺糖 + 160g温水揉成光滑面团，松弛10分钟后擀成3毫米厚的大长方形薄片。', timerSeconds: 600, timerLabel: '面团松弛10分钟' },
        { text: '葱花先拌入2勺食用油锁住水分（防出汤且蒸出来更翠绿），面片表面均匀撒盐、五香粉，再铺满油葱花。' },
        { text: '将面片上下三折叠起切成2指宽小段，每两段上下叠一起，用筷子在中间重重压一道，两端捏住拉长拧半圈收到底部即成漂亮花卷！' },
        { text: '放入温水蒸锅醒发35分钟至胖乎乎1.5倍大，开大火蒸14分钟，关火焖3分钟出锅！', timerSeconds: 2100, timerLabel: '醒发葱油花卷' }
      ],
      tips: '葱花千万别提前拌盐（会杀出一滩水），先用油拌葱花、盐直接撒在面片上，花卷层次分明又翠绿！'
    },
    {
      id: 'pastry-brown-sugar-mantou',
      name: '古法笑口常开红糖红枣开花大馒头',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🍯',
      color: '#FCEEE3',
      kitchenware: 'steamer',
      time: '75分钟',
      difficulty: '家常面点',
      taste: '焦糖麦香松软',
      desc: '热气腾腾揭开锅盖，每一颗红糖馒头都自然裂开漂亮的三瓣笑脸，焦糖枣香扑鼻！',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '300g普通中筋面粉', role: 'main' },
        { id: 'brown_sugar', name: '红糖', amount: '60g红糖', role: 'main' },
        { id: 'yeast', name: '酵母粉', amount: '3.5g（耐高糖酵母更佳）', role: 'main' },
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', amount: '6颗红枣剪碎（可选）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '少许点缀（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '开水（化红糖用）', amount: '155g（放温至35℃后再放酵母！）' }
      ],
      steps: [
        { text: '60g红糖用155g开水彻底冲化，【务必放凉至不烫手约35℃】再加入3.5g酵母搅匀（趁烫放酵母会失效发不起来！）。' },
        { text: '倒入300g面粉（和红枣碎）揉匀，盖盖温暖处醒发45分钟至两倍大蜂窝状。', timerSeconds: 2700, timerLabel: '首次发面成蜂窝' },
        { text: '排气揉匀搓成长条，【用手揪成剂子】收口朝上轻轻团圆（手揪的粗糙断口顶部才会自然开花！），二次醒发15分钟。', timerSeconds: 900, timerLabel: '二次醒发15分钟' },
        { text: '【水烧沸后】再把蒸屉放上去猛火足汽蒸16分钟（高温蒸汽冲击才能顶出漂亮大开花！），关火焖3分钟出锅！', timerSeconds: 960, timerLabel: '沸水猛火蒸开花' }
      ],
      tips: '开花馒头两大秘诀：①收口粗糙面朝上 ②水烧得滚沸冒大汽再上锅猛火蒸！'
    },
    {
      id: 'pastry-juicy-pork-scallion-baozi',
      name: '早餐店爆汁秘方！鲜肉大葱大包子（含打水调馅全攻略）',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#FFF4E6',
      kitchenware: 'steamer',
      time: '85分钟',
      difficulty: '进阶面点',
      taste: '外皮暄软咬开爆汁',
      desc: '为什么家里包的肉包肉馅干硬成死球，包子铺却咬开飙汤汁？秘密就在“葱姜花椒水打馅”！',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '400g普通中筋面粉（可包12~14个包子）', role: 'main' },
        { id: 'yeast', name: '酵母粉', amount: '4g干酵母', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['pork_collar', 'pork_belly'], cutTip: '三分肥七分瘦的前腿梅花肉馅最佳，纯瘦肉馅蒸出来不爆汁', amount: '350g（三分肥七分瘦）', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', amount: '120g（大葱2根或一大把小葱切碎）', role: 'main' },
        { id: 'ginger', name: '生姜', amount: '4片（切极细末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '温水（和面用）', amount: '215g + 白糖8g' },
        { name: '葱姜温水（打入肉馅爆汁核心！）', amount: '80g（约半小碗，分三次打入肉馅）' },
        { name: '生抽 + 老抽 + 蚝油', amount: '生抽2.5勺 + 老抽1勺 + 蚝油1勺' },
        { name: '香油 + 熟食用油', amount: '香油1勺 + 食用油1.5勺' },
        { name: '食盐 + 白胡椒粉', amount: '盐1小勺 + 白胡椒粉半小勺' }
      ],
      steps: [
        { text: '和发面团：400g面粉 + 4g酵母 + 8g白糖 + 215g温水揉成偏软光滑面团，盖保鲜膜温暖处发酵45~60分钟至2倍大拉开呈拉丝蜂窝状。', timerSeconds: 3000, timerLabel: '发酵包子面团' },
        { text: '爆汁打馅法：350g肉馅加盐、生抽、老抽、蚝油、姜末，将80g温水分3次倒入，每次都用筷子【朝同一个方向】用力搅打至水分完全被肉吸收上劲粘稠！' },
        { text: '锁水加葱：先淋入食用油和香油锁住肉馅水分，包之前最后一刻再拌入葱花（提前拌葱会捂出烂葱味！）。' },
        { text: '排气揉光面团分12份，擀成【中间厚边缘薄】的圆皮，包入大团肉馅捏褶收口；放入温水锅二次醒发20分钟至包子明显变轻胖。', timerSeconds: 1200, timerLabel: '包子胚二次醒发' },
        { text: '开中大火蒸16~18分钟，关火虚焖3分钟再揭盖，咬一口鲜汁四溢！', timerSeconds: 1020, timerLabel: '蒸鲜肉大包子' }
      ],
      tips: '包子皮一定要擀成“中间厚、四边薄”，否则底太薄会被肉汁浸破变死面底！'
    },
    {
      id: 'pastry-veggie-mushroom-egg-baozi',
      name: '薄皮大馅香菇鸡蛋粉丝青菜素三鲜包子',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#EDF9EF',
      kitchenware: 'steamer',
      time: '75分钟',
      difficulty: '家常面点',
      taste: '鲜香清爽翠绿',
      desc: '青菜蒸完依然碧绿不出水的秘诀全在这里！香菇、金黄鸡蛋碎与粉丝吸满鲜汁超好吃。',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '350g普通面粉', role: 'main' },
        { id: 'yeast', name: '酵母粉', amount: '3.5g', role: 'main' },
        { id: 'greens', name: '青菜/上海青', altIds: ['napa_cabbage', 'chives'], amount: '350g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '3个（炒成细碎鸡蛋花）', role: 'main' },
        { id: 'shiitake', name: '香菇', altIds: ['wood_ear'], amount: '6朵（切小丁炒香）', role: 'side' },
        { id: 'vermicelli', name: '绿豆粉丝', amount: '1小把（泡软切碎段，吸水神器！）', role: 'optional' }
      ],
      seasonings: [
        { name: '温水（和面用）', amount: '185g + 白糖5g' },
        { name: '蚝油', amount: '1.5勺' },
        { name: '香油 + 食用油', amount: '香油1勺 + 食用油2勺' },
        { name: '食盐', amount: '1.5小勺' }
      ],
      steps: [
        { text: '350g面粉+3.5g酵母+5g糖+185g温水揉光醒发45分钟至两倍大。', timerSeconds: 2700, timerLabel: '发酵素包子面团' },
        { text: '青菜不出水秘诀：水开加几滴油把青菜烫15秒立刻过冷水，挤干切碎后【先拌入1勺香油裹住截面】再放盐！' },
        { text: '鸡蛋炒碎、香菇丁煸香放凉，与青菜碎、碎粉丝（粉丝能吸走多余水汽）、蚝油、盐拌成鲜亮素馅。' },
        { text: '擀皮包好二次醒发15分钟，水开大火只蒸10~12分钟（素馅熟得快，蒸久青菜会变黄！），关火焖2分钟出锅！', timerSeconds: 660, timerLabel: '大火快蒸素包11分钟' }
      ],
      tips: '素菜包要“沸水上锅、大火短蒸10~11分钟”，既蓬松又能保住青菜碧绿鲜脆！'
    },
    {
      id: 'pastry-pork-cabbage-boiled-dumplings',
      name: '北方团圆味！鲜汁猪肉白菜手工水饺（附手擀皮黄金比例）',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#FFF7EA',
      kitchenware: 'pot',
      time: '45分钟',
      difficulty: '经典面点',
      taste: '皮筋馅嫩清甜',
      desc: '买现成饺子皮25分钟吃上，自己手擀皮筋道滑溜不破皮！白菜清甜融合鲜肉汁百吃不厌。',
      ingredients: [
        {
          id: 'dumpling_wrapper',
          name: '饺子皮/馄饨皮',
          altIds: ['flour'],
          cutTip: '现成饺子皮约45张（边缘抹水易捏合）；若自擀饺子皮：普通面粉300g + 凉水150g + 盐2g揉光醒20分钟即成筋道饺皮！',
          amount: '400g饺子皮（或300g面粉自擀）',
          role: 'main'
        },
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['pork_collar', 'pork_belly'], amount: '300g', role: 'main' },
        { id: 'napa_cabbage', name: '白菜/娃娃菜', altIds: ['cabbage', 'celery'], amount: '400g大白菜', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', amount: '3根（切碎）', role: 'aromatic' },
        { id: 'ginger', name: '生姜', amount: '3片（切细末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽 + 老抽 + 蚝油', amount: '生抽2勺 + 老抽半勺 + 蚝油1勺' },
        { name: '食盐', amount: '2小勺（1勺杀白菜水+1勺调肉馅）' },
        { name: '香油 + 熟食用油', amount: '各1.5勺' },
        { name: '花椒粉/十三香', amount: '半小勺' }
      ],
      steps: [
        { text: '白菜剁碎撒1小勺盐腌8分钟杀出菜水，用纱布或双手攥干水分（防包的时候流汤破皮！）。', timerSeconds: 480, timerLabel: '盐杀白菜水' },
        { text: '猪肉馅加姜末、生抽、老抽、蚝油、盐、十三香和3勺清水（或挤出的白菜汁）顺时针搅打上劲，淋油和葱花锁香，最后拌入白菜碎。' },
        { text: '取饺子皮（买来的现成皮在边缘抹半圈清水就能捏得死死不露馅！），包入饱满馅料捏紧。' },
        { text: '宽水烧沸加半小勺盐防粘，下水饺用铲背顺锅边轻推防粘底；煮开点2次半碗凉水（或盖盖煮沸敞盖煮馅共约5~6分钟）至饺子肚皮鼓起浮在水面即熟！', timerSeconds: 330, timerLabel: '沸水煮水饺' }
      ],
      tips: '市场买的机器饺子皮偏干粉多，手指沾一碗清水沿饺皮边抹一圈再捏，煮的时候一个都不会破！'
    },
    {
      id: 'pastry-three-delicacy-shrimp-dumplings',
      name: '鲜掉眉毛！虾仁猪肉韭菜鸡蛋三鲜水饺',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🦐',
      color: '#EDF9EE',
      kitchenware: 'pot',
      time: '40分钟',
      difficulty: '家常面点',
      taste: '鲜甜脆弹每颗有整虾',
      desc: '水饺界人气天花板！咬开薄薄的饺子皮，每颗都能咬到一整段Q弹粉红大虾仁！',
      ingredients: [
        { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', altIds: ['flour'], amount: '400g饺子皮', role: 'main' },
        { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '200g（每只切2~3大段，保留颗粒弹性！）', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['pork_collar'], amount: '200g', role: 'main' },
        { id: 'chives', name: '韭菜', amount: '200g（洗净彻底晾干切碎）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个（炒碎放凉）', role: 'side' },
        { id: 'ginger', name: '生姜', amount: '2片（切细末）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽 + 蚝油', amount: '生抽2勺 + 蚝油1勺' },
        { name: '香油 + 食用油', amount: '香油1.5勺（先拌韭菜防出水！）+ 食用油1勺' },
        { name: '食盐 + 白胡椒粉', amount: '盐1小勺 + 白胡椒粉半小勺' }
      ],
      steps: [
        { text: '韭菜切碎后【第一时间倒入1.5勺香油拌匀】给韭菜穿上保护膜，包到最后都不会出一滴绿水！' },
        { text: '猪肉末加姜末、生抽、蚝油、白胡椒粉、盐搅打上劲，拌入大段虾仁和放凉的鸡蛋碎，最后包之前再混入韭菜。' },
        { text: '包入饺子皮捏紧（确保每颗饺子里塞进1~2块大虾仁），水沸入锅煮约5分钟浮起透亮即熟！', timerSeconds: 300, timerLabel: '沸水煮三鲜饺' }
      ],
      tips: '虾仁千万不要剁成虾泥，切成大段包进饺子里咬到整块弹牙虾肉幸福感翻倍！'
    },
    {
      id: 'pastry-corn-carrot-pork-dumplings',
      name: '小朋友最爱！清甜爆粒玉米胡萝卜鲜肉水饺',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🌽',
      color: '#FFF7DF',
      kitchenware: 'pot',
      time: '35分钟',
      difficulty: '新手友好',
      taste: '脆甜多汁不挑食',
      desc: '完全不用挤菜水，新手第一次包饺子成功率100%！金黄甜玉米粒配鲜嫩猪肉超讨喜。',
      ingredients: [
        { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', altIds: ['flour'], amount: '350g饺子皮', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', amount: '280g', role: 'main' },
        { id: 'corn', name: '甜玉米', amount: '1根剥粒（约150g甜玉米粒）', role: 'main' },
        { id: 'carrot', name: '胡萝卜', amount: '半根（切极细碎末）', role: 'side' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽 + 蚝油', amount: '生抽2勺 + 蚝油1勺' },
        { name: '香油', amount: '1勺' },
        { name: '食盐', amount: '1小勺' }
      ],
      steps: [
        { text: '猪肉末加生抽、蚝油、盐和3勺清水顺时针搅打吸水上劲。' },
        { text: '倒入甜玉米粒、细胡萝卜碎、葱花和1勺香油拌匀，包入饺子皮捏紧（可一次多包些冻进冰箱当快手早餐）。' },
        { text: '水沸下锅煮5~6分钟至浮起鼓胀即可捞出！', timerSeconds: 330, timerLabel: '煮玉米鲜肉水饺' }
      ],
      tips: '玉米胡萝卜不出汤不塌馅，是新手练习包饺子最友好的零翻车馅料！'
    },
    {
      id: 'pastry-crispy-lace-gyoza',
      name: '金黄雪花脆底！日式/东北冰花煎饺（附1:10冰花水公式）',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#FFF1DE',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '新手必学',
      taste: '底酥皮韧爆肉汁',
      desc: '不管是刚包的生饺子还是冰箱速冻水饺，记住“1勺淀粉/面粉 + 10勺水 + 半勺油”就能煎出绝美金黄蕾丝冰花！',
      ingredients: [
        { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', cutTip: '用刚包好的生水饺或冰箱现成速冻水饺（无需解冻）均可', amount: '12~15个生水饺（或现包猪肉包菜饺）', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', amount: '150g（现包用，若用速冻饺可省）', role: 'optional' },
        { id: 'cabbage', name: '包菜/紫甘蓝', altIds: ['napa_cabbage'], amount: '100g（切碎现包用，可选）', role: 'optional' },
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '1平勺（或玉米淀粉，调冰花水核心！）', role: 'side' },
        { id: 'sesame', name: '白芝麻', amount: '少许（撒面，可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根（切葱花）', role: 'aromatic' }
      ],
      seasonings: [
        { name: '清水（调冰花水）', amount: '10勺（粉水黄金比 1:10！）' },
        { name: '食用油', amount: '1.5勺（1勺煎底 + 半勺混入冰花水更酥脆）' }
      ],
      steps: [
        { text: '调黄金冰花水：碗中1平勺面粉（或玉米淀粉）+ 10勺清水 + 半勺食用油搅匀无颗粒。' },
        { text: '【必须用平底不粘锅】刷1勺油整齐摆入饺子，中火先干煎90秒至饺子底部微黄定型。', timerSeconds: 90, timerLabel: '干煎饺子脆底' },
        { text: '再次搅匀冰花水淋入锅中（高度约没过饺子1/3），立刻盖上锅盖中小火焖煎7分钟。', timerSeconds: 420, timerLabel: '焖煎收干冰花水' },
        { text: '揭开锅盖撒葱花芝麻，转小火转动锅身继续烘1~2分钟至水分彻底蒸发结成金黄蕾丝脆网，倒扣在大平盘上惊艳上桌！' }
      ],
      tips: '冰花水里加半勺油，最后烘出来的雪花脆底酥到入口即化且轻轻一晃就整张脱锅！'
    },
    {
      id: 'pastry-pork-mini-wontons',
      name: '秒杀早餐摊！清汤紫菜葱花鲜肉泡泡小馄饨',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥣',
      color: '#FFF8EA',
      kitchenware: 'pot',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '皮滑如绸鲜掉眉',
      desc: '筷子挑一点肉馅往馄饨皮中心一抹、手心一攥1秒包一个！沸水下锅1分钟像金鱼尾一样飘起。',
      ingredients: [
        { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', cutTip: '买方形薄馄饨皮最滑溜；若只有圆饺子皮擀薄一圈切十字也能包', amount: '200g薄馄饨皮', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', amount: '150g', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个（摊薄蛋皮切丝铺面，可选）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '2根（切细葱花）', role: 'aromatic' },
        { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽', amount: '2勺（1勺拌馅+1勺冲汤底）' },
        { name: '香油/猪油', amount: '半勺（汤底用）' },
        { name: '紫菜/虾皮（家中若有更鲜）', amount: '少许' },
        { name: '白胡椒粉 + 食盐', amount: '各半小勺' }
      ],
      steps: [
        { text: '猪肉末加1勺生抽、少许盐、白胡椒粉和2勺水搅打成细腻粘稠肉泥。' },
        { text: '1秒包法：左手托馄饨皮，筷子尖挑指甲盖大小一点点肉泥点在皮中心，五指轻轻向中间一拢一捏即可（肉少皮飘才是泡泡小馄饨精髓！）。' },
        { text: '大碗底放葱花、生抽、盐、白胡椒粉、香油（及紫菜虾皮）冲入滚开水；锅中水沸下小馄饨煮60~90秒全部鼓泡浮起，捞入汤碗！', timerSeconds: 80, timerLabel: '快煮泡泡小馄饨' }
      ],
      tips: '泡泡小馄饨肉馅一定别贪多，指甲盖大小一捏就合，一煮半透明薄如蝉翼！'
    },
    {
      id: 'pastry-shanghai-scallion-pancake',
      name: '半烫面外酥里软千层家常葱油饼（免发面）',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥞',
      color: '#FFF4DF',
      kitchenware: 'wok',
      time: '30分钟',
      difficulty: '家常面点',
      taste: '外脆掉渣里软葱香',
      desc: '一半开水烫面、一半凉水和面，放凉了都不会发硬！抹上一层熟油酥卷起来层次多到数不清。',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '300g普通面粉（280g和面+20g调油酥）', role: 'main' },
        { id: 'scallion', name: '小葱/大葱', amount: '1大把小葱（擦干切细葱花）', role: 'main' }
      ],
      seasonings: [
        { name: '刚烧开的沸水 + 凉水', amount: '沸水90g + 凉水80g（半烫面黄金配比！）' },
        { name: '食用油', amount: '4勺（2勺浇热油酥 + 2勺烙饼）' },
        { name: '食盐 + 五香粉', amount: '盐1.5小勺 + 五香粉半小勺' }
      ],
      steps: [
        { text: '半烫面和面：280g面粉一半用90g开水烫匀，另一半用80g凉水搅匀，合在一起揉成柔软面团，表面刷油盖盖醒面20分钟（醒好延展性极佳一擀就薄！）。', timerSeconds: 1200, timerLabel: '半烫面醒面20分钟' },
        { text: '调千层油酥：小碗放20g面粉、盐、五香粉，泼入2勺热油搅成酸奶状油酥。' },
        { text: '面团分3份擀成薄大片，涂满油酥、撒满葱花，从一边卷成长条再盘成蜗牛圆饼，轻轻擀成半厘米厚圆饼。' },
        { text: '平底锅刷油中火烙饼，盖盖每面各烙2.5分钟至双面金黄鼓起，出锅用铲子向中间挤拍松散激出千层酥皮！', timerSeconds: 300, timerLabel: '双面金黄烙葱油饼' }
      ],
      tips: '烙好出锅时趁热把饼往中间拍摔两下，里面的千层葱花瞬间酥松分层！'
    },
    {
      id: 'pastry-chive-egg-vermicelli-pocket',
      name: '免发面平底锅版！薄皮酥香韭菜鸡蛋粉丝盒子',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#EDF8EC',
      kitchenware: 'wok',
      time: '30分钟',
      difficulty: '家常面点',
      taste: '皮薄焦脆馅鲜多汁',
      desc: '北方人白月光面食！烫面薄皮塞得鼓鼓囊囊的韭菜鸡蛋粉丝馅，平底锅少油两面一烙香满楼道。',
      ingredients: [
        {
          id: 'flour',
          name: '面粉(中筋/低筋)',
          altIds: ['dumpling_wrapper', 'tart_pastry'],
          cutTip: '250g面粉+140g温热水揉团醒15分钟；懒人也可用2张大饺子皮叠擀薄或手抓饼皮直接包！',
          amount: '250g面粉',
          role: 'main'
        },
        { id: 'chives', name: '韭菜', amount: '250g（洗净晾干切碎）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '3个（炒成细碎块放凉）', role: 'main' },
        { id: 'vermicelli', name: '绿豆粉丝', amount: '1小把（泡软切碎段）', role: 'side' }
      ],
      seasonings: [
        { name: '香油 + 食用油', amount: '香油1勺（先拌韭菜锁水）+ 食用油2勺' },
        { name: '蚝油', amount: '1勺' },
        { name: '食盐 + 十三香', amount: '盐1小勺 + 十三香少许' }
      ],
      steps: [
        { text: '250g面粉冲入140g约70℃热水搅匀揉光，盖盖醒15分钟；期间炒碎鸡蛋放凉，韭菜先拌香油锁水，再混入鸡蛋碎、粉丝碎、蚝油和盐。', timerSeconds: 900, timerLabel: '烫面醒面15分钟' },
        { text: '面团分8个剂子擀成大圆薄皮，放上满满韭菜馅对折成半月形捏紧花边（或用叉子压出一圈花纹封口！）。' },
        { text: '平底锅刷薄油，放入韭菜盒子中小火盖盖每面各烙2分钟至表皮透明金黄虎皮斑即可！', timerSeconds: 240, timerLabel: '双面烙韭菜盒子' }
      ],
      tips: '不会捏花边的新手，对折捏合后直接拿餐叉沿边缘压一圈齿轮纹，又牢固又好看！'
    },
    {
      id: 'pastry-wrapper-sticky-rice-shaomai',
      name: '懒人饺子皮版：纸皮香菇肉丁玉米烧麦',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🥟',
      color: '#FFF3E2',
      kitchenware: 'steamer',
      time: '25分钟',
      difficulty: '新手友好',
      taste: '酱香软糯薄如纸',
      desc: '不用揉面也不用泡隔夜糯米！用剩米饭（或电饭煲糯米饭）加现成饺子皮擀出荷叶边，蒸完晶莹剔透！',
      ingredients: [
        { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', amount: '20张现成饺子皮', role: 'main' },
        { id: 'rice', name: '米饭', cutTip: '圆粒大米饭或糯米饭皆可，温热熟饭1大碗', amount: '1大碗熟米饭/糯米饭', role: 'main' },
        { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['sausage', 'cured_pork'], amount: '120g（或腊肠火腿丁）', role: 'main' },
        { id: 'shiitake', name: '香菇', amount: '5朵（切小丁）', role: 'side' },
        { id: 'corn', name: '甜玉米', altIds: ['carrot', 'edamame'], amount: '1小把（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '生抽 + 老抽 + 蚝油', amount: '生抽2.5勺 + 老抽1勺 + 蚝油1勺' },
        { name: '白糖', amount: '半小勺' },
        { name: '食用油', amount: '1.5勺' }
      ],
      steps: [
        { text: '锅热油炒香猪肉末（或腊肠丁）、香菇丁、玉米粒，加生抽、老抽、蚝油、糖和3勺水熬出浓郁酱汁，倒入熟米饭拌匀吸饱肉汁！' },
        { text: '饺子皮边缘一圈用擀面杖擀薄呈波浪荷叶边，包入一大团酱香米饭，放在虎口处轻轻收紧腰部成福袋烧麦状。' },
        { text: '水沸入蒸锅（表面喷一层薄水雾防皮干硬！），大火蒸8分钟至外皮透明油润即成！', timerSeconds: 480, timerLabel: '大火蒸纸皮烧麦' }
      ],
      tips: '进蒸锅前在饺子皮表面喷一点水雾，蒸出来的烧麦皮柔软透亮一点不干硬！'
    },
    {
      id: 'pastry-tomato-egg-geda-soup',
      name: '十分钟暖胃面食：珍珠小面疙瘩西红柿鸡蛋汤',
      cuisine: 'chinese',
      pastryDessertCat: 'bao_dumpling',
      icon: '🍲',
      color: '#FFECE4',
      kitchenware: 'pot',
      time: '12分钟',
      difficulty: '新手必学',
      taste: '滑溜酸香好消化',
      desc: '水龙头滴水摇晃法！一碗面粉30秒摇出均匀如珍珠的小面疙瘩，煮在浓番茄蛋汤里滑溜暖心。',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '1小碗普通面粉（约100g）', role: 'main' },
        { id: 'tomato', name: '西红柿', amount: '2个（去皮切小丁）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个（打散）', role: 'main' },
        { id: 'greens', name: '青菜/上海青', altIds: ['spinach', 'lettuce'], amount: '2棵（切碎）', role: 'optional' },
        { id: 'scallion', name: '小葱/大葱', amount: '1根', role: 'aromatic' }
      ],
      seasonings: [
        { name: '生抽', amount: '1勺' },
        { name: '食盐', amount: '1小勺' },
        { name: '香油 + 白胡椒粉', amount: '少许' }
      ],
      steps: [
        { text: '锅少油爆葱白，把西红柿丁加盐炒2分钟成浓红番茄糊，冲入2.5碗开水大火烧沸。', timerSeconds: 120, timerLabel: '炒浓番茄底汤' },
        { text: '秒出珍珠疙瘩法：水龙头调成滴答细水珠（或用勺子少量多次滴水），一边往面粉盆里滴水一边用筷子飞快搅动，转眼就形成粒粒分明的黄豆大小面疙瘩！' },
        { text: '保持锅中大沸腾，边撒入面疙瘩边搅散防结团，中火煮3分钟熟透，下青菜碎、淋鸡蛋花、滴香油关火！', timerSeconds: 180, timerLabel: '煮熟珍珠面疙瘩' }
      ],
      tips: '拨面疙瘩时千万别一次性倒半碗水（会成大面团），一滴滴洒水快搅才能粒粒如珍珠！'
    },

    // ==================== 🍚 电饭煲零失败家常甜点 (6道) ====================
    {
      id: 'sweet-rc-sponge-cake',
      name: '电饭煲免烤箱古早海绵大蛋糕（普通面粉就能做！）',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      icon: '🍰',
      color: '#FFF6DC',
      kitchenware: 'rice_cooker',
      time: '50分钟',
      difficulty: '国民电饭煲甜点',
      taste: '蛋香浓郁蓬松暄软',
      desc: '无数人的烘焙启蒙神作！无需烤箱无需奶油，用筷子或打蛋器打发蛋白，电饭煲一键煮出枕头般蓬松大蛋糕！',
      ingredients: [
        { id: 'egg', name: '鸡蛋', cutTip: '鸡蛋越新鲜越好，装蛋白的盆必须【无水无油】！', amount: '4个常温鸡蛋（蛋清蛋黄分离）', role: 'main' },
        {
          id: 'flour',
          name: '面粉(中筋/低筋)',
          cutTip: '低筋蛋糕粉最松软；若只有家里包饺子的普通面粉：用70g普通面粉+15g玉米淀粉拌匀即成完美低筋粉！',
          amount: '85g低筋面粉（或普通面粉+淀粉）',
          role: 'main'
        },
        { id: 'milk', name: '牛奶/酸奶', amount: '50g纯牛奶（约4大勺）', role: 'main' },
        { id: 'lemon', name: '柠檬', amount: '几滴柠檬汁（或几滴白醋，去蛋腥稳定蛋白霜）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖', amount: '50g（约4平勺，分3次加入蛋白）' },
        { name: '玉米油/无味植物油', amount: '35g（约3勺，不要用花生油菜籽油防串味）' }
      ],
      steps: [
        { text: '调细腻蛋黄糊：4个蛋黄 + 50g纯牛奶 + 35g无味植物油搅打乳化均匀，筛入85g面粉以“Z字形”划拌至顺滑无干粉（勿画圈防起筋）。' },
        { text: '打发蛋白霜（蓬松核心）：【无水无油】干盆放入4个蛋清和几滴白醋/柠檬汁，分3次加50g白糖用电动打蛋器高速打发5分钟至提起有直立小尖角（倒扣盆不滑落！）。', timerSeconds: 300, timerLabel: '打发挺立蛋白霜' },
        { text: '翻拌面糊：先挖1/3蛋白霜进蛋黄糊像炒菜一样从底往上翻拌匀，再倒回剩余蛋白霜盆中快速轻柔翻拌成浓稠缎带面糊（别画圈消泡）。' },
        { text: '电饭煲内胆底部刷薄油预热1分钟，从高处倒入蛋糕糊，端起内胆轻轻震摔两下震破大气泡；盖盖按下【蛋糕键】（若无蛋糕键：毛巾堵住排气孔按【标准煮饭键】约40分钟，跳保温后再焖10分钟，若牙签扎入带湿面糊可再按一次煮饭15分钟）。', timerSeconds: 2400, timerLabel: '电饭煲烘烤大蛋糕' },
        { text: '出锅立刻倒扣在网架或两个碗边悬空放凉防回缩，切块奶蛋香扑鼻！' }
      ],
      tips: '成功三大关键：①盛蛋清的盆绝不能沾一滴水和油星 ②翻拌手法像炒菜抄底翻不要画圈搅 ③出锅倒扣放凉不塌腰！'
    },
    {
      id: 'sweet-rc-chocolate-cocoa-cake',
      name: '电饭煲浓郁黑巧可可松软云朵蛋糕',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      icon: '🍫',
      color: '#F3E8E2',
      kitchenware: 'rice_cooker',
      time: '50分钟',
      difficulty: '家常甜点',
      taste: '醇厚微苦巧克力香',
      desc: '下午茶咖啡绝配！在电饭煲蛋糕糊中融入醇香可可粉或融化黑巧，湿润绵密不甜腻。',
      ingredients: [
        { id: 'egg', name: '鸡蛋', amount: '4个（蛋清蛋黄分离）', role: 'main' },
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '70g面粉', role: 'main' },
        { id: 'cocoa_chocolate', name: '可可粉/巧克力', amount: '15g无糖可可粉（或40g黑巧克力隔水融化）', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '55g温牛奶', role: 'main' }
      ],
      seasonings: [
        { name: '白糖', amount: '55g' },
        { name: '无味植物油', amount: '35g' },
        { name: '白醋/柠檬汁', amount: '几滴' }
      ],
      steps: [
        { text: '温牛奶先将15g可可粉搅拌化开无颗粒，加入35g植物油和4个蛋黄搅匀，筛入70g面粉Z字拌成丝滑巧克力蛋黄糊。' },
        { text: '无水无油盆中4个蛋清加几滴醋，分三次加55g白糖打发至提起有直立小尖角。' },
        { text: '分两次将蛋白霜与可可蛋黄糊翻拌均匀，倒入刷薄油的电饭煲内胆震出气泡，按【蛋糕键】或煮饭键烘40~45分钟，倒扣放凉切块！', timerSeconds: 2520, timerLabel: '电饭煲烤可可蛋糕' }
      ],
      tips: '可可粉非常容易吸油消泡，一定要先用温牛奶和油彻底化开乳化后再混入蛋白霜！'
    },
    {
      id: 'sweet-rc-caramel-milk-pudding',
      name: '电饭煲琥珀焦糖鸡蛋牛奶滑布丁',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      icon: '🍮',
      color: '#FFF3D9',
      kitchenware: 'rice_cooker',
      time: '25分钟',
      difficulty: '有手就会',
      taste: '焦糖奶滑入口即化',
      desc: '甜品店28元一份的法式焦糖布丁，只要鸡蛋+牛奶+白糖，放进电饭煲隔水蒸20分钟就嫩滑封神！',
      ingredients: [
        { id: 'milk', name: '牛奶/酸奶', amount: '250ml纯牛奶（1盒）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个全蛋', role: 'main' }
      ],
      seasonings: [
        { name: '白糖（熬琥珀焦糖底）', amount: '2勺白糖 + 1勺冷水' },
        { name: '白糖（调奶蛋液）', amount: '1勺（喜清甜可减半）' }
      ],
      steps: [
        { text: '熬焦糖层：小锅放2勺白糖和1勺冷水（别用铲子搅，轻轻晃锅），小火熬2分钟至变琥珀浅棕色立刻冲入1勺热水摇匀，迅速倒入耐热瓷碗底铺平凝固。' },
        { text: '鸡蛋2个打散，温牛奶加1勺糖化开倒入蛋液搅匀，过筛2遍滤掉气泡倒入铺了焦糖的碗中，蒙上保鲜膜扎几个小孔。' },
        { text: '电饭煲底加两指深水放蒸架（或直接用蒸锅），按蒸煮键蒸15分钟关火焖5分钟，放凉冷藏后倒扣在盘中，琥珀焦糖汁顺着滑嫩布丁流下！', timerSeconds: 900, timerLabel: '电饭煲蒸焦糖布丁' }
      ],
      tips: '熬焦糖看到变成浅琥珀色就要关火冲那1勺热水，熬太深会发苦！'
    },
    {
      id: 'sweet-rc-redbean-mochi-soup',
      name: '电饭煲免浸泡一键起沙陈皮红豆沙圆子甜羹',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      icon: '🫘',
      color: '#FCECE8',
      kitchenware: 'rice_cooker',
      time: '75分钟',
      difficulty: '零看火懒人',
      taste: '绵密红豆沙软糯圆子',
      desc: '红豆不用提前泡一夜！丢进电饭煲按“杂粮粥/煲汤键”自动熬成绵密红豆沙，加上糯叽叽小圆子暖心治愈。',
      ingredients: [
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', cutTip: '红赤小豆150g（洗净冷冻1小时更容易开花起沙！）', amount: '150g红豆（可加3颗红枣）', role: 'main' },
        { id: 'glutinous_flour', name: '糯米粉', amount: '80g糯米粉（搓无芯小汤圆，可选）', role: 'side' },
        { id: 'milk', name: '牛奶/酸奶', amount: '少许牛奶（吃时淋一圈变牛乳红豆沙，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '冰糖/红糖', amount: '35g（红豆煮烂后再放糖！）' },
        { name: '温水（揉小圆子）', amount: '约65g温水' }
      ],
      steps: [
        { text: '红豆洗净放入电饭煲，加5~6倍清水（约900ml），直接按下电饭煲【煲粥/杂粮粥键】煮约60分钟至红豆开花软烂，用饭勺按压一半红豆即成浓稠起沙红豆汤！', timerSeconds: 3600, timerLabel: '电饭煲免看火熬红豆' },
        { text: '80g糯米粉加约65g温水揉成耳垂般软面团，搓成珍珠大小糯米小圆子。' },
        { text: '红豆沙中加入冰糖化开，下糯米小圆子再开盖煮4分钟至小圆子全部浮起胖乎乎即可盛碗！', timerSeconds: 240, timerLabel: '煮浮糯米小圆子' }
      ],
      tips: '重要秘诀：熬红豆千万不能一开始就放糖（糖会让红豆外皮脱水怎么煮都不开花），一定等豆子煮开花后再放冰糖！'
    },
    {
      id: 'sweet-rc-jujube-tremella-soup',
      name: '电饭煲快速出胶！红枣银耳苹果润燥甜汤',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      isFatLoss: true,
      nutrition: { kcal: 145, protein: 3, carbs: 33, fat: 0 },
      fatLossCats: ['low_cal', 'warm_chinese'],
      icon: '🍎',
      color: '#FFF1EA',
      kitchenware: 'rice_cooker',
      time: '55分钟',
      difficulty: '零看火懒人',
      taste: '胶质浓稠果香清甜',
      desc: '掌握“剪得越碎越出胶”秘诀，电饭煲45分钟就能熬出拉丝燕窝质感的红枣苹果银耳羹，低卡润肤！',
      ingredients: [
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', amount: '半朵干银耳 + 6颗红枣', role: 'main' },
        { id: 'apple', name: '苹果', amount: '1个苹果（去皮切小块，天然果甜免多放糖！）', role: 'side' }
      ],
      seasonings: [
        { name: '冰糖（靠红枣苹果甜味可少放或不放）', amount: '10g' }
      ],
      steps: [
        { text: '干银耳用冷水泡发15分钟去黄根，用剪刀【剪得越碎越好】（切面越多胶质释放越快10倍！）。', timerSeconds: 900, timerLabel: '冷水泡发剪碎银耳' },
        { text: '碎银耳与去核红枣放入电饭煲，加银耳体积4倍的清水（水别太多否则不稠），按【煲粥/炖汤键】煮40分钟至胶质浓稠。', timerSeconds: 2400, timerLabel: '电饭煲熬银耳胶' },
        { text: '放入苹果丁和少许冰糖再焖煮8分钟即可清甜开喝！', timerSeconds: 480, timerLabel: '加入苹果丁同煮' }
      ],
      tips: '干银耳必须用凉水泡发（开水泡发反而锁死不出胶），且剪成碎花40分钟必出浓胶！'
    },
    {
      id: 'sweet-rc-banana-milk-steam-cake',
      name: '电饭煲免打发免烤箱：香蕉牛奶松软蒸糕',
      cuisine: 'dessert',
      pastryDessertCat: 'rice_cooker_sweet',
      icon: '🍌',
      color: '#FFF8DE',
      kitchenware: 'rice_cooker',
      time: '30分钟',
      difficulty: '有手就会',
      taste: '天然蕉香软嫩不加糖',
      desc: '家里没有打蛋器？把熟透长斑点的香蕉压泥拌入鸡蛋牛奶面粉，放进电饭煲蒸25分钟就松软香甜！',
      ingredients: [
        { id: 'banana', name: '香蕉', cutTip: '越熟透（带芝麻斑点）的香蕉越香甜松软', amount: '2根熟香蕉', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '90g面粉（普通面粉即可）', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '60ml纯牛奶', role: 'side' }
      ],
      seasonings: [
        { name: '无需加糖（靠熟香蕉天然甜度）', amount: '0g糖' },
        { name: '食用油（刷碗防粘）', amount: '几滴' }
      ],
      steps: [
        { text: '熟香蕉用叉子彻底压成细腻果泥，打入2个鸡蛋和60ml牛奶充分搅打2分钟至起细密泡沫。' },
        { text: '筛入90g面粉翻拌成浓稠无颗粒面糊，倒入刷油的深碗蒙保鲜膜扎几个小孔。' },
        { text: '放入加水的电饭煲蒸架（或蒸锅），蒸煮25分钟关火焖3分钟脱模切块，天然清甜超健康！', timerSeconds: 1500, timerLabel: '蒸香蕉牛奶糕' }
      ],
      tips: '零添加糖油，老人孩子和控糖期都能放心当早餐下午茶！'
    },

    // ==================== 🍟 空气炸锅 / 烤箱爆款家常甜点 (12道，均附双设备温度时间！) ====================
    {
      id: 'sweet-af-kfc-egg-tart',
      name: '空气炸锅/烤箱KFC同款焦糖葡式蛋挞（含纯牛奶免奶油版！）',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🥧',
      color: '#FFF4D8',
      kitchenware: 'air_fryer',
      time: '18分钟',
      difficulty: '零失败必成',
      taste: '千层酥皮焦糖嫩心',
      desc: '空气炸锅回本第一名！提供“纯牛奶家常版”与“淡奶油至尊版”双配方，15分钟烤出焦糖虎皮斑蛋挞！',
      ingredients: [
        { id: 'tart_pastry', name: '蛋挞皮/手抓饼皮', cutTip: '冷冻锡纸蛋挞皮8~10个（无需提前解冻太软）', amount: '8~10个现成蛋挞皮', role: 'main' },
        { id: 'egg', name: '鸡蛋', cutTip: '全蛋2个（若追求KFC极致嫩黄可用3个纯蛋黄）', amount: '2个鸡蛋', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '160ml纯牛奶（若加淡奶油则牛奶90ml+淡奶油80ml）', role: 'main' },
        { id: 'butter_cream', name: '黄油/淡奶油/奶酪', amount: '80ml淡奶油（可选，无奶油直接全用纯牛奶一样嫩滑！）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖（或炼乳1勺+糖1勺）', amount: '25g（约2平勺）' }
      ],
      steps: [
        { text: '调丝滑蛋挞液：牛奶加25g白糖（微温更容易化糖），打入2个鸡蛋（及可选淡奶油）轻轻搅匀，【用筛网过滤1~2遍】滤掉蛋白筋膜（嫩滑无气孔关键！）。' },
        { text: '冷冻蛋挞皮摆入空气炸锅或烤盘，倒入蛋挞液至【八分满】（太满烘烤膨胀会溢出来）。' },
        { text: '烘烤参数：【空气炸锅 185℃ 烤 14~16分钟】或【预热好的烤箱 200℃ 中层烤 18~20分钟】，烤至酥皮层层起酥、表面出现漂亮焦糖斑点即可出炉！', timerSeconds: 900, timerLabel: '烘烤焦糖葡式蛋挞' }
      ],
      tips: '纯牛奶版想烤出焦糖虎皮斑的小窍门：白糖稍微足一点点（25g），最后2分钟调高到195℃上色立刻出焦斑！'
    },
    {
      id: 'sweet-af-basque-cheesecake',
      name: '空气炸锅/烤箱流心巴斯克芝士蛋糕（搅一搅100%成功！）',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🧀',
      color: '#FFF2DC',
      kitchenware: 'air_fryer',
      time: '35分钟',
      difficulty: '烘焙店招牌',
      taste: '焦香外壳芝士流心',
      desc: '甜品店一块卖38元的网红巴斯克，其实是全世界最简单的蛋糕——所有材料往碗里一搅、倒进油纸烤20分钟就封神！',
      ingredients: [
        { id: 'butter_cream', name: '黄油/淡奶油/奶酪', cutTip: '奶油奶酪(Cream Cheese)200g + 淡奶油100g（淡奶油也可用浓稠酸奶替代）', amount: '200g奶油奶酪 + 100g淡奶油', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个常温全蛋', role: 'main' },
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '8g玉米淀粉或低筋面粉（约1平勺）', role: 'side' },
        { id: 'lemon', name: '柠檬', amount: '几滴柠檬汁解腻（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖', amount: '40g~45g' }
      ],
      steps: [
        { text: '奶油奶酪室温软化（或隔热水软化）加白糖用刮刀压拌顺滑；分两次打入2个鸡蛋搅匀，再倒入淡奶油和1平勺淀粉/面粉搅成细腻芝士糊。' },
        { text: '一张烘焙硅油纸揉皱后铺进6寸模具或耐烤深碗中，倒入芝士糊震平。' },
        { text: '烘烤参数：【空气炸锅 195℃ 烤 18~20分钟】（表面焦褐盖锡纸防糊）或【预热烤箱 220℃ 烤 20~22分钟】，出炉时中心晃动像豆腐脑一样颤巍巍是正常的！', timerSeconds: 1140, timerLabel: '高温烤焦香巴斯克' },
        { text: '室温放凉后【放入冰箱冷藏4小时以上或隔夜】定型，切开就是细腻冰凉的浓郁流心巴斯克！' }
      ],
      tips: '巴斯克刚出炉千万别急着切（热的里面还是液体），冷藏一晚后口感脱胎换骨宛如芝士冰淇淋！'
    },
    {
      id: 'sweet-af-lowcal-yogurt-basque',
      name: '空气炸锅/烤箱无奶油低卡酸奶巴斯克蛋糕（减脂甜点！）',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      isFatLoss: true,
      nutrition: { kcal: 210, protein: 15, carbs: 16, fat: 9 },
      fatLossCats: ['low_cal', 'global_salad'],
      icon: '🍰',
      color: '#F2FBF5',
      kitchenware: 'air_fryer',
      time: '35分钟',
      difficulty: '零罪恶减脂甜品',
      taste: '轻芝士酸甜绵密',
      desc: '0奶油0黄油！只用浓稠酸奶+2颗鸡蛋+1勺淀粉就能复刻85%巴斯克芝士蛋糕口感，整块吃完才210大卡！',
      ingredients: [
        { id: 'milk', name: '牛奶/酸奶', cutTip: '必须用浓稠固体酸奶/希腊酸奶200g（稀酸奶烤不成型）', amount: '200g浓稠无糖/低糖酸奶', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个鸡蛋', role: 'main' },
        { id: 'flour', name: '面粉(中筋/低筋)', cutTip: '玉米淀粉15g或低筋面粉15g（约1.5勺）', amount: '15g淀粉或面粉', role: 'main' }
      ],
      seasonings: [
        { name: '代糖/蜂蜜/白糖（若用有糖酸奶可不加！）', amount: '15g' }
      ],
      steps: [
        { text: '碗中倒入200g浓稠酸奶、2个鸡蛋、（糖/代糖）和15g淀粉/面粉，用蛋抽彻底搅打顺滑无颗粒。' },
        { text: '烤碗铺揉皱的硅油纸倒入酸奶蛋糊；【空气炸锅 175℃ 烤 25分钟】或【预热烤箱 185℃ 烤 28分钟】至表面焦黄微鼓。', timerSeconds: 1500, timerLabel: '烤低卡酸奶巴斯克' },
        { text: '放凉后送入冰箱冷藏2小时以上，冰冰凉凉像轻乳酪蛋糕一样绵密！' }
      ],
      tips: '减脂期嘴馋想吃蛋糕时的救命神方，高蛋白低热量毫无负担！'
    },
    {
      id: 'sweet-af-crispy-roasted-milk',
      name: '空气炸锅/烤箱大排档爆款焦香烤鲜奶',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🥛',
      color: '#FFF7E0',
      kitchenware: 'air_fryer',
      time: '25分钟',
      difficulty: '新手必学',
      taste: '外焦奶皮内嫩DuangDuang',
      desc: '两盒牛奶+5勺玉米淀粉+鸡蛋，烤出一层金黄虎皮焦壳，咬开里面像奶冻一样DuangDuang颤动！',
      ingredients: [
        { id: 'milk', name: '牛奶/酸奶', amount: '500ml纯牛奶（2盒）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个蛋黄（1个煮奶糊+1个刷表面上焦色）', role: 'main' },
        { id: 'flour', name: '面粉(中筋/低筋)', cutTip: '此菜谱必须用【玉米淀粉 50g】（面粉无法凝成Q弹奶冻）', amount: '50g玉米淀粉（约5平勺）', role: 'main' },
        { id: 'cheese', name: '芝士/马苏里拉', amount: '1片芝士片（同煮奶香味翻倍，可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖', amount: '30g（约2.5勺）' }
      ],
      steps: [
        { text: '不粘小奶锅不开火先倒入500ml纯牛奶、1个蛋黄、50g玉米淀粉、白糖（和芝士片）彻底搅匀无粉块。' },
        { text: '开中小火【全程不停搅拌】熬煮3分钟至突然变浓稠顺滑酸奶糊状关火，倒入玻璃保鲜盒抹平，冷藏1小时（或冷冻25分钟）凝固成Q弹牛奶砖！', timerSeconds: 1500, timerLabel: '冷藏凝固鲜奶砖' },
        { text: '脱模切成麻将大块摆在垫油纸的烤盘上，表面刷一层纯蛋黄液（烤出金黄焦斑的关键！）。' },
        { text: '【空气炸锅 195℃ 烤 12~14分钟】或【预热烤箱 210℃ 烤 15分钟】至表面鼓起琥珀焦斑即可趁热开吃！', timerSeconds: 780, timerLabel: '高温烤焦皮鲜奶' }
      ],
      tips: '表面刷纯蛋黄液（不要蛋白）才能烤出夜市摊那种诱人的琥珀虎皮焦斑！'
    },
    {
      id: 'sweet-af-crispy-glutinous-mochi',
      name: '空气炸锅/烤箱外脆里糯日式烤牛奶糯米年糕',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍡',
      color: '#FFF4E2',
      kitchenware: 'air_fryer',
      time: '30分钟',
      difficulty: '有手就会',
      taste: '外壳酥脆内芯拉丝麻薯',
      desc: '糯叽叽星人疯狂打Call！不用揉面不用打发，糯米粉加牛奶鸡蛋搅成糊倒进烤碗，烤出酥壳拉丝年糕！',
      ingredients: [
        { id: 'glutinous_flour', name: '糯米粉', amount: '150g水磨糯米粉', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '130ml纯牛奶', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个全蛋', role: 'main' },
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', altIds: ['peanuts', 'sesame'], amount: '少许蜜红豆或蔓越莓/黑芝麻撒顶（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖', amount: '25g' },
        { name: '玉米油/融化黄油', amount: '20g（约2勺，外壳酥脆不粘牙关键）' }
      ],
      steps: [
        { text: '大碗打入1个鸡蛋、25g白糖、20g植物油/黄油和130ml牛奶搅匀，倒入150g糯米粉搅成顺滑流动酸奶状面糊。' },
        { text: '将糯米糊倒入垫油纸的烤盘（或纸杯模具八分满），表面撒芝麻或红豆坚果。' },
        { text: '【空气炸锅 180℃ 烤 22分钟】或【预热烤箱 185℃ 烤 25分钟】至表面鼓起金黄脆壳微裂，趁温热咬开外脆里糯超拉丝！', timerSeconds: 1320, timerLabel: '烘烤脆皮糯米年糕' }
      ],
      tips: '刚出炉微温时外壳最酥脆、内芯像麻薯一样软糯拉丝，简直停不下来！'
    },
    {
      id: 'sweet-af-toast-bread-pudding',
      name: '空气炸锅/烤箱焦香香蕉牛奶烤吐司布丁',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍞',
      color: '#FFF5DF',
      kitchenware: 'air_fryer',
      time: '18分钟',
      difficulty: '有手就会',
      taste: '上层焦脆下层嫩蛋挞',
      desc: '吃剩下的吐司面包秒变西餐厅甜品！上层面包块烤得咔嚓酥脆，下层吸饱奶蛋液像葡式蛋挞一样嫩滑。',
      ingredients: [
        { id: 'whole_wheat_bread', name: '全麦吐司/面包', amount: '2~3片吐司（切九宫格方块）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '160ml纯牛奶', role: 'main' },
        { id: 'banana', name: '香蕉', altIds: ['apple'], amount: '1根香蕉切片（可选，烤完香甜爆浆！）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖/蜂蜜', amount: '1勺（加香蕉可减半）' }
      ],
      steps: [
        { text: '2个鸡蛋 + 160ml牛奶 + 1勺糖充分搅打均匀。' },
        { text: '耐热烤碗（或锡纸盒）交叉摆入吐司方块和香蕉片，淋入牛奶蛋液让下层吐司吸饱、顶层吐司尖露在外面以便烤脆。' },
        { text: '【空气炸锅 175℃ 烤 14分钟】或【预热烤箱 185℃ 烤 18分钟】至表面金黄焦香、蛋奶液完全凝固即成！', timerSeconds: 840, timerLabel: '烘烤牛奶吐司布丁' }
      ],
      tips: '顶层的吐司角故意不要完全浸湿，就能同时吃到焦脆面包干+嫩滑布丁双重口感！'
    },
    {
      id: 'sweet-af-crispy-banana-puff',
      name: '空气炸锅/烤箱爆浆蛋挞皮/手抓饼烤香蕉酥',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍌',
      color: '#FFF6DE',
      kitchenware: 'air_fryer',
      time: '15分钟',
      difficulty: '有手就会',
      taste: '千层起酥香甜流心',
      desc: '熟香蕉经过高温烘烤变成流心蜜甜香蕉泥，裹在千层起酥的蛋挞皮或手抓饼里，一口爆浆！',
      ingredients: [
        { id: 'banana', name: '香蕉', amount: '2根熟香蕉（切小丁或长段）', role: 'main' },
        { id: 'tart_pastry', name: '蛋挞皮/手抓饼皮', amount: '6个蛋挞皮（揭掉锡纸托）或1张手抓饼皮', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '半个蛋黄液（刷表面金黄发亮）', role: 'optional' },
        { id: 'cheese', name: '芝士/马苏里拉', amount: '少许芝士碎（加入成芝士香蕉酥更绝，可选）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '少许点缀', role: 'optional' }
      ],
      seasonings: [
        { name: '无需任何糖油', amount: '自带酥皮与果甜' }
      ],
      steps: [
        { text: '蛋挞皮室温放3分钟微软后揭掉外层锡纸杯，中间放上香蕉丁（和少许芝士），像包饺子一样对折捏紧边缘！' },
        { text: '表面刷一层蛋黄液、撒几粒芝麻，用小刀在表面轻划两道透气小口防爆裂。' },
        { text: '【空气炸锅 180℃ 烤 12分钟】或【预热烤箱 190℃ 烤 15分钟】至层层起酥金黄即可（小心刚出炉内馅烫嘴）！', timerSeconds: 720, timerLabel: '烤爆浆千层香蕉酥' }
      ],
      tips: '蛋挞皮本身就是调好黄油比例的千层酥皮，揭掉锡纸包水果馅比自己开酥省事100倍！'
    },
    {
      id: 'sweet-af-apple-pie',
      name: '空气炸锅/烤箱麦当劳同款香甜苹果派（手抓饼版）',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍎',
      color: '#FFEEE2',
      kitchenware: 'air_fryer',
      time: '20分钟',
      difficulty: '新手友好',
      taste: '外酥掉渣果香浓郁',
      desc: '用冰箱里的一张手抓饼皮和一个苹果，20分钟完美复刻金拱门爆浆苹果派，还能自己控制低糖！',
      ingredients: [
        { id: 'apple', name: '苹果', amount: '1个大苹果（去皮切小指甲丁）', role: 'main' },
        { id: 'tart_pastry', name: '蛋挞皮/手抓饼皮', altIds: ['dumpling_wrapper'], cutTip: '1~2张原味手抓饼皮起酥最佳，饺子皮刷油烤则是薄脆版', amount: '2张原味手抓饼皮', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '少许蛋黄液刷面（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '黄油/无味植物油', amount: '半勺（炒苹果馅用）' },
        { name: '白糖', amount: '1勺' },
        { name: '玉米淀粉', amount: '1小勺（加2勺水调水淀粉收浓果酱！）' },
        { name: '肉桂粉（喜欢M记原味可加一撮）', amount: '少许（可选）' }
      ],
      steps: [
        { text: '炒果酱馅：小锅半勺黄油/油倒入苹果小丁和1勺白糖中火炒3分钟至变软出水，淋入水淀粉收成粘稠晶亮苹果馅盛出放凉。', timerSeconds: 180, timerLabel: '熬晶亮苹果派馅' },
        { text: '微解冻的手抓饼切去圆边修成长方形，在一半放上苹果馅，另一半划3道斜刀盖过来，四周用餐叉压出紧实齿轮封边！' },
        { text: '表面刷蛋黄液，【空气炸锅 185℃ 烤 13分钟（第8分钟翻面）】或【预热烤箱 195℃ 烤 16分钟】至金黄酥脆！', timerSeconds: 780, timerLabel: '烤酥脆苹果派' }
      ],
      tips: '炒好的苹果馅稍微放温再往手抓饼皮上放，否则热馅会把冷冻饼皮直接烫化破皮！'
    },
    {
      id: 'sweet-af-palmier-butterfly-puff',
      name: '空气炸锅/烤箱仅需2样材料！手抓饼焦糖蝴蝶酥',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🥨',
      color: '#FFF3DC',
      kitchenware: 'air_fryer',
      time: '18分钟',
      difficulty: '有手就会',
      taste: '焦糖酥脆奶香',
      desc: '老上海国际饭店排队蝴蝶酥的居家极简平替！只要手抓饼皮+白砂糖，烤完满屋焦糖酥香。',
      ingredients: [
        { id: 'tart_pastry', name: '蛋挞皮/手抓饼皮', cutTip: '选黄油味原味手抓饼皮（不要买葱花味手抓饼哦！）', amount: '2张原味手抓饼皮', role: 'main' },
        { id: 'sesame', name: '白芝麻', amount: '少许（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白砂糖（粗颗粒砂糖烤出来更脆亮）', amount: '2勺' }
      ],
      steps: [
        { text: '2张原味手抓饼微软后揭去薄膜叠在一起，双面均匀撒满白砂糖并用擀面杖轻轻擀压嵌进饼皮。' },
        { text: '将左右两边分别向中心线对折2次，最后面对面合拢成书卷长条（放冷冻室冻10分钟定型更好切！），切成1厘米厚小片。' },
        { text: '切面朝上平铺在油纸上（留出膨胀空隙），【空气炸锅 180℃ 先烤9分钟，翻面再烤5分钟】或【预热烤箱 190℃ 烤16分钟】，放凉后咔嚓脆掉渣！', timerSeconds: 840, timerLabel: '烤焦糖蝴蝶酥' }
      ],
      tips: '刚出锅时糖还是热的偏软，晾凉3分钟糖衣结晶后立刻变得无比酥脆！'
    },
    {
      id: 'sweet-af-lowcal-banana-oat-cake',
      name: '空气炸锅/烤箱0油0面粉香蕉可可烤燕麦蛋糕（减脂甜点！）',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      isFatLoss: true,
      nutrition: { kcal: 235, protein: 12, carbs: 35, fat: 5 },
      fatLossCats: ['low_cal', 'low_gi_bowl', 'global_salad'],
      icon: '🍌',
      color: '#F4EAE4',
      kitchenware: 'air_fryer',
      time: '20分钟',
      difficulty: '减脂烘焙必学',
      taste: '布朗尼口感蕉香浓郁',
      desc: '不放一滴油、一克糖、一勺白面粉！熟香蕉+燕麦+牛奶鸡蛋烤出布朗尼蛋糕般湿润浓郁的减脂甜品！',
      ingredients: [
        { id: 'banana', name: '香蕉', amount: '1根熟透香蕉（留3片铺顶装饰）', role: 'main' },
        { id: 'oats', name: '燕麦片', amount: '40g纯燕麦片', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '60ml纯牛奶', role: 'main' },
        { id: 'cocoa_chocolate', name: '可可粉/巧克力', amount: '1勺无糖可可粉（不加就是原味奶香烤燕麦！）', role: 'optional' },
        { id: 'peanuts', name: '花生/坚果', amount: '几颗扁桃仁/核桃碎撒顶（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '无需任何糖油（纯靠香蕉果甜）', amount: '0糖0油' }
      ],
      steps: [
        { text: '烤碗中把香蕉用叉子压成泥，加入40g燕麦片、1个鸡蛋、60ml牛奶（和1勺无糖可可粉）直接搅匀，顶部摆3片香蕉和坚果碎。' },
        { text: '【空气炸锅 180℃ 烤 16分钟】或【预热烤箱 185℃ 烤 20分钟】至表面微焦内部凝固，挖一勺像热乎乎的布朗尼蛋糕！', timerSeconds: 960, timerLabel: '烤低卡香蕉燕麦蛋糕' }
      ],
      tips: '早餐或下午茶馋巧克力蛋糕时吃这一碗，高膳食纤维顶饱4小时还不胖！'
    },
    {
      id: 'sweet-af-butter-cookies',
      name: '空气炸锅/烤箱免打发酥掉渣奶香黄油小曲奇',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍪',
      color: '#FFF5DF',
      kitchenware: 'air_fryer',
      time: '35分钟',
      difficulty: '家常烘焙',
      taste: '奶香酥松入口即化',
      desc: '不用裱花袋挤到手酸！搓成圆柱冻硬切片烤，跟丹麦蓝罐曲奇一样酥松奶香，还能加蔓越莓或可可粉。',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', cutTip: '低筋面粉130g（或普通面粉105g+玉米淀粉25g）', amount: '130g低筋面粉', role: 'main' },
        { id: 'butter_cream', name: '黄油/淡奶油/奶酪', cutTip: '动物黄油75g室温软化至手指能轻松按扁', amount: '75g软化黄油', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '1个蛋黄（或25g全蛋液）', role: 'side' },
        { id: 'peanuts', name: '花生/坚果', altIds: ['sesame', 'cocoa_chocolate'], amount: '30g蔓越莓干或坚果碎（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '糖粉/细白糖', amount: '35g' }
      ],
      steps: [
        { text: '软化黄油加35g细糖拌匀，加入1个蛋黄搅匀，筛入130g面粉（和坚果蔓越莓碎）抓捏成无干粉面团。' },
        { text: '用保鲜膜把面团整形成方形或圆形长条，放冰箱冷冻25分钟至变硬，取出切成6毫米均匀薄片。', timerSeconds: 1500, timerLabel: '冷冻定型曲奇条' },
        { text: '摆入垫油纸的烤盘（留间隙），【空气炸锅 160℃ 烤 14分钟（第9分钟翻面）】或【预热烤箱 165℃ 烤 18分钟】至边缘微黄，放凉后极度酥松！', timerSeconds: 840, timerLabel: '低温烘烤酥曲奇' }
      ],
      tips: '空气炸锅温度比烤箱集中，烤曲奇饼干一定要控制在160℃低温慢烤才不会外糊里生！'
    },
    {
      id: 'sweet-af-sweet-potato-brulee',
      name: '空气炸锅/烤箱法式焦糖红薯烤布蕾',
      cuisine: 'dessert',
      pastryDessertCat: 'airfryer_oven_sweet',
      icon: '🍠',
      color: '#FFF2DC',
      kitchenware: 'air_fryer',
      time: '40分钟',
      difficulty: '新手友好',
      taste: '绵密薯泥奶蛋香',
      desc: '把烤流蜜的红薯对半挖空拌入牛奶蛋黄再回炉焗烤，一勺挖下去既有红薯甜香又有法式布蕾奶滑！',
      ingredients: [
        { id: 'sweet_potato', name: '红薯/紫薯', amount: '2个中等红薯', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '60ml纯牛奶', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个蛋黄', role: 'main' }
      ],
      seasonings: [
        { name: '白糖（撒表面烤焦糖壳，可选）', amount: '1小勺' }
      ],
      steps: [
        { text: '整根红薯洗净入空气炸锅200℃先烤28分钟至熟软（或上锅蒸熟）。', timerSeconds: 1680, timerLabel: '烤熟整根红薯' },
        { text: '红薯纵向剖开挖出果肉留皮做船碗，薯肉压泥拌入60ml牛奶和1个蛋黄搅成细腻奶薯糊填回薯皮，表面刷另1个蛋黄（撒薄糖）。' },
        { text: '放回【空气炸锅 190℃ 烤 8分钟】或【烤箱 200℃ 烤 10分钟】至表面结出琥珀焦斑即成！', timerSeconds: 480, timerLabel: '焗烤焦斑红薯布蕾' }
      ],
      tips: '秋冬季节端出这盘热乎乎的红薯烤布蕾，颜值味道直接封神！'
    },

    // ==================== 🍮 免烤平底锅 / 蒸锅经典家常甜品 (4道) ====================
    {
      id: 'sweet-pan-shunde-double-skin-milk',
      name: '顺德老字号嫩滑双皮奶（只要纯牛奶+蛋清！）',
      cuisine: 'dessert',
      pastryDessertCat: 'no_oven_sweet',
      icon: '🍮',
      color: '#FAF8F5',
      kitchenware: 'steamer',
      time: '25分钟',
      difficulty: '广式经典甜品',
      taste: '奶香醇厚滑嫩如脂',
      desc: '甜品铺18元一碗的非遗顺德双皮奶，在家用全脂纯牛奶和2个蛋清就能零失败蒸出来，配蜜红豆或芒果绝了！',
      ingredients: [
        { id: 'milk', name: '牛奶/酸奶', cutTip: '必须用【全脂纯牛奶】（脂肪含量≥3.6g/100ml才能结出厚奶皮，脱脂奶结不出皮！）', amount: '250ml全脂纯牛奶（1盒）', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个蛋清（蛋黄可留着做烤鲜奶或炒菜）', role: 'main' },
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', altIds: ['banana', 'apple'], amount: '1勺蜜红豆或水果丁铺顶（可选）', role: 'optional' },
        { id: 'lemon', name: '柠檬', amount: '2滴柠檬汁或白醋（去蛋清腥味）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖', amount: '15g（约1.5勺）' }
      ],
      steps: [
        { text: '结第一层奶皮：全脂牛奶倒入碗中先上蒸锅热5分钟（或微波炉高火90秒）端出静置放温，表面会自然结出一层完整皱褶奶皮。' },
        { text: '用筷子挑起奶皮边缘倒出底下90%牛奶（碗底留一点奶防止奶皮粘底！）；将2个蛋清+15g白糖+2滴白醋搅散后与倒出的温牛奶混匀过筛2遍。' },
        { text: '顺着碗边把蛋奶液缓缓倒回奶皮下方让第一层奶皮重新浮起！碗口蒙保鲜膜扎几个小孔，水开转【中小火蒸12分钟】关火焖5分钟即成第二层嫩滑奶皮！', timerSeconds: 720, timerLabel: '中小火蒸双皮奶' }
      ],
      tips: '蒸双皮奶一定要蒙保鲜膜且用中小火，大火会把双皮奶蒸成蜂窝老蛋羹！冷藏后铺蜜红豆风味最佳。'
    },
    {
      id: 'sweet-pan-brown-sugar-ciba',
      name: '平底锅免油炸：川渝火锅店爆款外酥里糯红糖糍粑',
      cuisine: 'dessert',
      pastryDessertCat: 'no_oven_sweet',
      icon: '🍡',
      color: '#FCEEE2',
      kitchenware: 'wok',
      time: '18分钟',
      difficulty: '有手就会',
      taste: '外脆里糯浓稠红糖',
      desc: '吃火锅必点的红糖糍粑在家15分钟搞定！不用买年糕块，一碗糯米粉揉条平底锅少油煎得金黄鼓泡，淋上浓稠红糖浆太治愈了。',
      ingredients: [
        { id: 'glutinous_flour', name: '糯米粉', amount: '150g水磨糯米粉', role: 'main' },
        { id: 'brown_sugar', name: '红糖', amount: '40g红糖', role: 'main' }
      ],
      seasonings: [
        { name: '温开水（约70℃偏热水揉糯米粉不裂！）', amount: '115g热水（揉团）+ 4勺水（熬红糖浆）' },
        { name: '黄豆粉（若有撒一层更地道，可选）', amount: '2勺' },
        { name: '食用油', amount: '1.5勺' }
      ],
      steps: [
        { text: '150g糯米粉分次加入约115g温热水揉成光滑不粘手软面团（用温热水揉糯米粉延展性好不开裂！），按扁切成手指粗长条。' },
        { text: '平底不粘锅倒1.5勺油，摆入糯米条中小火耐心四面翻煎6分钟至外壳金黄酥脆、体积微胖鼓起盛出。', timerSeconds: 360, timerLabel: '平底锅四面煎脆糍粑' },
        { text: '锅擦净倒入40g红糖和4勺清水，小火熬1分钟至浓稠冒大泡成挂壁红糖蜜浆，浇在热糍粑上即可拉丝开吃！' }
      ],
      tips: '揉糯米粉千万别用冰冷水（一搓就散裂），用微烫手的热水揉出来像橡皮泥一样柔韧好成型！'
    },
    {
      id: 'sweet-pan-dorayaki-pancake',
      name: '平底锅零油松软云朵日式牛奶松饼 / 铜锣烧',
      cuisine: 'dessert',
      pastryDessertCat: 'no_oven_sweet',
      icon: '🥞',
      color: '#FFF4DC',
      kitchenware: 'wok',
      time: '15分钟',
      difficulty: '新手必学',
      taste: '奶香绵软焦褐镜面',
      desc: '哆啦A梦最爱的铜锣烧！平底不粘锅不刷一滴油才能烙出均匀平滑的琥珀烤色，夹红豆沙酸奶或淋蜂蜜绝配！',
      ingredients: [
        { id: 'flour', name: '面粉(中筋/低筋)', amount: '100g低筋或普通面粉', role: 'main' },
        { id: 'egg', name: '鸡蛋', amount: '2个鸡蛋', role: 'main' },
        { id: 'milk', name: '牛奶/酸奶', amount: '65ml纯牛奶', role: 'main' },
        { id: 'red_bean_jujube', name: '红豆/红枣/银耳', altIds: ['banana'], amount: '少许红豆沙或香蕉酸奶夹心（可选）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖 + 蜂蜜', amount: '白糖20g + 蜂蜜1勺（上漂亮焦糖色关键）' },
        { name: '玉米油', amount: '1勺（混入面糊中，烙饼时锅里不放油！）' },
        { name: '泡打粉/小苏打（可选，无则把蛋液多打发3分钟）', amount: '2g' }
      ],
      steps: [
        { text: '2个全蛋加20g白糖、1勺蜂蜜用蛋抽高速抽打3分钟至颜色发白体积蓬松（免泡打粉也能松软的关键！），加入牛奶和1勺油拌匀，筛入100g面粉搅成顺滑飘带面糊静置5分钟。' },
        { text: '平底不粘锅【绝对不刷油！】开最小火预热，从距离锅面15厘米高处垂直淋下一勺面糊（会自动摊成正圆形！）。' },
        { text: '小火烘90秒看到表面冒满密集小气泡并破裂定型，立刻翻面再烘30秒即可出锅，两片夹心或淋酸奶蜂蜜！', timerSeconds: 90, timerLabel: '小火无油烙铜锣烧' }
      ],
      tips: '为什么自己烙的松饼花斑一块深一块浅？因为锅里刷了油！不粘锅干锅零油小火烙，颜色100%像印出来一样均匀棕亮！'
    },
    {
      id: 'sweet-pan-pumpkin-mochi-cake',
      name: '平底锅金黄软糯芝士贝贝南瓜糯米饼',
      cuisine: 'dessert',
      pastryDessertCat: 'no_oven_sweet',
      icon: '🎃',
      color: '#FFF3D9',
      kitchenware: 'wok',
      time: '20分钟',
      difficulty: '新手友好',
      taste: '外脆软糯清甜拉丝',
      desc: '老少咸宜的中式小甜饼！金灿灿的熟南瓜泥揉进糯米粉里，包一块芝士或红豆煎至两面金黄软糯香甜。',
      ingredients: [
        { id: 'pumpkin', name: '贝贝南瓜', altIds: ['sweet_potato'], amount: '200g去皮南瓜肉', role: 'main' },
        { id: 'glutinous_flour', name: '糯米粉', amount: '160g糯米粉（视南瓜含水量微调）', role: 'main' },
        { id: 'cheese', name: '芝士/马苏里拉', altIds: ['red_bean_jujube'], amount: '少许芝士碎或红豆沙包心（可选，不包心直接烙纯南瓜饼也巨好吃）', role: 'optional' },
        { id: 'sesame', name: '白芝麻', amount: '1勺（沾表面增香）', role: 'optional' }
      ],
      seasonings: [
        { name: '白糖（贝贝南瓜够甜可少放）', amount: '1勺' },
        { name: '食用油', amount: '1.5勺' }
      ],
      steps: [
        { text: '南瓜切片上锅大火蒸12分钟至熟烂，趁热加1勺白糖压成细腻南瓜泥。', timerSeconds: 720, timerLabel: '蒸熟南瓜片' },
        { text: '趁温热分次倒入糯米粉揉成柔软不粘手的金黄面团，分成8份团圆按扁成小圆饼（可包入芝士碎），双面沾少许白芝麻。' },
        { text: '平底锅刷薄油，小火每面慢煎3分钟至双面金黄微焦、饼身微微鼓起熟透即可！', timerSeconds: 360, timerLabel: '小火双面煎南瓜饼' }
      ],
      tips: '趁南瓜泥烫手时先用筷子拌入糯米粉烫熟一部分粉，揉出来的南瓜饼软糯三天都不硬！'
    }
  ];

  window.DEFAULT_RECIPES = (window.DEFAULT_RECIPES || []).concat(NOODLES_PASTRIES_DESSERTS);
})();
