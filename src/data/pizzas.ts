import { CrustOption, ExtraTopping, PizzaItem } from '../types/pizza';

export const HERO_IMAGE = '/src/assets/images/hero_wood_fired_pizza_1797320463592.jpg';
export const INGREDIENTS_IMAGE = '/src/assets/images/pizza_ingredients_flatlay_1797320463761.jpg';
export const CRAFT_OVEN_IMAGE = '/src/assets/images/craft_brick_oven_dough_1797320467374.jpg';

export const CRUST_OPTIONS: { id: CrustOption; label: string; extraPrice: number }[] = [
  { id: 'classic', label: '72小时天然酵种面团', extraPrice: 0 },
  { id: 'wholewheat', label: '意式全麦谷物饼底', extraPrice: 8 },
  { id: 'cheese_rim', label: '马苏里拉芝士卷边', extraPrice: 18 },
];

export const EXTRA_TOPPINGS: ExtraTopping[] = [
  { id: 'burrata', name: '新鲜布拉塔奶酪', price: 22 },
  { id: 'parma', name: '18个月帕尔玛火腿', price: 28 },
  { id: 'salami', name: '卡拉布里亚辣萨拉米', price: 20 },
  { id: 'truffle', name: '黑松露切片与菌菇酱', price: 30 },
  { id: 'rucola', name: '有机芝麻菜与帕玛森干酪', price: 12 },
  { id: 'chili_honey', name: '百花微辣蜂蜜淋酱', price: 10 },
];

export const SAUCES = [
  { id: 'san_marzano', label: '手碎圣马扎诺红番茄酱', price: 0 },
  { id: 'garlic_cream', label: '慢烤蒜香鲜奶油白酱', price: 8 },
  { id: 'basil_pesto', label: '罗勒松子青酱', price: 10 },
];

export const CHEESES = [
  { id: 'fior_di_latte', label: '鲜制牛奶马苏里拉', price: 0 },
  { id: 'bufala', label: 'D.O.P 水牛奶马苏里拉', price: 18 },
  { id: 'cashew_vegan', label: '发酵腰果纯素奶酪', price: 14 },
];

