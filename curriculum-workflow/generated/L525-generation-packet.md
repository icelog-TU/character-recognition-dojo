# L525「失」生成資料包

## 教師核准定稿與 Production 交付

- Package status: dependency-blocked-asset-complete
- 正式邊界 L520，依賴 L521、L522、L523、L524。

```json
[
  {
    "id": "L525-S01",
    "text": "撿到失物，請交給老師。",
    "spokenText": "撿到失物請交給老師",
    "displayLines": [
      "撿到失物，",
      "請交給老師。"
    ],
    "focusChar": "失",
    "imageNotes": "教室裡主角女孩雙手把撿到的眼鏡交給固定老師，老師伸手接過。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。教室裡主角女孩雙手把撿到的眼鏡交給固定老師，老師伸手接過。"
  },
  {
    "id": "L525-S02",
    "text": "我一失手，把畫弄髒了。",
    "spokenText": "我一失手把畫弄髒了",
    "displayLines": [
      "我一失手，",
      "把畫弄髒了。"
    ],
    "focusChar": "失",
    "imageNotes": "主角女孩畫水彩時不小心碰倒洗筆杯，混濁的水淌到已畫好的作品上，女孩錯愕看著暈開的色塊。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩畫水彩時不小心碰倒洗筆杯，混濁的水淌到已畫好的作品上，女孩錯愕看著暈開的色塊。"
  },
  {
    "id": "L525-S03",
    "text": "我把車票弄丟了，怎麼辦？",
    "spokenText": "我把車票弄丟了怎麼辦",
    "displayLines": [
      "我把車票",
      "弄丟了，",
      "怎麼辦？"
    ],
    "focusChar": "丟",
    "imageNotes": "火車站驗票口前，主角女孩焦急翻找敞開的背包，抬頭向主角媽媽求助。背景可見列車，女孩手中沒有票。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。火車站驗票口前，主角女孩焦急翻找敞開的背包，抬頭向主角媽媽求助。背景可見列車，女孩手中沒有票。"
  },
  {
    "id": "L525-S04",
    "text": "糖掉地上了，撿起來丟掉。",
    "spokenText": "糖掉地上了撿起來丟掉",
    "displayLines": [
      "糖掉地上了，",
      "撿起來丟掉。"
    ],
    "focusChar": "撿",
    "imageNotes": "家中一顆未包裝的糖落在地上，主角女孩彎腰撿起，主角媽媽指向一旁垃圾桶。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。家中一顆未包裝的糖落在地上，主角女孩彎腰撿起，主角媽媽指向一旁垃圾桶。"
  },
  {
    "id": "L525-S05",
    "text": "導演要拍一場失火的戲。",
    "spokenText": "導演要拍一場失火的戲",
    "displayLines": [
      "導演要拍一場",
      "失火的戲。"
    ],
    "focusChar": "失",
    "imageNotes": "成人導演指揮攝影人員，攝影機對準模擬失火的房屋布景。用燈光和少量舞台煙霧交代拍戲情境。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。成人導演指揮攝影人員，攝影機對準模擬失火的房屋布景。用燈光和少量舞台煙霧交代拍戲情境。"
  }
]
```

## Stage 4 定稿

```json
[
  {
    "id": "L525-G01",
    "type": "find-character",
    "sentenceId": "L525-S01",
    "targetChar": "失",
    "targetCharIndex": 2,
    "prompt": "找出句子裡的「失」。"
  },
  {
    "id": "L525-G02",
    "type": "teach-character",
    "sentenceId": "L525-S02",
    "targetChar": "失",
    "targetCharIndex": 2,
    "prompt": "請你幫小兔子念這個字。",
    "teachAudio": {
      "prefixText": "我一",
      "suffixText": "手把畫弄髒了",
      "prefixSrc": "/assets/lessons/L525/audio/L525-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L525/audio/L525-G02-suffix.m4a"
    }
  },
  {
    "id": "L525-G03",
    "type": "missing-character",
    "sentenceId": "L525-S05",
    "targetChar": "失",
    "targetCharIndex": 6,
    "prompt": "找回不見的字。",
    "missingIndexes": [
      6
    ],
    "options": [
      {
        "id": "O1",
        "text": "手",
        "correct": false
      },
      {
        "id": "O2",
        "text": "失",
        "correct": true
      },
      {
        "id": "O3",
        "text": "月",
        "correct": false
      }
    ]
  },
  {
    "id": "L525-G04",
    "type": "partial-order",
    "sentenceId": "L525-S03",
    "targetChar": "丟",
    "targetCharIndex": 5,
    "prompt": "照順序把字卡放回去。",
    "missingIndexes": [
      2,
      3,
      4,
      5
    ],
    "options": [
      {
        "id": "O1",
        "text": "弄",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "O2",
        "text": "車",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "O3",
        "text": "丟",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "O4",
        "text": "票",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L525-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L525-S04",
    "targetChar": "撿",
    "targetCharIndex": 5,
    "prompt": "先聽每位朋友念，再選出念對的朋友。",
    "options": [
      {
        "id": "correct",
        "text": "糖掉地上了，撿起來丟掉。",
        "correct": true,
        "spokenText": "糖掉地上了撿起來丟掉",
        "audioSrc": "/assets/lessons/L525/audio/L525-S04.m4a"
      },
      {
        "id": "wrong-one",
        "text": "糖掉地上了，拿起來丟掉。",
        "correct": false,
        "spokenText": "糖掉地上了拿起來丟掉",
        "audioSrc": "/assets/lessons/L525/audio/L525-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "糖掉地上了，撿起來吃掉。",
        "correct": false,
        "spokenText": "糖掉地上了撿起來吃掉",
        "audioSrc": "/assets/lessons/L525/audio/L525-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## Browser QA

本機已驗證第三句從播放推進至「丟」高亮，並在 390 px 寬度預覽操作 G02 與 G05 三個朗讀按鈕。手機實機錄音與五句全程高亮同步尚未驗證。
