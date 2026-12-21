# R067「複習六十七」生成資料包

- 套件狀態：asset-complete-package
- 課序：L540 → R067 → R068 → L541
- 可用字：L001–L540。L540「瓜」已進入 main，兩課可用字與正式字表相符。
- 覆蓋：L511–L540，兩課合計 30／30 字。按 鈴 趕 搭 乘 票 除 旅 遊 戲 導 弄 丟 撿 失 敗 勝 負 責 任 性 命 格 式 形 狀 告 訴 苦 瓜
- 每課五句、五題。複習介面為看圖聽句子與句子遊戲。
- S02 採核准的遊樂園套票場景。S04 採核准的成人戲曲演員。

## 核准句子

```json
[
  {
    "id": "R067-S01",
    "text": "快到站了，趕緊按鈴！",
    "spokenText": "快到站了趕緊按鈴",
    "displayLines": [
      "快到站了，",
      "趕緊按鈴！"
    ],
    "focusChar": "鈴",
    "imageNotes": "公車內，主角女孩見前方站點將到，固定媽媽提醒她趕緊按下車鈴。",
    "imagePrompt": "方形構圖，依 L058 鉛筆水彩畫風與精修人物比例，使用適用的固定角色參考圖。畫面無可讀文字或數字。公車內，主角女孩見前方站點將到，固定媽媽提醒她趕緊按下車鈴。"
  },
  {
    "id": "R067-S02",
    "text": "買了套票，任一種都能搭乘。",
    "spokenText": "買了套票任一種都能搭乘",
    "displayLines": [
      "買了套票，",
      "任一種",
      "都能搭乘。"
    ],
    "focusChar": "乘",
    "imageNotes": "遊樂園售票窗口，成人售票人員一手拿套票，另一手指向背景清楚可見的摩天輪、旋轉木馬和小火車，向主角女孩及爸爸解釋三種都可搭。不是船票。",
    "imagePrompt": "方形構圖，依 L058 鉛筆水彩畫風與精修人物比例，使用適用的固定角色參考圖。畫面無可讀文字或數字。遊樂園售票窗口，成人售票人員一手拿套票，另一手指向背景清楚可見的摩天輪、旋轉木馬和小火車，向主角女孩及爸爸解釋三種都可搭。不是船票。"
  },
  {
    "id": "R067-S03",
    "text": "旅客跟著導遊走進山洞。",
    "spokenText": "旅客跟著導遊走進山洞",
    "displayLines": [
      "旅客跟著導遊",
      "走進山洞。"
    ],
    "focusChar": "導",
    "imageNotes": "手持小旗的成人導遊帶一隊旅客依序走進天然山洞，入口明顯。",
    "imagePrompt": "方形構圖，依 L058 鉛筆水彩畫風與精修人物比例，使用適用的固定角色參考圖。畫面無可讀文字或數字。手持小旗的成人導遊帶一隊旅客依序走進天然山洞，入口明顯。"
  },
  {
    "id": "R067-S04",
    "text": "他戴著瓜皮帽上台唱戲。",
    "spokenText": "他戴著瓜皮帽上台唱戲",
    "displayLines": [
      "他戴著瓜皮帽",
      "上台唱戲。"
    ],
    "focusChar": "戲",
    "imageNotes": "傳統戲曲舞台，成人演員穿古裝長袍，戴與戲服底色相同的藍色瓜皮帽（圓貼頭頂、紅帽結，帽緣與黑髮清楚區分），上台唱戲，非水果皮。",
    "imagePrompt": "方形構圖，依 L058 鉛筆水彩畫風與精修人物比例，使用適用的固定角色參考圖。畫面無可讀文字或數字。傳統戲曲舞台，成人演員穿古裝長袍，戴與戲服底色相同的藍色瓜皮帽（圓貼頭頂、紅帽結，帽緣與黑髮清楚區分），上台唱戲，非水果皮。"
  },
  {
    "id": "R067-S05",
    "text": "除了撿球，我還負責收球拍。",
    "spokenText": "除了撿球我還負責收球拍",
    "displayLines": [
      "除了撿球，",
      "我還負責",
      "收球拍。"
    ],
    "focusChar": "撿",
    "imageNotes": "網球課後，主角女孩已撿好一籃球，正在將長椅上的球拍收進器材袋。",
    "imagePrompt": "方形構圖，依 L058 鉛筆水彩畫風與精修人物比例，使用適用的固定角色參考圖。畫面無可讀文字或數字。網球課後，主角女孩已撿好一籃球，正在將長椅上的球拍收進器材袋。"
  }
]
```

## 句子遊戲

