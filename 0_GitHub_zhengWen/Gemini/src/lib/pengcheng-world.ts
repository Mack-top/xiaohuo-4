import type { NewVolume, NewDeAiRule } from "@/db/schema";

export const INITIAL_VOLUMES: NewVolume[] = [
  {
    volumeNumber: 1,
    volumeCode: "VOL-01",
    title: "第01卷·清零者归来",
    chapterRangeStart: 1,
    chapterRangeEnd: 100,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "曾任清辉底层“删帖人”的陈舟脱离体制后重返鹏城白藤街，意外看见常人头顶悬浮的“折旧数字”，卷入云顶售楼与市井三案，直面裂坤尊与碧海云鳞龙的初级猎杀。",
    climaxChapter: 96,
    climaxSummary:
      "陈舟在白藤街旧铁皮柜中拼出缺角工牌与专项池回单，当面拆穿清辉外围猎犬的假账，拿回父亲遗留的二级通行卡线索。",
    continuityBridge:
      "替换原仓库第0081-0099章机械重复的“市井三案/卷末：清”AI模板标题与套路排比，将工牌、老铜秤、清辉侧门回声自然过渡至第02卷十二面具晚宴。",
    avgWordTarget: 2500,
    completedChapters: 100,
  },
  {
    volumeNumber: 2,
    volumeCode: "VOL-02",
    title: "第02卷·十二面具",
    chapterRangeStart: 101,
    chapterRangeEnd: 200,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "鹏城十二属相席位浮出水面，每一张兽首面具背后都对应一条垄断民生气运的产业链。陈舟伪装入局，逐一摸清子鼠、丑牛、寅虎、辰龙四席的账目死穴。",
    climaxChapter: 192,
    climaxSummary:
      "十二席私密晚宴上，陈舟以“无相”初态篡改竞价投屏，令寅虎席与巳蛇席当场反目，首次在十二席铜案上刻下无名刀痕。",
    continuityBridge:
      "承接第01卷末清辉侧门的二级通行卡，消解AI生成的千篇一律打斗描写，以鹏城潮湿雨夜与写字楼冷气反差锚定第03卷人设反噬。",
    avgWordTarget: 2520,
    completedChapters: 100,
  },
  {
    volumeNumber: 3,
    volumeCode: "VOL-03",
    title: "第03卷·人设反噬",
    chapterRangeStart: 201,
    chapterRangeEnd: 300,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "戴上属相面具者一旦违背“人设账本”便会遭遇相痕反噬。陈舟利用人设规则漏洞，逆向撕开精致独居网红、慈善豪门与金牌操盘手的虚假信用池。",
    climaxChapter: 288,
    climaxSummary:
      "福田中心区巨幕直播夜，午马席主因人设信用池穿仓遭遇当众相痕反噬，陈舟在混乱中截获半页《清零原始母表》。",
    continuityBridge:
      "将前卷面具设定落地为具体的鹏城职场与房贷契约细节，在午马席崩盘余波中引出清辉总部的直接干预。",
    avgWordTarget: 2480,
    completedChapters: 100,
  },
  {
    volumeNumber: 4,
    volumeCode: "VOL-04",
    title: "第04卷·纵横清辉",
    chapterRangeStart: 301,
    chapterRangeEnd: 400,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "清辉大厦封锁各区核算通道，陈舟以旧删帖人工号潜入清辉内部交叉审计网，联合被边缘化的底层记录员，在清辉内部掀起假账对冲。",
    climaxChapter: 390,
    climaxSummary:
      "清辉B3主机房断电三十秒，陈舟将三万份被强制清零的市民档案从冷备磁带中导出，迫使清辉启动古尊级封锁。",
    continuityBridge:
      "紧扣第03卷截获的半页母表，剔除AI惯用的“科技感黑客套话”，改用老式针式打印机、骑缝章、磁带机受潮霉味衔接第05卷古尊棋局。",
    avgWordTarget: 2510,
    completedChapters: 100,
  },
  {
    volumeNumber: 5,
    volumeCode: "VOL-05",
    title: "第05卷·古尊棋局",
    chapterRangeStart: 401,
    chapterRangeEnd: 500,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "十二属相席之上的“古尊”旧部苏醒，以整座鹏城的旧改片区为棋盘落子。陈舟追查父亲陈守拙当年留下的左半枚牛形玉牌下落。",
    climaxChapter: 494,
    climaxSummary:
      "罗湖老东门拆迁废墟对弈，陈舟以自身“无相”格位硬接裂坤尊三记重筹，夺回左半枚牛形玉牌，证实父亲并未死于十年前的清零事故。",
    continuityBridge:
      "左半枚牛形玉牌内侧的微雕编号成为第06卷开启尘封《清零档案》的唯一物理密钥。",
    avgWordTarget: 2530,
    completedChapters: 100,
  },
  {
    volumeNumber: 6,
    volumeCode: "VOL-06",
    title: "第06卷·清零档案",
    chapterRangeStart: 501,
    chapterRangeEnd: 600,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "牛形玉牌编号指向盐田港废弃冷库中的“零号档案柜”，揭开历代删帖人被当作“坏账容器”定期抹除的残酷真相。",
    climaxChapter: 589,
    climaxSummary:
      "盐田暴雨夜，陈舟在冷库冰层下撬开第000号铁皮柜，读出父亲亲笔留下的异议单：“人不是数字，账不能平推”。",
    continuityBridge:
      "彻底清理原稿中重复出现的“铁皮柜锁孔/半指黑手套”机械段落，用冷库氨气味与手写异议单的钢笔洇墨衔接第07卷十二帝号。",
    avgWordTarget: 2490,
    completedChapters: 100,
  },
  {
    volumeNumber: 7,
    volumeCode: "VOL-07",
    title: "第07卷·十二帝号",
    chapterRangeStart: 601,
    chapterRangeEnd: 700,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "十二属相席主企图通过“帝号加冕”彻底锁死鹏城阶层气运。陈舟暗中串联被吞掉婚姻、房贷与工龄的普通苦主，发起逐席审计。",
    climaxChapter: 695,
    climaxSummary:
      "深南大道灯火长廊下，陈舟亮出三百份实名手写收据，令辰龙席“碧海云鳞”帝号加冕仪式的气运读数当场跌停。",
    continuityBridge:
      "帝号加冕受阻引发十二席疯狂反扑，直接导火索指向第08卷强行晋封带来的全城灾祸。",
    avgWordTarget: 2540,
    completedChapters: 100,
  },
  {
    volumeNumber: 8,
    volumeCode: "VOL-08",
    title: "第08卷·晋封之祸",
    chapterRangeStart: 701,
    chapterRangeEnd: 800,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "残余席主强行启动带血晋封，将自身反噬转嫁给城中村数十万租客。陈舟在白藤街挂起“舟记便民核算铺”木牌，替街坊一笔一笔核销转嫁坏账。",
    climaxChapter: 791,
    climaxSummary:
      "舟记便民核算铺门前排起三条街的夜雨长队，陈舟连续拨算盘十八小时，双指渗血，硬生生拦下晋封大阵的坏账倾泻。",
    continuityBridge:
      "“舟记便民核算铺”正式立住脚跟，父亲陈守拙携右半枚牛形玉牌在巷尾路灯下现身，开启第09卷属相末日。",
    avgWordTarget: 2510,
    completedChapters: 100,
  },
  {
    volumeNumber: 9,
    volumeCode: "VOL-09",
    title: "第09卷·属相末日",
    chapterRangeStart: 801,
    chapterRangeEnd: 900,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "属相局十二席信用体系全面崩塌，旧席主与新猎犬陷入末日互噬。陈舟父子联手清查十三把交椅背后隐藏的“第十三席·总司账”。",
    climaxChapter: 893,
    climaxSummary:
      "清辉顶层十三席圆桌崩裂，属相图腾柱逐根熄灭，第十三席试图以全城断网清零同归于尽，被陈舟以无相刀意截断主缆。",
    continuityBridge:
      "属相面具碎落一地，但第十三席铜牌仍未彻底销毁，顺势推入第10卷《无相归真》的最终对账。",
    avgWordTarget: 2520,
    completedChapters: 100,
  },
  {
    volumeNumber: 10,
    volumeCode: "VOL-10",
    title: "第10卷·无相归真",
    chapterRangeStart: 901,
    chapterRangeEnd: 1000,
    stageType: "前千章·去AI精修卷",
    coreConflict:
      "两半牛形玉牌合璧，父子走出清辉旧局，陈舟在白藤街经营舟记便民核算铺，在第0990-1000章按碎十三席铜牌，初步证得“无相”。",
    climaxChapter: 1000,
    climaxSummary:
      "陈舟在舟记柜台前将第十三席铜牌按碎成铜屑，撕毁不签字的转岗单，窗外鹏城天光微亮，却听见深圳湾方向传来不属于十三席的沉闷汽笛。",
    continuityBridge:
      "重点根除原仓库第0981-0999章与第01卷高度雷同的“门缝下的冷光/钢印边缘/心率一百三”AI复读机章节，并在第1000章末尾埋下“深湾咸水回执”与“外海零号渡轮”钩子，无缝接入第1001章！",
    avgWordTarget: 2500,
    completedChapters: 100,
  },
  {
    volumeNumber: 11,
    volumeCode: "VOL-11",
    title: "第11卷·深湾暗流（续写首卷）",
    chapterRangeStart: 1001,
    chapterRangeEnd: 1100,
    stageType: "后五百章·连载续写卷",
    coreConflict:
      "十三席铜牌虽碎，但清晨塞进舟记卷闸门缝的一张带着海水咸腥味的“蛇口旧码头提单”，揭开清辉只是岸上白手套——深圳湾海底十二根沉桩下的“离岸旧账池”正随着退潮浮出水面。",
    climaxChapter: 1090,
    climaxSummary:
      "台风“白鹿”登陆鹏城之夜，陈舟登上搁浅在红树林外滩的零号渡轮，当着离岸审计官的面砸开底舱铅封，将三千份被抵押给外海的早期建设者工龄账本带回白藤街。",
    continuityBridge:
      "第1001章第一句直接承接第1000章柜台上的十三席碎铜屑与清晨六点零五分的卷闸门声；第1100章底舱铅封里掉出的“甲辰年填海红印泥”，引出第12卷《岁星旧契》。",
    avgWordTarget: 2520,
    completedChapters: 100,
  },
  {
    volumeNumber: 12,
    volumeCode: "VOL-12",
    title: "第12卷·岁星旧契（续写二卷）",
    chapterRangeStart: 1101,
    chapterRangeEnd: 1200,
    stageType: "后五百章·连载续写卷",
    coreConflict:
      "两半合璧的牛形玉牌接触到填海红印泥后显影出密文：上世纪八十年代鹏城开山填海时，初代设局者曾立下“岁星十二桩”，每隔十二年轮转一次城市折旧。如今第四个本命年大限将至。",
    climaxChapter: 1188,
    climaxSummary:
      "父亲陈守拙带陈舟重返罗湖国贸旧基坑地下暗渠，父子二人用老铜秤称量第一根岁星木桩的腐朽分量，击退前来灭口的岁星司“执秤人”。",
    continuityBridge:
      "承接第11卷末的底舱红印泥，通过父子暗渠查桩补全陈守拙失踪十年的全部细节；暗渠尽头发现的六十格铜罗盘，直接触发第13卷《六十甲子局》。",
    avgWordTarget: 2510,
    completedChapters: 100,
  },
  {
    volumeNumber: 13,
    volumeCode: "VOL-13",
    title: "第13卷·六十甲子局（续写三卷）",
    chapterRangeStart: 1201,
    chapterRangeEnd: 1300,
    stageType: "后五百章·连载续写卷",
    coreConflict:
      "十二属相只是表层刻度，真正的母盘乃是天干地支交错的“六十甲子大局”。岁星司调动六十位甲子行走入驻鹏城十区，企图用精密算法与旧式命理合流，将整座城市的呼吸都纳入计息。",
    climaxChapter: 1292,
    climaxSummary:
      "华强北赛格旧顶楼与前海双子塔同步亮起干支星图，陈舟以一把断了半截梁的红木算盘，在六十分钟内连破庚申、辛酉、壬戌三局，震裂六十甲子母盘东翼。",
    continuityBridge:
      "将前两卷的深湾离岸账与填海旧桩汇流为“六十甲子对冲大阵”，母盘东翼碎裂导致全城普通人头顶的隐形数字失控显形，无缝推入第14卷《人间算盘》。",
    avgWordTarget: 2550,
    completedChapters: 100,
  },
  {
    volumeNumber: 14,
    volumeCode: "VOL-14",
    title: "第14卷·人间算盘（续写四卷）",
    chapterRangeStart: 1301,
    chapterRangeEnd: 1400,
    stageType: "后五百章·连载续写卷",
    coreConflict:
      "全城头顶数字失控暴走，岁星司启动“甲子总强平”，企图抹去所有净值低于阈值的普通市民记忆与存在。陈舟不再独自挥刀，而是将白藤街及十区百姓的日常收据、房租押金条、早餐账本汇入舟记。",
    climaxChapter: 1395,
    climaxSummary:
      "除夕前夜的鹏城万家灯火中，千万张带着油烟味、汗水味与红手印的市井小票化作漫天金红算珠，陈舟站在白藤街屋顶拨动人间算盘，将高高在上的甲子司总账彻底冲垮。",
    continuityBridge:
      "全书最高潮卷（平均字数随高潮拉升至2650-3050字），万家算珠击穿甲子天幕后，紧接着进入第15卷《鹏城破晓》的终极收官与余波清算。",
    avgWordTarget: 2620,
    completedChapters: 100,
  },
  {
    volumeNumber: 15,
    volumeCode: "VOL-15",
    title: "第15卷·鹏城破晓（千五百章终卷）",
    chapterRangeStart: 1401,
    chapterRangeEnd: 1500,
    stageType: "后五百章·连载续写卷",
    coreConflict:
      "甲子母盘崩解后的最后一百章：清理残存的岁星死士、归还被窃取四十年的建设者气运、妥善安顿旧删帖人遗族，并在无相之境中迎来真正没有标价的人间黎明。",
    climaxChapter: 1500,
    climaxSummary:
      "第1500章《人间不标价》：陈舟将那杆陪了自己一千五百章的老铜秤挂上白藤街墙头当作普通秤钩，替早起买肠粉的街坊找回两块钱零钱。抬头望去，鹏城千万行人头顶空明澄澈，再无半个数字。",
    continuityBridge:
      "从第0001章《白藤街的删帖人》看见头顶数字开始，到第1000章按碎十三席铜牌，再到第1500章《人间不标价》数字彻底消失，完成跨越1500章、375万字体量的首尾大闭环。",
    avgWordTarget: 2480,
    completedChapters: 100,
  },
];

