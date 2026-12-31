/* ==========================================================================
   湄潭 · 廿四味 — 图鉴数据
   资料整理日期：2026-12-25
   说明：店铺类信息来自大众点评 / 携程·永安旅游 / 百度地图等公开页面；
        路边摊与未核实门店已明确标注“以现场为准 / 待核实”，不做虚假精确。
   ========================================================================== */
window.MEITAN_DATA = (() => {
  const QQ = 'https://news.qq.com/rain/a/20251020A05CPY00';
  const WINGON = id => `https://www.wingontravel.com/discovery/restaurant-${id}`;
  const BAIDU_MAP = 'https://map.baidu.com/';

  const cuisines = [
    { id: 'breakfast', label: '早餐粉面', title: '早起，嗦碗粉面' },
    { id: 'snack', label: '街头小吃', title: '街头小吃，边走边吃' },
    { id: 'main', label: '火锅正餐', title: '坐下来吃顿正经的' },
    { id: 'night', label: '烧烤夜宵', title: '夜宵局，越夜越香' }
  ];

  const milestones = [
    { need: 3, name: '初尝', char: '尝' },
    { need: 12, name: '半程', char: '半' },
    { need: 18, name: '老饕', char: '饕' },
    { need: 24, name: '圆满', char: '满' }
  ];

  const areas = [
    {
      id: 'laocheng',
      name: '老城区',
      shortName: '老城',
      mapLabel: '老城区',
      map: { x: 23, y: 48 },
      tagline: '小南街、浙大南路、中山西路——早餐和小吃的根据地',
      desc: '湄潭的老城不大，却很适合边走边吃。清晨从浙大南路的一碗羊肉粉醒来，拐进小南街找老婆婆炒洋芋，再去中山西路巷口寻金家豆腐圆；下午的锅盔、恋爱豆腐和蛋包洋芋，也多半藏在这些骑楼与老铺之间。',
      bestTime: '清晨 7 点 — 傍晚',
      vibe: '步行 + 边走边吃',
      photo: 'assets/areas/laochengqu-1.jpg',
      photoCredit: '百度图片·湄潭老城区街景实拍',
      aliases: '小南街 浙大南路 浙大北路 中山东路 中山西路 商业巷 大众商贸城 三角地 老城 早点 早餐'
    },
    {
      id: 'mingcheng',
      name: '茗城外滩',
      shortName: '茗城外滩',
      mapLabel: '茗城外滩',
      map: { x: 24, y: 78 },
      tagline: '象山路沿河的夜宵街，越晚越热闹',
      desc: '茗城外滩是湄潭人夜晚的默认选项：老邹蹄花糯米饭、余家秘制辣卤、钱哥烤翅、烧烤摊一路排开，河风一吹，胃口就开了。适合把它留给晚饭之后的第二场、第三场。',
      bestTime: '傍晚 6 点 — 凌晨 2 点',
      vibe: '晚饭后溜达 / 夜宵局',
      photo: 'assets/areas/mingchengwaitan-1.jpg',
      photoCredit: '百度图片·茗城外滩街区实拍',
      aliases: '象山路 名城外滩 茗城外滩 沿河 夜宵 烧烤'
    },
    {
      id: 'fangyuanhui',
      name: '方圆荟 · 太阳城',
      shortName: '方圆荟',
      mapLabel: '方圆荟',
      map: { x: 77, y: 45 },
      tagline: '丝栗路上的商场与外围夜市，烤米皮和臭豆腐的主场',
      desc: '方圆荟·太阳城购物广场在湄江街道丝栗路（近塔坪路、湄江桥、花园街、农贸街），是湄潭人逛街吃饭的新去处。商场 4 楼集中餐饮，外广场和周边傍晚后常有小吃摊：烤米皮、臭豆腐、烤猪蹄、烧烤、冰粉……摊位会调整，周末和节假日更热闹。',
      bestTime: '下午 4 点 — 夜里 10 点（小摊多在傍晚后）',
      vibe: '逛商场 + 外围扫摊',
      photo: 'assets/areas/fangyuanhui-mall.jpg',
      photoCredit: '百度图片·方圆荟夜景实拍',
      aliases: '太阳城 方圆荟 方圆荟太阳城 丝栗路 商场 小摊 购物广场'
    },
    {
      id: 'shengshimingcheng',
      name: '盛世名城',
      shortName: '盛世名城',
      mapLabel: '盛世名城',
      map: { x: 53, y: 63 },
      tagline: '天文大道的小区楼下，藏着放学后的那口香',
      desc: '盛世名城（本地也写作“盛世茗城”）在湄江街道天文大道中段，求是高中（老求高）正对面、教育局旁。楼下有步行街和临街门面，聚着方家炒洋芋总店、翠芽抄手、烘焙店、辣卤摊和烧烤；晚上下楼转一圈，烧烤和各式炸串最容易让人走不动路。',
      bestTime: '下午放学时段 — 夜里',
      vibe: '小区楼下 / 顺路打包',
      photo: 'assets/areas/shengshimingcheng-shops.jpg',
      photoCredit: '百度图片·盛世名城楼下临街门面实拍',
      aliases: '盛世茗城 天文大道 楼下 辣卤 烧烤 小区'
    },
    {
      id: 'fengjiayuan',
      name: '冯家院子',
      shortName: '冯家院子',
      mapLabel: '冯家院子',
      map: { x: 52, y: 33 },
      tagline: '塔坪路上的正餐聚落，瓦罐鸭脚板和肠旺面的香气',
      desc: '冯家院子在湄江街道塔坪路一带（靠近象山大桥、花园街、湄江步道），不是小吃街，而是本地人聚餐会想到的餐饮聚落：瓦罐鸭脚板、汤锅、土菜馆、火锅挤在一条街上。蒙家肠旺粉面馆（塔坪店）也在附近的塔坪路161号，早上可以先嗦一碗肠旺面。',
      bestTime: '早上 7 点 — 夜里 10 点',
      vibe: '正餐 / 家庭朋友聚餐',
      photo: 'assets/areas/fengjiayuanzi.jpg',
      photoCredit: '百度图片·冯家院子临街商铺实拍',
      aliases: '香江半岛 河滨大道 太阳城街区 冯家院子 瓦罐 鸭脚板 肠旺面 地摊火锅'
    },
    {
      id: 'binjiang',
      name: '滨江豪苑 · 茶乡广场',
      shortName: '滨江豪苑',
      mapLabel: '滨江豪苑',
      map: { x: 26, y: 20 },
      tagline: '本地人请客吃正餐的地方，牛肉现切现炒',
      desc: '沿湄江南路往茶乡广场走，是湄潭人请客吃正餐的聚集地。御鼎品青菜牛肉、老土青菜牛肉都在这一带；牛肉现切现炒，青菜吸饱汤汁，配米饭特别凶。吃完沿着河边散散步，正好消食。',
      bestTime: '中午 11 点 — 晚上 8 点',
      vibe: '正餐 / 请客吃饭',
      photo: 'assets/areas/binjiang-chaxiang.jpg',
      photoCredit: '搜狐/百度图片·湄潭茶乡广场实拍',
      aliases: '茶乡广场 湄江南路 临江楼 滨江豪苑 中国茶城 青菜牛肉'
    },
    {
      id: 'lvzhou',
      name: '绿洲商贸城',
      shortName: '绿洲商贸城',
      mapLabel: '绿洲商贸城',
      map: { x: 74, y: 18 },
      tagline: '幸福大道上的社区商业城，豆米火锅的野菜香',
      desc: '绿洲商贸城在幸福大道一带，是城北居民日常吃饭逛街的地方。黔豆园贵阳特色豆米火锅·野菜馆就开在这里：豆米熬到起沙，野菜和蘸水自己配，冬天围着一锅热汤特别舒服。',
      bestTime: '中午 11 点 — 晚上 9 点',
      vibe: '家庭聚餐 / 暖和和地吃',
      photo: 'assets/food/17-qiandouyuan.jpg',
      photoCredit: '百度图片·黔豆园豆米火锅探店（实拍参考）',
      aliases: '幸福大道 绿洲商贸城 黔豆园 豆米火锅'
    },
    {
      id: 'diaoqiao',
      name: '吊桥',
      shortName: '吊桥',
      mapLabel: '吊桥',
      map: { x: 74, y: 82 },
      tagline: '老吊桥夜市与河风，一代人的夜宵记忆',
      desc: '湄潭吊桥（1988 年建，2024 年维修后重新通桥）在环西路一带，跨湄江连接滨江时代城。老吊桥夜市原来就在滨江时代城附近；2023 年 8 月有“吊桥夜市搬迁至香江半岛”的说法，也有老店搬去了茗城外滩。所以现在想吃吊桥夜宵，建议把滨江时代城—环西路和香江半岛美食街连起来逛，具体摊位以现场为准。',
      bestTime: '傍晚 6 点 — 深夜（看摊主心情）',
      vibe: '夜宵 / 吹河风',
      photo: 'assets/areas/diaoqiao-1.jpg',
      photoCredit: '百度图片·湄潭吊桥（网络图片，仅作街区示意）',
      aliases: '桥头 吊桥 河边 烧烤 臭豆腐 老杨 烤入串 滨江时代城 香江半岛'
    },
    {
      id: 'pending',
      name: '待解锁摊位',
      shortName: '待解锁',
      onMap: false,
      map: null,
      tagline: '公开平台查不到位置的，留着等现场解锁',
      desc: '烤入串、桥头臭豆腐、巧婆婆地摊火锅——这三样在公开平台上没有查到稳定门店或摊位记录。先把名字留在这里，等你问到本地朋友、找到准确位置，再把它们挪到地图上。',
      bestTime: '先问本地人',
      vibe: '待现场解锁',
      photo: '', photoCredit: '',
      aliases: '待解锁 待确认 未核实 烤入串 桥头臭豆腐 巧婆婆'
    }
  ];

  /* ------------------------------------------------------------------------
     ITEMS — 24 个打卡点（保持用户清单编号顺序）
     category: shop=有店面 / stall=路边摊；cuisine: breakfast/snack/main/night
     ------------------------------------------------------------------------ */
  const items = [
    {
      id: '01', no: 1, name: '小豆腐', seal: '豆',
      category: 'shop', cuisine: 'night', area: 'fangyuanhui', locationStatus: 'verified',
      vendor: '盛家小豆腐总店', vendorShort: '盛家小豆腐总店', vendorNote: '江南新居门面 · 花园街 / 塔坪路一带',
      foodImg: 'assets/food/01-xiaodoufu.jpg', foodNature: '媒体实拍',
      foodCredit: '微美湄潭《遵义：骑行湄潭 乐享美食》实拍（腾讯新闻转载）',
      areaPhoto: { src: 'assets/areas/fangyuanhui-mall.jpg', title: '花园街 / 塔坪路一带', desc: '盛家小豆腐总店在江南新居 3 号楼门面，离方圆荟·太阳城不远，逛完商场可以顺路找过去。', credit: '百度图片·方圆荟夜景实拍' },
      sketch: { variant: 'shop', sign: '盛家小豆腐', palette: 'red' },
      address: '湄江街道浙大北路江南新居3号楼70号门面',
      addressSub: '江南新居在花园街与塔坪路交界一带；出发前可电话确认当天是否营业。',
      hours: '傍晚 — 夜宵时段（公开时间待核实）',
      hoursSub: '小豆腐多做晚市 / 夜宵，去之前先打电话问一句最稳。',
      phone: '18984983653',
      price: '¥15–30/人（参考）', priceSub: '边烤边吃，具体以店内标价为准。',
      signature: '烤小豆腐',
      mapQuery: '湄潭县 盛家小豆腐总店 江南新居',
      intro: '小豆腐是湄潭夜宵摊上的灵魂配角，也是能单独撑起一顿的主角。小块豆腐排在炭火或烤纸上慢慢烤，外皮结出一层焦脆的壳，里面还是嫩的，蘸上辣椒面或折耳根蘸水，一口一个停不下来。本地攻略里常被点名的，就是盛家小豆腐和邱家小豆腐。',
      quote: '外皮焦脆，里面还烫嘴的时候最好吃。',
      tips: [
        '<b>趁热吃</b>：刚下烤架的小豆腐外脆里嫩，放凉了会回软。',
        '<b>蘸水先问清</b>：折耳根、木姜子油、糊辣椒各有脾气，不吃的提前说。',
        '<b>先打电话</b>：盛家小豆腐总店在江南新居 3 号楼门面，电话 18984983653；营业时段公开信息较少，去之前问一句最稳。备选邱家小豆腐（滨江时代城三区一带，信息较少）。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（寻味推荐：盛家小豆腐总店、邱家小豆腐）', url: QQ },
        { label: '360 搜索 / 工商公开摘要：“贵州省盛家小豆腐食品有限公司”注册地址（江南新居3号楼70号门面）与电话', url: 'https://www.so.com/s?q=江南新居+盛家小豆腐' }
      ],
      verifyNote: '盛家小豆腐总店为有店面的门店（门面地址来自工商/加盟公开摘要，电话来自本地媒体公开信息）；营业时间未能从平台核实，出发前请先电话确认。菜品图为微美湄潭小豆腐实拍。',
      searchKeywords: '烧烤 烤豆腐 夜宵 盛家 邱家 小豆腐 江南新居'
    },
    {
      id: '02', no: 2, name: '羊肉粉', seal: '粉',
      category: 'shop', cuisine: 'breakfast', area: 'laocheng',
      vendor: '黄家羊肉粉', vendorShort: '黄家羊肉粉', vendorNote: '浙大南路 · 老字号',
      foodImg: 'assets/food/02-yangroufen.jpg', foodNature: '媒体实拍',
      foodCredit: '微美湄潭《遵义：骑行湄潭 乐享美食》实拍（腾讯新闻转载）',
      storefront: null,
      sketch: { variant: 'shop', sign: '黄家羊肉粉', palette: 'red' },
      areaPhoto: { src: 'assets/areas/zhedananlu-1.jpg', title: '浙大南路一带', desc: '老城早餐铺集中，天主堂对面就是黄家羊肉粉。', credit: '百度图片·湄潭老城街景实拍' },
      address: '浙大南路天主堂对面26号',
      addressSub: '就在浙大南路路边，认准天主堂对面的招牌。',
      hours: '07:00–18:00（平台公开信息）',
      hoursSub: '卖完可能提前收档，想吃早餐或早午饭别拖太晚。',
      phone: '13158111654',
      price: '¥12–18/碗（参考）',
      signature: '羊肉粉',
      mapQuery: '湄潭县 黄家羊肉粉 浙大南路',
      intro: '湄潭人的早晨，常常是从一碗羊肉粉开始的。粗米粉在滚烫的羊汤里烫软，铺上薄切羊肉，再舀一勺红亮的糊辣椒，撒把蒜苗和香菜；汤鲜、肉香、辣得刚好，连汤一起喝见底才算圆满。',
      quote: '先喝一口原汤，再加糊辣椒，是本地人的节奏。',
      tips: [
        '<b>加料顺序</b>：先尝原汤，再按自己的辣度加糊辣椒和花椒面。',
        '<b>早餐去最稳</b>：07:00 开门，下午卖完可能收档；电话 13158111654。',
        '<b>同好备选</b>：田家羊肉粉（浙大南路20号，07:30–03:00）、王五羊肉粉（大东海店）、康家羊肉粉总馆也在本地攻略里被常提。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：黄家羊肉粉（营业时间、电话、地址）', url: WINGON(43170302) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（羊肉粉：黄家羊肉粉、康家羊肉粉总馆）', url: QQ },
        { label: '什么值得买·湄潭两天一夜美食实测（羊肉粉）', url: 'https://post.m.smzdm.com/zz/p/a0vkpdgr/' }
      ],
      verifyNote: '地址、营业时间与电话来自大众点评/携程永安旅游公开信息（2026.12 查询），可能随季节调整。',
      searchKeywords: '黄家 康家 田家 王五 羊肉 米粉 羊肉粉 早餐'
    },
    {
      id: '03', no: 3, name: '蛋包洋芋', seal: '芋',
      category: 'shop', cuisine: 'snack', area: 'laocheng',
      vendor: '方家炒洋芋（大众商贸城店）', vendorShort: '方家炒洋芋', vendorNote: '本地攻略里的“蛋裹辉煌”',
      foodImg: 'assets/food/03-danbaoyangyu.jpg', foodNature: '实拍参考',
      foodCredit: '百度图片·探秘方家炒洋芋（实拍参考）',
      storefront: null,
      sketch: { variant: 'shop', sign: '方家炒洋芋', palette: 'gold' },
      areaPhoto: { src: 'assets/areas/laochengqu-2.jpg', title: '大众商贸城一带', desc: '在浙大北路，药材公司购得乐超市斜对面。', credit: '百度图片·湄潭老城区街景实拍' },
      address: '浙大北路药材公司购得乐超市斜对面',
      addressSub: '在浙大北路大众商贸城一带，认准“方家炒洋芋”。',
      hours: '11:30–02:00（平台公开信息）',
      hoursSub: '中午开到凌晨，下午茶和夜宵都能赶上。',
      phone: '15085003061',
      price: '¥10–18/份（参考）',
      signature: '蛋包洋芋 / 炒洋芋',
      mapQuery: '湄潭县 方家炒洋芋 浙大北路',
      intro: '洋芋切丁下铁板，和糯米饭、酸萝卜、折耳根、葱花、辣椒面一起翻炒，再用一张煎得金黄的蛋皮整个包起来——这就是湄潭人说的“蛋裹辉煌”，也就是蛋包洋芋。蛋香裹着软糯洋芋，一口下去咸香、微辣、带点酸，特别扎实。',
      quote: '蛋皮要完整，洋芋要炒出锅巴才香。',
      tips: [
        '<b>标配折耳根</b>：不习惯的话点单时先说“不要折耳根”。',
        '<b>加糯米饭更顶</b>：想当正餐就加饭，想留肚子就吃纯洋芋。',
        '<b>备选</b>：斯瓦辛格炒洋芋（北街大菜市口，11:00–00:00，13885241659）、老婆婆炒洋芋（小南街店，NO.10）也做这类炒洋芋；方家炒洋芋总店在盛世名城，2023 年重装开业。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：方家炒洋芋（大众商贸城店）', url: WINGON(43170133) },
        { label: '大众点评·携程永安旅游：斯瓦辛格炒洋芋（北街大菜市口）', url: WINGON(43169326) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（蛋裹辉煌：方家炒洋芋、老婆婆炒洋芋、斯瓦辛格炒洋芋）', url: QQ }
      ],
      verifyNote: '方家炒洋芋地址/营业时间/电话来自大众点评·携程永安旅游公开信息；菜品图为方家炒洋芋相关实拍参考。',
      searchKeywords: '方家 蛋裹辉煌 炒洋芋 蛋包洋芋 斯瓦辛格'
    },
    {
      id: '04', no: 4, name: '蹄花糯米饭', seal: '饭',
      category: 'shop', cuisine: 'night', area: 'mingcheng',
      vendor: '老邹蹄花糯米饭（总店）', vendorShort: '老邹蹄花糯米饭', vendorNote: '茗城外滩 · 营业到凌晨',
      foodImg: 'assets/food/04-tihuanuomifan.jpg', foodNature: '食客实拍',
      foodCredit: '大众点评·老邹蹄花糯米饭食客实拍（百度图片索引）',
      storefront: { src: 'assets/shops/laozou-counter.jpg', tag: '档口实拍', title: '老邹蹄花糯米饭（总店）', desc: '店员围着印有“老邹蹄花糯米饭”的围裙在档口打饭；档口不算大，招牌和取餐窗口都好认，饭点排队是常事。', credit: '百度图片·老邹蹄花糯米饭档口实拍（JINA PHOTOGRAPH，百度图片索引）' },
      areaPhoto: { src: 'assets/areas/mingchengwaitan-2.jpg', title: '茗城外滩街区', desc: '在象山路茗城外滩，沿街找招牌；吃完可以顺路逛余家辣卤、钱哥烤翅。', credit: '百度图片·茗城外滩街区实拍' },
      sketch: { variant: 'shop', sign: '老邹蹄花糯米饭', palette: 'gold' },
      address: '象山路茗城外滩',
      addressSub: '到了茗城外滩沿街找“老邹蹄花糯米饭”的招牌。',
      hours: '16:00–02:00（平台公开信息）',
      hoursSub: '下午四点才开门，别中午白跑一趟。',
      phone: '18786861113',
      price: '¥15–25/碗（参考）',
      signature: '蹄花糯米饭',
      mapQuery: '湄潭县 老邹蹄花糯米饭 茗城外滩',
      intro: '湄潭的蹄花糯米饭和贵阳的糯米饭不一样，是汤泡着吃的：糯米饭打底，浇上大骨、猪蹄和豌豆慢熬的浓汤，再撒花生米、脆哨、葱花。蹄花炖得软糯脱骨，汤鲜中带一点胶质感，一碗下去从胃暖到脚。',
      quote: '先喝汤，再把蹄花和糯米饭拌在一起。',
      tips: [
        '<b>汤饭一体</b>：本地吃法是汤泡糯米饭；想汤饭分开也可以跟老板说。',
        '<b>脆哨加一份</b>：喜欢口感丰富的，脆哨和花生米是灵魂。',
        '<b>别去太早</b>：16:00 才开门，一直营业到凌晨 02:00，当晚饭或夜宵刚好；电话 18786861113。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：老邹蹄花糯米饭（总店）', url: WINGON(37537581) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（寻味推荐：老邹蹄花糯米饭总店）', url: QQ }
      ],
      verifyNote: '地址、营业时间与电话来自大众点评/携程永安旅游公开信息；档口与菜品为公开实拍参考。',
      searchKeywords: '老邹 邹家 蹄花 糯米饭 茗城外滩 夜宵'
    },
    {
      id: '05', no: 5, name: '烤苕皮', seal: '皮',
      category: 'stall', cuisine: 'night', area: 'mingcheng', locationStatus: 'area',
      vendor: '茗城外滩 / 夜市烧烤摊', vendorShort: '夜市烧烤摊', vendorNote: '路边摊 · 烧烤摊常客',
      foodImg: 'assets/food/05-kaoshaopi.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·烤苕皮（同类小吃示意图）',
      areaPhoto: { src: 'assets/areas/mingchengwaitan-1.jpg', title: '茗城外滩街区', desc: '沿河夜宵街，烧烤摊集中，烤苕皮是常见单品。', credit: '百度图片·茗城外滩街区实拍' },
      sketch: { variant: 'stall', sign: '烤苕皮', palette: 'red' },
      address: '茗城外滩沿河夜宵摊区',
      addressSub: '没有固定门面，哪家烧烤摊有烤苕皮就坐哪家；盛世名城楼下、吊桥一带的烧烤摊也常有。',
      hours: '傍晚 — 深夜（看摊位）',
      price: '¥8–15/份（参考）',
      signature: '烤苕皮',
      mapQuery: '湄潭县 茗城外滩 烧烤',
      intro: '烤苕皮是夜宵摊上的碳水快乐：红薯做的苕皮在铁板上烤到起泡、边缘微焦，刷上酱料，包进酸萝卜、折耳根、葱花、辣椒和肉末，再卷起来切成几段。外皮糯中带韧，里面酸辣爽脆，一口一个层次。',
      quote: '让老板多烤一会儿，起泡的边边最香。',
      tips: [
        '<b>加料先说</b>：折耳根、香菜、酸萝卜都能按口味加减。',
        '<b>趁热</b>：苕皮凉了会变硬，拿到手就吃。',
        '夜宵摊位置不固定：茗城外滩、香江半岛美食街（原吊桥夜市搬迁地）、方圆荟外围、盛世名城楼下都可能遇到，逛到哪家闻着香就停在哪家。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（茗城外滩、盛世名城夜宵街区）', url: QQ },
        { label: '360 搜索 / 抖音公开线索：吊桥夜市搬迁至香江半岛美食街（2023）', url: 'https://www.so.com/s?q=吊桥夜市搬迁至香江半岛' }
      ],
      verifyNote: '清单只写了“烤苕皮”，没有指定摊位；这里按夜宵烧烤摊寻味记录。菜品图为同类小吃示意图，非本摊实拍。',
      searchKeywords: '烧烤 苕皮 烤苕皮 夜宵 茗城外滩'
    },
    {
      id: '06', no: 6, name: '炸豆腐圆', seal: '圆',
      category: 'shop', cuisine: 'snack', area: 'laocheng',
      vendor: '金家豆腐圆小吃店（中山西路店）', vendorShort: '金家豆腐圆', vendorNote: '老城三角地 · 现炸现灌',
      foodImg: 'assets/food/06-zhadoufuyuan.jpg', foodNature: '食客实拍',
      foodCredit: '大众点评·金家豆腐圆食客实拍（百度图片索引）',
      storefront: null,
      sketch: { variant: 'shop', sign: '金家豆腐圆', palette: 'red' },
      areaPhoto: { src: 'assets/areas/laochengqu-1.jpg', title: '老城巷子里', desc: '中山西路三角地一带，老城巷子多，跟着地图走。', credit: '百度图片·湄潭老城区街景实拍' },
      address: '湄江街道迎湄路（三角地）中山西路302号',
      addressSub: '食客常说“新华书店对面的巷子走进去”；到三角地一带认准金家招牌。',
      hours: '09:00–03:00（平台公开信息）',
      hoursSub: '从早开到凌晨，下午茶、夜宵都能吃上。',
      phone: '18166967889',
      price: '¥8–15/份（参考）',
      signature: '豆腐圆',
      mapQuery: '湄潭县 金家豆腐圆 中山西路302号',
      intro: '湄潭豆腐圆是很多本地人从小吃到大的零嘴：豆腐捏成圆子下油锅炸到外壳金黄酥脆，捞起来划开一道口，灌进各家秘制的折耳根辣椒酱。外壳咔嚓响，里面还是嫩滑的豆腐心，鲜香麻辣，一口一个。',
      quote: '划开、灌酱、一口闷，是标准动作。',
      tips: [
        '<b>现炸现吃</b>：刚出锅的壳最脆，打包回家容易回软。',
        '<b>辣酱先少放一点</b>：金家的折耳根辣酱挺有个性，先试味再加。',
        '<b>别走错</b>：老城巷子多，直接导航“金家豆腐圆（中山西路店）”；电话 18166967889。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：金家豆腐圆小吃店（中山西路店）', url: WINGON(154584250) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（豆腐圆：金家豆腐圆）', url: QQ }
      ],
      verifyNote: '地址/营业时间/电话来自大众点评·携程永安旅游公开信息（平台显示为“金家豆腐圆小吃店（中山西路店）”）。',
      searchKeywords: '金家 豆腐圆 炸豆腐圆 三角地 中山西路 新华书店'
    },
    {
      id: '07', no: 7, name: '恋爱豆腐', seal: '腐',
      category: 'stall', cuisine: 'snack', area: 'laocheng', locationStatus: 'area',
      vendor: '老城巷口 / 夜市炭烤小摊', vendorShort: '老城巷口 · 炭烤小摊', vendorNote: '路边摊 · 推车出没',
      foodImg: 'assets/food/07-lianaidoufu.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·贵州恋爱豆腐（同类菜品示意图）',
      areaPhoto: { src: 'assets/areas/laochengqu-2.jpg', title: '老城街巷', desc: '下午到傍晚，学校周边和老城巷口最容易遇到推车小摊。', credit: '百度图片·湄潭老城区街景实拍' },
      sketch: { variant: 'stall', sign: '恋爱豆腐', palette: 'red' },
      address: '老城巷口、新湄水桥夜市及各大夜市摊区',
      addressSub: '无固定门面，多是推车或小摊。抖音与本地攻略确认湄潭街边有恋爱豆腐；傍晚后去香江半岛美食街（原吊桥夜市搬迁地）、方圆荟外广场、盛世名城步行街、茗城外滩或老城新湄水桥夜市，遇到的概率更高。',
      hours: '下午 — 傍晚（看摊位）',
      price: '¥5–10/份（参考）',
      signature: '恋爱豆腐',
      mapQuery: '湄潭县 老城区 恋爱豆腐',
      intro: '恋爱豆腐是贵州街头的炭烤豆腐：小块豆腐在铁网上烤到外皮焦香、内里鼓泡，剖开夹进折耳根、辣椒、酸萝卜、葱花拌成的蘸料，再浇一勺辣油。外焦里嫩，一口下去又烫又辣又香，所以本地人开玩笑说“像恋爱一样，让人上头”。',
      quote: '折耳根是灵魂，怕的人记得提前说。',
      tips: [
        '<b>刚烤好的最香</b>：外皮焦、里面嫩，放凉口感会差一截。',
        '<b>辣度可调</b>：让摊主少放辣椒先试一口，再加。',
        '没有固定摊位：下午在老城巷口、学校附近转转；傍晚后去香江半岛美食街、方圆荟外广场、盛世名城步行街或茗城外滩，看到围着人的烤豆腐小推车就对了。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（老城区小吃）', url: QQ },
        { label: '360 搜索 / 抖音公开线索：湄潭街边恋爱豆腐（2023）及夜市集群', url: 'https://www.so.com/s?q=湄潭+街边美食+恋爱豆腐' }
      ],
      verifyNote: '清单未指定具体摊主；恋爱豆腐多为流动小摊，地址为老城片区参考。菜品图为同类示意图。',
      searchKeywords: '恋爱豆腐 豆腐果 折耳根 推车 小摊 老城'
    },
    {
      id: '08', no: 8, name: '羊肉串', seal: '串',
      category: 'stall', cuisine: 'night', area: 'shengshimingcheng', locationStatus: 'area',
      vendor: '盛世名城楼下 · 烧烤摊', vendorShort: '盛世名城楼下 · 烧烤摊', vendorNote: '路边摊 · 现穿现烤',
      foodImg: 'assets/food/08-yangrouchuan.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·炭烤羊肉串（同类菜品示意图）',
      areaPhoto: { src: 'assets/areas/shengshimingcheng-shops.jpg', title: '盛世名城楼下', desc: '小区临街门面和夜市摊集中，傍晚以后很热闹。', credit: '百度图片·盛世名城楼下临街门面实拍' },
      sketch: { variant: 'stall', sign: '羊肉串', palette: 'gold' },
      address: '天文大道中段盛世名城楼下（求是高中正对面，临街夜市 / 烧烤摊）',
      addressSub: '傍晚起出摊，具体摊位不固定；茗城外滩、香江半岛美食街也有不少烧烤摊。',
      hours: '傍晚 — 深夜（看摊位）',
      price: '¥3–5/串（参考）',
      signature: '羊肉串',
      mapQuery: '湄潭县 盛世名城 楼下 烧烤',
      intro: '冬夜里最有号召力的声音，就是羊肉串在炭火上滋滋冒油。肥瘦相间的羊肉串撒上孜然、辣椒面，外焦里嫩，油脂香混着炭火气，一手一串边走边吃，寒气都散了。',
      quote: '肥瘦相间、刚离火的那两串最好吃。',
      tips: [
        '<b>现串现烤的更好</b>：看肉串是不是现穿、炭火是不是旺。',
        '<b>配个烤苕皮或烤猪蹄</b>：一桌人分着吃，比单吃羊肉串更过瘾。',
        '<b>想坐下来吃</b>：老四烧烤（浙大北路116号大众商贸城F1层，18:00–02:00）、鸿盛烧烤（塔坪路176号，16:30–03:00）都是有店面的选择；清单里的 NO.21 在吊桥 / 老吊桥夜市一带。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（盛世茗城街区：烧烤）', url: QQ },
        { label: '360 搜索：盛世名城地址与楼下餐饮、夜市线索', url: 'https://www.so.com/s?q=湄潭+盛世名城+夜市+小吃' }
      ],
      verifyNote: '清单未指定具体摊主；按“盛世名城楼下烧烤摊”记录，出摊位置与时间以现场为准。菜品图为同类示意图。',
      searchKeywords: '羊肉串 烧烤 盛世名城 夜宵'
    },
    {
      id: '09', no: 9, name: '青菜牛肉', seal: '牛',
      category: 'shop', cuisine: 'main', area: 'binjiang',
      vendor: '御鼎品青菜牛肉（湄潭总店）', vendorShort: '御鼎品青菜牛肉', vendorNote: '原“青菜牛肉（湄潭总店）” · 茶乡广场',
      foodImg: 'assets/food/09-qingcainiurou.jpg', foodNature: '媒体实拍',
      foodCredit: '微美湄潭《遵义：骑行湄潭 乐享美食》实拍（腾讯新闻转载）',
      storefront: null,
      sketch: { variant: 'shop', sign: '御鼎品青菜牛肉', palette: 'green' },
      areaPhoto: { src: 'assets/areas/binjiang-chaxiang.jpg', title: '茶乡广场一带', desc: '湄江南路茶乡广场，近临江楼；吃完可以沿河散步。', credit: '搜狐/百度图片·湄潭茶乡广场实拍' },
      address: '湄江街道湄江南路茶乡广场（近临江楼）',
      addressSub: '就在茶乡广场附近，本地地图/点评上多写作“御鼎品青菜牛肉（湄潭总店）”。',
      hours: '09:00–20:00（平台公开信息）',
      phone: '18685230670',
      price: '¥50–70/人（参考）', priceSub: '按斤点牛肉，配菜和米饭另算，以店内标价为准。',
      signature: '青菜牛肉',
      mapQuery: '湄潭县 御鼎品青菜牛肉 湄潭总店',
      intro: '青菜牛肉是湄潭人请客吃饭的硬菜：新鲜牛肉切片，和本地青菜、自制辣椒酱、豆瓣酱一起分阶段翻炒炖煮。牛肉劲道不柴，青菜吸饱了带辣味的肉汁，咸香微辣，汤汁拌饭能让人连添两碗。',
      quote: '青菜比牛肉还抢手，记得一开始就多点一份青菜。',
      tips: [
        '<b>牛肉现切现炒</b>：上桌先吃肉，青菜煮软了再拌饭。',
        '<b>辣度可沟通</b>：本地口味偏辣，带老人小孩可以问能不能微辣。',
        '<b>备选</b>：老土青菜牛肉（湄潭店），滨江豪苑西南2门旁，08:00–21:00，也是本地攻略常推荐的老店。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：御鼎品青菜牛肉（湄潭总店）', url: WINGON(130159266) },
        { label: '大众点评·携程永安旅游：老土青菜牛肉（湄潭店）', url: WINGON(153952861) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（青菜牛肉寻味推荐）', url: QQ }
      ],
      verifyNote: '平台上的“青菜牛肉（湄潭总店）”多对应御鼎品青菜牛肉（湄潭总店）；地址/营业时间/电话来自大众点评·携程永安旅游公开信息。',
      searchKeywords: '御鼎品 老土 茶乡广场 临江楼 牛肉 青菜牛肉'
    },
    {
      id: '10', no: 10, name: '老婆婆炒洋芋', seal: '芋',
      category: 'shop', cuisine: 'snack', area: 'laocheng',
      vendor: '老婆婆炒洋芋（小南街店）', vendorShort: '老婆婆炒洋芋', vendorNote: '小南街 · 11:00 开门',
      foodImg: 'assets/food/10-laopopochaoyangyu.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·遵义/湄潭炒洋芋（同类菜品示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '老婆婆炒洋芋', palette: 'ink' },
      areaPhoto: { src: 'assets/areas/xiaonanjie-1.jpg', title: '小南街', desc: '老城里的慢节奏小街，老婆婆炒洋芋就在这附近。', credit: '百度图片·小南街街景实拍' },
      address: '中山东路与商业巷交叉口南50米',
      addressSub: '小南街一带；到了中山东路和商业巷交叉口往南走几十米。',
      hours: '11:00–20:00（平台公开信息）',
      hoursSub: '卖完可能提前收，太晚去不一定吃得上。',
      phone: '13708513392',
      price: '¥10–18/份（参考）',
      signature: '炒洋芋 / 蛋包洋芋',
      mapQuery: '湄潭县 老婆婆炒洋芋 小南街店',
      intro: '老婆婆炒洋芋是很多湄潭人的童年味道：洋芋切丁，在铁板上和酸萝卜、折耳根、葱花、辣椒面一起炒得喷香，也可以加糯米饭、用蛋皮包成蛋包洋芋。分量实在，价格亲民，逛小南街的时候来一份，边走边吃最舒服。',
      quote: '小南街逛累了，就来一份加折耳根的炒洋芋。',
      tips: [
        '<b>点单组合</b>：炒洋芋 + 蛋包洋芋各来一份，两个人分着吃刚好。',
        '<b>辣度和折耳根</b>：都能提前跟老板说，第一次吃建议微辣。',
        '<b>别太晚</b>：11:00–20:00，傍晚去比较稳；电话 13708513392。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：老婆婆炒洋芋（小南街店）', url: WINGON(51049078) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（蛋裹辉煌寻味推荐：老婆婆炒洋芋）', url: QQ }
      ],
      verifyNote: '地址/营业时间/电话来自大众点评·携程永安旅游公开信息；菜品图为同类炒洋芋示意图，非本店实拍。',
      searchKeywords: '老婆婆 炒洋芋 小南街 中山东路 商业巷 蛋包洋芋'
    },
    {
      id: '11', no: 11, name: '烤猪蹄', seal: '蹄',
      category: 'stall', cuisine: 'night', area: 'fangyuanhui', locationStatus: 'area',
      vendor: '方圆荟外围 / 烧烤小摊', vendorShort: '方圆荟外围 · 烧烤小摊', vendorNote: '路边摊 · 傍晚出摊',
      foodImg: 'assets/food/11-kaozhuti.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·烤猪蹄（同类菜品示意图）',
      areaPhoto: { src: 'assets/areas/fangyuanhui-night.jpg', title: '方圆荟夜市小摊', desc: '商场外围和广场边，傍晚起聚着一排小吃摊。', credit: '小红书/百度图片·太阳城方圆荟广场夜市实拍' },
      sketch: { variant: 'stall', sign: '烤猪蹄', palette: 'gold' },
      address: '方圆荟·太阳城购物广场外围小摊',
      addressSub: '摊位不固定，围着商场外围和广场边找；茗城外滩的烧烤店也有烤猪蹄。',
      hours: '傍晚 — 夜里（看摊位）',
      price: '¥15–25/只（参考）',
      signature: '烤猪蹄',
      mapQuery: '湄潭县 方圆荟 太阳城 烤猪蹄',
      intro: '烤猪蹄的精髓在于先卤后烤：卤到软糯入味，再上炭火把表皮烤得焦香起泡，刷一层酱料、撒上辣椒面和芝麻。外皮糯叽叽、带点焦脆，里面的筋和肉一撕就脱骨，满满的胶原蛋白，拿在手里啃最过瘾。',
      quote: '先卤后烤的皮，才是糯和脆同时存在。',
      tips: [
        '<b>趁热啃</b>：凉了皮会变韧，拿到手先吃皮。',
        '<b>让老板多烤一下</b>：喜欢焦香口的，可以要求表皮再烤干一点。',
        '<b>想找有店面的</b>：方燕烤猪蹄（工商登记地址：湄江镇林业局楼下，营业时间未核实）；否则傍晚去方圆荟外广场 / 茗城外滩碰碰运气。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（夜宵街区：烧烤）', url: QQ },
        { label: '360 搜索 / 工商公开摘要：湄潭县方燕烤猪蹄店（林业局楼下）', url: 'https://www.so.com/s?q=湄潭县方燕烤猪蹄店+地址' }
      ],
      verifyNote: '清单未指定具体摊位；这里按方圆荟夜市小摊记录，地址与出摊时间以现场为准。菜品图为同类示意图。',
      searchKeywords: '烤猪蹄 猪蹄 方圆荟 太阳城 夜市 烧烤'
    },
    {
      id: '12', no: 12, name: '烤入串', seal: '串',
      category: 'stall', cuisine: 'night', area: 'pending', locationStatus: 'unverified',
      vendor: '待解锁 · 烧烤摊', vendorShort: '待解锁的烧烤摊', vendorNote: '路边摊 · 公开平台未查到同名记录',
      foodImg: 'assets/food/12-kaoruchuan.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·烤肉串（同类菜品示意图）',
      areaPhoto: null,
      sketch: { variant: 'stall', sign: '烤入串', palette: 'red' },
      address: '具体位置待确认',
      addressSub: '公开平台（大众点评 / 地图 / 抖音）都没有查到“烤入串”的同名门店或摊位；可能是无网络足迹的本地小摊，或名字有出入。先把它留在“待解锁”里，向推荐人或本地朋友问清后再去。',
      hours: '待确认',
      price: '¥3–8/串（参考）',
      signature: '烤串',
      mapQuery: '湄潭 烤入串 烧烤',
      intro: '烤入串是夜宵局里最不容易出错的那一类：肉串、蔬菜串在炭火上翻烤，刷酱、撒料、收火，油脂滴在炭上“滋”地一声，香味就上来了。不过这一项在公开平台没有查到同名记录，先不写死地址；等你找到它，再替这份图鉴补上正确坐标。',
      quote: '先点十串试味，好吃再加，是夜宵摊的稳妥节奏。',
      tips: [
        '<b>先对名字</b>：问一下推荐人“烤入串”是不是准确店名，或者有没有招牌照片；也可能只是“烤串”听岔了。',
        '<b>按串点</b>：找到摊之后，第一次先少量点，喜欢哪样再加。',
        '如果它其实是一家有店面的烧烤店，记得在打卡手记里写下正确地址，下次回来就能直接导航。'
      ],
      sources: [
        { label: '公开信息不足：360 搜索 / 地图均无“烤入串”同名记录；先归入“待解锁”', url: 'https://www.so.com/s?q=湄潭+烤入串' }
      ],
      verifyNote: '“烤入串”的确切店名 / 摊位位置未能通过公开平台核实，本卡片不在地图上标注位置，暂归“待解锁摊位”；菜品图为同类烤肉串示意图。',
      searchKeywords: '烤入串 烤串 烧烤 待解锁 待确认'
    },
    {
      id: '13', no: 13, name: '三鲜粉', seal: '鲜',
      category: 'shop', cuisine: 'breakfast', area: 'laocheng', locationStatus: 'area',
      vendor: '吴记三鲜粉（推荐）', vendorShort: '吴记三鲜粉', vendorNote: '本地人气粉馆 · 大众商贸城有分店，主店门牌待核实',
      foodImg: 'assets/food/13-sanxianfen.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·贵州三鲜粉（同类菜品示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '吴记三鲜粉', palette: 'gold' },
      areaPhoto: { src: 'assets/areas/laochengqu-1.jpg', title: '老城早餐铺一带', desc: '小南街、中山东路、浙大南路一带早餐铺密集；吴记三鲜粉在大众商贸城一带也有分店。', credit: '百度图片·湄潭老城区街景实拍' },
      address: '老城区 / 大众商贸城一带（请地图搜索“吴记三鲜粉”）',
      addressSub: '公开网络能确认吴记三鲜粉在湄潭人气较高、大众商贸城有分店，但主店门牌与营业时间未能核实。备选：正奇三鲜粉面馆（新车站进站口，工商登记地址）、陈家三鲜粉。',
      hours: '早餐 — 午市（以门店为准）',
      hoursSub: '三鲜粉多是早市生意，建议中午前过去。',
      price: '¥10–15/碗（参考）',
      signature: '三鲜粉',
      mapQuery: '湄潭 吴记三鲜粉',
      intro: '三鲜粉是湄潭早餐里的“清鲜派”：骨汤打底，米粉烫软，加上肉片、猪肝、木耳、青菜等几样鲜料现煮，汤头清亮但不寡淡。和红油羊肉粉换着吃，一整天都舒坦。本地人常提的是吴记三鲜粉，陈记 / 陈家三鲜粉也有人推荐。',
      quote: '先喝一口清汤，再加一勺店里的糊辣椒。',
      tips: [
        '<b>早餐去</b>：三鲜粉多是早市生意，睡到中午就吃不上了。',
        '<b>加个煎蛋或卤蛋</b>：本地早餐铺常见的搭配，更顶饱。',
        '<b>先搜店名</b>：吴记三鲜粉的门牌与营业时间公开信息不全；出发前地图搜“吴记三鲜粉”看最新位置，或去新车站进站口的正奇三鲜粉面馆。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（老城区：三鲜粉等早餐）', url: QQ },
        { label: '360 搜索 / 抖音公开线索：吴记三鲜粉、陈家三鲜粉、正奇三鲜粉面馆（新车站进站口）', url: 'https://www.so.com/s?q=湄潭吴记三鲜粉+地址' }
      ],
      verifyNote: '清单未指定具体三鲜粉店；吴记三鲜粉的真实性与人气有多条公开线索，但门牌和营业时间未核实，因此只标“片区参考”，出发前请地图搜索。备选正奇三鲜粉面馆地址来自工商公开摘要。菜品图为同类示意图。',
      searchKeywords: '三鲜粉 三鲜 吴记 陈家 正奇 早餐 粉 大众商贸城'
    },
    {
      id: '14', no: 14, name: '锅盔', seal: '盔',
      category: 'shop', cuisine: 'snack', area: 'laocheng', locationStatus: 'verified',
      vendor: '黄记鸡汁锅魁', vendorShort: '黄记鸡汁锅魁', vendorNote: '浙大北路 · 大众商贸城斜对面',
      foodImg: 'assets/food/14-guokui.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·锅盔（同类小吃示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '黄记鸡汁锅魁', palette: 'gold' },
      areaPhoto: { src: 'assets/areas/laochengqu-2.jpg', title: '大众商贸城斜对面', desc: '黄记鸡汁锅魁就在浙大北路大众商贸城斜对面；这一带小吃集中，可以顺路一起扫。', credit: '百度图片·湄潭老城区街景实拍' },
      address: '浙大北路大众商贸城斜对面',
      addressSub: '认准“黄记鸡汁锅魁（锅盔）”；营业到晚上 7 点，别当夜宵去。',
      hours: '07:00–19:00（平台公开信息）',
      hoursSub: '从早餐卖到晚饭前，下午去比较稳。',
      phone: '18786951889',
      price: '¥6–12/个（参考）',
      signature: '鸡汁锅魁',
      mapQuery: '湄潭县 黄记鸡汁锅魁 浙大北路',
      intro: '锅盔是逛街时最香的“顺手小吃”：面团包进鲜肉或鸡汁肉馅，压成薄饼贴在炉壁上烤到两面焦黄。外壳酥脆掉渣，里面咸香有嚼劲，刚出炉烫手的时候最好吃。湄潭本地能查到的是“鸡汁锅魁”这一路，黄记就在大众商贸城斜对面。',
      quote: '刚出炉的那三分钟，是锅盔的黄金时刻。',
      tips: [
        '<b>口味</b>：鸡汁鲜肉是招牌，第一次建议吃原味；喜欢辣可以问老板加一点辣椒面。',
        '<b>趁热</b>：放凉了外壳会变韧，拿到手边走边吃最好。',
        '<b>别拖太晚</b>：07:00–19:00，晚上七点就收档；电话 18786951889。老湄潭人记忆里还有一家 2004 年开到现在的“成都鲜肉锅盔”，现址未核实，遇到算惊喜。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：黄记鸡汁锅魁（营业时间、电话、地址）', url: WINGON(44493581) },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（老城区小吃）', url: QQ },
        { label: '360 搜索 / 澎湃号“夜游记”：成都鲜肉锅盔老店线索（现址未核实）', url: 'https://www.so.com/s?q=逛吃逛吃+湄潭+有滋有味+夜游记' }
      ],
      verifyNote: '黄记鸡汁锅魁的地址 / 营业时间 / 电话来自大众点评·携程永安旅游公开信息（2026.12 查询）；“成都鲜肉锅盔”老店现址未核实，仅作线索。菜品图为同类锅盔示意图。',
      searchKeywords: '锅盔 锅魁 鸡汁锅魁 黄记 小吃 烧饼 大众商贸城 浙大北路'
    },
    {
      id: '15', no: 15, name: '桥头臭豆腐', seal: '臭',
      category: 'stall', cuisine: 'snack', area: 'pending', locationStatus: 'unverified',
      vendor: '待解锁 · 桥头臭豆腐摊', vendorShort: '桥头臭豆腐摊', vendorNote: '路边摊 · 哪座桥头待确认',
      foodImg: 'assets/food/15-qiaotouchoudoufu.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·臭豆腐（同类小吃示意图）',
      areaPhoto: null,
      sketch: { variant: 'stall', sign: '桥头臭豆腐', palette: 'ink' },
      address: '桥头摊点（待确认：茶叶桥头 / 象山大桥桥头 / 其他桥头）',
      addressSub: '公开平台没有稳定摊位信息。2020 年抖音线索里出现过“茶叶桥头十块一份的臭豆腐”，象山大桥桥头也有摊群，但都不能确认就是清单里的这家。先留在“待解锁”，到现场问问本地人。',
      hours: '傍晚 — 深夜（待确认）',
      price: '¥8–15/份（参考）', priceSub: '2020 年抖音线索为 10 元/份，仅作参考。',
      signature: '臭豆腐',
      mapQuery: '湄潭 桥头臭豆腐',
      intro: '臭豆腐的快乐很直接：豆腐块下油锅炸到外壳起泡、颜色变深，捞起来浇一勺红油、蒜水、折耳根和酸萝卜，外脆里嫩，闻着臭吃着香。不过“桥头”具体是哪座桥、这家摊现在还在不在桥头，公开平台都查不到准信，先把它留在待解锁清单里。',
      quote: '炸得越鼓，吸汁越多。',
      tips: [
        '<b>先问清哪座桥</b>：湄潭有湄潭吊桥、象山大桥等好几处“桥头”，公开线索里出现过“茶叶桥头”和象山大桥桥头摊群，问一下推荐人最稳。',
        '<b>现炸现吃</b>：外壳脆的时候最好吃，打包容易闷软；酸萝卜和折耳根解腻，怕折耳根就提前说。',
        '如果你是本地人知道它现在的位置，欢迎在打卡手记里记下来，下次回来就能直接导航。'
      ],
      sources: [
        { label: '抖音公开线索：《茶叶桥头十块一份的臭豆腐》（2020）', url: 'https://www.douyin.com/video/6818483610887179524' },
        { label: '360 搜索 / 抖音公开线索：桥头摊群与“桥头臭豆腐”，无稳定地址', url: 'https://www.so.com/s?q=湄潭+桥头臭豆腐' }
      ],
      verifyNote: '“桥头臭豆腐”是清单中的民间叫法，没有查到工商或地图上的稳定摊位地址；本卡片不在地图上标注位置，暂归“待解锁摊位”。菜品图为同类示意图。',
      searchKeywords: '臭豆腐 桥头 茶叶桥 象山大桥 待解锁 待确认'
    },
    {
      id: '16', no: 16, name: '伦祥桐梓锅贴饺', seal: '饺',
      category: 'shop', cuisine: 'snack', area: 'laocheng', locationStatus: 'verified',
      vendor: '伦祥桐梓锅贴饺（规划局店）', vendorShort: '伦祥桐梓锅贴饺', vendorNote: '规划巷26号 · 茶乡北路巷内，清单原写作“伦翔”',
      foodImg: 'assets/food/16-lunxiangguotiejiao.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·锅贴饺（同类菜品示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '伦祥桐梓锅贴饺', palette: 'gold' },
      areaPhoto: null,
      address: '湄江镇规划巷26号（茶乡北路巷内，规划局附近）',
      addressSub: '老店 / 主店为规划局店；另有新世纪店：中山西路新世纪建材市场门口15号门面。注意：点评上思南县的“湄潭伦祥锅贴”不在湄潭县城，别导错航。',
      hours: '夜宵时段为主（公开时间待核实）',
      hoursSub: '店名含“夜宵店”，推测偏晚间营业；出发前先看地图营业状态或电话确认。',
      price: '¥28/人（平台参考）',
      signature: '桐梓锅贴饺',
      mapQuery: '湄潭县 伦祥桐梓锅贴饺 规划局店 规划巷26号',
      intro: '桐梓锅贴饺是黔北有名的小吃，和普通煎饺不同：个头小小，一排排码进平底锅，煎到底部结成金黄脆壳，再淋上面水焖熟。出锅时连成一片，底脆、皮薄、肉馅带汁，蘸一点醋和辣椒面，越吃越香。',
      quote: '吃锅贴饺，要的就是那一口脆底。',
      tips: [
        '<b>现煎才好吃</b>：等一锅现煎的，底部脆壳最完整。',
        '<b>蘸料</b>：醋 + 糊辣椒面是本地吃法，也可以只蘸醋吃原味。',
        '<b>两家店按行程选</b>：规划局店（规划巷26号，茶乡北路巷内，老店/主店）或新世纪店（中山西路新世纪建材市场门口15号门面）。平台参考人均 ¥28。'
      ],
      sources: [
        { label: '大众点评：伦祥桐梓锅贴饺（规划局店）', url: 'https://m.dianping.com/shop/90486517' },
        { label: '360 搜索 / 工商公开摘要：湄潭县伦祥桐梓锅贴饺夜宵店（茶乡北路巷内，2008 年成立）；新世纪店地址', url: 'https://www.so.com/s?q=湄潭+伦祥桐梓锅贴饺' }
      ],
      verifyNote: '清单中的“伦翔”多写作“伦祥”。地址、参考人均来自大众点评与 360 地图 / 工商公开信息；“湄潭伦祥锅贴”点评页（56986350）实际在铜仁思南县，不是湄潭县城店，已排除。具体营业时段未核实。',
      searchKeywords: '伦祥 伦翔 桐梓 锅贴饺 锅贴 饺子 规划局 新世纪'
    },
    {
      id: '17', no: 17, name: '黔豆园豆米火锅', seal: '豆',
      category: 'shop', cuisine: 'main', area: 'lvzhou',
      vendor: '黔豆园贵阳特色豆米火锅·野菜馆（绿洲商贸城店）', vendorShort: '黔豆园豆米火锅', vendorNote: '绿洲商贸城 · 野菜馆',
      foodImg: 'assets/food/17-qiandouyuan.jpg', foodNature: '探店实拍参考',
      foodCredit: '百度图片·黔豆园豆米火锅探店（实拍参考）',
      storefront: null,
      sketch: { variant: 'shop', sign: '黔豆园豆米火锅', palette: 'green' },
      areaPhoto: null,
      address: '幸福大道绿洲商贸城1栋106-108号',
      addressSub: '在绿洲商贸城1栋，沿幸福大道，认准“黔豆园贵阳特色豆米火锅·野菜馆”。',
      hours: '08:30–22:00（平台公开信息）',
      price: '¥35–55/人（参考）',
      signature: '豆米火锅 · 野菜',
      mapQuery: '湄潭县 黔豆园贵阳特色豆米火锅 绿洲商贸城',
      intro: '豆米火锅是贵州冬日的暖胃担当：芸豆/四季豆熬到起沙，汤底浓稠带豆香，再配糟辣椒、软哨或腊肉提味。涮上各种野菜、豆腐和土豆，最后一定要舀一勺豆米汤泡饭——那才是精华。',
      quote: '豆米汤泡饭，是这顿火锅的隐藏主食。',
      tips: [
        '<b>先喝汤</b>：开锅先舀一碗豆米汤，暖胃又鲜。',
        '<b>野菜少量多次拿</b>：绿叶菜涮几秒就熟，拿多了容易浪费。',
        '<b>预留肚子给泡饭</b>：豆米汤泡米饭 + 一点糟辣椒，是本地人的收尾方式。'
      ],
      sources: [
        { label: '大众点评·携程永安旅游：黔豆园贵阳特色豆米火锅·野菜馆（绿洲商贸城店）', url: WINGON(153962961) }
      ],
      verifyNote: '地址/营业时间来自大众点评·携程永安旅游公开信息；暂未找到可靠电话，地图搜索店名即可。菜品图为探店实拍参考。',
      searchKeywords: '黔豆园 豆米火锅 野菜 绿洲商贸城 幸福大道 火锅'
    },
    {
      id: '18', no: 18, name: '巧婆婆地摊火锅', seal: '锅',
      category: 'shop', cuisine: 'main', area: 'pending', locationStatus: 'unverified',
      vendor: '待解锁 · 巧婆婆地摊火锅', vendorShort: '巧婆婆地摊火锅', vendorNote: '地摊火锅 · 公开平台未查到记录',
      foodImg: 'assets/food/18-qiaopopohuoguo.jpg', foodNature: '同类场景示意图',
      foodCredit: '百度图片·贵州地摊火锅（同类场景示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '巧婆婆地摊火锅', palette: 'red' },
      areaPhoto: null,
      address: '具体门店待核实',
      addressSub: '公开平台（大众点评 / 地图 / 抖音 / 工商）暂未查到“巧婆婆地摊火锅”的可靠记录；可能是无网络足迹的本地小摊，或名字有出入。先留在“待解锁”，向推荐人或本地朋友确认后再补地址。湄潭有记录的其它地摊火锅包括城边边、平头、拐子巷等，可作备选。',
      hours: '待确认（地摊火锅多在傍晚 — 夜宵）',
      price: '¥30–50/人（参考）',
      signature: '地摊火锅',
      mapQuery: '湄潭 巧婆婆地摊火锅',
      intro: '地摊火锅吃的就是那股松弛的烟火气：矮桌、小板凳、一口现炒的锅底，猪肉、猪油渣、辣椒、豆豉在锅里爆香，再涮蔬菜、豆腐、洋芋，蔬菜常常管够。人均不贵，冬天围着热气吃出一头薄汗，特别痛快。不过“巧婆婆”这个名字在公开平台没有查到，先不写死位置。',
      quote: '锅底现炒、蔬菜管够，是地摊火锅的两大快乐。',
      tips: [
        '<b>先对名字和位置</b>：公开平台查不到“巧婆婆地摊火锅”，先问推荐人准确店名 / 大概在哪条街，或者搜一下“城边边地摊火锅”“平头地摊火锅”“拐子巷地摊火锅”。',
        '<b>锅底现炒要等</b>：现炒锅底一般要等几分钟，可以先拿蔬菜。',
        '<b>问清蔬菜是否自助</b>：不同店规则不一样，拿之前问一句。'
      ],
      sources: [
        { label: '360 搜索 / 360 地图：暂未查到“巧婆婆地摊火锅”在湄潭的记录', url: 'https://www.so.com/s?q=湄潭+巧婆婆地摊火锅' },
        { label: '公开线索：湄潭有记录的其他地摊火锅（城边边、平头、拐子巷）', url: 'https://www.11467.com/qiye/120743631.htm' }
      ],
      verifyNote: '“巧婆婆地摊火锅”的具体门店地址未能通过公开平台核实，本卡片不在地图上标注位置，暂归“待解锁摊位”；菜品图为同类地摊火锅场景示意图。',
      searchKeywords: '巧婆婆 地摊火锅 火锅 待解锁 待核实 城边边 拐子巷'
    },
    {
      id: '19', no: 19, name: '方圆荟小摊烤米皮', seal: '皮',
      category: 'stall', cuisine: 'snack', area: 'fangyuanhui', locationStatus: 'area',
      vendor: '方圆荟外围 · 烤米皮小摊', vendorShort: '方圆荟 · 烤米皮小摊', vendorNote: '路边摊 · 外广场夜市出摊',
      foodImg: 'assets/food/19-fangyuanhui-kaomipi.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·烤米皮（同类小吃示意图）',
      areaPhoto: { src: 'assets/areas/fangyuanhui-night.jpg', title: '方圆荟广场夜市', desc: '傍晚后商场外围的小摊陆续出齐，烤米皮、臭豆腐都在这片。', credit: '小红书/百度图片·太阳城方圆荟广场夜市实拍' },
      sketch: { variant: 'stall', sign: '烤米皮', palette: 'red' },
      address: '方圆荟·太阳城购物广场外广场夜市（湄江街道丝栗路）',
      addressSub: '没有固定摊位号，傍晚后围着商场外广场和周边找；摊位会调整，具体哪家有烤米皮以现场为准。',
      hours: '傍晚 — 夜里（看摊位）',
      price: '¥8–15/份（参考）',
      signature: '烤米皮',
      mapQuery: '湄潭县 方圆荟太阳城 丝栗路 烤米皮',
      intro: '烤米皮是贵州夜市里的铁板主角：整张米皮铺在铁板上，打上鸡蛋、撒肉末、酸萝卜、折耳根、葱花和辣椒，煎到边缘焦脆，再卷起来切段。米皮软糯带焦香，馅料酸辣开胃，一份下去很顶。',
      quote: '铁板上煎到边边焦脆，再卷起来切。',
      tips: [
        '<b>加蛋加肉</b>：基础版是素的，加蛋加肉末更香也更顶饱。',
        '<b>折耳根 / 香菜</b>：默认常常会放，不吃的要提前说。',
        '小摊位置会变，傍晚去方圆荟外围转一圈，认准铁板冒热气的那家。'
      ],
      sources: [
        { label: '360 搜索 / 抖音公开线索：方圆荟·太阳城购物广场（湄江街道丝栗路）及外广场夜市摊位；烤米皮为清单指定小摊，具体摊主未核实', url: 'https://www.so.com/s?q=方圆荟+太阳城+湄潭+地址' },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（夜宵 / 小吃街区）', url: QQ }
      ],
      verifyNote: '清单只写“方圆荟小摊”，没有具体摊主 / 摊位号；商场地址（丝栗路）已核实，但烤米皮小摊本身未查到固定摊位，摊位以现场为准。菜品图为同类示意图。',
      searchKeywords: '烤米皮 米皮 方圆荟 太阳城 小摊 夜市 丝栗路'
    },
    {
      id: '20', no: 20, name: '方圆荟小摊绍兴臭豆腐', seal: '臭',
      category: 'stall', cuisine: 'snack', area: 'fangyuanhui', locationStatus: 'area',
      vendor: '方圆荟外围 · 绍兴臭豆腐小摊', vendorShort: '方圆荟 · 绍兴臭豆腐', vendorNote: '路边摊 · 外广场夜市出摊',
      foodImg: 'assets/food/20-fangyuanhui-choudoufu.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·绍兴臭豆腐（同类小吃示意图）',
      areaPhoto: { src: 'assets/areas/fangyuanhui-night.jpg', title: '方圆荟广场夜市', desc: '和烤米皮挨着的小摊群，傍晚后烟火气很足。', credit: '小红书/百度图片·太阳城方圆荟广场夜市实拍' },
      sketch: { variant: 'stall', sign: '绍兴臭豆腐', palette: 'ink' },
      address: '方圆荟·太阳城购物广场外广场夜市（湄江街道丝栗路）',
      addressSub: '和烤米皮同一片外广场夜市，摊位不固定；公开线索里只见到臭豆腐类摊位，具体是否固定出摊以现场为准，认准“绍兴臭豆腐”的招牌。',
      hours: '傍晚 — 夜里（看摊位）',
      price: '¥8–15/份（参考）',
      signature: '绍兴臭豆腐',
      mapQuery: '湄潭县 方圆荟太阳城 丝栗路 绍兴臭豆腐',
      intro: '绍兴臭豆腐和长沙黑色臭豆腐不一样：豆腐块颜色金黄，外壳炸得蓬松酥脆，里面软嫩，浇上甜面酱或辣椒酱，再配一点酸萝卜和香菜。闻着有发酵的香，吃起来外酥里嫩，越嚼越有味。',
      quote: '金黄豆块 + 一勺辣酱，是它的正确打开方式。',
      tips: [
        '<b>甜酱还是辣酱</b>：可以先让老板各放一点在边上，自己试。',
        '<b>趁热戳开</b>：让酱汁灌进去再吃，更入味。',
        '小摊不固定，和烤米皮一起在方圆荟外围找；闻到味道就差不多了。'
      ],
      sources: [
        { label: '360 搜索 / 抖音公开线索：方圆荟·太阳城购物广场（湄江街道丝栗路）及外广场夜市摊位；绍兴臭豆腐为清单指定小摊，具体摊主未核实', url: 'https://www.so.com/s?q=湄潭+方圆荟+烤米皮+臭豆腐' },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（夜宵 / 小吃街区）', url: QQ }
      ],
      verifyNote: '清单只写“方圆荟小摊”，没有具体摊主 / 摊位号；商场地址（丝栗路）已核实，但绍兴臭豆腐小摊本身未查到固定摊位，摊位以现场为准。菜品图为同类示意图。',
      searchKeywords: '绍兴臭豆腐 臭豆腐 方圆荟 太阳城 小摊 夜市 丝栗路'
    },
    {
      id: '21', no: 21, name: '吊桥老杨烧烤', seal: '烤',
      category: 'stall', cuisine: 'night', area: 'diaoqiao', locationStatus: 'unverified',
      vendor: '吊桥老杨烧烤（待现场确认）', vendorShort: '吊桥老杨烧烤', vendorNote: '路边摊 / 夜宵摊 · 老吊桥夜市一带',
      foodImg: 'assets/food/21-diaoqiao-laoyang.jpg', foodNature: '实拍参考',
      foodCredit: '百度图片·湄潭烧烤（实拍参考）',
      areaPhoto: { src: 'assets/areas/diaoqiao-1.jpg', title: '湄潭吊桥 / 滨江时代城一带', desc: '湄潭吊桥在环西路一带，连接滨江时代城；老吊桥夜市就在附近，2023 年有搬迁至香江半岛的说法。', credit: '百度图片·湄潭吊桥（网络图片，仅作街区示意）' },
      sketch: { variant: 'stall', sign: '老杨烧烤', palette: 'red' },
      address: '老吊桥夜市一带（环西路 / 滨江时代城，具体摊位待现场确认）',
      addressSub: '公开平台查不到“吊桥老杨烧烤”的店名。老吊桥夜市在环西路、滨江时代城一带，2023 年有搬迁至香江半岛的说法，也有老店搬去了茗城外滩；另有一家老字号“杨老四烧烤”在可桢路滨江时代城一期68号门面，可以现场核对是不是同一家。',
      hours: '傍晚 — 深夜（看摊位）',
      price: '¥30–60/人（参考）',
      signature: '烤肉串 / 烤苕皮 / 烤猪蹄',
      mapQuery: '湄潭县 滨江时代城 老吊桥夜市 烧烤',
      intro: '老吊桥夜市的烧烤，是很多湄潭人冬天的夜宵记忆：炭火一架，肉串、烤苕皮、烤猪蹄、烤茄子、韭菜轮番上阵。刷酱、撒辣椒面、孜然，火候到了端上来，配一瓶冰啤酒或唯怡豆奶，和饭搭子坐在河边吹着风慢慢吃，就是湄潭冬夜最舒服的样子。',
      quote: '夜宵局别急着点满，先来一轮，边吃边加。',
      tips: [
        '<b>先确认是哪家</b>：公开平台查不到“吊桥老杨烧烤”的店名。可以先到老吊桥夜市一带（环西路 / 滨江时代城）找，或核对可桢路滨江时代城一期68号门面的“杨老四烧烤”是不是同一家。',
        '<b>点单组合</b>：烤肉串 + 烤苕皮 + 烤猪蹄，再配个素菜解腻；贵州烧烤默认偏辣，不能吃辣要提前讲“微辣 / 不要辣椒”。',
        '<b>别只守一个地方</b>：老吊桥夜市 2023 年有搬迁至香江半岛（湄潭网红美食城夜市）的说法，茗城外滩也有从老吊桥搬过去的老店；下雨或太冷可能不出摊。'
      ],
      sources: [
        { label: '360 搜索 / 抖音公开线索：湄潭吊桥（1988 年建，环西路—滨江时代城）、老吊桥夜市搬迁至香江半岛（2023）', url: 'https://www.so.com/s?q=湄潭+吊桥+夜市+烧烤' },
        { label: '360 搜索：“杨老四烧烤”在滨江时代城一期68号门面（待核对是否同一家）', url: 'https://www.so.com/s?q=湄潭+杨老四烧烤' },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（茗城外滩、香江半岛夜宵街区）', url: QQ }
      ],
      verifyNote: '“吊桥老杨烧烤”的店名在公开平台没有任何记录，可能对应老吊桥夜市里的摊位，或与“杨老四烧烤”有关（未证实）。本卡片按清单线索放在吊桥 / 老吊桥夜市街区，出摊位置与店名以现场为准。菜品图为湄潭烧烤实拍参考。',
      searchKeywords: '吊桥 老吊桥 老杨 老杨烧烤 杨老四 烧烤 夜宵 滨江时代城 香江半岛'
    },
    {
      id: '22', no: 22, name: '冯家院子瓦罐鸭爪爪', seal: '爪',
      category: 'shop', cuisine: 'main', area: 'fengjiayuan', locationStatus: 'verified',
      vendor: '瓦罐鸭脚板（冯家院子店）', vendorShort: '瓦罐鸭脚板（冯家院子店）', vendorNote: '塔坪路冯家院子A栋 · 清单里叫“瓦罐鸭爪爪”',
      foodImg: 'assets/food/22-fengjiayuanzi-yajiaoban.jpg', foodNature: '同类菜品示意图',
      foodCredit: '百度图片·瓦罐鸭爪爪（同类菜品示意图）',
      storefront: { src: 'assets/shops/waguan-store.jpg', title: '瓦罐鸭脚板（冯家院子店）', desc: '黄色招牌很显眼，就在塔坪路冯家院子 A 栋临街；电话 18585282828（百度地图公开信息）。', credit: '百度地图·瓦罐鸭脚板（冯家院子店）门头实拍' },
      areaPhoto: { src: 'assets/areas/fengjiayuanzi.jpg', title: '塔坪路冯家院子', desc: '靠近象山大桥、花园街、湄江步道；这一带以正餐、汤锅、土菜馆为主。', credit: '百度图片·冯家院子临街商铺实拍' },
      sketch: { variant: 'shop', sign: '瓦罐鸭脚板', palette: 'gold' },
      address: '湄江街道塔坪路冯家院子A栋',
      addressSub: '百度地图可搜“瓦罐鸭脚板（冯家院子店）”，到了冯家院子认准黄色招牌；附近还有一家“冯家院子河边店”是不同门店，别走错。',
      hours: '10:00–22:00（平台公开信息）',
      hoursSub: '饭点人多，建议错峰或先打电话。',
      phone: '18585282828',
      price: '¥35–60/人（参考）',
      signature: '瓦罐鸭脚板',
      mapQuery: '湄潭县 瓦罐鸭脚板 冯家院子店',
      intro: '冯家院子的瓦罐鸭脚板，是本地人聚餐爱点的一锅：鸭脚板（鸭掌）在瓦罐里慢慢煨到软糯脱骨，胶质都炖进汤里，香辣入味，越啃越上头。锅里通常还会配土豆、豆芽、魔芋等配菜，吸饱汤汁后比肉还抢手。',
      quote: '先啃鸭脚板，再用汤汁拌饭，顺序别反。',
      tips: [
        '<b>鸭脚板要趁热啃</b>：凉了胶质会黏嘴，先吃锅里的。',
        '<b>配菜后下</b>：土豆、豆芽这些等汤滚了再煮，更入味。',
        '<b>认招牌</b>：门店招牌写的是“瓦罐鸭脚板（冯家院子店）”，在塔坪路冯家院子 A 栋；电话 18585282828（来自百度地图，出发前可先确认）。附近“鑫瑄 / 河边店”是另一家门店，别走错。'
      ],
      sources: [
        { label: '大众点评：瓦罐鸭脚板（冯家院子店）（营业时间 10:00–22:00、参考人均等）', url: 'https://m.dianping.com/shop/69606174' },
        { label: '百度地图：瓦罐鸭脚板（冯家院子店）门头实拍与电话', url: BAIDU_MAP },
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（冯家院子街区推荐“瓦罐鸭脚板”）', url: QQ }
      ],
      verifyNote: '清单写“瓦罐鸭爪爪”，实际招牌与平台多写作“瓦罐鸭脚板（冯家院子店）”，地址为湄江街道塔坪路冯家院子 A 栋（完整单元号公开页被截断）。门头实拍、营业时间与电话来自百度地图 / 大众点评公开信息；菜品图为同类示意图。',
      searchKeywords: '瓦罐 鸭脚板 鸭爪爪 鸭掌 冯家院子 河滨大道'
    },
    {
      id: '23', no: 23, name: '盛世名城楼下琪琪辣卤', seal: '卤',
      category: 'stall', cuisine: 'night', area: 'shengshimingcheng', locationStatus: 'area',
      vendor: '盛世名城楼下 · 琪琪辣卤', vendorShort: '琪琪辣卤', vendorNote: '路边摊 · 流动大锅卤，以当日出摊为准',
      foodImg: 'assets/food/23-qiqilalu.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·贵州辣卤（同类菜品示意图）',
      areaPhoto: { src: 'assets/areas/shengshimingcheng-shops.jpg', title: '盛世名城楼下', desc: '天文大道中段（求是高中正对面），临街门面和楼下步行街，傍晚后有辣卤、烧烤等小摊。', credit: '百度图片·盛世名城楼下临街门面实拍' },
      sketch: { variant: 'stall', sign: '琪琪辣卤', palette: 'red' },
      address: '天文大道中段盛世名城楼下（清单线索；流动摊以当日出摊为准）',
      addressSub: '你在清单里写的是盛世名城楼下（求是高中正对面、教育局旁）。公开线索显示琪琪辣卤是流动大锅卤：2024 年曾周一至周五在九龙桥出摊、周末在天鸿家园门口 / 门店，另有门店。出摊位置常变，出发前先看她抖音当日“今日位置”。',
      hours: '看当日出摊（多在傍晚 — 夜里）',
      price: '¥15–35/人（参考）',
      signature: '大锅辣卤',
      mapQuery: '湄潭县 盛世名城 楼下 琪琪辣卤',
      intro: '辣卤是贵州夜宵里的“重口快乐”：一大锅老卤汤里煮着洋芋、藕片、海带、豆皮、鹌鹑蛋、鸭爪、丸子……点好之后捞出来剪开，浇一勺红油辣卤，再拌折耳根、香菜和葱花。麻辣鲜香，越吃越辣，越辣越停不下来。琪琪辣卤在本地抖音上常被叫“大锅卤”，是流动出摊的。',
      quote: '洋芋和藕片必点，豆皮吸汁最厉害。',
      tips: [
        '<b>先看今日位置</b>：琪琪辣卤是流动摊，2024 年排期是周一到周五九龙桥、周末天鸿家园门口 / 店里；2025 年是否照旧未知，出发前先刷一下她的抖音或问本地朋友。',
        '<b>怎么点</b>：素菜按份拿，荤菜按个 / 按斤，第一次可以先少拿几样试辣度；贵州辣卤的辣是后劲型，配一瓶豆奶或冰粉更稳。',
        '<b>清单线索</b>：你写的是“盛世名城楼下”，到了天文大道中段（求是高中正对面）可以留意楼下摊点，但别把它当成固定门店。'
      ],
      sources: [
        { label: '抖音公开线索：琪琪辣卤 2024-05-07 出摊排期（周一至周五九龙桥、周末天鸿家园门口 / 店里）', url: 'https://www.douyin.com/video/7366119467165699338' },
        { label: '抖音公开线索：琪琪辣卤 2025-09 出摊视频（#琪琪辣卤 #湄潭大锅卤）', url: 'https://www.douyin.com/video/7546133012469108007' },
        { label: '360 搜索：盛世名城地址（天文大道中段，求是高中正对面）与楼下街边摊线索', url: 'https://www.so.com/s?q=湄潭+盛世名城+地址' }
      ],
      verifyNote: '“琪琪辣卤”是真实存在的湄潭流动大锅卤摊，但“盛世名城楼下”这一固定位置未获公开证据支持；卡片按清单线索归档在盛世名城，并在地址里写明 2024 年公开排期。出摊位置与时间以她当日发布为准。菜品图为同类示意图。',
      searchKeywords: '辣卤 琪琪 琪琪辣卤 大锅卤 盛世名城 楼下 夜宵 九龙桥 天鸿家园'
    },
    {
      id: '24', no: 24, name: '蒙家肠旺面', seal: '旺',
      category: 'shop', cuisine: 'breakfast', area: 'fengjiayuan', locationStatus: 'verified',
      vendor: '蒙家肠旺粉面馆（塔坪店）', vendorShort: '蒙家肠旺面（塔坪店）', vendorNote: '塔坪路161号 · 象山大桥漫香亭花坊旁',
      foodImg: 'assets/food/24-mengjiachangwangmian.jpg', foodNature: '同类示意图',
      foodCredit: '百度图片·肠旺面（同类菜品示意图）',
      storefront: null,
      sketch: { variant: 'shop', sign: '蒙家肠旺面', palette: 'red' },
      areaPhoto: { src: 'assets/areas/fengjiayuanzi.jpg', title: '塔坪路 / 冯家院子一带', desc: '蒙家肠旺粉面馆（塔坪店）在塔坪路161号，象山大桥漫香亭花坊旁；另一家麒龙店在天文路麒龙巷6号。', credit: '百度图片·冯家院子临街商铺实拍' },
      address: '塔坪路161号（象山大桥漫香亭花坊旁）',
      addressSub: '这是蒙家肠旺粉面馆（塔坪店）。另有一家麒龙店：天文路麒龙巷6号（麒龙新城2组团进出口）；两家都叫蒙家肠旺面，按行程顺路选。',
      hours: '早餐时段为主（公开时间待核实）',
      hoursSub: '肠旺面多做早餐，建议上午去；出发前先看地图营业状态。',
      price: '¥12–18/碗（参考）', priceSub: '2023 年抖音团购曾见 9.9 元 / 碗 + 鸡蛋的促销，仅作参考，以店内现价为准。',
      signature: '肠旺面',
      mapQuery: '湄潭县 蒙家肠旺粉面馆 塔坪路161号',
      intro: '肠旺面是贵州粉面里的“重口味早餐”：筋道的鸡蛋面打底，铺上处理干净的大肠、嫩滑的猪血旺和脆哨，浇一勺红油汤，撒葱花。血旺嫩、大肠糯、面条脆，红而不辣、油而不腻，一碗下肚整个人都醒了。',
      quote: '肠旺面要加脆哨，口感才完整。',
      tips: [
        '<b>赶早</b>：肠旺面多作早餐，血旺和大肠卖完就收档。',
        '<b>加脆哨</b>：脆哨是肠旺面的灵魂配料之一，第一次吃建议加。',
        '<b>两家店按行程选</b>：塔坪店（塔坪路161号，象山大桥漫香亭花坊旁）或麒龙店（天文路麒龙巷6号，麒龙新城2组团进出口）。附近冯家院子一带早餐选择也多。'
      ],
      sources: [
        { label: '微美湄潭《遵义：骑行湄潭 乐享美食》（香江半岛—冯家院子—太阳城街区：蒙家肠旺面）', url: QQ },
        { label: '360 搜索 / 360 地图：蒙家肠旺粉面馆（塔坪店，塔坪路161号）与蒙家肠旺面（麒龙店，天文路麒龙巷6号）', url: 'https://www.so.com/s?q=湄潭+蒙家肠旺面' },
        { label: '湄潭在线商家信息：蒙家肠旺面麒龙新城店（麒龙新城2组团进出口）', url: 'http://www.mtzx.ccoo.cn/post/shenghuo/3411971x.html' }
      ],
      verifyNote: '蒙家肠旺面在湄潭有两家同名店：塔坪店（塔坪路161号，象山大桥漫香亭花坊旁）与麒龙店（天文路麒龙巷6号，麒龙新城2组团进出口），地址来自 360 地图 / 工商公开信息。公开平台未查到确切营业时间与电话；菜品图为同类肠旺面示意图。',
      searchKeywords: '蒙家 肠旺面 肠旺粉 早餐 冯家院子 香江半岛 塔坪路 麒龙'
    }
  ];

  const routes = [
    { id: 'noodles', title: '早起嗦粉线', sub: '三碗粉面接力，从清晨吃到早午饭', items: ['02', '13', '24'] },
    { id: 'oldtown', title: '老城小吃扫街线', sub: '从小南街吃到中山西路，下午茶全包', items: ['06', '07', '10', '03'] },
    { id: 'hotpot', title: '围炉正餐线', sub: '牛肉、豆米、地摊、瓦罐，四顿热乎的', items: ['09', '17', '18', '22'] },
    { id: 'night', title: '冬夜续摊线', sub: '从一碗蹄花饭开始，一路吃到桥头', items: ['04', '21', '23', '19'] }
  ];

  return {
    meta: {
      title: '回湄潭吃什么 · 寒假廿四味打卡图鉴',
      updated: '2026-12-25',
      disclaimer: '信息整理自公开平台，营业与出摊以现场为准。部分图片为同类菜品/街区示意图，已在图注标明；个人打卡使用，版权归原作者。'
    },
    cuisines,
    milestones,
    areas,
    items,
    routes
  };
})();
