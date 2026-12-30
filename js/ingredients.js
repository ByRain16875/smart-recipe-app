/**
 * 食材分类、肉类二级部位、主食面点烘焙二级细分、全球菜系、面点甜品专区、减脂专区与厨具配置
 */
window.RecipeAppConfig = (function () {
  const CATEGORIES = [
    { id: 'all', name: '全部食材', icon: '🧺' },
    { id: 'meat', name: '肉禽水产(细分)', icon: '🥩' },
    { id: 'staple', name: '面条/面粉/烘焙', icon: '🍜' },
    { id: 'veg', name: '蔬果沙拉', icon: '🥬' },
    { id: 'egg_bean', name: '蛋豆菌奶/甜品料', icon: '🥚' },
    { id: 'aromatic', name: '葱姜蒜香草', icon: '🧄' }
  ];

  const MEAT_SUBCATEGORIES = [
    { id: 'all', name: '全部肉类', icon: '🥩' },
    { id: 'rolls', name: '涮烤肉卷', icon: '🍥' },
    { id: 'pork', name: '猪肉部位', icon: '🐷' },
    { id: 'beef', name: '牛肉部位', icon: '🐮' },
    { id: 'lamb', name: '羊肉部位', icon: '🐑' },
    { id: 'poultry', name: '鸡鸭禽类', icon: '🐔' },
    { id: 'seafood', name: '鱼虾海鲜', icon: '🦐' }
  ];

  // 主食、面条、面粉皮类与粗粮二级导航
  const STAPLE_SUBCATEGORIES = [
    { id: 'all', name: '全部主食面点', icon: '🌾' },
    { id: 'noodle_type', name: '各种面条/米粉', icon: '🍜' },
    { id: 'flour_wrapper', name: '面粉/饺子皮/挞皮', icon: '🥟' },
    { id: 'grain_bread', name: '米饭/吐司/粗粮', icon: '🍚' }
  ];

  const CUISINES = [
    { id: 'all', name: '全部菜系', icon: '🌍' },
    { id: 'chinese', name: '中式家常/面点', icon: '🇨🇳' },
    { id: 'western', name: '西式简餐', icon: '🍝' },
    { id: 'jp_kr', name: '韩日料理', icon: '🇯🇵' },
    { id: 'southeast_asian', name: '东南亚风味', icon: '🌴' },
    { id: 'dessert', name: '家常甜点烘焙', icon: '🍰' }
  ];

  // 面食面点 & 家常甜点专区细分标签
  const PASTRY_DESSERT_FILTERS = [
    { id: 'all', name: '全部面食与甜点', icon: '🥟' },
    { id: 'noodles', name: '各种面条/米粉做法', icon: '🍜' },
    { id: 'bao_dumpling', name: '包子/馒头/水饺/饼', icon: '🥟' },
    { id: 'rice_cooker_sweet', name: '电饭煲做甜点', icon: '🍚' },
    { id: 'airfryer_oven_sweet', name: '空气炸锅/烤箱甜点', icon: '🍟' },
    { id: 'no_oven_sweet', name: '免烤平底锅/蒸甜品', icon: '🍮' }
  ];

  const FATLOSS_FILTERS = [
    { id: 'all', name: '全部减脂餐', icon: '🥗' },
    { id: 'high_protein', name: '高蛋白增肌(≥28g)', icon: '💪' },
    { id: 'low_cal', name: '≤320大卡刷脂', icon: '🔥' },
    { id: 'low_gi_bowl', name: '低GI主食能量碗', icon: '🌾' },
    { id: 'global_salad', name: '西式/日韩轻食', icon: '🥑' },
    { id: 'warm_chinese', name: '中国胃热乎减脂', icon: '🥢' }
  ];

  const KITCHENWARE = [
    { id: 'all', name: '全部厨具', icon: '🍽️' },
    { id: 'wok', name: '炒锅/平底锅', icon: '🍳' },
    { id: 'pot', name: '汤锅/砂锅', icon: '🍲' },
    { id: 'steamer', name: '蒸锅', icon: '♨️' },
    { id: 'air_fryer', name: '空气炸锅/烤箱', icon: '🍟' },
    { id: 'rice_cooker', name: '电饭煲', icon: '🍚' },
    { id: 'cold', name: '免火凉拌/沙拉', icon: '🥗' }
  ];

  const COMMON_SEASONINGS = [
    '食盐', '生抽', '老抽', '蚝油', '料酒', '陈醋', '香醋',
    '白糖', '冰糖', '红糖', '淀粉', '豆瓣酱', '甜面酱', '芝麻酱',
    '食用油', '橄榄油', '香油', '黑胡椒', '白胡椒粉', '孜然粉',
    '辣椒面', '辣椒油', '番茄酱', '韩式辣酱', '咖喱块', '蜂蜜'
  ];

  const DEFAULT_INGREDIENTS = [
    // ==================== 肉禽水产（精细部位与肉卷） ====================
    { id: 'beef_roll', name: '肥牛卷', icon: '🍥', category: 'meat', subCategory: 'beef', isRoll: true, cutHint: '寿喜锅/酸汤/盖饭', aliases: ['牛肉卷', '肥牛片'] },
    { id: 'lamb_roll', name: '羊肉卷', icon: '🍥', category: 'meat', subCategory: 'lamb', isRoll: true, cutHint: '葱爆/涮汤', aliases: ['肥羊卷', '羊肉片'] },
    { id: 'pork_roll', name: '五花肉卷', icon: '🍥', category: 'meat', subCategory: 'pork', isRoll: true, cutHint: '韩式辣炒/炸锅卷', aliases: ['猪肉卷', '黑猪肉卷'] },
    { id: 'chicken_roll', name: '乌鸡卷', icon: '🍥', category: 'meat', subCategory: 'poultry', isRoll: true, cutHint: '低脂鲜菌汤', aliases: ['鸡肉卷'] },

    { id: 'pork_belly', name: '五花肉', icon: '🥓', category: 'meat', subCategory: 'pork', cutHint: '红烧/炸酱面/回锅', aliases: ['三层肉', '猪五花'] },
    { id: 'pork_tenderloin', name: '猪里脊', icon: '🥩', category: 'meat', subCategory: 'pork', cutHint: '低脂嫩肉丝/浇头面', aliases: ['里脊肉', '小里脊'] },
    { id: 'pork_collar', name: '梅花/前腿肉', icon: '🥩', category: 'meat', subCategory: 'pork', cutHint: '小炒肉/叉烧/剁饺馅', aliases: ['梅花肉', '前腿肉'] },
    { id: 'pork_lean', name: '猪瘦肉/后腿', icon: '🥩', category: 'meat', subCategory: 'pork', cutHint: '家常肉片/肉丝', aliases: ['瘦肉', '后腿肉', '猪肉'] },
    { id: 'pork_minced', name: '猪肉末/肉馅', icon: '🥣', category: 'meat', subCategory: 'pork', cutHint: '包子水饺/担担面/麻婆', aliases: ['肉末', '肉糜', '猪肉馅'] },
    { id: 'ribs', name: '猪排骨', icon: '🍖', category: 'meat', subCategory: 'pork', cutHint: '糖醋/煲汤/排骨面', aliases: ['肋排', '小排', '排骨'] },
    { id: 'pork_trotter', name: '猪蹄', icon: '🍖', category: 'meat', subCategory: 'pork', cutHint: '酱焖胶质软糯', aliases: ['猪脚', '猪手'] },
    { id: 'cured_pork', name: '培根/腊肠/腊肉', icon: '🥓', category: 'meat', subCategory: 'pork', cutHint: '意面/焖饭/炒时蔬', aliases: ['培根', '广式腊肠', '腊肉'] },

    { id: 'beef_brisket', name: '牛腩', icon: '🥩', category: 'meat', subCategory: 'beef', cutHint: '红烧牛肉面/罗宋汤/咖喱', aliases: ['牛肋条'] },
    { id: 'beef_tenderloin', name: '牛里脊/吊龙', icon: '🥩', category: 'meat', subCategory: 'beef', cutHint: '干炒牛河/滑炒', aliases: ['牛柳', '吊龙', '瘦牛肉'] },
    { id: 'beef_shank', name: '牛腱子', icon: '🥩', category: 'meat', subCategory: 'beef', cutHint: '减脂卤牛肉/牛肉冷面', aliases: ['金钱腱', '卤牛肉'] },
    { id: 'beef_steak', name: '原切牛排/牛仔骨', icon: '🥩', category: 'meat', subCategory: 'beef', cutHint: '西式香煎/能量碗', aliases: ['牛排', '西冷', '眼肉', '牛仔骨'] },
    { id: 'beef_minced', name: '瘦牛肉末', icon: '🥣', category: 'meat', subCategory: 'beef', cutHint: '牛肉酱意面/牛肉馅饼', aliases: ['牛肉糜', '牛肉馅'] },

    { id: 'lamb_leg', name: '羊腿肉', icon: '🥩', category: 'meat', subCategory: 'lamb', cutHint: '孜然小炒/烤串', aliases: ['羊肉', '羊里脊'] },
    { id: 'lamb_chop', name: '羊排', icon: '🍖', category: 'meat', subCategory: 'lamb', cutHint: '迷迭香西式烤/孜然', aliases: ['小羊排', '法式羊排'] },

    { id: 'chicken_breast', name: '鸡胸肉', icon: '🍗', category: 'meat', subCategory: 'poultry', cutHint: '鸡丝凉面/减脂沙拉', aliases: ['鸡脯肉'] },
    { id: 'chicken_wings', name: '鸡翅中', icon: '🍗', category: 'meat', subCategory: 'poultry', cutHint: '可乐翅/烤翅', aliases: ['鸡翅', '中翅'] },
    { id: 'chicken_drumette', name: '鸡翅根', icon: '🍗', category: 'meat', subCategory: 'poultry', cutHint: '咖喱/照烧小鸡腿', aliases: ['小鸡腿', '翅根'] },
    { id: 'chicken_leg', name: '琵琶大鸡腿', icon: '🍗', category: 'meat', subCategory: 'poultry', cutHint: '照烧/亲子丼/葱油鸡面', aliases: ['鸡腿', '去骨鸡腿排'] },
    { id: 'chicken_feet', name: '鸡爪', icon: '🐾', category: 'meat', subCategory: 'poultry', cutHint: '酸辣柠檬凤爪', aliases: ['凤爪'] },
    { id: 'duck_breast', name: '鸭胸肉', icon: '🥩', category: 'meat', subCategory: 'poultry', cutHint: '法式香煎/轻食', aliases: ['鸭肉'] },

    { id: 'shrimp', name: '虾仁', icon: '🦐', category: 'meat', subCategory: 'seafood', cutHint: '三鲜水饺/葱油开洋面', aliases: ['青虾仁', '开背虾仁'] },
    { id: 'whole_shrimp', name: '鲜活大虾', icon: '🦐', category: 'meat', subCategory: 'seafood', cutHint: '白灼/冬阴功/蒜油虾', aliases: ['基围虾', '黑虎虾', '大虾'] },
    { id: 'salmon', name: '三文鱼', icon: '🐟', category: 'meat', subCategory: 'seafood', cutHint: '香煎柠檬/波奇碗', aliases: ['三文鱼柳', '鲑鱼'] },
    { id: 'cod_fish', name: '真鳕鱼/银鳕鱼', icon: '🐟', category: 'meat', subCategory: 'seafood', cutHint: '清蒸/西式香煎', aliases: ['鳕鱼'] },
    { id: 'fish_fillet', name: '巴沙鱼/无刺鱼片', icon: '🐟', category: 'meat', subCategory: 'seafood', cutHint: '低脂高蛋白/番茄鱼', aliases: ['龙利鱼', '黑鱼片'] },
    { id: 'fish', name: '整条鲜鱼(鲈鱼)', icon: '🐟', category: 'meat', subCategory: 'seafood', cutHint: '广式清蒸/柠檬鱼', aliases: ['鲈鱼', '多宝鱼'] },
    { id: 'sausage', name: '火腿肠/午餐肉', icon: '🌭', category: 'meat', subCategory: 'seafood', cutHint: '炒面/餐蛋面/部队锅', aliases: ['午餐肉', '香肠'] },

    // ==================== 面条 / 面粉皮类 / 主食烘焙 ====================
    // 1) 各种面条与米粉
    { id: 'noodles', name: '挂面/鲜切面', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '汤面/炸酱/阳春/焖面', aliases: ['面条', '手擀面', '细面'] },
    { id: 'wide_noodles', name: '宽面/刀削/扯面', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '油泼扯面/红烧牛肉面', aliases: ['裤带面', '宽面条', '刀削面'] },
    { id: 'alkaline_noodles', name: '碱水面/热干面', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '重庆小面/热干面/凉面/炒面', aliases: ['重庆小面', '凉面', '炒面条'] },
    { id: 'rice_noodles', name: '米粉/米线/河粉', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '干炒牛河/番茄酸汤米线', aliases: ['河粉', '云南米线', '桂林米粉'] },
    { id: 'instant_ramen', name: '方便面/公仔面', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '茶餐厅炒面/部队锅', aliases: ['泡面', '出前一丁', '辛拉面'] },
    { id: 'soba_noodles', name: '荞麦面(低GI)', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '控糖冷面/减脂汤面', aliases: ['黑荞麦面'] },
    { id: 'pasta', name: '意大利面', icon: '🍝', category: 'staple', subCategory: 'noodle_type', cutHint: '番茄肉酱/白酱/蒜油虾', aliases: ['意面', '通心粉'] },
    { id: 'udon', name: '日式乌冬面', icon: '🍜', category: 'staple', subCategory: 'noodle_type', cutHint: '咖喱乌冬/炒乌冬', aliases: ['乌冬'] },

    // 2) 面粉、饺子皮、蛋挞手抓饼皮与发酵粉
    { id: 'flour', name: '面粉(中筋/低筋)', icon: '🌾', category: 'staple', subCategory: 'flour_wrapper', cutHint: '包子馒头/电饭煲蛋糕/葱油饼', aliases: ['普通面粉', '低筋面粉', '小麦粉', '蛋糕粉'] },
    { id: 'dumpling_wrapper', name: '饺子皮/馄饨皮', icon: '🥟', category: 'staple', subCategory: 'flour_wrapper', cutHint: '水饺/冰花煎饺/馄饨/烧麦', aliases: ['现成饺子皮', '馄饨皮'] },
    { id: 'tart_pastry', name: '蛋挞皮/手抓饼皮', icon: '🥧', category: 'staple', subCategory: 'flour_wrapper', cutHint: '炸锅蛋挞/蝴蝶酥/苹果派', aliases: ['冷冻蛋挞皮', '手抓饼', '飞饼皮'] },
    { id: 'glutinous_flour', name: '糯米粉', icon: '🍡', category: 'staple', subCategory: 'flour_wrapper', cutHint: '炸锅烤年糕/红糖糍粑/麻薯', aliases: ['水磨糯米粉'] },
    { id: 'yeast', name: '酵母粉', icon: '✨', category: 'staple', subCategory: 'flour_wrapper', cutHint: '发面蒸包子馒头花卷', aliases: ['干酵母', '耐高糖酵母'] },

    // 3) 米饭、吐司与低GI粗粮
    { id: 'rice', name: '米饭', icon: '🍚', category: 'staple', subCategory: 'grain_bread', cutHint: '焖饭/炒饭/盖饭', aliases: ['大米', '剩米饭'] },
    { id: 'quinoa_brown_rice', name: '藜麦/糙米杂粮饭', icon: '🌾', category: 'staple', subCategory: 'grain_bread', cutHint: '低GI减脂波奇碗', aliases: ['三色藜麦', '糙米'] },
    { id: 'whole_wheat_bread', name: '全麦吐司/面包', icon: '🍞', category: 'staple', subCategory: 'grain_bread', cutHint: '三明治/炸锅烤布丁', aliases: ['吐司', '面包片'] },
    { id: 'oats', name: '燕麦片', icon: '🌾', category: 'staple', subCategory: 'grain_bread', cutHint: '减脂咸粥/香蕉烤燕麦', aliases: ['即食燕麦'] },
    { id: 'sweet_potato', name: '红薯/紫薯', icon: '🍠', category: 'staple', subCategory: 'grain_bread', cutHint: '烤红薯/芝士焗/红薯布蕾', aliases: ['地瓜'] },
    { id: 'rice_cake', name: '韩式年糕', icon: '🍡', category: 'staple', subCategory: 'grain_bread', cutHint: '辣炒年糕/部队锅', aliases: ['年糕条'] },

    // ==================== 蔬果沙拉（含甜点常用水果） ====================
    { id: 'tomato', name: '西红柿', icon: '🍅', category: 'veg', aliases: ['番茄', '圣女果'] },
    { id: 'potato', name: '土豆', icon: '🥔', category: 'veg', aliases: ['马铃薯', '洋芋'] },
    { id: 'broccoli', name: '西兰花', icon: '🥦', category: 'veg', aliases: ['花菜'] },
    { id: 'lettuce', name: '生菜/沙拉菜', icon: '🥗', category: 'veg', aliases: ['罗马生菜', '混合生菜'] },
    { id: 'cucumber', name: '黄瓜', icon: '🥒', category: 'veg', aliases: ['青瓜'] },
    { id: 'avocado', name: '牛油果', icon: '🥑', category: 'veg', aliases: ['鳄梨'] },
    { id: 'asparagus', name: '芦笋', icon: '🌱', category: 'veg', aliases: ['绿芦笋'] },
    { id: 'pumpkin', name: '贝贝南瓜', icon: '🎃', category: 'veg', aliases: ['南瓜', '板栗南瓜'] },
    { id: 'spinach', name: '菠菜', icon: '🥬', category: 'veg', aliases: ['嫩菠菜'] },
    { id: 'zucchini', name: '西葫芦', icon: '🥒', category: 'veg', aliases: ['角瓜'] },
    { id: 'green_pepper', name: '青椒/彩椒', icon: '🫑', category: 'veg', aliases: ['尖椒', '甜椒'] },
    { id: 'eggplant', name: '茄子', icon: '🍆', category: 'veg', aliases: ['紫茄'] },
    { id: 'carrot', name: '胡萝卜', icon: '🥕', category: 'veg', aliases: ['红萝卜'] },
    { id: 'onion', name: '洋葱', icon: '🧅', category: 'veg', aliases: ['紫洋葱'] },
    { id: 'cabbage', name: '包菜/紫甘蓝', icon: '🥬', category: 'veg', aliases: ['圆白菜', '卷心菜'] },
    { id: 'napa_cabbage', name: '白菜/娃娃菜', icon: '🥬', category: 'veg', aliases: ['大白菜', '娃娃菜'] },
    { id: 'greens', name: '青菜/上海青', icon: '🥬', category: 'veg', aliases: ['油菜', '小白菜'] },
    { id: 'corn', name: '甜玉米', icon: '🌽', category: 'veg', aliases: ['玉米粒'] },
    { id: 'green_beans', name: '豆角/四季豆', icon: '🫛', category: 'veg', aliases: ['芸豆'] },
    { id: 'chives', name: '韭菜', icon: '🌿', category: 'veg', cutHint: '三鲜水饺/韭菜盒子/炒蛋', aliases: [] },
    { id: 'garlic_bolt', name: '蒜薹', icon: '🌱', category: 'veg', aliases: ['蒜苔'] },
    { id: 'lotus_root', name: '莲藕', icon: '🪷', category: 'veg', aliases: ['藕片'] },
    { id: 'celery', name: '芹菜/西芹', icon: '🌿', category: 'veg', aliases: ['香芹'] },
    { id: 'winter_melon', name: '冬瓜', icon: '🍈', category: 'veg', aliases: [] },
    { id: 'kimchi', name: '韩式泡菜', icon: '🥬', category: 'veg', aliases: ['辣白菜'] },
    { id: 'lemon', name: '柠檬', icon: '🍋', category: 'veg', aliases: ['青柠'] },
    { id: 'banana', name: '香蕉', icon: '🍌', category: 'veg', cutHint: '炸锅香蕉酥/燕麦蛋糕', aliases: ['熟香蕉'] },
    { id: 'apple', name: '苹果', icon: '🍎', category: 'veg', cutHint: '炸锅苹果派/热甜汤', aliases: ['红富士'] },

    // ==================== 蛋豆菌奶 & 烘焙甜品常备料 ====================
    { id: 'egg', name: '鸡蛋', icon: '🥚', category: 'egg_bean', cutHint: '家常菜/电饭煲蛋糕/蛋挞', aliases: ['土鸡蛋'] },
    { id: 'milk', name: '牛奶/酸奶', icon: '🥛', category: 'egg_bean', cutHint: '双皮奶/烤鲜奶/蛋糕/蛋挞', aliases: ['纯牛奶', '无糖酸奶', '浓稠酸奶'] },
    { id: 'butter_cream', name: '黄油/淡奶油/奶酪', icon: '🧈', category: 'egg_bean', cutHint: '巴斯克/曲奇/葡式蛋挞', aliases: ['奶油奶酪', '淡奶油', '黄油'] },
    { id: 'cocoa_chocolate', name: '可可粉/巧克力', icon: '🍫', category: 'egg_bean', cutHint: '可可蛋糕/熔岩布朗尼', aliases: ['黑巧克力', '可可粉'] },
    { id: 'red_bean_jujube', name: '红豆/红枣/银耳', icon: '🫘', category: 'egg_bean', cutHint: '电饭煲甜羹/红枣糕', aliases: ['蜜红豆', '红枣', '银耳'] },
    { id: 'brown_sugar', name: '红糖', icon: '🍯', category: 'egg_bean', cutHint: '红糖开花馒头/红糖糍粑', aliases: ['黑糖', '古法红糖'] },
    { id: 'sesame_paste', name: '芝麻酱/花生酱', icon: '🥜', category: 'egg_bean', cutHint: '武汉热干面/麻酱凉面', aliases: ['纯芝麻酱', '花生酱'] },
    { id: 'cheese', name: '芝士/马苏里拉', icon: '🧀', category: 'egg_bean', aliases: ['芝士片'] },
    { id: 'tofu', name: '豆腐', icon: '🧊', category: 'egg_bean', aliases: ['嫩豆腐', '老豆腐'] },
    { id: 'button_mushroom', name: '口蘑/白蘑菇', icon: '🍄', category: 'egg_bean', aliases: ['双孢菇'] },
    { id: 'shiitake', name: '香菇', icon: '🍄', category: 'egg_bean', aliases: ['鲜香菇'] },
    { id: 'enoki', name: '金针菇', icon: '🍄', category: 'egg_bean', aliases: [] },
    { id: 'king_oyster', name: '杏鲍菇', icon: '🍄', category: 'egg_bean', aliases: [] },
    { id: 'wood_ear', name: '黑木耳', icon: '🍄', category: 'egg_bean', aliases: ['木耳'] },
    { id: 'edamame', name: '毛豆仁/青豆', icon: '🫛', category: 'egg_bean', aliases: ['毛豆'] },
    { id: 'century_egg', name: '皮蛋', icon: '🥚', category: 'egg_bean', aliases: ['松花蛋'] },
    { id: 'vermicelli', name: '绿豆粉丝', icon: '🍜', category: 'egg_bean', aliases: ['粉条'] },
    { id: 'peanuts', name: '花生/坚果', icon: '🥜', category: 'egg_bean', aliases: ['腰果', '核桃', '蔓越莓'] },

    // ==================== 葱姜蒜与西式香草 ====================
    { id: 'scallion', name: '小葱/大葱', icon: '🌱', category: 'aromatic', aliases: ['香葱', '葱花'] },
    { id: 'ginger', name: '生姜', icon: '🫚', category: 'aromatic', aliases: ['姜片', '姜丝'] },
    { id: 'garlic', name: '大蒜', icon: '🧄', category: 'aromatic', aliases: ['蒜末', '蒜瓣'] },
    { id: 'dried_chili', name: '干辣椒', icon: '🌶️', category: 'aromatic', aliases: ['辣椒段'] },
    { id: 'millet_chili', name: '小米辣', icon: '🌶️', category: 'aromatic', aliases: ['红椒'] },
    { id: 'cilantro', name: '香菜', icon: '🌿', category: 'aromatic', aliases: ['芫荽'] },
    { id: 'sesame', name: '白芝麻', icon: '✨', category: 'aromatic', aliases: ['熟芝麻', '黑芝麻'] },
    { id: 'basil_parsley', name: '罗勒/迷迭香/欧芹', icon: '🌿', category: 'aromatic', aliases: ['九层塔', '肉桂粉'] }
  ];

  const QUICK_COMBOS = [
    {
      name: '电饭煲/炸锅甜点屋',
      icon: '🍰',
      desc: '鸡蛋 + 牛奶 + 面粉 + 蛋挞皮/手抓饼 + 香蕉 + 糯米粉',
      items: ['egg', 'milk', 'flour', 'tart_pastry', 'banana', 'glutinous_flour']
    },
    {
      name: '包子馒头水饺面点',
      icon: '🥟',
      desc: '面粉 + 酵母粉 + 饺子皮 + 猪肉末 + 白菜 + 韭菜 + 鸡蛋',
      items: ['flour', 'yeast', 'dumpling_wrapper', 'pork_minced', 'napa_cabbage', 'chives', 'egg']
    },
    {
      name: '中华名面馆大全',
      icon: '🍜',
      desc: '挂面 + 宽面 + 碱水面 + 芝麻酱 + 五花肉 + 黄瓜 + 青菜',
      items: ['noodles', 'wide_noodles', 'alkaline_noodles', 'sesame_paste', 'pork_belly', 'cucumber', 'greens']
    },
    {
      name: '减脂高蛋白全明星',
      icon: '🥗',
      desc: '鸡胸肉 + 虾仁 + 西兰花 + 牛油果 + 鸡蛋 + 荞麦面',
      items: ['chicken_breast', 'shrimp', 'broccoli', 'avocado', 'egg', 'soba_noodles']
    },
    {
      name: '西式简餐周末厨房',
      icon: '🍝',
      desc: '原切牛排 + 三文鱼 + 意大利面 + 口蘑 + 芦笋 + 西红柿',
      items: ['beef_steak', 'salmon', 'pasta', 'button_mushroom', 'asparagus', 'tomato']
    }
  ];

  return {
    CATEGORIES,
    MEAT_SUBCATEGORIES,
    STAPLE_SUBCATEGORIES,
    CUISINES,
    PASTRY_DESSERT_FILTERS,
    FATLOSS_FILTERS,
    KITCHENWARE,
    COMMON_SEASONINGS,
    DEFAULT_INGREDIENTS,
    QUICK_COMBOS
  };
})();