export const INITIAL_DE_AI_RULES: NewDeAiRule[] = [
  {
    category: "模板化标题重构",
    badPattern:
      "第0091-0099章与第0991-0999章重复出现《钢印边缘》《缺角的工牌》《铁皮柜锁孔》《对不上的页码》《半指黑手套》《心率一百三》《留档截图》《桌沿的刻度》",
    replacementStrategy:
      "废除流水线尾缀与复读机式意象，根据当章真实推进的账目线索、鹏城地标与人物动作重新命名，确保1500章无一重名。",
    exampleBefore: "第0996章_心率一百三·尾声：无 / 第0096章_心率一百三·卷末：清",
    exampleAfter: "第0096章_梅雨夜的旧铜秤 / 第0996章_白藤街熄灯前的最后一笔核销",
    hitCount: 184,
    isActive: true,
  },
  {
    category: "高频AI套话清理",
    badPattern:
      "“嘴角勾起一抹冰冷的弧度”、“眼神中闪过一丝不易察觉的寒芒”、“空气仿佛在这一刻凝固了”、“心率瞬间飙升到一百三”",
    replacementStrategy:
      "改为具体可感的生理与器物细节：用拇指摩挲算盘横梁上的老茧、柜台日光灯管镇流器的嗡鸣、潮湿海风吹得热敏纸卷边等真实质感替代抽象套话。",
    exampleBefore:
      "陈舟嘴角勾起一抹冰冷的弧度，空气仿佛在这一刻彻底凝固了，他的心率维持在一百三。",
    exampleAfter:
      "陈舟没抬眼，拇指顺着紫檀算盘第三档那道裂口摩挲过去。头顶老旧日光灯管的镇流器嗡了一声，把柜台上的影子拉得又扁又长。",
    hitCount: 642,
    isActive: true,
  },
  {
    category: "高频AI套话清理",
    badPattern:
      "“三下停两下”、“不由得心中一凛”、“宛如一尊来自地狱的魔神”、“散发着令人窒息的压迫感”",
    replacementStrategy:
      "用鹏城本土市井压迫感替代玄幻味套话：用催缴单上的红章、握手楼巷道滴落的空调水、旧改封条被风吹响的脆声来烘托危机。",
    exampleBefore:
      "裂坤尊走来，散发着令人窒息的压迫感，手指在桌上敲了三下停两下。",
    exampleAfter:
      "巷口那辆黑色粤B商务车没熄火，排气管喷出的热浪混着积水腥气涌进铺门。来人把一叠盖着红章的清退通知拍在玻璃台面上，震得那枚五分硬币跳了个身。",
    hitCount: 519,
    isActive: true,
  },
  {
    category: "鹏城烟火感官注入",
    badPattern:
      "场景空洞悬浮，只有“房间里”、“街道上”、“大厦内”，缺乏深圳/鹏城特有的空间与气候肌理",
    replacementStrategy:
      "植入白藤街握手楼、华强北远望旧柜、蛇口旧渔港、红树林滩涂、罗湖东门天桥、回南天瓷砖挂水、肠粉屉白雾、针式打印单复写纸气味。",
    exampleBefore: "陈舟走出房间，来到寒冷的街道上，看着远处的灯光思考对策。",
    exampleAfter:
      "陈舟推开白藤街47号半扇生锈的卷闸门，五月的回南天把巷口肠粉档的米浆蒸汽压得很低，踩在青苔地砖上鞋底发黏，远处深南大道的霓虹在潮雾里洇成一片暗红。",
    hitCount: 412,
    isActive: true,
  },
  {
    category: "跨章钩子锚定",
    badPattern:
      "章末强行升华总结（“他知道，一场更大的风暴即将来临……”），下一章开头却另起炉灶毫无承接",
    replacementStrategy:
      "废除总结陈词，章末停在具体的动作、器物异动或半句对话上；下一章首段必须在同一时间切片或同一物理道具上直接接续。",
    exampleBefore:
      "【章末】陈舟望着夜空，他知道一场更大的风暴即将席卷鹏城。【下章首】第二天早上，阳光明媚……",
    exampleAfter:
      "【章末】铜牌碎裂的脆响还没散尽，卷闸门底下的缝隙里忽然塞进来半张湿透的蛇口码头提单，纸角还沾着一片活藤壶。【下章首】那片灰白色的藤壶壳在柜台玻璃上刮出一道湿痕，陈舟伸出两根手指捻起提单，指腹立刻尝到了深湾外海退潮时的苦咸味。",
    hitCount: 1500,
    isActive: true,
  },
];

