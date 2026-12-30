/**
 * 内置精选家常菜谱数据库（支持肉卷与肉类细分部位精准匹配 + 同类部位智能兼容替代）
 * ingredients 字段说明：
 *   - id: 首选最佳食材/部位 ID
 *   - altIds: 可兼容替代的其他部位 ID 数组（例如首选猪里脊，前腿梅花肉/猪瘦肉也可替代）
 *   - cutTip: 部位挑选或替代烹饪小提示
 *   - role: 'main' (核心主料) | 'side' (关键配菜) | 'optional' (可选配菜) | 'aromatic' (葱姜蒜小料)
 */
window.DEFAULT_RECIPES = [
  // ==================== 🍥 肉卷系列（肥牛卷 / 羊肉卷 / 五花肉卷 / 乌鸡卷） ====================
  {
    id: 'tomato-enoki-beef-roll-soup',
    name: '番茄金针菇肥牛卷',
    icon: '🍥',
    color: '#FFE9E5',
    kitchenware: 'pot',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '酸爽开胃',
    desc: '15分钟搞定的懒人快手硬菜！金针菇吸饱酸爽番茄汤，原切肥牛卷嫩滑多汁。',
    ingredients: [
      { id: 'beef_roll', name: '肥牛卷', altIds: ['pork_roll'], cutTip: '原切肥牛卷最佳，无需腌制汆烫15秒即嫩', amount: '250g', role: 'main' },
      { id: 'tomato', name: '西红柿', amount: '2个（去皮切小丁）', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1把（去根撕散）', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '白糖', amount: '半勺' },
      { name: '白胡椒粉', amount: '少许' }
    ],
    steps: [
      { text: '水烧开下肥牛卷汆烫15秒至刚变粉白立即捞出沥干，去除血沫浮油。', timerSeconds: 15, timerLabel: '汆烫肥牛卷' },
      { text: '汤锅热油爆香蒜末，倒入西红柿丁加少许盐中小火炒2分钟至成浓稠番茄酱泥。', timerSeconds: 120, timerLabel: '炒浓番茄汤底' },
      { text: '冲入2碗开水，加生抽、蚝油、半勺白糖，放入金针菇中火煮3分钟。', timerSeconds: 180, timerLabel: '煮熟金针菇' },
      { text: '放回肥牛卷轻推煮20秒吸汁，撒白胡椒粉和葱花即可热气腾腾上桌！' }
    ],
    tips: '肥牛卷极薄易熟，先单独快焯15秒去沫、最后回锅烫20秒，汤清肉嫩绝不发柴！'
  },
  {
    id: 'japanese-gyudon-beef-roll',
    name: '日式洋葱肥牛盖饭（吉野家风味）',
    icon: '🍥',
    color: '#FFF1E4',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手必学',
    taste: '甜咸酱香',
    desc: '肥牛卷与软甜洋葱丝裹满甜咸照烧汁，铺在热米饭上12分钟搞定招牌工作餐！',
    ingredients: [
      { id: 'beef_roll', name: '肥牛卷', cutTip: '选肥瘦相间的雪花肥牛卷口感最润', amount: '250g', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '1个（切细丝）', role: 'main' },
      { id: 'rice', name: '米饭', amount: '1~2碗熟米饭', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '1个（做溏心荷包蛋，可选）', role: 'optional' },
      { id: 'broccoli', name: '西兰花', amount: '几小朵（焯水点缀，可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2.5勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒/味淋', amount: '1.5勺' },
      { name: '白糖', amount: '1勺' },
      { name: '淀粉', amount: '半勺（调半碗清水）' }
    ],
    steps: [
      { text: '调肥牛饭灵魂碗汁：2.5勺生抽 + 1勺蚝油 + 1.5勺料酒 + 1勺白糖 + 半勺淀粉 + 半碗水搅匀。' },
      { text: '水开下肥牛卷涮10秒变色捞出沥干。' },
      { text: '平底锅少油下洋葱丝中小火炒2分钟至半透明散发甜香。', timerSeconds: 120, timerLabel: '炒软甜洋葱' },
      { text: '倒入碗汁煮开，放入肥牛卷大火翻匀收汁1分钟至汤汁微浓，连肉带汁浇在热米饭上！', timerSeconds: 60, timerLabel: '肥牛裹汁' }
    ],
    tips: '留一点清亮甜咸的汤汁渗入米饭里，是肥牛饭好吃的精髓！'
  },
  {
    id: 'golden-sour-spicy-beef-roll',
    name: '酸辣金汤金针菇肥牛卷',
    icon: '🍥',
    color: '#FFF6DC',
    kitchenware: 'pot',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '酸辣过瘾',
    desc: '不用买现成酸汤酱！用胡萝卜泥或黄灯笼椒搭配白醋，在家煮出川菜馆酸汤肥牛。',
    ingredients: [
      { id: 'beef_roll', name: '肥牛卷', amount: '300g', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1大把', role: 'main' },
      { id: 'millet_chili', name: '小米辣', amount: '3~4个（切圈）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '5瓣（切蒜末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片（切末）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '白醋/陈醋', amount: '2.5勺' },
      { name: '生抽', amount: '2勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '白胡椒粉', amount: '半小勺' }
    ],
    steps: [
      { text: '水开先焯熟金针菇1分钟捞出铺在大汤碗底；同锅水下肥牛卷烫15秒变色捞出备用。', timerSeconds: 60, timerLabel: '金针菇垫底焯水' },
      { text: '起锅热油爆香姜蒜末和一半小米辣，冲入2碗开水，加生抽、盐、白糖、白胡椒粉和白醋煮沸1分钟。' },
      { text: '下肥牛卷在酸汤中滑煮20秒，连肉带汤倒入铺有金针菇的碗中。' },
      { text: '表面撒葱花和剩余小米辣，泼1勺热油激香即可！' }
    ],
    tips: '白醋在关火前20秒放，酸味最鲜爽不挥发！'
  },
  {
    id: 'airfryer-beef-pork-enoki-rolls',
    name: '空气炸锅烧烤味肉卷金针菇',
    icon: '🍥',
    color: '#FFEDE2',
    kitchenware: 'air_fryer',
    time: '18分钟',
    difficulty: '零油烟懒人',
    taste: '孜然焦香',
    desc: '五花肉卷或肥牛卷裹住爽脆金针菇，空气炸锅一烤滋滋冒油，完美还原烧烤摊！',
    ingredients: [
      { id: 'pork_roll', name: '五花肉卷', altIds: ['beef_roll', 'cured_pork'], cutTip: '五花肉卷、肥牛卷或培根片均可卷制', amount: '12~15片（稍解冻防碎）', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1把（去根分成小撮）', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '1根（撒葱花）', role: 'aromatic' },
      { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '孜然粉', amount: '1小勺' },
      { name: '辣椒面（可选）', amount: '1小勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '食用油', amount: '1勺' }
    ],
    steps: [
      { text: '肉卷室温微解冻2分钟至能完整摊开（太冻易断，太软易粘），每片卷入一小撮金针菇收口朝下摆入烤盘。' },
      { text: '调烧烤刷酱：生抽2勺 + 蚝油1勺 + 食用油1勺 + 白糖半小勺 + 孜然辣椒面搅匀，刷在肉卷表面。' },
      { text: '空气炸锅185℃烤10分钟，拉出再刷一层余酱翻面烤4分钟至焦香，撒白芝麻葱花出锅！', timerSeconds: 600, timerLabel: '炸锅烤肉卷金针菇' }
    ],
    tips: '肉卷收口朝下压在底部，不用插牙签也不会散开！'
  },
  {
    id: 'scallion-stir-fried-lamb-roll',
    name: '老北京葱爆羊肉卷',
    icon: '🍥',
    color: '#FFEFE5',
    kitchenware: 'wok',
    time: '10分钟',
    difficulty: '新手友好',
    taste: '葱香浓郁',
    desc: '吃火锅剩下的羊肉卷神仙做法！大火猛炒锁住肉香，大葱清甜完全不膻。',
    ingredients: [
      { id: 'lamb_roll', name: '羊肉卷', altIds: ['lamb_leg'], cutTip: '羊肉卷无需久腌，羊腿肉切薄片亦可', amount: '300g', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '5~6根（或大葱2根斜切厚段，灵魂所在）', role: 'main' },
      { id: 'cilantro', name: '香菜', amount: '2根（切段，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切片）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '料酒', amount: '1勺' },
      { name: '香醋', amount: '半勺（锅边淋去膻提香）' },
      { name: '白糖', amount: '半小勺' },
      { name: '白胡椒粉', amount: '半小勺' },
      { name: '食盐', amount: '少许' }
    ],
    steps: [
      { text: '若用冷冻羊肉卷，水开快速入锅滑散5秒捞出控干血水（炒出来不出汤不腥膻！）。' },
      { text: '热锅热油爆香姜蒜和一半葱白段，转最大火倒入羊肉卷快速翻炒20秒。' },
      { text: '倒入剩余全部葱段，加料酒、生抽、白糖、白胡椒粉和少许盐猛火翻炒30秒。', timerSeconds: 30, timerLabel: '猛火葱爆羊肉' },
      { text: '出锅前沿锅边烹入半勺香醋（吃不出酸味却能瞬间去膻增香），撒香菜装盘！' }
    ],
    tips: '出锅前那半勺“锅边醋”是老北京馆子葱爆羊肉只香不膻的不传之秘！'
  },
  {
    id: 'cumin-onion-lamb-roll',
    name: '孜然洋葱爆炒羊肉卷',
    icon: '🍥',
    color: '#FFF2E3',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '孜然烧烤香',
    desc: '洋葱清甜搭上孜然粒与鲜嫩羊肉卷，一口吃出新疆烤肉串的香气。',
    ingredients: [
      { id: 'lamb_roll', name: '羊肉卷', altIds: ['lamb_leg'], amount: '300g', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '1个（切丝）', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '1个（切丝，可选）', role: 'optional' },
      { id: 'cilantro', name: '香菜', amount: '2根（可选）', role: 'optional' },
      { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '孜然粉/孜然粒', amount: '2小勺' },
      { name: '辣椒面（可选）', amount: '1小勺' },
      { name: '生抽', amount: '2勺' },
      { name: '料酒', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '冷冻羊肉卷沸水快焯5秒立即捞出沥干水分。' },
      { text: '热锅热油下蒜片、洋葱丝（和青椒丝）大火炒1分钟至微焦散香。', timerSeconds: 60, timerLabel: '炒香洋葱' },
      { text: '倒入羊肉卷，烹入料酒、生抽，撒入孜然粉、辣椒面、盐和白芝麻大火颠炒30秒即出锅！' }
    ],
    tips: '冷冻肉卷先飞水5秒控干，下锅爆炒才能干香焦嫩而不是变成“水煮羊肉”。'
  },
  {
    id: 'tomato-lamb-roll-soup',
    name: '暖身番茄金针菇羊肉卷浓汤',
    icon: '🍥',
    color: '#FFEAE3',
    kitchenware: 'pot',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '酸鲜暖胃',
    desc: '天冷喝一碗浑身暖洋洋！番茄的天然果酸完美中和羊肉膻味，鲜美开胃。',
    ingredients: [
      { id: 'lamb_roll', name: '羊肉卷', amount: '250g', role: 'main' },
      { id: 'tomato', name: '西红柿', amount: '2个（切块）', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1把', role: 'side' },
      { id: 'cilantro', name: '香菜', amount: '2根（可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '3片（切丝去膻）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1.5勺' },
      { name: '料酒', amount: '1勺（焯水用）' },
      { name: '白胡椒粉', amount: '1小勺（暖胃灵魂）' },
      { name: '食盐', amount: '1小勺' }
    ],
    steps: [
      { text: '水开加1勺料酒，下羊肉卷涮烫10秒变色捞出沥水。' },
      { text: '锅中少油下姜丝和西红柿炒2分钟出浓郁红汤，加2碗开水和金针菇煮3分钟。', timerSeconds: 180, timerLabel: '熬番茄金针菇汤' },
      { text: '下羊肉卷烫煮20秒，加生抽、盐和白胡椒粉，撒葱花香菜出锅！' }
    ],
    tips: '白胡椒粉+姜丝+番茄汤底，三重加持让羊肉汤鲜香无膻味。'
  },
  {
    id: 'cabbage-stir-fried-pork-roll',
    name: '酱香洋葱包菜炒五花肉卷',
    icon: '🍥',
    color: '#FFF0E6',
    kitchenware: 'wok',
    time: '10分钟',
    difficulty: '新手友好',
    taste: '酱香快手',
    desc: '不用切肉！五花肉卷薄如蝉翼一煎就焦香吐油，配手撕包菜和洋葱十分钟上桌。',
    ingredients: [
      { id: 'pork_roll', name: '五花肉卷', altIds: ['pork_belly'], amount: '250g', role: 'main' },
      { id: 'cabbage', name: '包菜', amount: '半颗（手撕成片）', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '半个（切丝，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'dried_chili', name: '干辣椒', amount: '3个', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '豆瓣酱（可选）', amount: '半勺' },
      { name: '白糖', amount: '少许' }
    ],
    steps: [
      { text: '平底锅或炒锅不放油（或极少油），直接铺入五花肉卷中火煎炒90秒至焦黄吐出猪油。', timerSeconds: 90, timerLabel: '煎香五花肉卷' },
      { text: '下蒜片、干辣椒（或半勺豆瓣酱）炒香，倒入撕好的包菜和洋葱丝大火爆炒1分钟。', timerSeconds: 60, timerLabel: '爆炒包菜' },
      { text: '加生抽、蚝油、少许糖大火翻匀即可出锅！' }
    ],
    tips: '五花肉卷超薄无需解冻太久，直接入热锅煸出油脂炒包菜奇香无比！'
  },
  {
    id: 'mushroom-tofu-chicken-roll-soup',
    name: '鲜菌嫩豆腐涮乌鸡卷汤',
    icon: '🍥',
    color: '#F4F9F5',
    kitchenware: 'pot',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '清鲜滋补',
    desc: '低脂高蛋白的快手清汤！香菇与豆腐炖出鲜甜底汤，涮入乌鸡卷嫩滑不柴。',
    ingredients: [
      { id: 'chicken_roll', name: '乌鸡卷', altIds: ['chicken_breast'], cutTip: '乌鸡卷或鸡肉卷涮30秒即熟，极嫩低脂', amount: '250g', role: 'main' },
      { id: 'shiitake', name: '香菇', amount: '5朵（切片）', role: 'main' },
      { id: 'tofu', name: '豆腐', amount: '半盒（切块）', role: 'side' },
      { id: 'greens', name: '青菜', amount: '2棵（可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '3片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '食盐', amount: '1小勺' },
      { name: '白胡椒粉', amount: '少许' },
      { name: '香油', amount: '几滴' }
    ],
    steps: [
      { text: '锅中少许油煸香姜片和香菇片1分钟激出菌菇香味，冲入2.5碗开水。' },
      { text: '放入豆腐块中小火煮6分钟让菌汤鲜白浓郁。', timerSeconds: 360, timerLabel: '熬鲜菌豆腐汤' },
      { text: '转大火一片片下入乌鸡卷（及青菜）滚煮45秒至变白熟透，加盐、白胡椒粉和葱花出锅！', timerSeconds: 45, timerLabel: '快涮乌鸡卷' }
    ],
    tips: '乌鸡卷脂肪含量极低，沸水下锅45秒即熟，久煮会碎散。'
  },

  // ==================== 🐷 猪肉各细分部位菜谱 ====================
  {
    id: 'sweet-sour-pork-tenderloin',
    name: '家常少油版糖醋里脊',
    icon: '🥩',
    color: '#FFE9DF',
    kitchenware: 'wok',
    time: '25分钟',
    difficulty: '进阶家常',
    taste: '外酥里嫩酸甜',
    desc: '专属于猪里脊的招牌大菜！纯瘦无筋的里脊条裹满酸甜红亮番茄糖醋汁，小朋友最爱。',
    ingredients: [
      { id: 'pork_tenderloin', name: '猪里脊', cutTip: '必须选纯瘦无筋膜的猪里脊，口感才嫩滑无渣', amount: '300g（切手指粗条）', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '1个（取蛋清或全蛋挂糊，可选）', role: 'optional' },
      { id: 'sesame', name: '白芝麻', amount: '1小勺（撒面）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '番茄酱', amount: '3勺' },
      { name: '白糖', amount: '2勺' },
      { name: '白醋/陈醋', amount: '1.5勺' },
      { name: '淀粉', amount: '4勺（挂糊+勾芡）' },
      { name: '料酒', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '猪里脊切小拇指粗细长条，加料酒、盐、姜丝腌制10分钟后拣出姜丝，加3勺淀粉和少许水（或半个蛋清）抓成浓稠挂糊。', timerSeconds: 600, timerLabel: '腌制猪里脊' },
      { text: '平底锅倒半指深油烧至六成热，逐条下里脊中小火半煎半炸4分钟至金黄酥脆捞出。', timerSeconds: 240, timerLabel: '煎炸酥脆里脊' },
      { text: '调糖醋汁：3勺番茄酱 + 2勺白糖 + 1.5勺白醋 + 半勺淀粉 + 4勺清水搅匀。' },
      { text: '锅留少许底油倒入糖醋汁大火熬至浓稠起大泡，倒入酥里脊快速翻匀裹汁，撒熟白芝麻装盘！' }
    ],
    tips: '里脊肉纯瘦无筋，挂淀粉糊后封半勺油再下锅，煎炸出来外壳格外酥脆不脱糊！'
  },
  {
    id: 'pepper-pork',
    name: '青椒炒肉丝',
    icon: '🥩',
    color: '#FFEFE5',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '鲜辣滑嫩',
    desc: '中式小炒代表作！首选猪里脊或前腿梅花肉切丝，肉丝滑嫩、青椒脆爽。',
    ingredients: [
      {
        id: 'pork_tenderloin',
        name: '猪里脊',
        altIds: ['pork_collar', 'pork_lean'],
        cutTip: '猪里脊最嫩；前腿梅花肉带一点脂香也很绝；后腿瘦肉切薄丝亦可',
        amount: '200g（切细丝）',
        role: 'main'
      },
      { id: 'green_pepper', name: '青椒', amount: '3个（切丝）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '2片（切丝）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切片）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '淀粉', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '猪肉顺纹理切细丝，加1勺料酒、1勺生抽、半勺老抽、1勺淀粉抓匀，最后封1勺食用油腌制10分钟。', timerSeconds: 600, timerLabel: '腌制肉丝' },
      { text: '青椒去蒂去籽切细丝，姜切丝，蒜切片。' },
      { text: '热锅凉油下腌好的肉丝快速滑炒至变色八成熟，盛出备用。' },
      { text: '底油下姜蒜爆香，倒入青椒丝加半小勺盐大火炒1分钟至表皮微起虎皮。', timerSeconds: 60, timerLabel: '爆炒青椒丝' },
      { text: '倒回肉丝，加1勺生抽、1勺蚝油大火快炒30秒融合入味即可出锅。' }
    ],
    tips: '腌肉丝时最后封一勺食用油，下锅滑炒时根根分明绝不粘锅！'
  },
  {
    id: 'yuxiang-pork',
    name: '川味鱼香肉丝',
    icon: '🥢',
    color: '#FFE8E0',
    kitchenware: 'wok',
    time: '20分钟',
    difficulty: '进阶家常',
    taste: '鱼香酸甜微辣',
    desc: '川菜下饭天花板！嫩滑猪里脊丝配木耳、胡萝卜与青椒三丝，裹满酸甜微辣鱼香汁。',
    ingredients: [
      {
        id: 'pork_tenderloin',
        name: '猪里脊',
        altIds: ['pork_lean', 'pork_collar'],
        cutTip: '正宗鱼香肉丝首选猪里脊，用后腿瘦肉或前腿肉替代也可',
        amount: '200g',
        role: 'main'
      },
      { id: 'wood_ear', name: '木耳', amount: '1小把（泡发切丝）', role: 'side' },
      { id: 'carrot', name: '胡萝卜', amount: '半根（切丝）', role: 'side' },
      { id: 'green_pepper', name: '青椒', amount: '1个（切丝）', role: 'side' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '3片（切末）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '豆瓣酱', amount: '1勺（剁细）' },
      { name: '生抽', amount: '2勺' },
      { name: '陈醋', amount: '2勺' },
      { name: '白糖', amount: '1.5勺' },
      { name: '料酒', amount: '1勺' },
      { name: '淀粉', amount: '2勺' }
    ],
    steps: [
      { text: '里脊切均匀细丝，加1勺料酒、半勺生抽、1勺淀粉和2勺清水抓匀上浆，封油腌制8分钟。', timerSeconds: 480, timerLabel: '里脊丝上浆' },
      { text: '调鱼香汁：1.5勺生抽 + 2勺陈醋 + 1.5勺白糖 + 1勺淀粉 + 4勺清水搅匀备用。' },
      { text: '热锅凉油滑炒肉丝至变白盛出；留底油下1勺豆瓣酱小火炒出红油，下葱姜蒜末爆香。' },
      { text: '下胡萝卜丝、木耳丝、青椒丝大火翻炒1分钟断生。', timerSeconds: 60, timerLabel: '快炒三丝配菜' },
      { text: '倒回肉丝，烹入鱼香碗汁，大火快速翻炒20秒至芡汁亮泽包裹食材即可。' }
    ],
    tips: '黄金鱼香汁口诀：醋和糖比例约 4:3，提前调好碗汁一气呵成才不会把肉丝炒老。'
  },
  {
    id: 'hunan-stir-fried-pork-collar',
    name: '湘味农家小炒肉（前腿梅花肉版）',
    icon: '🥩',
    color: '#FFE9E0',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '香辣锅气足',
    desc: '七分瘦三分肥的前腿肉/梅花肉搭配虎皮青椒猛火快炒，肉片软嫩不柴、猪油香浓郁！',
    ingredients: [
      {
        id: 'pork_collar',
        name: '梅花/前腿肉',
        altIds: ['pork_belly', 'pork_lean'],
        cutTip: '前腿肉或梅花肉肥瘦分布最适合做小炒肉，五花肉切片亦可',
        amount: '250g（肥瘦分开切片）',
        role: 'main'
      },
      { id: 'green_pepper', name: '青椒', amount: '4个（螺丝椒最佳，拍松滚刀切）', role: 'main' },
      { id: 'millet_chili', name: '小米辣', amount: '2个（增色提辣，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（拍扁）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '豆豉（可选）', amount: '1小勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '锅烧热不放油，直接倒入青椒块加半小勺盐，用铲子一边按压一边干煸90秒至表面起虎皮斑盛出！', timerSeconds: 90, timerLabel: '干煸虎皮青椒' },
      { text: '锅放少油先下偏肥的肉片煸出猪油，拍入大蒜（和豆豉）爆香，再下瘦肉片、生抽、老抽大火滑炒30秒。' },
      { text: '倒回虎皮青椒和1勺蚝油，大火猛炒30秒激出浓郁锅气即刻出锅！' }
    ],
    tips: '青椒先无油干煸出虎皮再和前腿肉合炒，软辣入味比饭店炒的还香！'
  },
  {
    id: 'airfryer-honey-charsiu',
    name: '空气炸锅广式蜜汁叉烧（梅花肉版）',
    icon: '🍖',
    color: '#FFE6DC',
    kitchenware: 'air_fryer',
    time: '35分钟',
    difficulty: '零油烟懒人',
    taste: '蜜汁焦香软嫩',
    desc: '梅花肉夹杂大理石雪花油脂，用空气炸锅烤出红亮油润的广式蜜汁叉烧，切片配饭绝了！',
    ingredients: [
      {
        id: 'pork_collar',
        name: '梅花/前腿肉',
        cutTip: '梅花肉自带雪花细油纹，是做叉烧唯一烤不柴的黄金部位！',
        amount: '400g（切2.5厘米厚长条）',
        role: 'main'
      },
      { id: 'garlic', name: '大蒜', amount: '3瓣（拍碎）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '3片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '叉烧酱（或甜面酱+腐乳汁）', amount: '3勺' },
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '蜂蜜/白糖', amount: '2勺（表面刷蜜汁）' }
    ],
    steps: [
      { text: '梅花肉切长粗条用牙签扎孔，加姜蒜、叉烧酱、生抽、老抽、蚝油、料酒抓匀冷藏腌制1小时以上（隔夜更佳）。' },
      { text: '空气炸锅垫锡纸，放入梅花肉180℃先烤15分钟。', timerSeconds: 900, timerLabel: '炸锅首面烤叉烧' },
      { text: '拉出翻面，把碗底剩余酱汁混入蜂蜜刷满肉条表面，继续180℃烤12分钟至边缘微焦红亮！', timerSeconds: 720, timerLabel: '刷蜜汁翻面烘烤' },
      { text: '取出静置3分钟锁住肉汁再切厚片，淋上锡纸底部的浓稠蜜汁开吃！' }
    ],
    tips: '烤好后静置3分钟再切片，肉汁不会流失，每一片都鲜嫩爆汁！'
  },
  {
    id: 'garlic-bolt-pork',
    name: '蒜薹炒肉丝',
    icon: '🌱',
    color: '#EAF8EE',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '咸鲜脆嫩',
    desc: '时令蒜薹脆甜多汁，搭配酱香嫩肉丝，日常餐桌最受欢迎的家常小炒。',
    ingredients: [
      { id: 'garlic_bolt', name: '蒜薹', amount: '250g（切寸段）', role: 'main' },
      {
        id: 'pork_lean',
        name: '猪瘦肉/后腿',
        altIds: ['pork_tenderloin', 'pork_collar'],
        cutTip: '猪后腿瘦肉、里脊或前腿肉切丝皆宜',
        amount: '150g（切丝）',
        role: 'main'
      },
      { id: 'millet_chili', name: '小米辣', amount: '2个（可选增色）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '淀粉', amount: '半勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '蒜薹摘去尾端老尖切4厘米段；瘦肉切丝加料酒、1勺生抽、老抽、淀粉腌制5分钟。', timerSeconds: 300, timerLabel: '腌肉丝' },
      { text: '锅中油热下肉丝滑炒变色后盛出。' },
      { text: '留底油爆香姜丝，倒入蒜薹段加半小勺盐，中大火翻炒2分钟至表皮微皱翠绿。', timerSeconds: 120, timerLabel: '炒断生蒜薹' },
      { text: '倒回肉丝，加1勺生抽、1勺蚝油大火翻炒均匀即可出锅。' }
    ],
    tips: '炒蒜薹时先放一点盐能让蒜薹更快入味并保持翠绿。'
  },
  {
    id: 'garlic-bolt-cured-pork',
    name: '蒜薹炒腊肉/培根',
    icon: '🥓',
    color: '#FFF1E4',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '烟熏咸香',
    desc: '腊肉/培根独特的咸香油脂裹在脆甜蒜薹上，连盐都不用多放就香迷糊了！',
    ingredients: [
      { id: 'cured_pork', name: '腊肠/培根/腊肉', cutTip: '腊肉提前煮5分钟切片，腊肠或培根直接切片即可', amount: '180g（切薄片）', role: 'main' },
      { id: 'garlic_bolt', name: '蒜薹', amount: '250g（切段）', role: 'main' },
      { id: 'dried_chili', name: '干辣椒', amount: '3个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '2瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1勺' },
      { name: '白糖', amount: '少许（中和腊味咸度）' }
    ],
    steps: [
      { text: '若用烟熏老腊肉先水煮5分钟切片去咸增软（培根或广式腊肠直接切薄片）。' },
      { text: '蒜薹水开焯烫40秒捞出沥干，保持翠绿脆甜。', timerSeconds: 40, timerLabel: '蒜薹快焯' },
      { text: '锅少油下腊肉/培根片煸出透明油脂，下蒜片干辣椒炒香，倒入蒜薹和1勺生抽、少许糖大火快炒45秒出锅！' }
    ],
    tips: '腊肉和培根自带盐分，千万不要再手重加盐！'
  },
  {
    id: 'minced-pork-eggplant',
    name: '肉末茄子煲风味小炒',
    icon: '🍆',
    color: '#F2E8FF',
    kitchenware: 'wok',
    time: '18分钟',
    difficulty: '新手友好',
    taste: '酱香微辣',
    desc: '软糯入味的紫茄吸饱了咸香猪肉末酱汁，拌在热米饭上香到停不下来。',
    ingredients: [
      { id: 'eggplant', name: '茄子', amount: '2根', role: 'main' },
      {
        id: 'pork_minced',
        name: '猪肉末/肉馅',
        altIds: ['pork_collar', 'pork_lean', 'pork_belly'],
        cutTip: '现成猪肉末最省事，前腿肉/瘦肉/五花肉自己剁碎更香',
        amount: '120g',
        role: 'main'
      },
      { id: 'green_pepper', name: '青椒', amount: '1个（切碎丁增香）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片（切末）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '豆瓣酱', amount: '1勺' },
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '白糖', amount: '半勺' },
      { name: '淀粉', amount: '1勺' }
    ],
    steps: [
      { text: '茄子切长条，加1小勺盐抓匀腌制8分钟逼出水分，用力挤干（省油关键！）。', timerSeconds: 480, timerLabel: '茄子腌制出水' },
      { text: '锅中少油下挤干的茄子条，中火煸炒3分钟至软熟盛出。', timerSeconds: 180, timerLabel: '煸软茄条' },
      { text: '锅留底油下猪肉末炒散至变白出油，加1勺豆瓣酱和葱姜蒜末炒出红油香味。' },
      { text: '倒入茄子条，加生抽、老抽、蚝油、白糖和半碗清水，中小火咕嘟2分钟入味。', timerSeconds: 120, timerLabel: '焖煮入味' },
      { text: '淋入水淀粉收浓汤汁，撒上青椒碎和葱花出锅。' }
    ],
    tips: '茄子提前加盐腌出黑水并挤干，炒的时候完全不吸油！'
  },
  {
    id: 'mapo-tofu',
    name: '家常麻婆豆腐',
    icon: '🧊',
    color: '#FFE6E0',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '麻辣鲜烫',
    desc: '酥香肉末配滑嫩豆腐，麻辣鲜香红亮诱人，五块钱成本做出川味下饭神器。',
    ingredients: [
      { id: 'tofu', name: '豆腐', amount: '1盒（约400g切小块）', role: 'main' },
      {
        id: 'pork_minced',
        name: '猪肉末/肉馅',
        altIds: ['pork_lean', 'pork_collar', 'beef_tenderloin'],
        cutTip: '猪肉末或牛肉末皆可，煸干水分炒出酥香感最佳',
        amount: '80g',
        role: 'side'
      },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片（切末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '豆瓣酱', amount: '1.5勺' },
      { name: '花椒粉', amount: '1小勺' },
      { name: '生抽', amount: '1.5勺' },
      { name: '淀粉', amount: '1.5勺（调水淀粉）' },
      { name: '白糖', amount: '少许提鲜' }
    ],
    steps: [
      { text: '豆腐切2厘米小块；水烧开加1小勺盐，下豆腐焯水2分钟去除豆腥味并定型，捞出沥水。', timerSeconds: 120, timerLabel: '盐水焯豆腐' },
      { text: '起锅热油下肉末小火煸炒至酥香，加豆瓣酱和姜蒜末炒出红亮红油。' },
      { text: '加入1碗开水、生抽、少许白糖煮沸，轻轻滑入豆腐块，小火慢煨3分钟入味。', timerSeconds: 180, timerLabel: '小火煨豆腐' },
      { text: '分两次淋入水淀粉，用锅铲背面轻轻推动至汤汁红亮浓稠，撒花椒粉和葱花出锅！' }
    ],
    tips: '淡盐水焯过的豆腐韧性大增不易碎；勾芡时用铲背“推”而不是“翻”。'
  },
  {
    id: 'ants-climbing-tree-vermicelli',
    name: '蚂蚁上树（肉末炒粉丝）',
    icon: '🍜',
    color: '#FFF0E4',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '微辣干香',
    desc: '细碎猪肉末紧紧裹在晶莹劲道的粉丝上，干爽不粘坨，不用配菜就能炫两碗！',
    ingredients: [
      { id: 'vermicelli', name: '粉丝', amount: '2小把（龙口绿豆粉丝最佳）', role: 'main' },
      {
        id: 'pork_minced',
        name: '猪肉末/肉馅',
        altIds: ['pork_collar', 'pork_lean'],
        amount: '120g',
        role: 'main'
      },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片（切末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '豆瓣酱', amount: '1勺（不吃辣可换黄豆酱）' },
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' }
    ],
    steps: [
      { text: '粉丝用温水浸泡10分钟至软韧无硬芯，捞出沥水并用剪刀剪断一两刀方便翻炒。', timerSeconds: 600, timerLabel: '温水泡粉丝' },
      { text: '热锅热油下猪肉末炒散至微焦，加豆瓣酱和姜蒜末炒出红油。' },
      { text: '冲入大半碗清水，加生抽、老抽、蚝油烧开，放入泡软的粉丝。' },
      { text: '用筷子快速不停抖散翻拌90秒至粉丝吸干汤汁根根油亮，撒葱花出锅！', timerSeconds: 90, timerLabel: '筷子抖炒收汁' }
    ],
    tips: '炒粉丝用筷子代替锅铲抖散，根根分明绝不粘锅结团！'
  },
  {
    id: 'minced-pork-steamed-egg',
    name: '酱香肉末水蒸蛋',
    icon: '🥣',
    color: '#FFF7DF',
    kitchenware: 'steamer',
    time: '18分钟',
    difficulty: '新手友好',
    taste: '嫩滑咸香',
    desc: '镜面水蒸蛋升级版！嫩如布丁的蒸蛋铺上一层浓郁酱香肉末，一勺挖到底太满足了。',
    ingredients: [
      { id: 'egg', name: '鸡蛋', amount: '3个', role: 'main' },
      { id: 'pork_minced', name: '猪肉末/肉馅', altIds: ['pork_lean'], amount: '80g', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '1片（切细末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '温开水（约40℃）', amount: '蛋液1.5倍' },
      { name: '生抽', amount: '1.5勺' },
      { name: '老抽', amount: '几滴上色' },
      { name: '蚝油', amount: '半勺' },
      { name: '淀粉', amount: '半小勺（勾薄芡）' },
      { name: '食盐', amount: '少许' }
    ],
    steps: [
      { text: '鸡蛋加少许盐和1.5倍温水搅匀撇去泡沫，扣盘子水开中小火蒸10分钟至凝固。', timerSeconds: 600, timerLabel: '蒸嫩蛋羹底' },
      { text: '蒸蛋同时炒肉末浇头：小锅少油炒散猪肉末和姜末，加生抽、老抽、蚝油和3勺水淀粉煮成浓亮肉末酱。' },
      { text: '取出蒸好的水蒸蛋，把热气腾腾的酱香肉末铺在表面，撒满葱花即可！' }
    ],
    tips: '不要把生肉末混在蛋液里一起蒸（会沉底结块），蒸好后再浇炒香的肉末卤才漂亮好吃！'
  },
  {
    id: 'braised-pork-belly',
    name: '家常浓汁红烧肉',
    icon: '🥓',
    color: '#FFE7DF',
    kitchenware: 'pot',
    time: '55分钟',
    difficulty: '进阶家常',
    taste: '浓油赤酱',
    desc: '精选肥瘦相间三层五花肉，肥而不腻、入口即化，琥珀色酱汁拌饭一绝。',
    ingredients: [
      { id: 'pork_belly', name: '五花肉', cutTip: '选带皮下五花（肥瘦交替三至五层）最佳，纯瘦肉做红烧会发柴', amount: '500g（切麻将块）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '5片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '3根（打葱结）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '冰糖', amount: '15g（约8~10颗）' },
      { name: '生抽', amount: '3勺' },
      { name: '老抽', amount: '1勺' },
      { name: '料酒', amount: '2勺' },
      { name: '八角/香叶（可选）', amount: '各1~2个' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '五花肉切2.5厘米方块，冷水下锅加姜片、1勺料酒，水开撇沫煮3分钟捞出温水洗净。', timerSeconds: 180, timerLabel: '五花肉焯水' },
      { text: '锅中不放油下五花肉中小火煸炒3分钟逼出多余猪油至表面微黄盛出。', timerSeconds: 180, timerLabel: '煸出多余油脂' },
      { text: '利用底油下冰糖小火炒至枣红色冒泡，倒入五花肉快速翻炒裹上糖色。' },
      { text: '加葱结、姜片、生抽、老抽、1勺料酒炒香，冲入足量没过肉的【开水】！' },
      { text: '盖盖转最小火慢炖40分钟，最后加盐开盖大火收汁3分钟至浓稠油亮即可。', timerSeconds: 2400, timerLabel: '小火慢炖红烧肉' }
    ],
    tips: '炖红烧肉中途必须冲入开水！加冷水会让五花肉骤缩咬不动。'
  },
  {
    id: 'potato-braised-pork',
    name: '土豆红烧五花肉',
    icon: '🥔',
    color: '#FFECDF',
    kitchenware: 'pot',
    time: '55分钟',
    difficulty: '进阶家常',
    taste: '绵软酱香',
    desc: '吸饱五花肉浓汁的沙糯土豆块，甚至比肉还要抢手！',
    ingredients: [
      { id: 'pork_belly', name: '五花肉', amount: '400g', role: 'main' },
      { id: 'potato', name: '土豆', amount: '2个（切滚刀块）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '冰糖', amount: '12g' },
      { name: '生抽', amount: '3勺' },
      { name: '老抽', amount: '1勺' },
      { name: '料酒', amount: '2勺' },
      { name: '食盐', amount: '适量' }
    ],
    steps: [
      { text: '五花肉切块冷水下锅焯水3分钟捞出沥干；土豆切大块备用。', timerSeconds: 180, timerLabel: '焯水去腥' },
      { text: '五花肉下锅小火煸出油脂，加冰糖炒上糖色，加姜葱、生抽、老抽翻匀。' },
      { text: '倒入没过食材的开水，盖盖小火慢炖30分钟。', timerSeconds: 1800, timerLabel: '首轮慢炖五花肉' },
      { text: '倒入土豆块和适量食盐，继续小火焖炖15分钟至土豆绵软，大火收浓汤汁出锅。', timerSeconds: 900, timerLabel: '加入土豆同炖' }
    ],
    tips: '土豆在五花肉炖到七八成烂时再放，绵软完整不糊底。'
  },
  {
    id: 'twice-cooked-pork',
    name: '家常川味回锅肉',
    icon: '🥓',
    color: '#FFE5DE',
    kitchenware: 'wok',
    time: '25分钟',
    difficulty: '进阶家常',
    taste: '香辣酱浓',
    desc: '二刀后腿或五花肉先煮后煸出“灯盏窝”，配青椒与洋葱爆炒，酱香扑鼻。',
    ingredients: [
      { id: 'pork_belly', name: '五花肉', altIds: ['pork_collar'], cutTip: '五花肉或肥瘦相间二刀肉最宜煸出灯盏窝', amount: '300g', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '2个（切块）', role: 'side' },
      { id: 'onion', name: '洋葱', amount: '半个（切块，或用蒜薹）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切片）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '豆瓣酱', amount: '1.5勺' },
      { name: '生抽', amount: '1.5勺' },
      { name: '料酒', amount: '2勺' },
      { name: '白糖', amount: '半勺' }
    ],
    steps: [
      { text: '整条五花肉冷水下锅加姜片料酒煮15分钟至筷子扎透，捞出放凉切2毫米薄片。', timerSeconds: 900, timerLabel: '煮熟五花肉' },
      { text: '锅热放极少油，下五花肉片中小火煸炒2分钟至吐油微卷呈灯盏窝。', timerSeconds: 120, timerLabel: '煸炒出灯盏窝' },
      { text: '下豆瓣酱和姜蒜片炒出红油与肉片翻匀，倒入青椒洋葱、生抽和半勺糖大火快炒90秒出锅！', timerSeconds: 90, timerLabel: '合炒青椒配菜' }
    ],
    tips: '豆瓣酱已有咸味无需再加盐，加半勺糖能完美提亮酱香。'
  },
  {
    id: 'cabbage-pork-belly',
    name: '手撕包菜炒五花肉',
    icon: '🥬',
    color: '#EAF8EC',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '脆甜咸香',
    desc: '猪油香包裹着手撕包菜的清甜脆爽，干锅店必点招牌在家轻松复刻！',
    ingredients: [
      { id: 'cabbage', name: '包菜', amount: '半颗（手撕成片）', role: 'main' },
      { id: 'pork_belly', name: '五花肉', altIds: ['pork_roll', 'pork_collar', 'cured_pork'], cutTip: '五花肉片、五花肉卷或腊肉培根煸油炒包菜都很绝', amount: '100g', role: 'side' },
      { id: 'dried_chili', name: '干辣椒', amount: '4个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切片）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '陈醋', amount: '半勺（锅边淋）' },
      { name: '白糖', amount: '少许' }
    ],
    steps: [
      { text: '包菜去硬梗手撕大片，洗净彻底甩干水分。' },
      { text: '热锅下五花肉薄片煸出猪油至焦香，下蒜片和干辣椒爆香。' },
      { text: '转最大火倒入包菜翻炒1分钟至微软翠绿，沿锅边淋生抽、陈醋，加蚝油快炒20秒出锅！', timerSeconds: 60, timerLabel: '大火爆炒包菜' }
    ],
    tips: '包菜手撕且彻底甩干水，全程猛火快炒才能脆而不出水！'
  },
  {
    id: 'braised-pork-trotter',
    name: '软糯酱香红烧猪蹄',
    icon: '🍖',
    color: '#FFE6DC',
    kitchenware: 'pot',
    time: '75分钟',
    difficulty: '进阶硬菜',
    taste: '胶质满满酱香',
    desc: '满满胶原蛋白！炖到轻轻一抿就脱骨，软糯黏嘴不肥腻，宴客镇桌硬菜。',
    ingredients: [
      { id: 'pork_trotter', name: '猪蹄', cutTip: '推荐买猪前蹄（前蹄筋多肉活更Q弹，后蹄骨头偏大）并让摊主劈小块', amount: '2只（剁小块）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '6片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '3根', role: 'aromatic' },
      { id: 'dried_chili', name: '干辣椒', amount: '3个', role: 'aromatic' }
    ],
    seasonings: [
      { name: '冰糖', amount: '18g' },
      { name: '生抽', amount: '3勺' },
      { name: '老抽', amount: '1.5勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '黄豆酱（或豆瓣酱）', amount: '1勺（增酱香）' },
      { name: '料酒', amount: '2勺' },
      { name: '八角/桂皮/香叶', amount: '少许' }
    ],
    steps: [
      { text: '猪蹄冷水入锅加姜片、料酒大火煮沸5分钟撇净浮沫，捞出用温热水彻底洗净。', timerSeconds: 300, timerLabel: '猪蹄焯水去腥' },
      { text: '锅少油下冰糖小火炒出琥珀糖色，下猪蹄翻炒上色，加姜葱干辣椒、1勺黄豆酱、生抽、老抽、蚝油炒香。' },
      { text: '冲入足量没过猪蹄的【开水】，转入砂锅（或高压锅压25分钟），普通锅小火慢炖60分钟至软糯。', timerSeconds: 3600, timerLabel: '小火慢炖猪蹄软糯' },
      { text: '开盖转大火收浓汤汁3分钟让胶质挂满猪蹄即可装盘！', timerSeconds: 180, timerLabel: '大火收浓胶质汁' }
    ],
    tips: '买猪蹄口诀“前蹄吃筋肉，后蹄煲浓汤”，红烧一定要选猪前蹄！'
  },
  {
    id: 'sweet-sour-ribs',
    name: '家常黄金糖醋排骨',
    icon: '🍖',
    color: '#FFE6DE',
    kitchenware: 'wok',
    time: '45分钟',
    difficulty: '进阶家常',
    taste: '酸甜醇厚',
    desc: '精选猪肋排中段，牢记黄金1234糖醋比例，红亮诱人酸甜适口！',
    ingredients: [
      { id: 'ribs', name: '猪排骨', cutTip: '做糖醋排骨首选肋排（精排）中段，骨细肉嫩无碎骨', amount: '500g（剁小段）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' },
      { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
    ],
    seasonings: [
      { name: '料酒', amount: '1勺' },
      { name: '生抽', amount: '2勺' },
      { name: '冰糖/白糖', amount: '3勺' },
      { name: '陈醋/香醋', amount: '4勺' },
      { name: '老抽', amount: '半勺' }
    ],
    steps: [
      { text: '排骨冷水下锅加姜片料酒煮沸3分钟撇净血沫，捞出温水冲洗沥干。', timerSeconds: 180, timerLabel: '排骨焯水' },
      { text: '热锅少油下排骨中小火煎4分钟至表面微焦金黄。', timerSeconds: 240, timerLabel: '煎香排骨' },
      { text: '加1勺料酒、2勺生抽、3勺糖、3勺醋（留1勺出锅放）、半勺老抽炒上色，冲入没过排骨的开水盖盖小火焖35分钟。', timerSeconds: 2100, timerLabel: '小火焖排骨' },
      { text: '开盖大火收汁至浓亮，沿锅边淋最后1勺醋提香，撒白芝麻装盘！' }
    ],
    tips: '口诀“1酒2酱3糖4醋”，最后留1勺锅边醋能让酸香清新扑鼻！'
  },
  {
    id: 'ribs-corn-soup',
    name: '排骨玉米胡萝卜汤',
    icon: '🌽',
    color: '#FFF6E2',
    kitchenware: 'pot',
    time: '55分钟',
    difficulty: '新手必学',
    taste: '清甜鲜美',
    desc: '汤色清亮、自带甜玉米与胡萝卜的自然甘甜，营养温润老少咸宜。',
    ingredients: [
      { id: 'ribs', name: '猪排骨', amount: '400g', role: 'main' },
      { id: 'corn', name: '玉米', amount: '1根（剁小段）', role: 'main' },
      { id: 'carrot', name: '胡萝卜', amount: '1根（切滚刀块）', role: 'side' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '料酒', amount: '1勺（焯水用）' },
      { name: '食盐', amount: '1.5小勺（出锅前放）' }
    ],
    steps: [
      { text: '排骨冷水入锅加料酒、姜片，煮沸3分钟撇沫捞出温水洗净。', timerSeconds: 180, timerLabel: '排骨焯水' },
      { text: '砂锅放入排骨、玉米段、姜片和足量清水，烧开转小火煲30分钟。', timerSeconds: 1800, timerLabel: '煲排骨玉米' },
      { text: '放入胡萝卜块继续煲15分钟至软甜，关火前加盐和葱花即可。', timerSeconds: 900, timerLabel: '煲胡萝卜' }
    ],
    tips: '煲汤最后出锅前再放盐，汤味最鲜甜。'
  },
  {
    id: 'winter-melon-ribs-soup',
    name: '冬瓜排骨清汤',
    icon: '🍈',
    color: '#EAF8F2',
    kitchenware: 'pot',
    time: '50分钟',
    difficulty: '新手必学',
    taste: '清爽润燥',
    desc: '冬瓜吸饱排骨鲜汤晶莹剔透，清爽解腻超舒服。',
    ingredients: [
      { id: 'ribs', name: '猪排骨', amount: '400g', role: 'main' },
      { id: 'winter_melon', name: '冬瓜', amount: '400g（去皮切厚块）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '料酒', amount: '1勺' },
      { name: '食盐', amount: '1.5小勺' },
      { name: '白胡椒粉', amount: '少许' }
    ],
    steps: [
      { text: '排骨冷水加姜片料酒焯水3分钟洗净。', timerSeconds: 180, timerLabel: '排骨焯水' },
      { text: '排骨加姜片和足量水烧开，转小火慢炖35分钟。', timerSeconds: 2100, timerLabel: '慢炖排骨汤' },
      { text: '下冬瓜块中火煮10分钟至半透明软透，加盐、白胡椒粉和葱花即可。', timerSeconds: 600, timerLabel: '煮透冬瓜' }
    ],
    tips: '冬瓜易熟，最后10分钟再下锅口感最佳。'
  },

  // ==================== 🐮 牛肉各细分部位（牛腩 / 牛里脊吊龙 / 牛腱子 / 牛仔骨牛排） ====================
  {
    id: 'tomato-potato-beef-brisket',
    name: '番茄土豆炖牛腩',
    icon: '🍲',
    color: '#FFEAE3',
    kitchenware: 'pot',
    time: '65分钟',
    difficulty: '进阶家常',
    taste: '酸甜浓郁酥烂',
    desc: '专属于牛腩的暖心大菜！带筋膜的牛腩慢炖至软烂多汁，浓汤泡饭无敌了。',
    ingredients: [
      {
        id: 'beef_brisket',
        name: '牛腩',
        cutTip: '炖煮首选坑腩或爽腩（带少许筋膜油脂越炖越香，切勿用牛里脊久炖会柴）',
        amount: '500g',
        role: 'main'
      },
      { id: 'tomato', name: '西红柿', amount: '3个（去皮切块）', role: 'main' },
      { id: 'potato', name: '土豆', amount: '2个（切块）', role: 'main' },
      { id: 'carrot', name: '胡萝卜', amount: '1根（切滚刀块）', role: 'side' },
      { id: 'onion', name: '洋葱', amount: '半个（切块）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '2勺' },
      { name: '番茄酱', amount: '2勺' },
      { name: '冰糖/白糖', amount: '1勺' },
      { name: '食盐', amount: '1小勺' }
    ],
    steps: [
      { text: '牛腩切3厘米块冷水入锅，加姜片料酒煮沸3分钟撇沫，捞出温水洗净。', timerSeconds: 180, timerLabel: '牛腩焯水' },
      { text: '砂锅热油下姜葱、洋葱和一半西红柿炒出红汁，加2勺番茄酱、生抽、蚝油、冰糖。' },
      { text: '倒入牛腩翻匀，冲入足量没过食材的【开水】，盖盖小火慢炖45分钟。', timerSeconds: 2700, timerLabel: '慢炖牛腩酥烂' },
      { text: '加入土豆、胡萝卜和剩下一半西红柿，加盐再炖15分钟至土豆软糯即可。', timerSeconds: 900, timerLabel: '加入土豆胡萝卜同炖' }
    ],
    tips: '牛腩带筋膜需要慢火细炖1小时左右，胶质融化后口感惊艳！'
  },
  {
    id: 'braised-beef-brisket-potato',
    name: '柱侯/酱香土豆焖牛腩',
    icon: '🥩',
    color: '#FFECDF',
    kitchenware: 'pot',
    time: '60分钟',
    difficulty: '进阶家常',
    taste: '酱香醇厚',
    desc: '广式茶餐厅牛腩煲风味！牛腩软糯弹牙，土豆吸满浓郁肉汁。',
    ingredients: [
      { id: 'beef_brisket', name: '牛腩', amount: '500g', role: 'main' },
      { id: 'potato', name: '土豆', amount: '2个（切大块）', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '半个（增香，可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '5片', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '4瓣', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '黄豆酱/柱侯酱/豆瓣酱', amount: '1.5勺' },
      { name: '生抽', amount: '2.5勺' },
      { name: '老抽', amount: '1勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '冰糖', amount: '10g' },
      { name: '八角/香叶', amount: '各1个' }
    ],
    steps: [
      { text: '牛腩切块冷水焯水3分钟温水洗净。', timerSeconds: 180, timerLabel: '牛腩焯水' },
      { text: '热油爆香姜蒜葱和冰糖，加1.5勺酱料炒香，倒入牛腩、生抽、老抽、蚝油翻炒均匀。' },
      { text: '冲入没过牛腩的开水和香料，盖盖小火慢焖45分钟。', timerSeconds: 2700, timerLabel: '酱焖牛腩' },
      { text: '下土豆块再焖15分钟收汁，软糯浓香出锅！', timerSeconds: 900, timerLabel: '土豆吸汁焖透' }
    ],
    tips: '牛腩焯水切块要稍微切大一点（约3~4厘米），因为牛腩受热会缩水约三分之一。'
  },
  {
    id: 'onion-beef-tenderloin',
    name: '黑椒洋葱滑炒牛柳（牛里脊版）',
    icon: '🥩',
    color: '#FFF0E6',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '黑椒嫩滑',
    desc: '牛里脊或潮汕吊龙部位毫无筋渣，逆纹切片快炒25秒嫩到入口即化！',
    ingredients: [
      {
        id: 'beef_tenderloin',
        name: '牛里脊/吊龙',
        altIds: ['beef_roll', 'beef_steak'],
        cutTip: '快炒首选牛里脊或吊龙（逆纹切薄片）；若用肥牛卷无需腌制直接快炒15秒',
        amount: '250g',
        role: 'main'
      },
      { id: 'onion', name: '洋葱', amount: '1个（切丝或块）', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '1个（切块配色）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '黑胡椒', amount: '1小勺' },
      { name: '淀粉', amount: '1勺' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '牛里脊【逆着纹理】切薄片，加1勺生抽、半勺蚝油、黑胡椒、2勺葱姜水抓至吸干，加1勺淀粉和1勺油锁水腌10分钟。', timerSeconds: 600, timerLabel: '锁水腌嫩牛柳' },
      { text: '热锅滑油，油温六成热下牛肉片快速滑炒20秒至七八成变色立刻盛出！' },
      { text: '余油下蒜片、洋葱大火炒1分钟至微微透明散出甜香（有青椒同炒）。', timerSeconds: 60, timerLabel: '炒香洋葱' },
      { text: '倒回牛肉，加1勺生抽、半勺蚝油和黑胡椒大火猛炒15秒迅速装盘。' }
    ],
    tips: '嫩牛肉铁律：逆纹切、加葱姜水打水、封油锁水，且不放料酒！'
  },
  {
    id: 'celery-beef-tenderloin',
    name: '湘味芹菜小炒黄牛肉',
    icon: '🌿',
    color: '#EAF7ED',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '鲜辣脆嫩',
    desc: '吊龙或牛里脊猛火快炒30秒，搭配脆嫩香芹和小米辣，妥妥的米饭杀手。',
    ingredients: [
      {
        id: 'beef_tenderloin',
        name: '牛里脊/吊龙',
        cutTip: '选吊龙或牛里脊逆纹薄切，快炒最嫩',
        amount: '250g',
        role: 'main'
      },
      { id: 'celery', name: '芹菜', amount: '200g（切寸段）', role: 'main' },
      { id: 'millet_chili', name: '小米辣', amount: '3个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '3片（切末）', role: 'aromatic' },
      { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '淀粉', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '牛肉逆纹切薄片，加1勺生抽、半勺老抽、1勺蚝油、1勺淀粉抓匀封油腌8分钟。', timerSeconds: 480, timerLabel: '腌制牛肉片' },
      { text: '热油爆香姜蒜小米辣，下芹菜段加半小勺盐大火炒45秒盛出或推至锅边。', timerSeconds: 45, timerLabel: '快炒芹菜' },
      { text: '大火滑入牛肉片快速翻炒30秒变色，与芹菜混匀烹1勺生抽即可出锅。' }
    ],
    tips: '牛肉下锅后全程大火不超过40秒，变色即熟！'
  },
  {
    id: 'spiced-cold-beef-shank',
    name: '酱香卤牛腱 & 香菜蒜泥拌牛肉',
    icon: '🥗',
    color: '#FFF1E8',
    kitchenware: 'pot',
    time: '75分钟',
    difficulty: '进阶硬菜',
    taste: '筋道卤香酸辣',
    desc: '牛腱子独有的透明花筋纹路！卤好切片淋上香菜蒜泥红油汁，减脂下酒两相宜。',
    ingredients: [
      { id: 'beef_shank', name: '牛腱子', cutTip: '首选金钱腱（牛前腿小腱子），切开有漂亮网状透明牛筋，越嚼越香', amount: '500g~800g（整块不切）', role: 'main' },
      { id: 'cilantro', name: '香菜', amount: '3根（拌牛肉用）', role: 'side' },
      { id: 'cucumber', name: '黄瓜', amount: '1根（拍块垫底，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '5瓣（切蒜末拌汁）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '2个（切圈）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '5片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '3根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '黄豆酱/甜面酱', amount: '2勺（卤汁用）' },
      { name: '生抽', amount: '4勺（3勺卤+1勺凉拌）' },
      { name: '老抽', amount: '1.5勺' },
      { name: '香醋', amount: '1.5勺（凉拌汁用）' },
      { name: '辣椒油/香油', amount: '1勺（凉拌汁用）' },
      { name: '八角/桂皮/香叶', amount: '少许' }
    ],
    steps: [
      { text: '整块牛腱子冷水下锅加姜葱料酒大火煮8分钟逼净血水捞出。', timerSeconds: 480, timerLabel: '整块牛腱焯水' },
      { text: '汤锅加没过牛腱的热水、姜葱、2勺黄豆酱、3勺生抽、老抽及香料，小火慢卤55分钟至筷子能扎透。', timerSeconds: 3300, timerLabel: '小火慢卤牛腱' },
      { text: '关火在原卤汤中浸泡放凉（冷藏后切薄片完全不散且花纹绝美！）。' },
      { text: '牛腱切薄片，加入蒜末、小米辣、香菜、1勺生抽、1.5勺香醋和辣椒油香油拌匀即成招牌凉拌牛腱！' }
    ],
    tips: '“三分卤七分泡”，牛腱卤熟后泡在卤汤里自然冷却再冷藏切片，薄如纸也不散！'
  },
  {
    id: 'black-pepper-beef-steak-cubes',
    name: '黑椒蒜香口口牛排粒（牛仔骨/牛排）',
    icon: '🥩',
    color: '#FFEFE5',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '蒜香黑椒爆汁',
    desc: '西餐厅大厨私藏做法！原切牛排或去骨牛仔骨切骰子粒配金黄蒜片，一口一粒爆汁。',
    ingredients: [
      { id: 'beef_steak', name: '牛仔骨/牛排', altIds: ['beef_tenderloin'], cutTip: '原切眼肉、西冷牛排或牛仔骨切2厘米方块最佳', amount: '250g', role: 'main' },
      { id: 'potato', name: '土豆', amount: '1个（切丁先煎焦脆同炒，可选）', role: 'optional' },
      { id: 'onion', name: '洋葱', amount: '半个（切小块，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '8瓣（切厚蒜片煎金黄！）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '黑胡椒碎', amount: '1.5小勺' },
      { name: '生抽', amount: '1勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '黄油/食用油', amount: '1.5勺' },
      { name: '食盐', amount: '少许' }
    ],
    steps: [
      { text: '牛排解冻用厨房纸彻底吸干血水，切2厘米骰子粒，撒少许盐、黑胡椒和半勺油抓匀静置5分钟。', timerSeconds: 300, timerLabel: '牛排粒醒肉' },
      { text: '平底锅少油先把蒜片小火炸至金黄酥脆盛出备用（黄金蒜片配牛排绝配！）。' },
      { text: '转大火烧至锅冒微烟，下牛排粒【先不要动】煎60秒结焦壳，再翻面煎60秒锁住肉汁。', timerSeconds: 120, timerLabel: '大火锁汁煎牛排粒' },
      { text: '加生抽、蚝油、现磨黑胡椒和炸好的黄金蒜片快速颠匀10秒出锅！' }
    ],
    tips: '牛排表面血水必须用厨房纸吸干，高油温下锅才能煎出美拉德焦香外壳！'
  },

  // ==================== 🐑 羊肉部位（羊腿肉 / 羊排） ====================
  {
    id: 'cumin-toothpick-lamb-leg',
    name: '新疆风味孜然洋葱炒羊腿肉',
    icon: '🥩',
    color: '#FFF0E4',
    kitchenware: 'wok',
    time: '18分钟',
    difficulty: '新手友好',
    taste: '孜然焦香微辣',
    desc: '肥瘦均匀的羊腿肉切成小丁煸得外焦里嫩，孜然芝麻裹满全身，香到舔手指！',
    ingredients: [
      { id: 'lamb_leg', name: '羊腿肉', cutTip: '选带一点点羊油的羊前腿或后腿肉，炒出来最润最香', amount: '300g（切小块或厚片）', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '半个（切小块）', role: 'side' },
      { id: 'cilantro', name: '香菜', amount: '2根（可选）', role: 'optional' },
      { id: 'sesame', name: '白芝麻', amount: '1勺', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '3片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '孜然粒/孜然粉', amount: '2勺' },
      { name: '辣椒面', amount: '1勺' },
      { name: '生抽', amount: '1.5勺' },
      { name: '料酒', amount: '1勺' },
      { name: '淀粉', amount: '半勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '羊腿肉切小块，加姜丝、料酒、1勺生抽、半小勺盐和半勺淀粉抓匀腌制10分钟。', timerSeconds: 600, timerLabel: '腌制羊腿肉' },
      { text: '锅中稍多一点油烧热，下羊肉块中大火煸炒3分钟，炒干水汽至表面微焦冒油。', timerSeconds: 180, timerLabel: '煸焦羊肉块' },
      { text: '倒入洋葱块、孜然粒、辣椒面、白芝麻大火翻炒1分钟激出烧烤香，撒香菜出锅！', timerSeconds: 60, timerLabel: '孜然洋葱合炒' }
    ],
    tips: '羊肉下锅初段会出一点水，耐心继续煸干水汽转出油焦香后再撒孜然辣椒面！'
  },
  {
    id: 'airfryer-roast-lamb-chops',
    name: '空气炸锅外酥里嫩孜然烤羊排',
    icon: '🍖',
    color: '#FFEBDF',
    kitchenware: 'air_fryer',
    time: '35分钟',
    difficulty: '零油烟硬菜',
    taste: '外焦里嫩奶香',
    desc: '不用烤箱不用炭火！空气炸锅20分钟烤出滋滋冒油、外焦里嫩的大漠风情烤羊排。',
    ingredients: [
      { id: 'lamb_chop', name: '羊排', cutTip: '选带肥边的小羊肋排（法式小羊排或寸排），自带奶香油脂烤出来最酥', amount: '500g（顺骨缝切单根）', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '半个（切丝抓腌去膻垫底）', role: 'side' },
      { id: 'potato', name: '土豆', amount: '1个（切厚片垫在羊排下吸羊油，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切片）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '孜然粉', amount: '2小勺' },
      { name: '辣椒面（可选）', amount: '1小勺' },
      { name: '食盐', amount: '半小勺' },
      { name: '食用油', amount: '1勺' }
    ],
    steps: [
      { text: '羊排顺骨缝切开吸干血水，放入洋葱丝、蒜片、生抽、老抽、蚝油、盐、1小勺孜然粉和油抓揉腌制25分钟。', timerSeconds: 1500, timerLabel: '洋葱腌羊排' },
      { text: '空气炸锅垫锡纸，底部铺洋葱丝（和土豆片），上面摆好羊排，190℃先烤12分钟。', timerSeconds: 720, timerLabel: '空气炸锅首面烤羊排' },
      { text: '拉出翻面，均匀撒上剩余孜然粉和辣椒面，继续195℃烤8分钟至油脂焦脆起泡即可！', timerSeconds: 480, timerLabel: '翻面撒料烤酥' }
    ],
    tips: '垫在羊排底下的土豆片和洋葱吸收了滴落的羊油，烤完比肉还香！'
  },

  // ==================== 🐔 鸡禽各细分部位（鸡胸 / 鸡翅中 / 鸡翅根 / 琵琶腿 / 鸡爪） ====================
  {
    id: 'kung-pao-chicken',
    name: '家常宫保鸡丁',
    icon: '🍗',
    color: '#FFECE2',
    kitchenware: 'wok',
    time: '20分钟',
    difficulty: '进阶家常',
    taste: '糊辣荔枝酸甜',
    desc: '鸡胸肉（或去骨鸡腿肉）切丁滑炒，配酥脆花生米与黄瓜丁，小荔枝酸甜口超诱人！',
    ingredients: [
      {
        id: 'chicken_breast',
        name: '鸡胸肉',
        altIds: ['chicken_leg'],
        cutTip: '鸡胸肉切丁方便低脂，用琵琶大鸡腿去骨切丁则更加弹嫩多汁',
        amount: '250g',
        role: 'main'
      },
      { id: 'peanuts', name: '花生米', amount: '1小把（熟花生米）', role: 'side' },
      { id: 'cucumber', name: '黄瓜', amount: '半根（切丁）', role: 'side' },
      { id: 'carrot', name: '胡萝卜', amount: '半根（切丁）', role: 'optional' },
      { id: 'dried_chili', name: '干辣椒', amount: '5个（剪段）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '3根（葱白切小段）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '陈醋', amount: '2勺' },
      { name: '白糖', amount: '1.5勺' },
      { name: '豆瓣酱', amount: '半勺' },
      { name: '料酒', amount: '1勺' },
      { name: '淀粉', amount: '2勺' }
    ],
    steps: [
      { text: '鸡胸肉用刀背拍松切1.5厘米丁，加料酒、半勺生抽、1勺淀粉抓匀腌制10分钟。', timerSeconds: 600, timerLabel: '腌嫩鸡丁' },
      { text: '调宫保碗汁：1.5勺生抽 + 2勺陈醋 + 1.5勺白糖 + 1勺淀粉 + 3勺清水搅匀。' },
      { text: '热锅凉油滑炒鸡丁至变白断生盛出；底油小火炒香干辣椒、半勺豆瓣酱和姜蒜葱段。' },
      { text: '倒回鸡丁、胡萝卜黄瓜丁，淋宫保汁大火收浓，关火前倒入花生米翻两下出锅！' }
    ],
    tips: '鸡胸肉切丁前先用刀背拍松纤维，滑炒出来一点都不柴！'
  },
  {
    id: 'airfryer-crispy-chicken-breast',
    name: '空气炸锅低脂黑椒香酥鸡胸块',
    icon: '🍗',
    color: '#FFF4E0',
    kitchenware: 'air_fryer',
    time: '22分钟',
    difficulty: '零油烟减脂',
    taste: '蒜香黑椒嫩汁',
    desc: '不用一滴油炸的无罪恶感麦乐鸡平替！外皮焦香微脆，咬开鸡胸肉鲜嫩流汁。',
    ingredients: [
      { id: 'chicken_breast', name: '鸡胸肉', amount: '300g（切一口大麻将块）', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '半个蛋清（锁水嫩肉，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切蒜末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1.5勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '黑胡椒', amount: '1小勺' },
      { name: '淀粉', amount: '1.5勺（锁水外壳关键）' },
      { name: '食用油', amount: '半勺' }
    ],
    steps: [
      { text: '鸡胸肉切2.5厘米块，加蒜末、生抽、蚝油、料酒、黑胡椒、淀粉和半勺油抓匀腌制15分钟。', timerSeconds: 900, timerLabel: '腌制嫩鸡胸块' },
      { text: '摆入空气炸锅，185℃烤12分钟（第7分钟拉出来翻面晃匀）即可金黄出锅！', timerSeconds: 720, timerLabel: '空气炸锅烤鸡块' }
    ],
    tips: '烤鸡胸肉切记不要超过13分钟，185℃烤12分钟内部刚好熟透最爆汁！'
  },
  {
    id: 'cola-chicken-wings',
    name: '秘制可乐鸡翅',
    icon: '🍗',
    color: '#FFE8DF',
    kitchenware: 'wok',
    time: '25分钟',
    difficulty: '零失败必成',
    taste: '甜香嫩滑',
    desc: '零厨艺也能一次成功的经典硬菜，鸡翅中脱骨鲜嫩，裹满焦糖可乐汁。',
    ingredients: [
      {
        id: 'chicken_wings',
        name: '鸡翅中',
        altIds: ['chicken_drumette'],
        cutTip: '鸡翅中皮滑骨细最经典，用鸡翅根（小鸡腿）做同样入味好吃',
        amount: '8~10个（两面改花刀）',
        role: 'main'
      },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' },
      { id: 'sesame', name: '白芝麻', amount: '少许', role: 'optional' }
    ],
    seasonings: [
      { name: '可乐（含糖原味）', amount: '1罐（330ml）' },
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '料酒', amount: '2勺' }
    ],
    steps: [
      { text: '鸡翅中两面划刀，冷水下锅加姜片料酒煮开2分钟撇沫捞出沥干。', timerSeconds: 120, timerLabel: '鸡翅焯水' },
      { text: '平底锅少油摆入鸡翅中小火煎4分钟至两面金黄。', timerSeconds: 240, timerLabel: '双面煎鸡翅' },
      { text: '加姜片、生抽、老抽，倒入1罐原味含糖可乐，盖盖中小火焖12分钟。', timerSeconds: 720, timerLabel: '可乐焖鸡翅' },
      { text: '开盖转大火收汁2分钟至浓稠裹满鸡翅，撒芝麻葱花出锅！', timerSeconds: 120, timerLabel: '大火收浓汁' }
    ],
    tips: '一定要用普通含糖原味可乐（无糖可乐无法焦糖化收浓汁）！'
  },
  {
    id: 'airfryer-garlic-wings',
    name: '空气炸锅蒜香烤鸡翅中',
    icon: '🍟',
    color: '#FFECDF',
    kitchenware: 'air_fryer',
    time: '35分钟',
    difficulty: '零油烟懒人',
    taste: '蒜香焦嫩',
    desc: '外皮金黄酥脆滋滋冒油，咬开里面鲜嫩爆汁，比快餐店烤翅还香！',
    ingredients: [
      { id: 'chicken_wings', name: '鸡翅中', altIds: ['chicken_drumette'], amount: '8~10个', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '6瓣（压成细蒜蓉）', role: 'aromatic' },
      { id: 'sesame', name: '白芝麻', amount: '少许', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '老抽', amount: '半勺' },
      { name: '料酒', amount: '1勺' },
      { name: '白糖/蜂蜜', amount: '半勺' },
      { name: '黑胡椒', amount: '半小勺' }
    ],
    steps: [
      { text: '鸡翅吸干水分划刀，加蒜蓉及所有调料抓匀腌制20分钟。', timerSeconds: 1200, timerLabel: '蒜香腌鸡翅' },
      { text: '拨掉表面大颗蒜末防烤糊，鸡皮朝下入空气炸锅180℃烤10分钟。', timerSeconds: 600, timerLabel: '首面180℃烘烤' },
      { text: '翻面（鸡皮朝上）继续180℃烤8分钟至表皮金黄酥脆即可！', timerSeconds: 480, timerLabel: '翻面烤酥鸡皮' }
    ],
    tips: '入锅前刮掉鸡翅表面蒜粒，既吸饱蒜香又不会烤焦发苦！'
  },
  {
    id: 'braised-drumettes-potato',
    name: '酱香土豆焖鸡翅根（小鸡腿）',
    icon: '🍗',
    color: '#FFF0E2',
    kitchenware: 'wok',
    time: '30分钟',
    difficulty: '新手友好',
    taste: '浓香软烂',
    desc: '鸡翅根肉厚嫩滑性价比超高！和土豆块一锅焖出浓郁黄焖鸡风味，汤汁拌饭绝配。',
    ingredients: [
      { id: 'chicken_drumette', name: '鸡翅根', altIds: ['chicken_leg', 'chicken_wings'], cutTip: '鸡翅根（小鸡腿）大小适中不用剁骨，整只焖最方便', amount: '8~10个（划花刀）', role: 'main' },
      { id: 'potato', name: '土豆', amount: '2个（切滚刀块）', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '1个（出锅前放提香，可选）', role: 'optional' },
      { id: 'shiitake', name: '香菇', amount: '4朵（切片，可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '4片', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2.5勺' },
      { name: '老抽', amount: '1勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1.5勺' },
      { name: '冰糖/白糖', amount: '1勺' }
    ],
    steps: [
      { text: '鸡翅根划几刀，冷水加姜片料酒焯水3分钟撇沫捞出沥干。', timerSeconds: 180, timerLabel: '鸡翅根焯水' },
      { text: '锅热油炒香冰糖、姜蒜，下鸡翅根煎炒2分钟上色，加生抽、老抽、蚝油翻香。' },
      { text: '倒入土豆块（及香菇）和没过食材的开水，盖盖中小火焖18分钟。', timerSeconds: 1080, timerLabel: '土豆焖翅根' },
      { text: '开盖放入青椒块大火收汁2分钟至汤汁浓稠挂满小鸡腿即可！', timerSeconds: 120, timerLabel: '大火收汁' }
    ],
    tips: '在翅根脚踝处环形切断筋膜，焖熟后肉会自动缩成可爱的棒棒槌形状，啃起来超方便！'
  },
  {
    id: 'steamed-shiitake-chicken',
    name: '广式香菇蒸滑鸡（琵琶腿版）',
    icon: '🍄',
    color: '#FFF3E4',
    kitchenware: 'steamer',
    time: '25分钟',
    difficulty: '新手友好',
    taste: '鲜嫩醇香',
    desc: '免炒无油烟健康菜！琵琶大鸡腿去骨切块嫩滑多汁，带着香菇浓郁菌香。',
    ingredients: [
      { id: 'chicken_leg', name: '琵琶大鸡腿', altIds: ['chicken_drumette'], cutTip: '琵琶大鸡腿活动肉多，蒸出来比鸡胸肉滑嫩数倍', amount: '2个（剁小块或去骨切块）', role: 'main' },
      { id: 'shiitake', name: '香菇', amount: '5~6朵（切片）', role: 'main' },
      { id: 'carrot', name: '胡萝卜', amount: '几片（配色可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '4片（切细丝）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '淀粉', amount: '1.5勺' },
      { name: '香油', amount: '1勺' }
    ],
    steps: [
      { text: '鸡腿肉加姜丝、生抽、蚝油、料酒、白糖、淀粉抓匀，拌入香菇片和香油腌制15分钟。', timerSeconds: 900, timerLabel: '腌制香菇滑鸡' },
      { text: '平铺在深盘中，蒸锅水沸后大火蒸15分钟至熟嫩出汁，撒葱花上桌！', timerSeconds: 900, timerLabel: '大火蒸滑鸡' }
    ],
    tips: '淀粉封住鸡腿肉水分再锁香油，蒸出来滑溜溜完全不柴！'
  },
  {
    id: 'ricecooker-braised-chicken-leg',
    name: '电饭煲无水葱油焖大鸡腿',
    icon: '🍗',
    color: '#FFF1E0',
    kitchenware: 'rice_cooker',
    time: '45分钟',
    difficulty: '一锅出懒人',
    taste: '酱香软烂脱骨',
    desc: '不加一滴水！全靠洋葱和食材原汁在电饭煲里焖出脱骨琵琶大鸡腿。',
    ingredients: [
      { id: 'chicken_leg', name: '琵琶大鸡腿', altIds: ['chicken_drumette', 'chicken_wings'], amount: '3~4个（划花刀）', role: 'main' },
      { id: 'potato', name: '土豆', amount: '1个（切厚片垫底）', role: 'side' },
      { id: 'onion', name: '洋葱', amount: '半个（切丝垫底防糊）', role: 'side' },
      { id: 'shiitake', name: '香菇', amount: '4朵（可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '5片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '4根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '3勺' },
      { name: '老抽', amount: '1勺' },
      { name: '蚝油', amount: '1.5勺' },
      { name: '料酒', amount: '1勺' },
      { name: '白糖/蜂蜜', amount: '半勺' }
    ],
    steps: [
      { text: '大鸡腿划刀，加生抽、老抽、蚝油、料酒、白糖抓匀腌制20分钟。', timerSeconds: 1200, timerLabel: '腌制大鸡腿' },
      { text: '电饭煲底刷薄油，铺满姜葱、洋葱丝和土豆厚片，摆上鸡腿倒入全部腌汁，按煮饭键焖35分钟即脱骨！', timerSeconds: 2100, timerLabel: '电饭煲焖鸡腿' }
    ],
    tips: '洋葱受热释放清甜汁水，滴水不加也不会糊锅！'
  },
  {
    id: 'spicy-sour-chicken-feet',
    name: '酸辣蒜香凉拌鸡爪（网红凤爪）',
    icon: '🐾',
    color: '#FFF0E6',
    kitchenware: 'pot',
    time: '35分钟',
    difficulty: '新手友好',
    taste: '酸辣Q弹脆爽',
    desc: '追剧解馋神器！冰水激过的鸡爪皮脆筋弹，吸满酸辣蒜蓉汁停不下来。',
    ingredients: [
      { id: 'chicken_feet', name: '鸡爪', amount: '500g（剪去指甲对半切开更易入味）', role: 'main' },
      { id: 'cilantro', name: '香菜', amount: '2根（切段）', role: 'side' },
      { id: 'onion', name: '洋葱', amount: '少许（切丝提香，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '6瓣（切蒜末）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '4个（切圈）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '4片（煮鸡爪用）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '4勺' },
      { name: '陈醋/香醋', amount: '3.5勺' },
      { name: '料酒', amount: '2勺（煮鸡爪用）' },
      { name: '白糖', amount: '1勺' },
      { name: '香油', amount: '1勺' },
      { name: '柠檬（可选）', amount: '3~4片去籽' }
    ],
    steps: [
      { text: '鸡爪剪去指甲对半剖开，冷水入锅加姜片、料酒，水开转中火煮10分钟（别煮太烂保持脆劲）。', timerSeconds: 600, timerLabel: '煮熟鸡爪' },
      { text: '捞出迅速用凉白开冲掉胶质油脂，再泡入冰水中冰镇10分钟让外皮瞬间收紧Q弹！', timerSeconds: 600, timerLabel: '冰水激脆鸡爪' },
      { text: '沥干鸡爪，加入蒜末、小米辣、香菜、生抽、陈醋、白糖、香油（及去籽柠檬片）抓拌均匀，冷藏腌30分钟后开吃！' }
    ],
    tips: '鸡爪Q弹不软烂的核心就在于：煮10分钟后立刻投进冰水热胀冷缩！若有柠檬一定要挑出籽防发苦。'
  },

  // ==================== 🦐 鱼虾水产细分（虾仁 / 鲜活大虾 / 整鱼 / 巴沙鱼片） ====================
  {
    id: 'poached-whole-shrimp',
    name: '广式葱姜白灼鲜大虾（配万能蘸汁）',
    icon: '🦐',
    color: '#FFEFE8',
    kitchenware: 'pot',
    time: '10分钟',
    difficulty: '新手必学',
    taste: '原汁鲜甜脆弹',
    desc: '鲜活基围虾最好的归宿！水里不加一滴冷水，烫90秒虾肉紧实清甜。',
    ingredients: [
      { id: 'whole_shrimp', name: '鲜活大虾', cutTip: '白灼必须选带壳鲜活基围虾或明虾，冻虾仁不适合白灼', amount: '400g（剪须挑虾线）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '5片（3片煮水+2片切极细姜末调汁）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '3根（2根打结+1根切葱花调汁）', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切末调蘸汁）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '1个（切圈调汁，可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽/蒸鱼豉油', amount: '3勺（蘸汁）' },
      { name: '香醋', amount: '1勺（蘸汁）' },
      { name: '料酒', amount: '1.5勺（煮虾去腥）' },
      { name: '食用油', amount: '1.5勺（泼蘸汁用）' }
    ],
    steps: [
      { text: '调灵魂海鲜蘸碟：碗中放蒜末、细姜末、葱花、小米辣，泼1.5勺热油激香，加3勺生抽和1勺香醋搅匀。' },
      { text: '锅中清水放入姜片、葱结和1.5勺料酒大火烧至滚沸。' },
      { text: '倒入洗净的大虾，水再次沸腾后计时煮90秒至虾身弯曲通红立即捞出装盘蘸汁享用！', timerSeconds: 90, timerLabel: '白灼鲜虾90秒' }
    ],
    tips: '沸水下虾90秒关火最鲜嫩Q弹，煮久了虾壳粘肉发柴！'
  },
  {
    id: 'tomato-sour-fish-fillet',
    name: '浓郁番茄酸汤无刺滑鱼片',
    icon: '🐟',
    color: '#FFEAE3',
    kitchenware: 'pot',
    time: '18分钟',
    difficulty: '新手友好',
    taste: '茄汁鲜滑无刺',
    desc: '巴沙鱼柳或黑鱼片大口吃肉不吐刺！嫩滑鱼片裹在酸甜浓郁番茄汤里，老人孩子超爱。',
    ingredients: [
      { id: 'fish_fillet', name: '巴沙鱼/无刺鱼片', cutTip: '巴沙鱼柳（龙利鱼）斜刀片薄片完全无刺，现片黑鱼片更弹牙', amount: '350g（斜刀片成薄片）', role: 'main' },
      { id: 'tomato', name: '西红柿', amount: '2~3个（去皮切小块）', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1把（垫底，可选）', role: 'optional' },
      { id: 'tofu', name: '豆腐', amount: '半盒（同煮，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '3片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '番茄酱', amount: '1.5勺' },
      { name: '生抽', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '白胡椒粉', amount: '半小勺' },
      { name: '淀粉', amount: '1勺' },
      { name: '食盐', amount: '1.5小勺' }
    ],
    steps: [
      { text: '鱼柳斜刀片成3毫米薄片，加半小勺盐、料酒、白胡椒粉和1勺淀粉轻轻抓匀腌制8分钟。', timerSeconds: 480, timerLabel: '鱼片上浆锁嫩' },
      { text: '锅热油爆香姜蒜，下西红柿块加少许盐和1.5勺番茄酱炒2分钟出浓红沙汁，冲入2.5碗开水（有金针菇豆腐先煮3分钟）。', timerSeconds: 120, timerLabel: '熬浓番茄鱼汤' },
      { text: '转小火保持汤面微沸，一片片滑入鱼片（刚下锅别翻动防碎），定型后中火煮60秒至鱼片变白卷起，撒葱花出锅！', timerSeconds: 60, timerLabel: '滑煮嫩鱼片' }
    ],
    tips: '下鱼片时一定要转小火微沸逐片滑入，等淀粉糊定型15秒再轻推，鱼片完整不碎不浑汤！'
  },
  {
    id: 'broccoli-shrimp',
    name: '蒜蓉西兰花炒虾仁',
    icon: '🦐',
    color: '#E8F8EF',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '蒜香清甜',
    desc: '颜值高、营养满分的轻食家常菜，虾仁Q弹爽脆、西兰花翠绿入味。',
    ingredients: [
      { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], cutTip: '现成青虾仁最省事，鲜虾剥壳取虾仁更鲜甜', amount: '200g', role: 'main' },
      { id: 'broccoli', name: '西兰花', amount: '1颗（剪小朵）', role: 'main' },
      { id: 'carrot', name: '胡萝卜', amount: '半根（切片配色）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切蒜末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '蚝油', amount: '1勺' },
      { name: '料酒', amount: '1勺' },
      { name: '黑胡椒', amount: '半小勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '淀粉', amount: '半勺' }
    ],
    steps: [
      { text: '虾仁去虾线，加料酒、黑胡椒、少许盐和半勺淀粉抓匀腌制8分钟。', timerSeconds: 480, timerLabel: '腌制虾仁' },
      { text: '水开加1小勺盐和几滴油，下西兰花焯水1分钟捞出。', timerSeconds: 60, timerLabel: '西兰花焯水' },
      { text: '热油爆香蒜末，倒入虾仁炒变红，下西兰花和蚝油大火翻匀30秒出锅。' }
    ],
    tips: '焯西兰花的水里加一点盐和油，颜色像翡翠一样碧绿！'
  },
  {
    id: 'scrambled-egg-shrimp',
    name: '港式滑蛋虾仁',
    icon: '🥚',
    color: '#FFF7DF',
    kitchenware: 'wok',
    time: '10分钟',
    difficulty: '新手友好',
    taste: '鲜嫩丝滑',
    desc: '茶餐厅招牌滑蛋，鸡蛋嫩如布丁、虾仁弹牙鲜甜，老少皆宜。',
    ingredients: [
      { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '180g', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '4个', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '2根（切细葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '食盐', amount: '1小勺' },
      { name: '料酒', amount: '半勺' },
      { name: '白胡椒粉', amount: '少许' },
      { name: '淀粉', amount: '半勺（调1勺水淀粉）' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '虾仁加少许盐、白胡椒粉、料酒抓匀；水开焯烫40秒至刚变色捞出沥干。', timerSeconds: 40, timerLabel: '汆熟虾仁' },
      { text: '鸡蛋打散加1勺水淀粉、盐、葱花和熟虾仁搅匀。' },
      { text: '平底锅热油转中小火倒入虾仁蛋液，底部微凝就从外向里轻推3~4次，半凝固嫩滑状态立即关火余温滑熟！' }
    ],
    tips: '蛋液加1勺水淀粉是滑蛋不老不出水的秘方！'
  },
  {
    id: 'celery-shrimp',
    name: '清炒西芹虾仁',
    icon: '🦐',
    color: '#E9F9F0',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '清爽脆弹',
    desc: '芹菜清脆回甜衬托虾仁的鲜美，清爽不油腻。',
    ingredients: [
      { id: 'shrimp', name: '虾仁', altIds: ['whole_shrimp'], amount: '200g', role: 'main' },
      { id: 'celery', name: '芹菜', amount: '250g（切斜段）', role: 'main' },
      { id: 'peanuts', name: '花生米', amount: '1小把（可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '2瓣', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '食盐', amount: '1小勺' },
      { name: '料酒', amount: '1勺' },
      { name: '白胡椒粉', amount: '少许' },
      { name: '淀粉', amount: '半勺' }
    ],
    steps: [
      { text: '虾仁加料酒、盐、白胡椒粉、淀粉抓腌5分钟；芹菜焯水30秒捞出。', timerSeconds: 300, timerLabel: '腌制虾仁' },
      { text: '热油爆香姜蒜片下虾仁炒变红，倒入芹菜段加盐大火快炒30秒装盘。' }
    ],
    tips: '芹菜提前快焯30秒，炒出来熟度一致颜色青翠。'
  },
  {
    id: 'garlic-vermicelli-shrimp',
    name: '金银蒜蓉粉丝蒸虾',
    icon: '🦐',
    color: '#FFEFE5',
    kitchenware: 'steamer',
    time: '20分钟',
    difficulty: '进阶家常',
    taste: '蒜香鲜甜',
    desc: '待客C位硬菜！开背大虾或大虾仁配爽滑粉丝，蒜香四溢。',
    ingredients: [
      { id: 'whole_shrimp', name: '鲜活大虾', altIds: ['shrimp'], cutTip: '鲜活大虾开背摆盘最好看，用大号青虾仁免剥壳更省事', amount: '250g', role: 'main' },
      { id: 'vermicelli', name: '粉丝', amount: '1把', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '1整头（剁细蒜蓉）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '1个（可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2.5勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '食用油', amount: '2.5勺' }
    ],
    steps: [
      { text: '粉丝温水泡软8分钟铺在盘底，虾开背去虾线整齐摆在粉丝上。', timerSeconds: 480, timerLabel: '泡软粉丝' },
      { text: '锅热油下2/3蒜蓉小火炒微黄关火，拌入1/3生蒜蓉、蚝油、生抽、白糖铺在虾背上。' },
      { text: '水沸入蒸锅大火蒸5~6分钟，出锅撒葱花淋少许热油激香！', timerSeconds: 330, timerLabel: '大火蒸蒜蓉虾' }
    ],
    tips: '熟蒜+生蒜混合的“金银蒜”香气层次翻倍！'
  },
  {
    id: 'steamed-fish',
    name: '广式清蒸鲜鱼（整条鲈鱼）',
    icon: '🐟',
    color: '#E9F6FC',
    kitchenware: 'steamer',
    time: '18分钟',
    difficulty: '进阶家常',
    taste: '鲜嫩清甜',
    desc: '酒楼招牌清蒸鱼在家完美还原，鱼肉洁白蒜瓣状、毫无腥味！',
    ingredients: [
      { id: 'fish', name: '整条鲜鱼(鲈鱼)', cutTip: '清蒸首选1斤2两左右的鲜活鲈鱼或多宝鱼，刺少肉嫩', amount: '1条（约500~600g）', role: 'main' },
      { id: 'ginger', name: '生姜', amount: '1小块（切片+切丝）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '4根（切细葱丝泡水）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '1个（切丝装饰）', role: 'optional' }
    ],
    seasonings: [
      { name: '蒸鱼豉油/生抽', amount: '3勺' },
      { name: '料酒', amount: '1勺' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '鲜鱼洗净腹内黑膜和贴骨血，背划刀涂葱姜料酒水静置5分钟（不抹盐！）。', timerSeconds: 300, timerLabel: '葱姜水去腥' },
      { text: '盘底架葱段垫空鱼身，蒸锅水沸入锅大火蒸8分钟，关火虚蒸2分钟。', timerSeconds: 480, timerLabel: '大火清蒸鲜鱼' },
      { text: '取出【倒掉盘中腥水】夹走旧葱姜，铺新鲜葱姜丝泼热油，沿盘边淋蒸鱼豉油即可！' }
    ],
    tips: '蒸出来的原汤最腥，倒掉后再泼油淋豉油才鲜美无腥！'
  },

  // ==================== 🥬 经典素菜 / 蛋豆 / 焖饭 / 汤面 / 凉拌 ====================
  {
    id: 'tomato-egg',
    name: '番茄炒鸡蛋',
    icon: '🍅',
    color: '#FFEAE5',
    kitchenware: 'wok',
    time: '10分钟',
    difficulty: '新手必学',
    taste: '酸甜鲜香',
    desc: '国民第一下饭家常菜，酸甜浓郁的番茄汁裹满蓬松嫩滑的鸡蛋，拌饭一流。',
    ingredients: [
      { id: 'tomato', name: '西红柿', amount: '2个（约350g）', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '3~4个', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '2根（切葱花）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '食盐', amount: '1小勺' },
      { name: '白糖', amount: '半勺（中和酸味）' },
      { name: '食用油', amount: '2勺' },
      { name: '番茄酱（可选）', amount: '1勺' }
    ],
    steps: [
      { text: '西红柿顶部划十字，开水烫1分钟后去皮切块；小葱切葱花。', timerSeconds: 60, timerLabel: '热烫番茄' },
      { text: '鸡蛋加少许盐和1小勺温水搅打起泡，热油倒入推成蓬松大块盛出。' },
      { text: '底油爆香葱白，下西红柿中小火炒2分钟出沙出汁，加盐和半勺糖。', timerSeconds: 120, timerLabel: '炒出番茄汁' },
      { text: '倒回鸡蛋大火翻匀吸满汤汁，撒葱花出锅。' }
    ],
    tips: '蛋液加一小勺温水炒出来格外蓬松嫩滑！'
  },
  {
    id: 'sour-spicy-potato',
    name: '酸辣土豆丝',
    icon: '🥔',
    color: '#FFF6E0',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '酸辣爽脆',
    desc: '根根清脆利落，酸辣开胃，哪怕只有一颗土豆也能做出餐馆级下饭菜。',
    ingredients: [
      { id: 'potato', name: '土豆', amount: '2个（约400g）', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '半个（切丝增色）', role: 'optional' },
      { id: 'dried_chili', name: '干辣椒', amount: '4~5个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣（切蒜末）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '陈醋/白醋', amount: '2勺（分两次放）' },
      { name: '食盐', amount: '1小勺' },
      { name: '生抽', amount: '半勺' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '土豆切均匀细丝，清水淘洗2遍洗掉淀粉浸泡3分钟沥干。', timerSeconds: 180, timerLabel: '泡洗土豆丝' },
      { text: '热油爆香蒜末、葱段、干辣椒，转大火下土豆丝淋1勺醋爆炒90秒。', timerSeconds: 90, timerLabel: '大火快炒' },
      { text: '加盐、半勺生抽翻匀，出锅前沿锅边烹入第2勺醋出锅。' }
    ],
    tips: '洗净淀粉、全程猛火、醋分两次放，根根清脆！'
  },
  {
    id: 'pepper-potato',
    name: '青椒土豆丝',
    icon: '🫑',
    color: '#EAF8EE',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '清香微辣',
    desc: '青椒清香与爽脆土豆丝绝妙搭配，家常餐桌点单率极高的经典素炒。',
    ingredients: [
      { id: 'potato', name: '土豆', amount: '2个', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '2个', role: 'side' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1勺' },
      { name: '白醋', amount: '1勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '土豆切细丝清水洗净淀粉沥干；青椒去籽切丝。' },
      { text: '油热爆香蒜末，倒入土豆丝大火炒1分钟，淋白醋和生抽。', timerSeconds: 60, timerLabel: '快炒土豆丝' },
      { text: '倒入青椒丝和盐大火合炒40秒断生出锅。', timerSeconds: 40, timerLabel: '合炒青椒' }
    ],
    tips: '青椒丝后放，炒至刚刚断生颜色最翠绿。'
  },
  {
    id: 'di-san-xian',
    name: '东北地三鲜（少油家常版）',
    icon: '🍆',
    color: '#F3EAFF',
    kitchenware: 'wok',
    time: '20分钟',
    difficulty: '进阶家常',
    taste: '咸香浓郁',
    desc: '茄子、土豆、青椒三大蔬菜神仙组合，不用宽油炸也能做出浓郁酱香！',
    ingredients: [
      { id: 'eggplant', name: '茄子', amount: '1根', role: 'main' },
      { id: 'potato', name: '土豆', amount: '1个', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '2个', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '5瓣（多蒜末才香）', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '白糖', amount: '半勺' },
      { name: '淀粉', amount: '2勺' },
      { name: '食盐', amount: '少许' }
    ],
    steps: [
      { text: '茄子土豆青椒切滚刀块；茄子撒盐杀水5分钟挤干裹薄淀粉防吸油。', timerSeconds: 300, timerLabel: '茄子杀水' },
      { text: '调碗汁：2勺生抽、半勺老抽、1勺蚝油、半勺糖、1勺淀粉加半碗水。' },
      { text: '先煎土豆块4分钟至金黄盛出；再煎茄子块3分钟变软下青椒块。', timerSeconds: 240, timerLabel: '煎香土豆茄子' },
      { text: '倒回土豆，撒大把蒜末葱花淋入碗汁大火收浓即可！' }
    ],
    tips: '茄子盐腌挤水再裹薄淀粉煎，省油且外焦里嫩！'
  },
  {
    id: 'scallion-tofu',
    name: '葱烧豆腐',
    icon: '🧊',
    color: '#FFF4E0',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手必学',
    taste: '酱香浓郁',
    desc: '一块豆腐加小葱就能做的北方经典名菜，外焦里嫩，葱香浓郁。',
    ingredients: [
      { id: 'tofu', name: '豆腐', amount: '1块（老豆腐最佳）', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '4~5根（切段）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '白糖', amount: '半勺' },
      { name: '淀粉', amount: '1勺' }
    ],
    steps: [
      { text: '调葱烧汁：2勺生抽、半勺老抽、1勺蚝油、半勺糖、1勺淀粉加半碗水。' },
      { text: '豆腐切块下热油中小火煎3分钟至两面金黄，下葱段煸香。', timerSeconds: 180, timerLabel: '双面煎豆腐' },
      { text: '淋入碗汁中火烧2分钟收汁裹满豆腐出锅。', timerSeconds: 120, timerLabel: '收汁入味' }
    ],
    tips: '豆腐煎出金黄虎皮外壳吸汁最够味！'
  },
  {
    id: 'pan-fried-tofu',
    name: '家常青椒煎豆腐',
    icon: '🧊',
    color: '#EAF7EE',
    kitchenware: 'wok',
    time: '15分钟',
    difficulty: '新手友好',
    taste: '咸鲜下饭',
    desc: '金黄焦香的煎豆腐搭配青椒、胡萝卜片，色泽好看营养均衡。',
    ingredients: [
      { id: 'tofu', name: '豆腐', amount: '1块', role: 'main' },
      { id: 'green_pepper', name: '青椒', amount: '1个（切片）', role: 'side' },
      { id: 'carrot', name: '胡萝卜', amount: '半根（切片）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '白糖', amount: '少许' },
      { name: '淀粉', amount: '半勺' }
    ],
    steps: [
      { text: '豆腐切厚片煎至两面金黄盛出。', timerSeconds: 240, timerLabel: '煎金黄豆腐' },
      { text: '底油爆蒜片，炒断生青椒胡萝卜片，倒回豆腐加生抽蚝油少许水淀粉收汁。' }
    ],
    tips: '煎豆腐定型结壳后再翻面就不易碎。'
  },
  {
    id: 'tomato-tofu-enoki-pot',
    name: '番茄豆腐金针菇煲',
    icon: '🍲',
    color: '#FFF1EA',
    kitchenware: 'pot',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '鲜美低脂',
    desc: '低卡饱腹又暖胃的素食神仙煲，连汤都能喝光。',
    ingredients: [
      { id: 'tomato', name: '西红柿', amount: '2个', role: 'main' },
      { id: 'tofu', name: '豆腐', amount: '1盒（切块）', role: 'main' },
      { id: 'enoki', name: '金针菇', amount: '1把', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '1个（可选淋蛋花）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '2瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1.5勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '香油', amount: '半勺' }
    ],
    steps: [
      { text: '爆香蒜末下西红柿炒2分钟出红沙汁，冲2碗水烧开。', timerSeconds: 120, timerLabel: '熬番茄汤底' },
      { text: '放入豆腐块和金针菇，加生抽、蚝油、盐中小火咕嘟5分钟撒葱花出锅。', timerSeconds: 300, timerLabel: '慢煲入味' }
    ],
    tips: '减脂期晚餐吃这一锅高蛋白低热量超满足！'
  },
  {
    id: 'cucumber-woodear-egg',
    name: '黄瓜木耳炒鸡蛋',
    icon: '🥒',
    color: '#EAF8EC',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '清爽鲜香',
    desc: '翠绿、金黄、乌黑三色相间，脆嫩清爽十分钟上桌。',
    ingredients: [
      { id: 'cucumber', name: '黄瓜', amount: '1根（切菱形片）', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '3个', role: 'main' },
      { id: 'wood_ear', name: '木耳', amount: '1小把（泡发）', role: 'side' },
      { id: 'carrot', name: '胡萝卜', amount: '少许（可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '2瓣', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '香油', amount: '几滴' }
    ],
    steps: [
      { text: '木耳泡发沸水焯1分钟捞出；鸡蛋炒成大块盛出。', timerSeconds: 60, timerLabel: '木耳焯水' },
      { text: '爆香蒜片下木耳黄瓜片大火快炒30秒，倒回鸡蛋加生抽盐翻匀出锅。' }
    ],
    tips: '焯过水的木耳炒的时候不会炸锅！'
  },
  {
    id: 'chives-egg',
    name: '韭菜炒鸡蛋',
    icon: '🌿',
    color: '#EDF9EA',
    kitchenware: 'wok',
    time: '8分钟',
    difficulty: '新手必学',
    taste: '鲜香扑鼻',
    desc: '8分钟极速快手菜，韭菜不出水、鸡蛋金黄鲜香。',
    ingredients: [
      { id: 'chives', name: '韭菜', amount: '200g（切段）', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '3~4个', role: 'main' }
    ],
    seasonings: [
      { name: '食盐', amount: '1小勺' },
      { name: '食用油', amount: '2勺' }
    ],
    steps: [
      { text: '鸡蛋加半小勺盐炒成金黄碎块盛出。' },
      { text: '大火下韭菜段快炒20秒断生，倒回鸡蛋和剩余半小勺盐翻匀即出锅！', timerSeconds: 20, timerLabel: '快炒韭菜' }
    ],
    tips: '出锅前最后一刻再放盐，韭菜翠绿不出水！'
  },
  {
    id: 'garlic-greens',
    name: '蒜蓉蚝油小青菜',
    icon: '🥬',
    color: '#E6F8EC',
    kitchenware: 'wok',
    time: '8分钟',
    difficulty: '新手必学',
    taste: '蒜香清脆',
    desc: '翠绿油亮不发黄，清甜脆嫩超解腻。',
    ingredients: [
      { id: 'greens', name: '青菜', amount: '400g', role: 'main' },
      { id: 'shiitake', name: '香菇', amount: '3朵（切片做香菇青菜，可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣（切蒜末）', role: 'aromatic' }
    ],
    seasonings: [
      { name: '蚝油', amount: '1.5勺' },
      { name: '生抽', amount: '半勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '热油爆香蒜末，大火先炒青菜帮30秒再下菜叶快炒40秒，加蚝油生抽盐翻匀装盘。', timerSeconds: 40, timerLabel: '猛火快炒青菜' }
    ],
    tips: '菜帮和菜叶分先后下锅脆嫩一致。'
  },
  {
    id: 'dry-fried-green-beans',
    name: '家常少油版干煸四季豆',
    icon: '🫛',
    color: '#ECF7E8',
    kitchenware: 'wok',
    time: '18分钟',
    difficulty: '进阶家常',
    taste: '干香微辣',
    desc: '中小火慢煸出虎皮皱纹，裹上焦香肉末下饭一绝！',
    ingredients: [
      { id: 'green_beans', name: '豆角', amount: '350g（掐头去筋折段）', role: 'main' },
      {
        id: 'pork_minced',
        name: '猪肉末/肉馅',
        altIds: ['pork_lean', 'pork_collar', 'pork_belly'],
        amount: '80g',
        role: 'side'
      },
      { id: 'dried_chili', name: '干辣椒', amount: '5个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '豆角擦干水分下锅中小火耐心慢煸6分钟至表皮起虎皮微焦熟透盛出。', timerSeconds: 360, timerLabel: '慢煸虎皮豆角' },
      { text: '余油炒酥肉末和姜蒜干辣椒，倒回豆角加生抽盐糖大火翻炒1分钟入味。', timerSeconds: 60, timerLabel: '大火翻匀入味' }
    ],
    tips: '豆角必须彻底煸透焖熟起虎皮皱才能食用！'
  },
  {
    id: 'sour-spicy-lotus-root',
    name: '酸辣脆藕片',
    icon: '🪷',
    color: '#FFF2EC',
    kitchenware: 'wok',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '酸辣清脆',
    desc: '咔嚓脆响的酸辣藕片，解腻开胃。',
    ingredients: [
      { id: 'lotus_root', name: '莲藕', amount: '1节（九孔脆藕）', role: 'main' },
      { id: 'dried_chili', name: '干辣椒', amount: '4个', role: 'aromatic' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '陈醋', amount: '2勺' },
      { name: '生抽', amount: '1.5勺' },
      { name: '白糖', amount: '半勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '莲藕切薄片水开焯45秒捞出沥干。', timerSeconds: 45, timerLabel: '藕片快焯' },
      { text: '爆香蒜末干辣椒，下藕片和陈醋生抽糖盐调成的碗汁大火快炒30秒撒葱花出锅！' }
    ],
    tips: '焯水45秒再快炒口感最脆亮！'
  },
  {
    id: 'napa-tofu-vermicelli-pot',
    name: '白菜豆腐粉丝煲',
    icon: '🍲',
    color: '#FFF8E8',
    kitchenware: 'pot',
    time: '20分钟',
    difficulty: '新手友好',
    taste: '鲜香暖胃',
    desc: '粉丝吸满鲜美汤汁，白菜软甜、豆腐嫩滑，加点五花肉或肉卷更香。',
    ingredients: [
      { id: 'napa_cabbage', name: '白菜', amount: '半颗（切大片）', role: 'main' },
      { id: 'tofu', name: '豆腐', amount: '1块（切厚片）', role: 'main' },
      { id: 'vermicelli', name: '粉丝', amount: '1小把（温水泡软）', role: 'main' },
      { id: 'wood_ear', name: '木耳', amount: '少许（可选）', role: 'optional' },
      { id: 'pork_belly', name: '五花肉', altIds: ['pork_roll', 'sausage', 'cured_pork'], amount: '60g（增香可选）', role: 'optional' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '白胡椒粉', amount: '少许' }
    ],
    steps: [
      { text: '粉丝温水泡8分钟；豆腐略煎金黄。', timerSeconds: 480, timerLabel: '温水泡粉丝' },
      { text: '砂锅爆香葱姜炒软白菜，摆煎豆腐加生抽老抽蚝油和2碗开水炖5分钟。', timerSeconds: 300, timerLabel: '慢煲白菜豆腐' },
      { text: '下粉丝再煮2分钟吸汁，加盐、白胡椒粉葱花关火。', timerSeconds: 120, timerLabel: '粉丝吸汁' }
    ],
    tips: '粉丝吸水强，汤水要略宽裕一些。'
  },
  {
    id: 'steamed-egg',
    name: '镜面芙蓉水蒸蛋',
    icon: '♨️',
    color: '#FFF8DE',
    kitchenware: 'steamer',
    time: '15分钟',
    difficulty: '新手必学',
    taste: '嫩滑鲜香',
    desc: '零气孔镜面水蒸蛋秘籍！像豆腐脑一样入口即化。',
    ingredients: [
      { id: 'egg', name: '鸡蛋', amount: '2~3个', role: 'main' },
      { id: 'shrimp', name: '虾仁', amount: '3~4只（点缀可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '温开水（约40℃）', amount: '蛋液1.5倍' },
      { name: '食盐', amount: '少许' },
      { name: '生抽', amount: '1勺' },
      { name: '香油', amount: '半勺' }
    ],
    steps: [
      { text: '鸡蛋加少许盐和1.5倍温水搅匀撇沫，扣平盘水开中小火蒸10分钟焖2分钟。', timerSeconds: 600, timerLabel: '中小火蒸蛋羹' },
      { text: '划格子淋生抽香油撒葱花即可！' }
    ],
    tips: '蛋水比1:1.5温水+撇净泡沫+扣盘子=零气孔镜面蒸蛋！'
  },
  {
    id: 'airfryer-cumin-potato',
    name: '空气炸锅孜然狼牙土豆',
    icon: '🍟',
    color: '#FFF4DE',
    kitchenware: 'air_fryer',
    time: '22分钟',
    difficulty: '零油烟懒人',
    taste: '孜然香辣',
    desc: '外焦里糯裹满孜然辣椒葱花，夜市烧烤摊灵魂小吃！',
    ingredients: [
      { id: 'potato', name: '土豆', amount: '2个（切块或条）', role: 'main' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' },
      { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' },
      { id: 'sesame', name: '白芝麻', amount: '1小勺', role: 'optional' }
    ],
    seasonings: [
      { name: '食用油', amount: '1.5勺' },
      { name: '生抽', amount: '1勺' },
      { name: '孜然粉', amount: '1.5小勺' },
      { name: '辣椒面', amount: '1小勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '土豆块水开煮2分钟半熟沥干拌油盐。', timerSeconds: 120, timerLabel: '半熟水煮土豆' },
      { text: '空气炸锅190℃烤15分钟至金黄起壳，趁热拌入生抽孜然辣椒葱花！', timerSeconds: 900, timerLabel: '空气炸锅烤土豆' }
    ],
    tips: '先水煮2分钟再烤真正外酥里绵！'
  },
  {
    id: 'airfryer-garlic-eggplant',
    name: '空气炸锅烧烤摊蒜蓉烤茄子',
    icon: '🍆',
    color: '#F3EAFF',
    kitchenware: 'air_fryer',
    time: '25分钟',
    difficulty: '零油烟懒人',
    taste: '蒜香烧烤味',
    desc: '在家完美复刻夜宵摊整根蒜蓉烤茄子，蒜香扑鼻软烂流汁！',
    ingredients: [
      { id: 'eggplant', name: '茄子', amount: '2根（长紫茄）', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '1头（剁蒜末）', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '2个（可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '食用油', amount: '2.5勺' },
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '孜然粉', amount: '1小勺' },
      { name: '白糖', amount: '半小勺' }
    ],
    steps: [
      { text: '整根茄子刷油入空气炸锅180℃烤15分钟至捏软。', timerSeconds: 900, timerLabel: '整根烤软茄子' },
      { text: '纵向剖开茄子摊平，铺满热油蒜蓉生抽蚝油和2勺水调成的酱，再180℃烤6分钟撒葱花！', timerSeconds: 360, timerLabel: '铺蒜蓉二次烘烤' }
    ],
    tips: '蒜蓉酱加2勺清水烤出来汤汁丰盈不干巴！'
  },
  {
    id: 'airfryer-enoki-sausage',
    name: '空气炸锅蒜香火腿烤金针菇',
    icon: '🍄',
    color: '#FFF0E6',
    kitchenware: 'air_fryer',
    time: '15分钟',
    difficulty: '零油烟懒人',
    taste: '烧烤鲜香',
    desc: '锡纸盒往空气炸锅一塞就搞定！金针菇和火腿肠吸满烧烤蒜汁。',
    ingredients: [
      { id: 'enoki', name: '金针菇', amount: '1把', role: 'main' },
      { id: 'sausage', name: '火腿肠/午餐肉', amount: '2根（切片）', role: 'side' },
      { id: 'garlic', name: '大蒜', amount: '5瓣', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '孜然粉', amount: '1小勺' },
      { name: '食用油', amount: '1.5勺' }
    ],
    steps: [
      { text: '锡纸盘铺金针菇和火腿片，淋上蒜末油生抽蚝油孜然和3勺水调成的酱，180℃烤12分钟撒葱花！', timerSeconds: 720, timerLabel: '180℃烤金针菇' }
    ],
    tips: '锡纸盘加3勺水烤完底下有鲜美蒜汁可蘸！'
  },
  {
    id: 'airfryer-sweet-potato',
    name: '空气炸锅流蜜烤红薯',
    icon: '🍠',
    color: '#FFEFE0',
    kitchenware: 'air_fryer',
    time: '45分钟',
    difficulty: '有手就会',
    taste: '香甜流蜜',
    desc: '零调料还原街头大铁桶烤红薯！焦糖蜜汁顺着皮溢出来。',
    ingredients: [
      { id: 'sweet_potato', name: '红薯', amount: '2~3个', role: 'main' }
    ],
    seasonings: [
      { name: '无需任何调料', amount: '天然香甜' }
    ],
    steps: [
      { text: '红薯洗净带水汽放入垫锡纸的炸锅200℃先烤25分钟。', timerSeconds: 1500, timerLabel: '首面200℃烘烤' },
      { text: '翻面继续200℃烤18分钟至冒出焦糖蜜油软绵即可！', timerSeconds: 1080, timerLabel: '翻面烤出糖蜜' }
    ],
    tips: '选细长烟薯25号最易烤出糖蜜！'
  },
  {
    id: 'ricecooker-potato-mushroom-rice',
    name: '电饭煲土豆香菇腊肠焖饭',
    icon: '🍚',
    color: '#FFF4E2',
    kitchenware: 'rice_cooker',
    time: '40分钟',
    difficulty: '一锅出懒人',
    taste: '咸香软糯',
    desc: '饭菜一锅出！腊肠油脂与香菇土豆香渗进每一粒米饭。',
    ingredients: [
      { id: 'rice', name: '米饭', amount: '2杯生大米', role: 'main' },
      { id: 'potato', name: '土豆', amount: '1个（切丁）', role: 'main' },
      { id: 'shiitake', name: '香菇', amount: '5朵（切丁）', role: 'side' },
      { id: 'cured_pork', name: '腊肠/培根/腊肉', altIds: ['sausage'], cutTip: '广式腊肠最香甜，火腿肠或午餐肉切丁亦可替代', amount: '2根（切片或丁）', role: 'side' },
      { id: 'carrot', name: '胡萝卜', amount: '半根（切丁可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2.5勺' },
      { name: '老抽', amount: '半勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '香油', amount: '1勺' }
    ],
    steps: [
      { text: '淘米入电饭煲加比平时略少的水，铺上土豆、香菇、腊肠丁，淋酱汁按煮饭键（约35分钟）。', timerSeconds: 2100, timerLabel: '电饭煲焖饭' },
      { text: '跳保温撒葱花再焖5分钟翻拌均匀开吃！', timerSeconds: 300, timerLabel: '保温焖香' }
    ],
    tips: '配菜和酱汁有水分，水量比平时煮白米饭少一点才粒粒油润！'
  },
  {
    id: 'ricecooker-tomato-rice',
    name: '电饭煲网红整个番茄焖饭',
    icon: '🍅',
    color: '#FFEBE5',
    kitchenware: 'rice_cooker',
    time: '38分钟',
    difficulty: '一锅出懒人',
    taste: '茄汁鲜香',
    desc: '戳破整个熟番茄与火腿玉米米饭拌匀，酸甜浓郁一锅出！',
    ingredients: [
      { id: 'rice', name: '米饭', amount: '2杯生大米', role: 'main' },
      { id: 'tomato', name: '西红柿', amount: '1个大熟番茄（划十字）', role: 'main' },
      { id: 'sausage', name: '火腿肠/午餐肉', altIds: ['cured_pork'], amount: '2根（切丁）', role: 'side' },
      { id: 'corn', name: '玉米', amount: '半根剥粒（可选）', role: 'optional' },
      { id: 'carrot', name: '胡萝卜', amount: '半根切丁（可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '香油/食用油', amount: '1勺' },
      { name: '黑胡椒', amount: '少许' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '大米入煲加水比平时少1/3，拌入调料，中央摆整个西红柿周围撒火腿玉米丁，按煮饭键35分钟。', timerSeconds: 2100, timerLabel: '电饭煲煮番茄饭' },
      { text: '开盖去番茄皮捣碎与米饭拌匀即可！' }
    ],
    tips: '整个番茄出汁多，务必少放1/3水！'
  },
  {
    id: 'golden-egg-fried-rice',
    name: '黄金扬州风味蛋炒饭',
    icon: '🍚',
    color: '#FFF7DC',
    kitchenware: 'wok',
    time: '10分钟',
    difficulty: '新手必学',
    taste: '咸香粒粒分明',
    desc: '清冰箱剩米饭神器！金包银粒粒分明。',
    ingredients: [
      { id: 'rice', name: '米饭', amount: '1大碗冷米饭', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '2~3个', role: 'main' },
      { id: 'sausage', name: '火腿肠/午餐肉', altIds: ['cured_pork', 'shrimp'], amount: '1根（切丁可选）', role: 'optional' },
      { id: 'carrot', name: '胡萝卜', amount: '少许（切丁可选）', role: 'optional' },
      { id: 'corn', name: '玉米', amount: '1小把（可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '2根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1勺' },
      { name: '食盐', amount: '半小勺' },
      { name: '白胡椒粉', amount: '少许' }
    ],
    steps: [
      { text: '蛋黄拌入冷米饭抓散；热油先炒蛋白及配菜丁1分钟。', timerSeconds: 60, timerLabel: '炒香配菜丁' },
      { text: '倒入蛋黄米饭中大火翻炒2分钟至米粒跳动，加盐生抽葱花出锅！', timerSeconds: 120, timerLabel: '炒至米粒跳舞' }
    ],
    tips: '蛋黄先拌冷米饭再炒，颗颗金黄绝不粘连！'
  },
  {
    id: 'tomato-egg-noodles',
    name: '浓郁西红柿鸡蛋汤面',
    icon: '🍜',
    color: '#FFECE5',
    kitchenware: 'pot',
    time: '12分钟',
    difficulty: '新手必学',
    taste: '酸香暖胃',
    desc: '最治愈的一碗热汤面，汤浓蛋香。',
    ingredients: [
      { id: 'noodles', name: '面条', amount: '150g', role: 'main' },
      { id: 'tomato', name: '西红柿', amount: '2个', role: 'main' },
      { id: 'egg', name: '鸡蛋', amount: '2个', role: 'main' },
      { id: 'greens', name: '青菜', amount: '2棵（可选）', role: 'optional' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '1.5勺' },
      { name: '食盐', amount: '1小勺' },
      { name: '香油', amount: '半勺' }
    ],
    steps: [
      { text: '鸡蛋煎炒微焦盛出；西红柿炒2分钟出红沙冲2大碗开水烧沸。', timerSeconds: 120, timerLabel: '炒浓番茄汤底' },
      { text: '下面条煮3~4分钟，倒回鸡蛋和青菜煮1分钟加调料出锅！', timerSeconds: 210, timerLabel: '煮面条' }
    ],
    tips: '鸡蛋炒微焦下滚汤，汤底立刻浓香泛白！'
  },
  {
    id: 'braised-noodles-beans',
    name: '北方肉片豆角焖面',
    icon: '🍜',
    color: '#FFF2E0',
    kitchenware: 'wok',
    time: '25分钟',
    difficulty: '进阶家常',
    taste: '蒜香酱浓',
    desc: '面条劲道根根吸饱肉汁豆角香，出锅拌生蒜末一绝。',
    ingredients: [
      { id: 'noodles', name: '面条', amount: '250g（鲜湿面最佳）', role: 'main' },
      { id: 'green_beans', name: '豆角', amount: '250g（掰小段）', role: 'main' },
      {
        id: 'pork_belly',
        name: '五花肉',
        altIds: ['pork_collar', 'pork_lean'],
        cutTip: '五花肉或带肥前腿肉焖面最油润喷香，瘦肉切片亦可',
        amount: '150g',
        role: 'main'
      },
      { id: 'garlic', name: '大蒜', amount: '5瓣（出锅砸蒜末）', role: 'aromatic' },
      { id: 'ginger', name: '生姜', amount: '2片', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2.5勺' },
      { name: '老抽', amount: '1勺' },
      { name: '蚝油', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '炒香肉片葱姜加生抽老抽蚝油，下豆角翻炒2分钟冲开水烧沸，盛出半碗原汤备用。', timerSeconds: 120, timerLabel: '煸炒肉片豆角' },
      { text: '鲜面条铺在豆角上盖盖中小火焖8分钟，淋回半碗原汤抖散再焖3分钟，撒生蒜末拌匀！', timerSeconds: 480, timerLabel: '焖面入味' }
    ],
    tips: '出锅趁热拌一把生蒜末是豆角焖面的灵魂！'
  },
  {
    id: 'smashed-cucumber',
    name: '蒜泥拍黄瓜（免火凉拌）',
    icon: '🥗',
    color: '#E6F9EE',
    kitchenware: 'cold',
    time: '5分钟',
    difficulty: '有手就会',
    taste: '酸辣脆爽',
    desc: '不开火5分钟上桌！清脆解腻第一名。',
    ingredients: [
      { id: 'cucumber', name: '黄瓜', amount: '2根', role: 'main' },
      { id: 'peanuts', name: '花生米', amount: '1小把（可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '4瓣', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '2个', role: 'aromatic' },
      { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '香醋/陈醋', amount: '2勺' },
      { name: '白糖', amount: '半小勺' },
      { name: '香油', amount: '1勺' },
      { name: '食盐', amount: '半小勺' }
    ],
    steps: [
      { text: '黄瓜拍裂切块，加盐腌3分钟倒掉水汽，拌入蒜末小米辣及所有调料即可！', timerSeconds: 180, timerLabel: '盐腌脆黄瓜' }
    ],
    tips: '拍裂的黄瓜粗糙断面最能挂住料汁！'
  },
  {
    id: 'century-egg-tofu',
    name: '皮蛋拌嫩豆腐（免火凉拌）',
    icon: '🥗',
    color: '#F2F5F8',
    kitchenware: 'cold',
    time: '5分钟',
    difficulty: '有手就会',
    taste: '鲜香滑嫩',
    desc: '冰凉嫩豆腐配流心皮蛋，淋上秘制酸辣汁太绝了。',
    ingredients: [
      { id: 'tofu', name: '豆腐', amount: '1盒内酯嫩豆腐', role: 'main' },
      { id: 'century_egg', name: '皮蛋', amount: '2个', role: 'main' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'scallion', name: '小葱', amount: '1根', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '2个（可选）', role: 'optional' },
      { id: 'cilantro', name: '香菜', amount: '1根（可选）', role: 'optional' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '香醋/陈醋', amount: '1.5勺' },
      { name: '香油', amount: '1勺' },
      { name: '白糖', amount: '半小勺' }
    ],
    steps: [
      { text: '内酯豆腐倒扣划片铺上皮蛋块，浇上蒜末葱花小米辣生抽陈醋白糖香油调成的汁即可！' }
    ],
    tips: '刀刃沾清水切皮蛋干净不粘刀！'
  },
  {
    id: 'cold-woodear-onion',
    name: '爽口凉拌木耳洋葱',
    icon: '🥗',
    color: '#F5EEFA',
    kitchenware: 'cold',
    time: '12分钟',
    difficulty: '新手友好',
    taste: '酸辣爽脆',
    desc: '木耳脆弹、洋葱微甜不呛鼻，清爽开胃。',
    ingredients: [
      { id: 'wood_ear', name: '木耳', amount: '1大把（泡发）', role: 'main' },
      { id: 'onion', name: '洋葱', amount: '半个（切细丝）', role: 'main' },
      { id: 'peanuts', name: '花生米', amount: '1小把（可选）', role: 'optional' },
      { id: 'cilantro', name: '香菜', amount: '2根（可选）', role: 'optional' },
      { id: 'garlic', name: '大蒜', amount: '3瓣', role: 'aromatic' },
      { id: 'millet_chili', name: '小米辣', amount: '2个', role: 'aromatic' }
    ],
    seasonings: [
      { name: '生抽', amount: '2勺' },
      { name: '陈醋', amount: '2勺' },
      { name: '白糖', amount: '半勺' },
      { name: '香油', amount: '1勺' },
      { name: '食盐', amount: '少许' }
    ],
    steps: [
      { text: '泡发的木耳沸水煮2分钟捞出过凉沥干，拌入洋葱丝、蒜末小米辣香菜及调料即可！', timerSeconds: 120, timerLabel: '煮熟黑木耳' }
    ],
    tips: '木耳水开煮满2分钟再凉拌既卫生又爽脆。'
  }
];
