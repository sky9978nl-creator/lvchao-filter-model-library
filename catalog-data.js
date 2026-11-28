window.FILTER_CATALOG = {
  "groups": [
    {
      "id": "filters",
      "name": "过滤器"
    },
    {
      "id": "process",
      "name": "工艺阀门"
    },
    {
      "id": "mov",
      "name": "MOV 阀"
    },
    {
      "id": "flame",
      "name": "阻火器"
    }
  ],
  "families": [
    {
      "group": "filters",
      "id": "sbl-rf",
      "name": "立式篮式 · RF",
      "description": "SBL · 带排污和放空管口的立式筒体"
    },
    {
      "group": "filters",
      "id": "sbl-rtj",
      "name": "高压篮式 · RTJ",
      "description": "SBL · 紧凑锻造阀体及带端法兰的铸造变体"
    },
    {
      "group": "filters",
      "id": "y-rf",
      "name": "下斜 Y 型 · RF",
      "description": "GL41W · 斜向下的滤筒和清理盖"
    },
    {
      "group": "filters",
      "id": "y-rtj",
      "name": "上斜 Y 型 · RTJ",
      "description": "GL41W · 斜向上阀盖及排污口"
    },
    {
      "id": "ball-flanged",
      "name": "球阀 · 法兰端",
      "description": "RF 浮动球阀及 RTJ 固定球阀",
      "group": "process"
    },
    {
      "id": "ball-welded",
      "name": "球阀 · 焊接端",
      "description": "承插焊、承插焊 × 内螺纹及对焊球阀",
      "group": "process"
    },
    {
      "id": "globe",
      "name": "截止阀",
      "description": "手轮式法兰及承插焊截止阀",
      "group": "process"
    },
    {
      "id": "check",
      "name": "止回阀",
      "description": "升降式及旋启式止回阀",
      "group": "process"
    },
    {
      "id": "mov-rtj",
      "name": "电动球阀 · RTJ",
      "description": "Q947F 固定球阀及 Q941F 浮动球阀",
      "group": "mov"
    },
    {
      "id": "mov-rf",
      "name": "电动球阀 · RF",
      "description": "Q941F 浮动球阀",
      "group": "mov"
    },
    {
      "id": "flame-rf",
      "name": "管道阻火器 · RF",
      "description": "ZCZHQ-II · 法兰连接，中央阻火网",
      "group": "flame"
    }
  ],
  "models": [
    {
      "id": "p01-r01",
      "family": "sbl-rf",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 150,
      "connection": "SO-RF",
      "page": 1,
      "sourceDocument": "过滤器总装图",
      "items": [
        10,
        11,
        12,
        14,
        15,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        29
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "260 ± 3"
        },
        {
          "key": "H",
          "label": "筒底至上盖结合面",
          "value": "300"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "170"
        },
        {
          "key": "D0",
          "label": "筒体外径",
          "value": "108"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "110"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "79.4"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "50.8"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "12.7"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p01-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 两侧接管为六角堵头，图纸未标注螺纹规格，模型按 M8×1 示意。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p02-r01",
      "family": "sbl-rf",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 600,
      "connection": "WN-RF",
      "page": 2,
      "sourceDocument": "过滤器总装图",
      "items": [
        26,
        27,
        31
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "370 ± 3"
        },
        {
          "key": "H",
          "label": "筒底至上盖结合面",
          "value": "450"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "250"
        },
        {
          "key": "D0",
          "label": "筒体外径",
          "value": "114.3"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "125"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "88.9"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "50.8"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "17.5"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "7"
        }
      ],
      "asset": "models/p02-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 两侧接管为六角堵头，图纸未标注螺纹规格，模型按 M8×1 示意。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p03-r01",
      "family": "sbl-rtj",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 900,
      "connection": "RTJ",
      "page": 3,
      "sourceDocument": "过滤器总装图",
      "items": [
        13,
        16,
        17
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "216"
        },
        {
          "key": "H",
          "label": "高度",
          "value": "约 254"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "约 115"
        },
        {
          "key": "D0",
          "label": "阀体外径",
          "value": "150"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "150"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "101.6"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "71.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "50.8"
        },
        {
          "key": "n-M",
          "label": "端部螺纹孔",
          "value": "4 × M24"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p03-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p04-r01",
      "family": "sbl-rtj",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 1500,
      "connection": "RTJ",
      "page": 4,
      "sourceDocument": "过滤器总装图",
      "items": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "175"
        },
        {
          "key": "H",
          "label": "高度",
          "value": "约 223"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "约 110"
        },
        {
          "key": "D0",
          "label": "阀体外径",
          "value": "120"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "120"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "82.6"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "60.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "39.67"
        },
        {
          "key": "n-M",
          "label": "端部螺纹孔",
          "value": "4 × M20"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p04-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p05-r01",
      "family": "sbl-rtj",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 2500,
      "connection": "RTJ",
      "page": 5,
      "sourceDocument": "过滤器总装图",
      "items": [
        28,
        30
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "216"
        },
        {
          "key": "H",
          "label": "高度",
          "value": "约 220"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "约 120"
        },
        {
          "key": "D0",
          "label": "阀体外径",
          "value": "160"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "160"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "108"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "82.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "60.33"
        },
        {
          "key": "n-M",
          "label": "端部螺纹孔",
          "value": "4 × M24"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p05-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p05-r02",
      "family": "sbl-rtj",
      "group": "filters",
      "name": "SBL 篮式过滤器",
      "nps": "1½″",
      "npsValue": 1.5,
      "class": 2500,
      "connection": "RTJ",
      "page": 5,
      "sourceDocument": "过滤器总装图",
      "items": [
        7,
        8,
        9
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "254"
        },
        {
          "key": "H",
          "label": "高度",
          "value": "约 285"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "约 165"
        },
        {
          "key": "D0",
          "label": "阀体外径",
          "value": "205"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "205"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "146"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "114"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "82.55"
        },
        {
          "key": "n-M",
          "label": "端部螺纹孔",
          "value": "4 × M30"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        }
      ],
      "asset": "models/p05-r02.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p06-r01",
      "family": "sbl-rtj",
      "group": "filters",
      "name": "SBL 篮式过滤器 · 铸造法兰式",
      "nps": "2″",
      "npsValue": 2,
      "class": 2500,
      "connection": "RTJ",
      "page": 6,
      "sourceDocument": "过滤器总装图",
      "items": [
        18,
        32
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "451"
        },
        {
          "key": "H",
          "label": "高度",
          "value": "约 300"
        },
        {
          "key": "H1",
          "label": "主管中心高度",
          "value": "约 190"
        },
        {
          "key": "D0",
          "label": "阀体外径",
          "value": "159"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "235"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "171.4"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "133"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "101.6"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "8 × Ø29"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "50.9"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        }
      ],
      "asset": "models/p06-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p07-r01",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 150,
      "connection": "RF",
      "page": 7,
      "sourceDocument": "过滤器总装图",
      "items": [
        3
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "134 ± 2"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 60"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "90"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "60.3"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "34.9"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "8.0"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p07-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p07-r02",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 150,
      "connection": "RF",
      "page": 7,
      "sourceDocument": "过滤器总装图",
      "items": [
        2,
        5,
        7,
        13
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "142 ± 2"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 70"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "100"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "69.9"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "42.9"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "8.9"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p07-r02.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p07-r03",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 150,
      "connection": "RF",
      "page": 7,
      "sourceDocument": "过滤器总装图",
      "items": [
        1,
        4,
        8,
        9,
        10,
        11,
        12,
        15,
        18
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "152 ± 2"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 70"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "110"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "79.4"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "50.8"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "9.6"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p07-r03.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p07-r04",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1½″",
      "npsValue": 1.5,
      "class": 150,
      "connection": "RF",
      "page": 7,
      "sourceDocument": "过滤器总装图",
      "items": [
        17,
        19
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "200 ± 2"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 90"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "125"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "98.4"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "73"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "12.7"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p07-r04.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p07-r05",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "page": 7,
      "sourceDocument": "过滤器总装图",
      "items": [
        16
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "217 ± 2"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 105"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "150"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "120.7"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "92.1"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "14.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/p07-r05.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p08-r01",
      "family": "y-rf",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1½″",
      "npsValue": 1.5,
      "class": 600,
      "connection": "RF",
      "page": 8,
      "sourceDocument": "过滤器总装图",
      "items": [
        6
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "251 ± 3"
        },
        {
          "key": "H",
          "label": "主管中心至斜盖最低点",
          "value": "约 130"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "155"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "114.3"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "73"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø22"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "22.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "7"
        }
      ],
      "asset": "models/p08-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "p09-r01",
      "family": "y-rtj",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 1500,
      "connection": "RTJ",
      "page": 9,
      "sourceDocument": "过滤器总装图",
      "items": [
        14
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "229 ± 2"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "130"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "88.9"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "66.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "44.45"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø22"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "25.4"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p09-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 图纸未给斜阀盖高度。",
      "flow": "left",
      "defaultView": "iso"
    },
    {
      "id": "p09-r02",
      "family": "y-rtj",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 1500,
      "connection": "RTJ",
      "page": 9,
      "sourceDocument": "过滤器总装图",
      "items": [
        26
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "254 ± 2"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "149"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "101.6"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "71.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "50.8"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø26"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "28.6"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p09-r02.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 图纸未给斜阀盖高度。",
      "flow": "left",
      "defaultView": "iso"
    },
    {
      "id": "p10-r01",
      "family": "y-rtj",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1″",
      "npsValue": 1,
      "class": 2500,
      "connection": "RTJ",
      "page": 10,
      "sourceDocument": "过滤器总装图",
      "items": [
        20,
        21,
        22
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "308 ± 2"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "159"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "108"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "82.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "60.33"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø26"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "35.1"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        }
      ],
      "asset": "models/p10-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 图纸未给斜阀盖高度。",
      "flow": "left",
      "defaultView": "iso"
    },
    {
      "id": "p10-r02",
      "family": "y-rtj",
      "group": "filters",
      "name": "GL41W Y 型过滤器",
      "nps": "1½″",
      "npsValue": 1.5,
      "class": 2500,
      "connection": "RTJ",
      "page": 10,
      "sourceDocument": "过滤器总装图",
      "items": [
        23,
        24,
        25
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "387 ± 2"
        },
        {
          "key": "D",
          "label": "端部外径",
          "value": "203"
        },
        {
          "key": "D1",
          "label": "孔中心圆直径",
          "value": "146"
        },
        {
          "key": "D2",
          "label": "端面尺寸",
          "value": "114"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "82.55"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø32"
        },
        {
          "key": "C",
          "label": "端部法兰厚度",
          "value": "44.4"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        }
      ],
      "asset": "models/p10-r02.js",
      "sourceNotes": "图纸未标注的外形、壁厚和滤网孔按示意建模。 图纸未给斜阀盖高度。",
      "flow": "left",
      "defaultView": "iso"
    },
    {
      "id": "v01-r01",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "19",
        "39",
        "52",
        "214",
        "234"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "178"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "150"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "120.7"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "92.1"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "14.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v01-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v01-r02",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "3″",
      "npsValue": 3,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "37",
        "49",
        "215",
        "232"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "203"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "190"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "152.4"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "127"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "17.5"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v01-r02.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v01-r03",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "4″",
      "npsValue": 4,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "20",
        "38",
        "50",
        "216",
        "233"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "229"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "230"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "190.5"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "157.2"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "8 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "22.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v01-r03.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v02-r01",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A351 CF8M",
      "page": 2,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "3",
        "7",
        "11",
        "15",
        "24",
        "28",
        "30",
        "31",
        "34",
        "45",
        "55",
        "59",
        "63",
        "67",
        "132",
        "146",
        "152",
        "198",
        "202",
        "206",
        "210",
        "220",
        "224",
        "226",
        "229",
        "252",
        "277",
        "289"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "178"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "150"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "120.7"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "92.1"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "14.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v02-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v03-r01",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 300,
      "connection": "RF",
      "material": "ASTM A351 CF8M",
      "page": 3,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "4",
        "8",
        "12",
        "16",
        "25",
        "29",
        "32",
        "46",
        "56",
        "60",
        "64",
        "68",
        "199",
        "203",
        "207",
        "211",
        "221",
        "225",
        "227"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "216"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "165"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "127"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "92.1"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "8 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "20.7"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v03-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v04-r01",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q41F 球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A351 CF8M",
      "page": 4,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "17",
        "33",
        "47",
        "212",
        "228"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "108"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "90"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆",
          "value": "60.3"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "34.9"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "9.6"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        }
      ],
      "asset": "models/v04-r01.js",
      "sourceNotes": "图纸未标注的外形、壁厚及内部细节按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v05-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "1″",
      "npsValue": 1.0,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 5,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "1",
        "5",
        "9",
        "13",
        "22",
        "26",
        "43",
        "53",
        "57",
        "61",
        "65",
        "196",
        "200",
        "204",
        "208",
        "218",
        "222"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "127 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "33.9"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v05-r01.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A105。",
        "两端承插焊，D 为承口内径，J 为承插深度。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v06-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61/11F 球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 800,
      "connection": "SW×FNPT",
      "material": "",
      "page": 6,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "2",
        "6",
        "10",
        "14",
        "18",
        "23",
        "27",
        "36",
        "44",
        "48",
        "54",
        "58",
        "62",
        "66",
        "197",
        "201",
        "205",
        "209",
        "213",
        "219",
        "223",
        "231"
      ],
      "dimensions": [
        {
          "key": "FNPT",
          "label": "内螺纹公称口径",
          "value": "3/4"
        },
        {
          "key": "L",
          "label": "端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "27.2"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v06-r01.js",
      "sourceNotes": [
        "图签型号 Q61/11F。主体及阀盖材料为 ASTM A105。",
        "左端承插焊，右端为 FNPT 且带丝堵。丝堵、螺纹及未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v07-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 7,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "70",
        "71",
        "72",
        "74",
        "76",
        "77",
        "80",
        "81",
        "82",
        "84",
        "85",
        "86",
        "89",
        "90",
        "92",
        "93",
        "99",
        "105",
        "106",
        "108",
        "109",
        "112",
        "113",
        "114",
        "116",
        "117",
        "118",
        "126",
        "140",
        "162",
        "163",
        "164",
        "166",
        "167",
        "168",
        "171",
        "172",
        "173",
        "175",
        "176",
        "177",
        "180",
        "181",
        "183",
        "184",
        "188",
        "189",
        "190",
        "192",
        "193",
        "194",
        "237",
        "238",
        "240",
        "241",
        "255",
        "256",
        "258",
        "259",
        "262",
        "263",
        "265",
        "266",
        "280",
        "281",
        "283",
        "284"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "92 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "21.8"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "9.5"
        }
      ],
      "asset": "models/v07-r01.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "两端承插焊，D 为承口内径，J 为承插深度。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v07-r02",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 7,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "75"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "27.2"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v07-r02.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "两端承插焊，D 为承口内径，J 为承插深度。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v07-r03",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "1″",
      "npsValue": 1.0,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 7,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "69",
        "73",
        "79",
        "83",
        "88",
        "91",
        "98",
        "104",
        "107",
        "111",
        "115",
        "125",
        "133",
        "139",
        "147",
        "161",
        "165",
        "170",
        "174",
        "179",
        "182",
        "187",
        "191",
        "236",
        "239",
        "246",
        "253",
        "254",
        "257",
        "261",
        "264",
        "271",
        "278",
        "279",
        "282"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "127 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "33.9"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v07-r03.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "两端承插焊，D 为承口内径，J 为承插深度。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v08-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61/11F 球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 800,
      "connection": "SW×FNPT",
      "material": "",
      "page": 8,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "153"
      ],
      "dimensions": [
        {
          "key": "FNPT",
          "label": "内螺纹公称口径",
          "value": "3/4"
        },
        {
          "key": "L",
          "label": "端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "27.2"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v08-r01.js",
      "sourceNotes": [
        "图签型号 Q61/11F。主体及阀盖材料为 ASTM A182 F316L。",
        "左端承插焊，右端为 FNPT 且带丝堵。丝堵、螺纹及未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v09-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "1″",
      "npsValue": 1.0,
      "class": 900,
      "connection": "BW",
      "material": "",
      "page": 9,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "124",
        "138"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "127 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "33.4"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "9.09"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        },
        {
          "key": "",
          "label": "端部加工长",
          "value": "25"
        },
        {
          "key": "",
          "label": "坡口角度",
          "value": "37.5°"
        },
        {
          "key": "",
          "label": "钝边",
          "value": "1.6 ± 0.8"
        }
      ],
      "asset": "models/v09-r01.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "图中 L 量至阀体接长基准，左右各另接长 75 mm。焊口端部加工长 25 mm，坡口 37.5°，钝边 1.6±0.8 mm。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v10-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "1″",
      "npsValue": 1.0,
      "class": 1500,
      "connection": "BW",
      "material": "",
      "page": 10,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "95",
        "96",
        "97",
        "100",
        "101",
        "103",
        "120",
        "121",
        "122",
        "123",
        "127",
        "128",
        "129",
        "131",
        "134",
        "135",
        "136",
        "137",
        "141",
        "142",
        "143",
        "145"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "127 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "33.4"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "9.09"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        },
        {
          "key": "",
          "label": "端部加工长",
          "value": "25"
        },
        {
          "key": "",
          "label": "坡口角度",
          "value": "37.5°"
        },
        {
          "key": "",
          "label": "钝边",
          "value": "1.6 ± 0.8"
        }
      ],
      "asset": "models/v10-r01.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "图中 L 量至阀体接长基准，左右各另接长 75 mm。焊口端部加工长 25 mm，坡口 37.5°，钝边 1.6±0.8 mm。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v11-r01",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 2500,
      "connection": "BW",
      "material": "",
      "page": 11,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "149",
        "150",
        "151",
        "156",
        "157",
        "244",
        "245",
        "247",
        "249",
        "251",
        "269",
        "270",
        "272",
        "274",
        "276",
        "287",
        "288",
        "292"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "21.3"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "7.47"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        },
        {
          "key": "",
          "label": "端部加工长",
          "value": "25"
        },
        {
          "key": "",
          "label": "坡口角度",
          "value": "37.5°"
        },
        {
          "key": "",
          "label": "钝边",
          "value": "1.6 ± 0.8"
        }
      ],
      "asset": "models/v11-r01.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "图中 L 量至阀体接长基准，左右各另接长 75 mm。焊口端部加工长 25 mm，坡口 37.5°，钝边 1.6±0.8 mm。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v11-r02",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 2500,
      "connection": "BW",
      "material": "",
      "page": 11,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "160",
        "248",
        "273"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "26.7"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "7.82"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        },
        {
          "key": "",
          "label": "端部加工长",
          "value": "25"
        },
        {
          "key": "",
          "label": "坡口角度",
          "value": "37.5°"
        },
        {
          "key": "",
          "label": "钝边",
          "value": "1.6 ± 0.8"
        }
      ],
      "asset": "models/v11-r02.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "图中 L 量至阀体接长基准，左右各另接长 75 mm。焊口端部加工长 25 mm，坡口 37.5°，钝边 1.6±0.8 mm。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v11-r03",
      "family": "ball-welded",
      "group": "process",
      "name": "Q61F 球阀",
      "nps": "1″",
      "npsValue": 1.0,
      "class": 2500,
      "connection": "BW",
      "material": "",
      "page": 11,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "155",
        "243",
        "268",
        "291"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "127 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "33.4"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "9.09"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        },
        {
          "key": "",
          "label": "端部加工长",
          "value": "25"
        },
        {
          "key": "",
          "label": "坡口角度",
          "value": "37.5°"
        },
        {
          "key": "",
          "label": "钝边",
          "value": "1.6 ± 0.8"
        }
      ],
      "asset": "models/v11-r03.js",
      "sourceNotes": [
        "图签型号 Q61F。主体及阀盖材料为 ASTM A182 F316L。",
        "图中 L 量至阀体接长基准，左右各另接长 75 mm。焊口端部加工长 25 mm，坡口 37.5°，钝边 1.6±0.8 mm。未标注的细部尺寸为示意。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v12-r01",
      "family": "ball-flanged",
      "group": "process",
      "name": "Q47F 球阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 2500,
      "connection": "RTJ",
      "material": "ASTM A182 F316L",
      "page": 12,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "148",
        "154",
        "158",
        "286",
        "290"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "454"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "235"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆",
          "value": "171.4"
        },
        {
          "key": "R",
          "label": "图纸尺寸",
          "value": "133"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "101.6"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "50.8"
        },
        {
          "key": "n-ØZ",
          "label": "端部螺栓孔",
          "value": "8 × Ø28.5"
        }
      ],
      "asset": "models/v12-r01.js",
      "sourceNotes": "RTJ 槽截面斜角 23°，原图 K 为螺栓孔中心圆、R 为端面台阶直径、n-Z 为孔数与孔径。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "v13-r01",
      "family": "globe",
      "group": "process",
      "name": "J41Y 截止阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "material": "",
      "page": 13,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "21",
        "40",
        "41",
        "51",
        "217",
        "235"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "203"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "150"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆",
          "value": "120.7"
        },
        {
          "key": "d",
          "label": "端部密封面直径",
          "value": "92.1"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "14.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        },
        {
          "key": "",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        }
      ],
      "asset": "models/v13-r01.js",
      "sourceNotes": "保留手轮、阀杆和阀瓣。外形及其他未标尺寸按图示结构估算。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v14-r01",
      "family": "globe",
      "group": "process",
      "name": "J61Y 截止阀",
      "nps": "1″",
      "npsValue": 1,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 14,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "42"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "33.9"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v14-r01.js",
      "sourceNotes": "保留手轮、阀杆和阀瓣。外形及其他未标尺寸按图示结构估算。D 为承插孔直径，J 为承插深度。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v15-r01",
      "family": "check",
      "group": "process",
      "name": "H61Y 升降式止回阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 15,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "87",
        "110",
        "119",
        "185",
        "242",
        "260",
        "267",
        "285"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "79 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "21.8"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "9.5"
        }
      ],
      "asset": "models/v15-r01.js",
      "sourceNotes": "保留升降阀瓣和弹簧。外形及其他未标尺寸按图示结构估算。D 为承插孔直径，J 为承插深度。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v15-r02",
      "family": "check",
      "group": "process",
      "name": "H61Y 升降式止回阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 15,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "169"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "92 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "27.2"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v15-r02.js",
      "sourceNotes": "保留升降阀瓣和弹簧。外形及其他未标尺寸按图示结构估算。D 为承插孔直径，J 为承插深度。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v15-r03",
      "family": "check",
      "group": "process",
      "name": "H61Y 升降式止回阀",
      "nps": "1″",
      "npsValue": 1,
      "class": 800,
      "connection": "SW",
      "material": "",
      "page": 15,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "78",
        "94",
        "178",
        "186",
        "195"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "承插口内径",
          "value": "33.9"
        },
        {
          "key": "J",
          "label": "承插深度",
          "value": "12.5"
        }
      ],
      "asset": "models/v15-r03.js",
      "sourceNotes": "保留升降阀瓣和弹簧。外形及其他未标尺寸按图示结构估算。D 为承插孔直径，J 为承插深度。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v16-r01",
      "family": "check",
      "group": "process",
      "name": "H61Y 升降式止回阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 1500,
      "connection": "BW",
      "material": "",
      "page": 16,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "102",
        "130",
        "144"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "111 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "21.3"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "7.47"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        }
      ],
      "asset": "models/v16-r01.js",
      "sourceNotes": "保留升降阀瓣和弹簧。外形及其他未标尺寸按图示结构估算。L 为中间阀体长度，两端各延长 75 mm。端部直段 25 mm，坡口 37.5°，钝边 1.6 ± 0.8 mm。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v17-r01",
      "family": "check",
      "group": "process",
      "name": "H61Y 升降式止回阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 2500,
      "connection": "BW",
      "material": "",
      "page": 17,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "250",
        "275"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "150 ± 2"
        },
        {
          "key": "D",
          "label": "焊端外径",
          "value": "26.7"
        },
        {
          "key": "T",
          "label": "焊端壁厚",
          "value": "7.82"
        },
        {
          "key": "Pipe NO.",
          "label": "管壁系列",
          "value": "Sch:XXS"
        },
        {
          "key": "",
          "label": "每端接长",
          "value": "75"
        }
      ],
      "asset": "models/v17-r01.js",
      "sourceNotes": "保留升降阀瓣和弹簧。外形及其他未标尺寸按图示结构估算。L 为中间阀体长度，两端各延长 75 mm。端部直段 25 mm，坡口 37.5°，钝边 1.6 ± 0.8 mm。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v18-r01",
      "family": "check",
      "group": "process",
      "name": "H44Y 旋启式止回阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "material": "",
      "page": 18,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "35",
        "230"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "203"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "150"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆",
          "value": "120.7"
        },
        {
          "key": "d",
          "label": "端部密封面直径",
          "value": "92.1"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "14.3"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "2"
        },
        {
          "key": "",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        }
      ],
      "asset": "models/v18-r01.js",
      "sourceNotes": "保留阀瓣、摇杆和销轴。外形及其他未标尺寸按图示结构估算。",
      "flow": "right",
      "defaultView": "iso"
    },
    {
      "id": "v19-r01",
      "family": "check",
      "group": "process",
      "name": "H44Y 旋启式止回阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 2500,
      "connection": "RTJ",
      "material": "",
      "page": 19,
      "sourceDocument": "工艺阀门总装图",
      "items": [
        "159"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "端面间距",
          "value": "454"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "235"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆",
          "value": "171.4"
        },
        {
          "key": "d",
          "label": "端部密封面直径",
          "value": "133"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "101.6"
        },
        {
          "key": "",
          "label": "端部螺栓孔",
          "value": "8 × Ø29"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "50.8"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        }
      ],
      "asset": "models/v19-r01.js",
      "sourceNotes": "保留阀瓣、摇杆和销轴。外形及其他未标尺寸按图示结构估算。",
      "flow": "left",
      "defaultView": "iso"
    },
    {
      "id": "m01-r01",
      "group": "mov",
      "family": "mov-rtj",
      "name": "Q947F 电动固定球阀",
      "nps": "2″",
      "npsValue": 2,
      "class": 2500,
      "connection": "RTJ",
      "page": 1,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "26"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "454"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "235"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "171.4"
        },
        {
          "key": "R",
          "label": "密封面外径",
          "value": "133"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "101.6"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "7.92"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "11.91"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "50.8"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "8 × Ø28.5"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "220 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "309"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "430"
        }
      ],
      "asset": "models/m01-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m02-r01",
      "group": "mov",
      "family": "mov-rtj",
      "name": "Q941F 电动浮动球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 2500,
      "connection": "RTJ",
      "page": 2,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "33",
        "36"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "273"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "140"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "95.2"
        },
        {
          "key": "R",
          "label": "密封面外径",
          "value": "73.2"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "50.8"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "31.8"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø22.5"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "123 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "309"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "430"
        }
      ],
      "asset": "models/m02-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m03-r01",
      "group": "mov",
      "family": "mov-rtj",
      "name": "Q941F 电动浮动球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 1500,
      "connection": "RTJ",
      "page": 3,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "13"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "216"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "121"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "82.6"
        },
        {
          "key": "R",
          "label": "密封面外径",
          "value": "60.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "39.67"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "22.4"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø22.5"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "98 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m03-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m04-r01",
      "group": "mov",
      "family": "mov-rtj",
      "name": "Q941F 电动浮动球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 900,
      "connection": "RTJ",
      "page": 4,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "21",
        "24",
        "25"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "216"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "121"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "82.6"
        },
        {
          "key": "R",
          "label": "密封面外径",
          "value": "60.5"
        },
        {
          "key": "P",
          "label": "RTJ 槽节径",
          "value": "39.67"
        },
        {
          "key": "E",
          "label": "RTJ 槽深",
          "value": "6.35"
        },
        {
          "key": "F",
          "label": "RTJ 槽口宽度",
          "value": "8.74"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "22.4"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø22.5"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "98 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m04-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m05-r01",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 600,
      "connection": "RF",
      "page": 5,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "32",
        "34",
        "37"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "165"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "95"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "66.5"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "35.1"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "14.2"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "6.4"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "85 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m05-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m05-r02",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "1″",
      "npsValue": 1,
      "class": 600,
      "connection": "RF",
      "page": 5,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "5"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "216"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "124"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "88.9"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "50.8"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "17.5"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "6.4"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "100 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m05-r02.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m06-r01",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "½″",
      "npsValue": 0.5,
      "class": 150,
      "connection": "RF",
      "page": 6,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "2",
        "4",
        "6",
        "11",
        "12",
        "14",
        "17",
        "19",
        "22",
        "23",
        "29",
        "35"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "108"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "89"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "60.5"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "35.1"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "7.9"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "85 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m06-r01.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m06-r02",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "¾″",
      "npsValue": 0.75,
      "class": 150,
      "connection": "RF",
      "page": 6,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "1",
        "3",
        "7",
        "8",
        "9",
        "10",
        "27"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "117"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "99"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "69.8"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "42.9"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "8.6"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø16"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "95 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m06-r02.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m06-r03",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "1″",
      "npsValue": 1,
      "class": 150,
      "connection": "RF",
      "page": 6,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "16",
        "18",
        "20",
        "28",
        "30",
        "31"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "127"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "108"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "79.2"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "50.8"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "9.7"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø15"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "100 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m06-r03.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "m06-r04",
      "group": "mov",
      "family": "mov-rf",
      "name": "Q941F 电动浮动球阀",
      "nps": "1½″",
      "npsValue": 1.5,
      "class": 600,
      "connection": "RF",
      "page": 6,
      "sourceDocument": "MOV 阀总装图",
      "items": [
        "15"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "阀体端面间距",
          "value": "165"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "127"
        },
        {
          "key": "K",
          "label": "螺栓孔中心圆直径",
          "value": "98.6"
        },
        {
          "key": "R",
          "label": "RF 突面直径",
          "value": "73"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "12.7"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        },
        {
          "key": "n-Z",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "H",
          "label": "主管中心至执行器安装面",
          "value": "120 ± 10"
        },
        {
          "key": "H1",
          "label": "执行器高度",
          "value": "269"
        },
        {
          "key": "W",
          "label": "执行器总宽度",
          "value": "400"
        }
      ],
      "asset": "models/m06-r04.js",
      "sourceNotes": [
        "执行器及未标注的细部按总装图外形示意建模。",
        "第 6 页 Item 15 的规格表标 600LB，图签标 CL150。模型压力等级按该 Item 表列 CL600 暂归类。"
      ],
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "a01-r01",
      "group": "flame",
      "family": "flame-rf",
      "name": "ZCZHQ-II 阻火器",
      "nps": "2″",
      "npsValue": 2,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "阻火器总装图",
      "items": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "12",
        "13",
        "14",
        "15",
        "16",
        "17",
        "20",
        "21",
        "22",
        "23",
        "25",
        "26",
        "28",
        "29",
        "30",
        "31",
        "32",
        "33",
        "34",
        "35",
        "36",
        "38",
        "39"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "241 ± 2"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "152"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆直径",
          "value": "120.6"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "91.9"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "17.5"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        }
      ],
      "asset": "models/a01-r01.js",
      "step": "models/ZCZHQ-II_CL150_NPS2_RF.step",
      "sourceNotes": "图纸标注阀体为 ASTM A216 WCB、阻火网为 SS316L。未标注的阀体细节和阻火网结构按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "a01-r02",
      "group": "flame",
      "family": "flame-rf",
      "name": "ZCZHQ-II 阻火器",
      "nps": "3″",
      "npsValue": 3,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "阻火器总装图",
      "items": [
        "18"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "250 ± 2"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "190"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆直径",
          "value": "152.4"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "127"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "4 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "22.4"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        }
      ],
      "asset": "models/a01-r02.js",
      "step": "models/ZCZHQ-II_CL150_NPS3_RF.step",
      "sourceNotes": "图纸标注阀体为 ASTM A216 WCB、阻火网为 SS316L。未标注的阀体细节和阻火网结构按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    },
    {
      "id": "a01-r03",
      "group": "flame",
      "family": "flame-rf",
      "name": "ZCZHQ-II 阻火器",
      "nps": "4″",
      "npsValue": 4,
      "class": 150,
      "connection": "RF",
      "material": "ASTM A216 WCB",
      "page": 1,
      "sourceDocument": "阻火器总装图",
      "items": [
        "11",
        "19",
        "24",
        "27",
        "37"
      ],
      "dimensions": [
        {
          "key": "L",
          "label": "连接端面间距",
          "value": "254 ± 2"
        },
        {
          "key": "D",
          "label": "端法兰外径",
          "value": "229"
        },
        {
          "key": "D1",
          "label": "螺栓孔中心圆直径",
          "value": "190.5"
        },
        {
          "key": "D2",
          "label": "RF 突面直径",
          "value": "157.2"
        },
        {
          "key": "n-Ød",
          "label": "端部螺栓孔",
          "value": "8 × Ø19"
        },
        {
          "key": "C",
          "label": "端法兰厚度",
          "value": "22.4"
        },
        {
          "key": "f",
          "label": "RF 突面高度",
          "value": "1.5"
        }
      ],
      "asset": "models/a01-r03.js",
      "step": "models/ZCZHQ-II_CL150_NPS4_RF.step",
      "sourceNotes": "图纸标注阀体为 ASTM A216 WCB、阻火网为 SS316L。未标注的阀体细节和阻火网结构按示意建模。",
      "flow": "bidirectional",
      "defaultView": "iso"
    }
  ]
};