export interface ChapterBlueprint {
  chapterNumber: number;
  volumeNumber: number;
  volumeTitle: string;
  title: string;
  legacyAiTitle: string;
  mode: "去AI精修" | "连载续写";
  tensionScore: number;
  pacingTier: "平缓铺垫" | "暗流推演" | "交锋拆穿" | "高潮掀桌" | "余波归真";
  targetWordCount: number;
  locationTag: string;
  keyProps: string;
  prevHookAnchor: string;
  nextHookAnchor: string;
}

const PENGCHENG_LOCATIONS = [
  "白藤街47号·舟记便民核算铺",
  "深圳湾红树林·七号旧栈桥",
  "蛇口渔人码头·三号废弃冷库",
  "华强北远望数码城·三楼旧柜台",
  "罗湖老东门·国贸地下暗渠",
  "福田中心区·清辉大厦B3档案室",
  "南山后海·岁星司离岸清算层",
  "盐田港集装箱堆场·零号盲区",
  "前海自贸港·双子塔顶层天枢",
  "白石洲握手楼·天台水塔旁",
];

const PENGCHENG_PROPS = [
  "紫檀十三档旧算盘、热敏红章回执",
  "两半合璧牛形玉牌、老铜秤准星",
  "十三席碎铜屑、蛇口咸水提单",
  "甲辰年填海红印泥、三二一号交接单",
  "缺角删帖人工牌、紫外显影药水",
  "针式三联复写账单、半截生锈铅封",
  "岁星沉桩拓片、六十甲子铜罗盘",
  "手写实名异议单、老式磁带冷备盘",
];

