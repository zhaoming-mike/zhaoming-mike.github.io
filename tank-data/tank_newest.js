// 新增坦克批次记录，按时间倒序排列（最新在前）
// 每次 WG 新增坦克时，在此追加一个批次即可
const NEWEST_TANK_BATCHES = [
    {
        date: "2026-12-02",
        label: "2026年12月更新",
        short: "12月",
        color: "#5aa9f8",   // 批次专属色——柔和天蓝,与其他批次(玫瑰/紫/橙/青/绿)区分
        ids: [
            53921,  // 意大利 IX Donnola 轻坦
            55185,  // 波兰 IX Kolczatka 坦歼
            65617,  // 英国 X FV4602 Victorious 重坦
            66129,  // 英国 IV A20 重坦
            67601,  // 德国 IX HWK 40 重坦
            68369,  // 德国 V E 10 坦歼
            69137,  // 德国 V Pz.Kpfw. T 34 747 (r) 中坦
            69905,  // 德国 III Panzerjäger I mit 7,5 cm 坦歼
            70209,  // 法国 X AMX 29 Bélier 中坦
            70673,  // 德国 VII Jagdpanzer 7 Pfanne 坦歼
            70689,  // 美国 VIII XM94 Shadow 中坦
            71169,  // 苏联 III T-26A 轻坦
            71713,  // 美国 II Christie M1921 坦歼
            65921,  // 瑞典 IX Tornrigg 中坦
            68417,  // 法国 VIII Wind-And-Fire Wheels 轻坦
        ]
    },
    {
        date: "2026-10-13",
        label: "2.4.1 更新",
        short: "2.4.1",
        color: "#f78fa7",   // 批次专属色——柔和玫瑰,与其他批次(紫/橙/青/绿)区分且不刺眼
        ids: [
            67633,  // 中国 X Yongshi 重坦
            68113,  // 德国 X Automaton 中坦
            70401,  // 苏联 X Object Veles 重坦
            54417,  // 波兰 IX 63TP Rycerski 重坦
            70657,  // 苏联 IX Object 265-II 重坦
            70945,  // 美国 IX Jezevec 中坦
            72193,  // 苏联 IX Eclipse 重坦（API 名为泰语）
            65681,  // 波兰 VIII Dream Chaser 坦歼
            68881,  // 德国 VI Tiger (P) Leoponsan 重坦
        ]
    },
    {
        date: "2026-08-28",
        label: "2.4 更新",
        short: "2.4",
        color: "#9b7ede",   // 批次专属色——柔和紫罗兰,与其他批次(橙/青/绿)区分且不刺眼
        ids: [
            6273,   // 瑞典 XI BV-111 中坦
            6817,   // 意大利 XI CAV mod. 71 中坦
            8049,   // 捷克 XI Vz. 63P 重坦
            9825,   // 日本 XI Ho-Ri Shugo 坦歼
            11313,  // 中国 XI WZ-219 轻坦
            32529,  // 德国 XI Pz.Kpfw. Neu 重坦
            32017,  // 德国 X Kampfpanzer 67 重坦
            66577,  // 德国 X Fossa VM 68 中坦
            68145,  // 中国 X Fireborn 重坦
            38417,  // 德国 IX Versuchspanzer 57 重坦
            22353,  // 英国 IX FV225 Collector 重坦
            53873,  // 捷克 IX Vz. 62 Jasan 中坦
            55937,  // 瑞典 IX Ambassador 重坦
            32273,  // 德国 VIII Pz.Kpfw. 55 重坦
            53905,  // 波兰 VIII Husarz 坦歼
        ]
    },
    {
        date: "2026-08-21",
        label: "2026年8月更新",
        short: "8月",
        color: "#fa0",   // 批次专属色
        ids: [
            43809,  // 美国 VIII Ironclad Guardian 坦歼
            67377,  // 中国 VIII Bull Demon King 重坦
            68401,  // 中国 X Waffentrager 15 坦歼
            69441,  // 法国 IX M47 Chevalier 中坦
        ]
    },
    {
        date: "2026-07-27",
        label: "2026年7月更新",
        short: "7月",
        color: "#0cf",   // 批次专属色
        ids: [
            68929,  // 法国 X Durendal 中坦
            70145,  // 苏联 X T-13 重坦
            25681,  // 英国 IX Headshaker 坦歼
            26449,  // 英国 IX Pike 重坦
            66609,  // 中国 IX PGZ-70 中坦
            67617,  // 美国 IX M-VII-Y 重坦
            69921,  // 美国 IX Ares MTB 中坦
            54161,  // 波兰 VIII Krazownik 重坦
            67857,  // 德国 VII Chi-Go 中坦
        ]
    },
    {
        date: "2026-05-14",
        label: "2026年5月更新",
        short: "5月",
        color: "#5f5",   // 批次专属色
        ids: [
            67137,  // 法国 VIII Lorraine 120 Alby 坦歼
            53649,  // 波兰 X Wz. 64GC Bzyg 重坦
            54305,  // 美国 VIII Chrysler MTC 2TC 中坦
            53409,  // 意大利 VIII Prototipo 6 中坦
            51857,  // 波兰 VIII SDP wz 66 Grom 坦歼
            66113,  // 法国 IX Sentinelle 重坦
            63025,  // 中国 IX WZ-120G FT 坦歼
            26641,  // 德国 IX Kpz. Erich Konzept I 中坦
            66625,  // 法国 IX VCS 6x6 TS 90 轻坦
            66097,  // 中国 IX Yong Bing 重坦
            8305,   // 捷克 IX ZTS Vz.63-1 Ogar 中坦
            65601,  // 法国 VIII SFAC 105 坦歼
            66369,  // 法国 IX Vercingétorix 中坦
            15441,  // 英国 VIII Chieftain/T95 中坦
            53665,  // 意大利 IX Serpente 中坦
            31249,  // 德国 X Schwertwal 重坦
            33825,  // 美国 X MBT-B 重坦
        ]
    }
];

// 由批次自动生成：快速查询 Set（用于 O(1) 过滤）
const NEWEST_TANK_IDS = new Set(NEWEST_TANK_BATCHES.flatMap(function(b) { return b.ids; }));

// tank_id → 所属批次信息数组 [{short, color}, ...]（用于卡片徽章和发光色）
var NEWEST_BATCH_MAP = {};
NEWEST_TANK_BATCHES.forEach(function(b) {
    b.ids.forEach(function(id) {
        if (!NEWEST_BATCH_MAP[id]) NEWEST_BATCH_MAP[id] = [];
        NEWEST_BATCH_MAP[id].push({ short: b.short, color: b.color });
    });
});