```json
[
  {
    "id": "R067-G01",
    "type": "find-character",
    "sentenceId": "R067-S01",
    "targetChar": "鈴",
    "targetCharIndex": 7,
    "prompt": "找出句子裡的字。"
  },
  {
    "id": "R067-G02",
    "type": "teach-character",
    "sentenceId": "R067-S03",
    "targetChar": "導",
    "targetCharIndex": 4,
    "prompt": "請你幫小兔子念。",
    "teachAudio": {
      "prefixText": "旅客跟著",
      "suffixText": "遊走進山洞",
      "prefixSrc": "/assets/reviews/R067/audio/R067-G02-prefix.m4a",
      "suffixSrc": "/assets/reviews/R067/audio/R067-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/reviews/R067/audio/R067-G02-prefix.m4a",
        "durationMs": 1625,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 400
          },
          {
            "charIndex": 1,
            "startMs": 400,
            "endMs": 860
          },
          {
            "charIndex": 2,
            "startMs": 1300,
            "endMs": 1320
          },
          {
            "charIndex": 3,
            "startMs": 1320,
            "endMs": 1440
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/reviews/R067/audio/R067-G02-suffix.m4a",
        "durationMs": 2345,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 600
          },
          {
            "charIndex": 1,
            "startMs": 600,
            "endMs": 980
          },
          {
            "charIndex": 2,
            "startMs": 980,
            "endMs": 1600
          },
          {
            "charIndex": 3,
            "startMs": 1600,
            "endMs": 1980
          },
          {
            "charIndex": 4,
            "startMs": 1980,
            "endMs": 2100
          }
        ]
      }
    }
  },
  {
    "id": "R067-G03",
    "type": "missing-character",
    "sentenceId": "R067-S02",
    "targetChar": "乘",
    "targetCharIndex": 10,
    "prompt": "找回不見的字。",
    "missingIndexes": [
      10
    ],
    "options": [
      {
        "id": "R067-G03-O1",
        "text": "月",
        "correct": false
      },
      {
        "id": "R067-G03-O2",
        "text": "乘",
        "correct": true
      },
      {
        "id": "R067-G03-O3",
        "text": "早",
        "correct": false
      }
    ]
  },
  {
    "id": "R067-G04",
    "type": "partial-order",
    "sentenceId": "R067-S05",
    "targetChar": "撿",
    "targetCharIndex": 2,
    "prompt": "照順序把字卡放回去。",
    "missingIndexes": [
      8,
      9,
      10
    ],
    "options": [
      {
        "id": "R067-G04-O1",
        "text": "拍",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "R067-G04-O2",
        "text": "收",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "R067-G04-O3",
        "text": "球",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "R067-G05",
    "type": "choose-pronunciation",
    "sentenceId": "R067-S04",
    "targetChar": "戲",
    "targetCharIndex": 9,
    "prompt": "聽聽哪位朋友念對了。",
    "options": [
      {
        "id": "R067-G05-O1",
        "text": "他戴著瓜皮帽上台唱戲。",
        "correct": true,
        "spokenText": "他戴著瓜皮帽上台唱戲",
        "audioSrc": "/assets/reviews/R067/audio/R067-S04.m4a"
      },
      {
        "id": "R067-G05-O2",
        "text": "他戴著瓜皮帽上台唱歌。",
        "correct": false,
        "spokenText": "他戴著瓜皮帽上台唱歌",
        "audioSrc": "/assets/reviews/R067/audio/R067-G05-wrong-one.m4a"
      },
      {
        "id": "R067-G05-O3",
        "text": "他戴著瓜皮帽上台看戲。",
        "correct": false,
        "spokenText": "他戴著瓜皮帽上台看戲",
        "audioSrc": "/assets/reviews/R067/audio/R067-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## Production QA

- 逐張比對實際輸出的 WebP、L058 五張基準圖、精修比例例圖與適用的固定人物參考圖。
- R067-S01 style-lock PASS；cast PASS。
- R067-S02 style-lock PASS；cast PASS。
- R067-S03 style-lock PASS；cast PASS。
- R067-S04 style-lock PASS；cast PASS。
- R067-S05 style-lock PASS；cast PASS。
- S04 依本課核准畫面，採獨立的成人戲曲演員。
- 音檔逐檔轉錄共九份。只收短確認為靜音的尾端，保留語音與尾音。兩個 G05 錯句皆獨立錄製。
- Browser QA：本機預覽的瀏覽器連線逾時。已用 FFmpeg 完整解碼本課 9 份 M4A，逐檔轉錄與時間碼已核對。
- QA 範圍：課內逐字高亮、遊戲操作、G02 麥克風與回放及人工聽驗未實測。