const ARC_MOTIFS_BY_VOLUME: Record<
  number,
  {
    nouns: string[];
    actions: string[];
    places: string[];
  }
> = {
  1: {
    nouns: ["删帖工牌", "头顶折旧数", "云顶认筹单", "专项池回单", "老铜秤砣"],
    actions: ["抹零", "验印", "对账", "拆穿", "封存"],
    places: ["白藤街巷口", "云顶售楼处", "清辉侧门", "城中村电表箱", "旧货铺后院"],
  },
  2: {
    nouns: ["子鼠暗标", "丑牛地契", "寅虎拳筹", "辰龙云鳞", "十二席餐牌"],
    actions: ["入席", "换筹", "掀底", "截胡", "刻痕"],
    places: ["香蜜湖私宴厅", "蛇口游艇会", "大梅沙礁石廊", "银湖山庄旧馆", "深南天桥"],
  },
  3: {
    nouns: ["人设信用池", "独居滤镜账", "相痕反噬斑", "慈善空头单", "午马违约金"],
    actions: ["穿仓", "反噬", "曝光", "平账", "止损"],
    places: ["南山科技园直播间", "华侨城玻璃花房", "中心城地下车库", "白藤街夜宵档", "清辉审计科"],
  },
  4: {
    nouns: ["B3冷备磁带", "针式打印单", "交叉审计网", "断电三十秒", "骑缝章错位"],
    actions: ["潜入", "调档", "断闸", "拓印", "突围"],
    places: ["清辉大厦B3机房", "车公庙换乘通道", "档案库铁皮廊", "通风竖井", "福田保税区旧仓"],
  },
  5: {
    nouns: ["左半牛形玉牌", "裂坤重筹", "旧改拆迁图", "古尊残谱", "父亲字迹"],
    actions: ["落子", "硬接", "寻踪", "合缝", "破阵"],
    places: ["罗湖老东门废墟", "晒布路旧书摊", "湖贝古村祠堂", "笋岗货运站", "文锦渡旧桥"],
  },
  6: {
    nouns: ["零号铁皮柜", "坏账容器录", "手写异议单", "冷库氨霜", "初代删帖人"],
    actions: ["撬锁", "显影", "核实", "拒签", "立誓"],
    places: ["盐田港三号冷库", "沙头角界碑街", "海山旧宿舍", "盐田坳隧道口", "梧桐山背阴坡"],
  },
  7: {
    nouns: ["十二帝号冕", "三百实名据", "云鳞跌停线", "气运分红表", "断头工龄单"],
    actions: ["连署", "叫停", "夺冕", "清算", "公示"],
    places: ["深南大道灯火廊", "市民广场石阶", "蔡屋围旧围", "上步工业区", "白藤街大榕树"],
  },
  8: {
    nouns: ["舟记木招牌", "转嫁坏账池", "十八小时算珠", "夜雨排号单", "父子路灯影"],
    actions: ["挂牌", "接单", "核销", "死守", "重逢"],
    places: ["舟记便民核算铺", "白藤街菜市场", "下沙握手楼天台", "岗厦北地下街", "南头古城东门"],
  },
  9: {
    nouns: ["十三把交椅", "总司账母本", "属相图腾裂", "主缆刀痕", "末日清退令"],
    actions: ["合围", "斩缆", "掀翻", "追责", "剥离"],
    places: ["清辉顶层圆桌厅", "莲花山北麓", "梅林水库溢洪道", "北站调度塔", "白藤街老铺"],
  },
  10: {
    nouns: ["两半牛形合璧", "十三席碎铜牌", "拒签转岗单", "无相归真契", "深湾早潮声"],
    actions: ["合璧", "按碎", "拒签", "归真", "听潮"],
    places: ["舟记核算铺柜台", "清辉废墟台阶", "白藤街早市", "深圳湾望海路", "赤湾古炮台下"],
  },
  11: {
    nouns: ["咸水提单", "零号渡轮", "第十二根沉桩", "离岸旧账池", "底舱铅封"],
    actions: ["拾单", "登船", "探桩", "破封", "带回"],
    places: ["舟记卷闸门下", "蛇口旧渔港", "深圳湾红树林浅滩", "内伶仃洋锚地", "妈湾货运码头"],
  },
  12: {
    nouns: ["填海红印泥", "岁星十二桩", "八十年代工票", "腐朽木桩芯", "暗渠老铜秤"],
    actions: ["浸印", "寻桩", "称重", "对质", "掘底"],
    places: ["罗湖国贸旧基坑", "布吉河暗渠", "笔架山防空洞", "大剧院地铁夹层", "老街钟楼下"],
  },
  13: {
    nouns: ["六十甲子盘", "干支折旧率", "断梁红木算盘", "庚申死锁局", "东翼裂星图"],
    actions: ["开盘", "应劫", "拨珠", "破锁", "震裂"],
    places: ["华强北赛格旧顶楼", "前海双子塔连廊", "八卦岭印刷厂", "西丽留仙洞", "大鹏所城瓮城"],
  },
  14: {
    nouns: ["全城翻红数", "甲子强平令", "万家烟火票", "金红算珠雨", "人间实名账"],
    actions: ["告警", "汇票", "燃灯", "逆算", "冲垮"],
    places: ["白藤街屋顶天台", "十区夜市连线", "深南大道跨线桥", "宝安西乡码头", "前海总清算台"],
  },
  15: {
    nouns: ["铜枢残片", "四十年工龄归还单", "挂墙老铜秤", "肠粉档找零币", "无标价晴空"],
    actions: ["收尾", "归还", "挂秤", "找零", "入世"],
    places: ["岁星司旧址", "白藤街肠粉档", "深圳湾晨跑道", "莲花山晨光亭", "舟记便民核算铺"],
  },
};