export const PIZZAS: PizzaItem[] = [
  {
    id: 'margherita-dop',
    name: '经典玛格丽特 D.O.P',
    subtitle: '那不勒斯传统 · 门店热销',
    category: 'tomato',
    categoryLabel: '番茄红酱',
    tag: '那不勒斯正统',
    description:
      '酸甜平衡的圣马扎诺番茄酱搭配浓郁水牛马苏里拉与现摘罗勒叶，还原纯粹的意式经典风味。',
    ingredients: [
      '圣马扎诺 D.O.P 番茄',
      '水牛奶马苏里拉奶酪',
      '新鲜罗勒叶',
      '冷压初榨橄榄油',
    ],
    tastingNote: '饼边蓬松起泡并带有标志性豹纹焦香，入口清爽柔和、奶香自然。',
    allergens: '含小麦麸质、乳制品。',
    price24: 68,
    price30: 88,
    image: '/src/assets/images/pizza_margherita_classica_1797320464933.jpg',
    featured: true,
    spicyLevel: 0,
  },
  {
    id: 'diavola-piccante',
    name: '魔鬼辣萨拉米 Diavola',
    subtitle: '番茄红酱 · 辛香微辣',
    category: 'tomato',
    categoryLabel: '番茄红酱',
    tag: '辛香推荐',
    description:
      '卡拉布里亚风干辣萨拉米经高温烘烤至边缘微脆，佐以鲜红指天椒圈与牛至叶，辣香过瘾。',
    ingredients: [
      '圣马扎诺番茄酱',
      '卡拉布里亚辣萨拉米',
      '鲜牛奶马苏里拉',
      '红辣椒圈与干牛至',
    ],
    tastingNote: '肉脂咸香与辣意层层释放，搭配百花微辣蜂蜜淋酱风味更佳。',
    allergens: '含小麦麸质、乳制品。',
    price24: 78,
    price30: 102,
    image: '/src/assets/images/pizza_diavola_piccante_1797320465795.jpg',
    featured: true,
    spicyLevel: 2,
  },
  {
    id: 'tartufo-quattro-formaggi',
    name: '黑松露四重奏奶酪',
    subtitle: '奶油白酱 · 主厨招牌',
    category: 'white',
    categoryLabel: '奶油白酱',
    tag: '主厨甄选',
    description:
      '四种意大利精选奶酪融合成丝滑浓厚的白酱基底，表面现刨当季黑松露薄片，点缀百里香与现磨黑胡椒。',
    ingredients: [
      '牛奶马苏里拉奶酪',
      '戈尔贡佐拉、芳提娜、24个月帕玛森',
      '当季黑松露切片',
      '新鲜百里香与黑胡椒',
    ],
    tastingNote: '开盒即扑面而来的松露菌香，奶酪拉丝丰盈醇厚而不腻口。',
    allergens: '含小麦麸质、乳制品。',
    price24: 96,
    price30: 128,
    image: '/src/assets/images/pizza_tartufo_formaggi_1797320466259.jpg',
    featured: true,
    spicyLevel: 0,
  },
  {
    id: 'marinara-antica',
    name: '古法海员 Marinara',
    subtitle: '番茄红酱 · 100% 纯素',
    category: 'vegan',
    categoryLabel: '纯素风味',
    description:
      '源自1734年那不勒斯的古老配方，不添加任何奶酪，专注于突显慢发酵麦香、烤蒜片与地中海香草本味。',
    ingredients: [
      '手碎圣马扎诺番茄',
      '金黄烤蒜片',
      '野生高山牛至',
      '特级初榨橄榄油',
    ],
    tastingNote: '轻盈无负担，窑炉木火烘烤出的面皮麦香与蒜香尤为突出。',
    allergens: '含小麦麸质；不含乳制品。',
    price24: 56,
    price30: 74,
    image: '/src/assets/images/pizza_marinara_antica_1797320726981.jpg',
    featured: false,
    spicyLevel: 0,
  },
  {
    id: 'prosciutto-rucola',
    name: '帕尔玛火腿芝麻菜',
    subtitle: '番茄红酱 · 清爽平衡',
    category: 'tomato',
    categoryLabel: '番茄红酱',
    description:
      '出炉瞬间铺上18个月熟成的帕尔玛风干火腿、新鲜有机芝麻菜与帕玛森芝士碎片，冷热交织。',
    ingredients: [
      '圣马扎诺番茄酱',
      '鲜牛奶马苏里拉',
      '18个月帕尔玛火腿',
      '有机芝麻菜与帕玛森干酪',
    ],
    tastingNote: '微咸柔嫩的生火腿遇上脆爽微苦的芝麻菜，口感层次明快鲜活。',
    allergens: '含小麦麸质、乳制品。',
    price24: 92,
    price30: 118,
    image: '/src/assets/images/pizza_prosciutto_rucola_1797320728590.jpg',
    featured: false,
    spicyLevel: 0,
  },
  {
    id: 'funghi-bosco',
    name: '森林野菌烤蒜白酱',
    subtitle: '奶油白酱 · 蛋奶素食',
    category: 'white',
    categoryLabel: '奶油白酱',
    description:
      '杏鲍菇、褐蘑菇与香菇经黄油蒜香大火煎炒后铺于白酱之上，融入迷迭香与白松露油提香。',
    ingredients: [
      '慢烤蒜香白酱',
      '三种鲜煎森林菌菇',
      '马苏里拉与芳提娜奶酪',
      '迷迭香与白松露风味油',
    ],
    tastingNote: '菌菇鲜甜多汁，与橡木窑香及迷迭香草木气息相得益彰。',
    allergens: '含小麦麸质、乳制品。',
    price24: 76,
    price30: 98,
    image: '/src/assets/images/pizza_funghi_bosco_1797320728778.jpg',
    featured: false,
    spicyLevel: 0,
  },
  {
    id: 'pescatore-mediterraneo',
    name: '地中海海鲜渔夫',
    subtitle: '番茄红酱 · 每日鲜采海味',
    category: 'tomato',
    categoryLabel: '番茄红酱',
    description:
      '手剥黑虎虾仁、鲜嫩鱿鱼圈与白葡萄酒焖蛤蜊汇聚番茄蒜香基底，点缀欧芹与黄柠檬皮屑。',
    ingredients: [
      '圣马扎诺番茄蒜香酱',
      '黑虎虾、鱿鱼圈与鲜蛤蜊',
      '微辣干辣椒碎与欧芹',
      '现擦黄柠檬皮屑',
    ],
    tastingNote: '90秒极速锁住海鲜弹嫩汁水，末尾带有清新的柠檬果香。',
    allergens: '含小麦麸质、甲壳类及贝类海鲜。',
    price24: 94,
    price30: 124,
    image: '/src/assets/images/pizza_pescatore_mare_1797320729135.jpg',
    featured: false,
    spicyLevel: 1,
  },
  {
    id: 'ortolana-verde',
    name: '炭烤田园时蔬纯素',
    subtitle: '纯素风味 · 腰果发酵奶酪',
    category: 'vegan',
    categoryLabel: '纯素风味',
    description:
      '绿节瓜、紫茄与红甜椒先行炭火炙烤出甜味，搭配细腻的发酵腰果纯素奶酪与卡拉马塔黑橄榄。',
    ingredients: [
      '圣马扎诺番茄酱',
      '炭烤节瓜、茄子与甜椒',
      '发酵腰果纯素奶酪',
      '黑橄榄与新鲜罗勒',
    ],
    tastingNote: '蔬菜焦香清甜、口感饱满，专为素食与轻食爱好者打造。',
    allergens: '含小麦麸质、腰果。',
    price24: 72,
    price30: 92,
    image: '/src/assets/images/pizza_ortolana_vegan_1797320729399.jpg',
    featured: false,
    spicyLevel: 0,
  },
];

export function formatVND(amount: number): string {
  return `¥${new Intl.NumberFormat('zh-CN').format(amount)}`;
}
