# L519「遊」生成資料包

## 教師核准定稿與 Production 交付

- Package status: dependency-blocked-asset-complete
- 正式邊界 L515，依賴 L516、L517、L518。

```json
[
  {
    "id": "L519-S01",
    "text": "今年全家要去日本旅遊。",
    "spokenText": "今年全家要去日本旅遊",
    "displayLines": [
      "今年全家",
      "要去日本",
      "旅遊。"
    ],
    "focusChar": "遊",
    "imageNotes": "固定主角女孩、哥哥、爸爸、媽媽一家四口正在整理行李，爸爸拿著日本風景照片，可見富士山與櫻花。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。固定主角女孩、哥哥、爸爸、媽媽一家四口正在整理行李，爸爸拿著日本風景照片，可見富士山與櫻花。"
  },
  {
    "id": "L519-S02",
    "text": "除了我，全班都去過遊樂園。",
    "spokenText": "除了我全班都去過遊樂園",
    "displayLines": [
      "除了我，",
      "全班都去過",
      "遊樂園。"
    ],
    "focusChar": "遊",
    "imageNotes": "固定老師問誰去過遊樂園，用小想像泡泡呈現摩天輪與遊樂設施。全班同學舉手，主角女孩沒有舉手，露出羨慕的表情。",
    "zhuyinOverrides": {
      "9": "ㄌㄜˋ"
    },
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。固定老師問誰去過遊樂園，用小想像泡泡呈現摩天輪與遊樂設施。全班同學舉手，主角女孩沒有舉手，露出羨慕的表情。"
  },
  {
    "id": "L519-S03",
    "text": "搭乘遊園車要另外買票嗎？",
    "spokenText": "搭乘遊園車要另外買票嗎",
    "displayLines": [
      "搭乘遊園車",
      "要另外",
      "買票嗎？"
    ],
    "focusChar": "遊",
    "imageNotes": "主角女孩與固定媽媽在園區觀光小火車旁，女孩向工作人員詢問是否另需買票。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩與固定媽媽在園區觀光小火車旁，女孩向工作人員詢問是否另需買票。"
  },
  {
    "id": "L519-S04",
    "text": "我在旅店門口看花車遊行。",
    "spokenText": "我在旅店門口看花車遊行",
    "displayLines": [
      "我在旅店門口",
      "看花車遊行。"
    ],
    "focusChar": "遊",
    "imageNotes": "主角女孩站在旅店門口，望著華麗花車和表演隊伍。",
    "zhuyinOverrides": {
      "10": "ㄒㄧㄥˊ"
    },
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩站在旅店門口，望著華麗花車和表演隊伍。"
  },
  {
    "id": "L519-S05",
    "text": "除了門票，我還拿到一張地圖。",
    "spokenText": "除了門票我還拿到一張地圖",
    "displayLines": [
      "除了門票，",
      "我還拿到",
      "一張地圖。"
    ],
    "focusChar": "票",
    "imageNotes": "主角女孩在遊樂園入口，一手拿門票，另一手展開彩色園區地圖。用摩天輪、旋轉木馬、遊園車圖案區分地圖和門票。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩在遊樂園入口，一手拿門票，另一手展開彩色園區地圖。用摩天輪、旋轉木馬、遊園車圖案區分地圖和門票。"
  }
]
```

## Stage 4 定稿

```json
[
  {
    "id": "L519-G01",
    "type": "find-character",
    "sentenceId": "L519-S01",
    "targetChar": "遊",
    "targetCharIndex": 9,
    "prompt": "找出句子裡的「遊」。"
  },
  {
    "id": "L519-G02",
    "type": "teach-character",
    "sentenceId": "L519-S02",
    "targetChar": "遊",
    "targetCharIndex": 8,
    "prompt": "請你幫小兔子念這個字。",
    "teachAudio": {
      "prefixText": "除了我全班都去過",
      "suffixText": "樂園",
      "prefixSrc": "/assets/lessons/L519/audio/L519-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L519/audio/L519-G02-suffix.m4a"
    }
  },
  {
    "id": "L519-G03",
    "type": "missing-character",
    "sentenceId": "L519-S04",
    "targetChar": "遊",
    "targetCharIndex": 9,
    "prompt": "找回不見的字。",
    "missingIndexes": [
      9
    ],
    "options": [
      {
        "id": "O1",
        "text": "玩",
        "correct": false
      },
      {
        "id": "O2",
        "text": "遊",
        "correct": true
      },
      {
        "id": "O3",
        "text": "走",
        "correct": false
      }
    ]
  },
  {
    "id": "L519-G04",
    "type": "partial-order",
    "sentenceId": "L519-S03",
    "targetChar": "遊",
    "targetCharIndex": 2,
    "prompt": "照順序把字卡放回去。",
    "missingIndexes": [
      0,
      1,
      2,
      3
    ],
    "options": [
      {
        "id": "O1",
        "text": "園",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "O2",
        "text": "乘",
        "correct": true,
        "correctOrder": 1
      },
      {
        "id": "O3",
        "text": "搭",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "O4",
        "text": "遊",
        "correct": true,
        "correctOrder": 2
      }
    ]
  },
  {
    "id": "L519-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L519-S05",
    "targetChar": "票",
    "targetCharIndex": 3,
    "prompt": "先聽每位朋友念，再選出念對的朋友。",
    "options": [
      {
        "id": "correct",
        "text": "除了門票，我還拿到一張地圖。",
        "correct": true,
        "spokenText": "除了門票我還拿到一張地圖",
        "audioSrc": "/assets/lessons/L519/audio/L519-S05.m4a"
      },
      {
        "id": "wrong-one",
        "text": "除了車票，我還拿到一張地圖。",
        "correct": false,
        "spokenText": "除了車票我還拿到一張地圖",
        "audioSrc": "/assets/lessons/L519/audio/L519-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "除了門票，我還拿到一張畫紙。",
        "correct": false,
        "spokenText": "除了門票我還拿到一張畫紙",
        "audioSrc": "/assets/lessons/L519/audio/L519-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## Browser QA

本機確認五張圖載入，第二句由首字高亮推進到「樂」。手機寬度預覽已操作 G05 的三個朗讀按鈕。手機實機錄音及每句完整高亮同步尚未驗證。