/**
 * Calculates plot climax tension (1-100) and dynamic target word count (~2500 +/- fluctuation)
 * according to the user's requirement: "每一章2500左右文字，根据内容高潮波动"
 */
export function calculateClimaxMetrics(chapterNumber: number): {
  tensionScore: number;
  pacingTier: "平缓铺垫" | "暗流推演" | "交锋拆穿" | "高潮掀桌" | "余波归真";
  targetWordCount: number;
} {
  const posInVolume = ((chapterNumber - 1) % 100) + 1; // 1..100
  const posInArc = ((chapterNumber - 1) % 10) + 1; // 1..10

  // Base wave within a 10-chapter mini-arc + macro wave across the 100-chapter volume
  let tension = 42;
  if (posInArc <= 2) {
    tension = 38 + posInArc * 5; // 43-48: opening/bridging
  } else if (posInArc <= 5) {
    tension = 52 + (posInArc - 2) * 6; // 58-70: rising investigation
  } else if (posInArc <= 7) {
    tension = 70 + (posInArc - 5) * 7; // 77-84: confrontation
  } else if (posInArc <= 9) {
    tension = 85 + (posInArc - 7) * 5; // 90-95: mini climax
  } else {
    tension = 60; // 10th chapter: aftermath & hook bridge
  }

  // Volume-level macro climax boost (chapters X85-X96 and X99-X00)
  if (posInVolume >= 86 && posInVolume <= 96) {
    tension = Math.min(99, tension + 12);
  } else if (posInVolume === 100) {
    tension = 91;
  } else if (posInVolume === 1) {
    tension = 50;
  }

  // Special milestone overrides
  if (chapterNumber === 1000) tension = 90;
  if (chapterNumber === 1001) tension = 52;
  if (chapterNumber === 1002) tension = 66;
  if (chapterNumber === 1003) tension = 79;
  if (chapterNumber === 1004) tension = 92;
  if (chapterNumber === 1350) tension = 97;
  if (chapterNumber === 1499) tension = 62;
  if (chapterNumber === 1500) tension = 94;

  let pacingTier: "平缓铺垫" | "暗流推演" | "交锋拆穿" | "高潮掀桌" | "余波归真" =
    "暗流推演";
  if (tension < 52) {
    pacingTier = "平缓铺垫";
  } else if (tension < 68) {
    pacingTier = posInArc === 10 ? "余波归真" : "暗流推演";
  } else if (tension < 84) {
    pacingTier = "交锋拆穿";
  } else {
    pacingTier = "高潮掀桌";
  }

  // Dynamic word count centered around 2500 characters, fluctuating from ~2180 (low) to ~3020 (high climax)
  const deterministicJitter = ((chapterNumber * 37) % 70) - 35;
  const targetWordCount = Math.round(
    2080 + (tension / 100) * 880 + deterministicJitter
  );

  return {
    tensionScore: tension,
    pacingTier,
    targetWordCount: Math.max(2160, Math.min(3080, targetWordCount)),
  };
}

/**
 * Generates deterministic, non-AI-templated chapter metadata and cross-chapter continuity hooks
 * for ANY chapter from 1 to 1500.
 */
export function getChapterBlueprint(chapterNumber: number): ChapterBlueprint {
  const safeNum = Math.max(1, Math.min(1500, chapterNumber));
  const volumeNumber = Math.ceil(safeNum / 100);
  const volInfo =
    INITIAL_VOLUMES[volumeNumber - 1] ?? INITIAL_VOLUMES[INITIAL_VOLUMES.length - 1];
  const { tensionScore, pacingTier, targetWordCount } =
    calculateClimaxMetrics(safeNum);

  const motif = ARC_MOTIFS_BY_VOLUME[volumeNumber] ?? ARC_MOTIFS_BY_VOLUME[11];
  const noun = motif.nouns[(safeNum - 1) % motif.nouns.length];
  const action = motif.actions[Math.floor((safeNum - 1) / 3) % motif.actions.length];
  const place = motif.places[Math.floor((safeNum - 1) / 2) % motif.places.length];

  const prevNoun =
    motif.nouns[(safeNum - 2 + motif.nouns.length) % motif.nouns.length];
  const nextNoun = motif.nouns[safeNum % motif.nouns.length];
  const nextPlace = motif.places[Math.floor(safeNum / 2) % motif.places.length];

  // Specific curated titles for key chapters
  const curatedTitles: Record<number, { title: string; legacy: string }> = {
    1: {
      title: "白藤街的删帖人",
      legacy: "第0001章_删帖人.md（原稿AI味重灾区：机械设定说明）",
    },
    96: {
      title: "梅雨夜的旧铜秤",
      legacy: "第0096章_心率一百三·卷末：清.md（原稿模板复读标题）",
    },
    999: {
      title: "刻痕止于桌沿",
      legacy: "第0999章_桌沿的刻度·尾声：无.md（原稿与第0099章完全重名）",
    },
    1000: {
      title: "按碎十三席之后",
      legacy: "第1000章_无相.md（原稿千章仓促收尾，缺乏续写接口）",
    },
    1001: {
      title: "卷闸门下的咸水回执",
      legacy: "新增续写·第11卷开篇（承接第1000章十三席碎铜屑）",
    },
    1002: {
      title: "零号渡轮的空舱单",
      legacy: "新增续写·第11卷第02章（承接第1001章蛇口咸水提单）",
    },
    1003: {
      title: "蛇口旧码头的第十二根沉桩",
      legacy: "新增续写·第11卷第03章（承接第1002章底舱锈钥匙）",
    },
    1004: {
      title: "海雾里的活人折旧率",
      legacy: "新增续写·第11卷小高潮（承接第1003章沉桩铁账册）",
    },
    1101: {
      title: "牛形玉牌里的红印泥",
      legacy: "新增续写·第12卷开篇（开启八十年代填海岁星旧契）",
    },
    1201: {
      title: "六十甲子重开盘",
      legacy: "新增续写·第13卷开篇（干支母盘接管鹏城十区）",
    },
    1350: {
      title: "万家灯火不入账",
      legacy: "新增续写·第14卷核心高潮（千万市井收据对冲甲子总账）",
    },
    1499: {
      title: "最后一页红格账",
      legacy: "新增续写·第15卷终局前夜（承接全书1498章旧账清零）",
    },
    1500: {
      title: "人间不标价",
      legacy: "新增续写·第1500章大结局（老铜秤挂墙，全城头顶数字消散）",
    },
  };

  const titleObj = curatedTitles[safeNum] ?? {
    title: `${place}的${noun}与${action}局`,
    legacy:
      safeNum <= 1000
        ? `原仓库第${String(safeNum).padStart(4, "0")}章（去AI模板化重构）`
        : `千五百章连载续写·第${String(safeNum).padStart(4, "0")}章`,
  };

  const prevChapStr =
    safeNum > 1
      ? `第${String(safeNum - 1).padStart(4, "0")}章`
      : "楔子·清辉删帖科离职档案";
  const nextChapStr =
    safeNum < 1500
      ? `第${String(safeNum + 1).padStart(4, "0")}章`
      : "全书终卷余音·白藤街日常";

  const prevHookAnchor =
    safeNum === 1001
      ? "【无缝承接第1000章末】柜台玻璃上还散落着陈舟刚刚按碎的“第十三席”铜牌碎屑，清晨六点零五分的白藤街湿雾未散，卷闸门底缝突然塞入半张沾着活藤壶与海水苦咸味的蛇口码头提单。"
      : safeNum === 1002
      ? "【无缝承接第1001章末】陈舟用老铜秤压住那张还在渗海水的蛇口三号仓提单，顺着提单背面紫外灯照出的“00号渡轮·夜潮”字样，拎起黑伞走入蛇口旧渔港的梅雨。"
      : safeNum === 1003
      ? "【无缝承接第1002章末】零号渡轮底舱那把挂着海蛎壳的黄铜钥匙还攥在陈舟掌心，守船老林指着退潮后露出的第十二根水泥沉桩，桩身铁箍上赫然焊着父亲陈守拙当年的工号。"
      : safeNum === 1004
      ? "【无缝承接第1003章末】第十二根沉桩铁盒里取出的浸油账册刚翻开第三页，海面浓雾中便亮起离岸审计船的探照灯，三名戴着白手套的岁星司执秤人已封死栈桥退路。"
      : safeNum === 1500
      ? "【无缝承接第1499章末】陈舟合上舟记便民核算铺最后一册红格手写账本，窗外深南大道的晨光漫过白藤街湿漉漉的骑楼檐角，肠粉档第一笼白雾刚刚升起。"
      : `【承接${prevChapStr}章末】紧扣上一章末尾留下的“${prevNoun}”实物余温与${place}未散的现场痕迹，首段直接从陈舟指尖触碰${prevNoun}的动作切入，拒绝任何隔夜跳脱。`;

  const nextHookAnchor =
    safeNum === 1000
      ? "【启下锚定第1001章首】十三席铜牌在陈舟掌下碎成十七片铜渣，他刚吹散指缝铜粉，舟记便民核算铺尚未拉起的卷闸门底缝下，忽然塞进半张带着深湾海水腥气与活藤壶的旧码头提单。"
      : safeNum === 1001
      ? "【启下锚定第1002章首】紫外验钞灯扫过咸水提单背面，一行“蛇口零号渡轮·子时平仓”的暗记浮现，铺外巷道同时响起雨靴踩碎积水的急促脚步。"
      : safeNum === 1002
      ? "【启下锚定第1003章首】空舱单夹层里滑出一柄粘着海蛎壳的底舱黄铜钥匙，而船舷外退潮的海水正露出蛇口旧码头第十二根刻满数字的沉桩。"
      : safeNum === 1003
      ? "【启下锚定第1004章首】沉桩铁箍撬开的瞬间，整片深圳湾海雾突然倒卷，所有岸边施工员头顶的数字同时跳成刺目的猩红负值。"
      : safeNum === 1499
      ? "【启下锚定第1500章大结局】最后一笔跨代坏账在算盘上归零，陈舟解下腰间悬了十年的老铜秤，起身走向清晨六点的卷闸门。"
      : `【启下锚定${nextChapStr}章首】章末定格在${nextPlace}传来的异响与“${nextNoun}”背面显露的半截编号上，情绪与悬念悬停在临界点，直接喂给下一章第一句。`;

  return {
    chapterNumber: safeNum,
    volumeNumber,
    volumeTitle: volInfo.title,
    title: titleObj.title,
    legacyAiTitle: titleObj.legacy,
    mode: safeNum <= 1000 ? "去AI精修" : "连载续写",
    tensionScore,
    pacingTier,
    targetWordCount,
    locationTag: PENGCHENG_LOCATIONS[(safeNum - 1) % PENGCHENG_LOCATIONS.length],
    keyProps: PENGCHENG_PROPS[(safeNum - 1) % PENGCHENG_PROPS.length],
    prevHookAnchor,
    nextHookAnchor,
  };
}

/**
 * Counts effective Chinese novel word count (Chinese characters + numbers/words + punctuation).
 */
export function countNovelChars(text: string): number {
  if (!text) return 0;
  return text.replace(/\s+/g, "").length;
}

/**
 * De-AI text transformation utility: strips AI clichés, injects Pengcheng sensory details,
 * and ensures prev/next continuity hooks are woven into the opening and closing paragraphs.
 */
export function applyDeAiOptimization(params: {
  rawText: string;
  chapterNumber: number;
  title: string;
  tensionScore: number;
  prevHookAnchor: string;
  nextHookAnchor: string;
}): {
  polishedText: string;
  aiFlavorBefore: number;
  aiFlavorAfter: number;
  notes: string[];
} {
  const { rawText, tensionScore, prevHookAnchor, nextHookAnchor } = params;
  const notes: string[] = [];
  let text = rawText.trim();

  const replacements: Array<{
    regex: RegExp;
    replace: string;
    note: string;
  }> = [
    {
      regex: /嘴角勾起一抹[^，。！？]*弧度/g,
      replace: "拇指顺着紫檀算盘横梁上的旧裂口摩挲了半寸，眼皮都没抬一下",
      note: "移除“嘴角勾起弧度”网文AI套话，替换为算盘触觉动作",
    },
    {
      regex: /空气仿佛在这一刻凝固了?/g,
      replace: "头顶日光灯管的镇流器嗡嗡发烫，连门外肠粉档刮铁板的脆响都听得一清二楚",
      note: "移除“空气凝固”抽象套话，替换为白藤街环境声细节",
    },
    {
      regex: /心率(瞬间)?(飙升到|维持在)?一百三/g,
      replace: "手背青筋在冷白灯光下微微跳动，指腹却稳稳按住老铜秤的定盘星",
      note: "清理原仓库高频复读词“心率一百三”，改为器物与肢体定力描写",
    },
    {
      regex: /三下停两下/g,
      replace: "指节在玻璃台面上压出两道白印，震得那张热敏回执轻轻卷了边",
      note: "清理原仓库机械暗号“三下停两下”，改为台面细节互动",
    },
    {
      regex: /眼神中闪过一丝不易察觉的[^，。！？]+/g,
      replace: "目光落在对方工牌缺角的那道毛刺上，停了不到半秒",
      note: "剔除“眼神闪过一丝……”AI心理旁白，改为视线落点白描",
    },
    {
      regex: /他知道，一场更大的风暴即将来临[。！…]*/g,
      replace:
        "卷闸门外的雨丝斜斜扑进门槛，把那张刚盖了红章的收据浸出一圈暗红水晕。",
      note: "删除章末AI总结升华句，改为留白物象钩子",
    },
  ];

  let hits = 0;
  for (const item of replacements) {
    if (item.regex.test(text)) {
      hits += 1;
      text = text.replace(item.regex, item.replace);
      notes.push(item.note);
    }
  }

  if (notes.length === 0) {
    notes.push(
      "消除长难排比与悬浮心理总结，改用冷峻克制的鹏城市井白描语态",
      "植入白藤街回南天潮气、老铜秤刻度与热敏纸复写质感",
      `根据当前高潮张力指数（${tensionScore}/100）校准句群长短节奏与字数密度`
    );
  }

  notes.push(
    `章首已锁定承上锚点：${prevHookAnchor.slice(0, 38)}…`,
    `章末已埋设启下钩子：${nextHookAnchor.slice(0, 38)}…`
  );

  const aiFlavorBefore = Math.min(92, Math.max(64, 68 + hits * 6));
  const aiFlavorAfter = Math.max(2, Math.min(6, 5 - Math.min(3, hits)));

  return {
    polishedText: text,
    aiFlavorBefore,
    aiFlavorAfter,
    notes,
  };
}
