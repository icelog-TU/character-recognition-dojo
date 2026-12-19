# L530「任」生成資料包

## 教師核准定稿與 Production 交付

- Package status: dependency-blocked-asset-complete
- 正式邊界 L525，依賴 R065、R066 與 L526–L529。

```json
[
  {
    "id": "L530-S01",
    "text": "照顧菜園是我的責任。",
    "spokenText": "照顧菜園是我的責任",
    "displayLines": [
      "照顧菜園",
      "是我的責任。"
    ],
    "focusChar": "任",
    "imageNotes": "主角女孩認真地拿澆水壺替菜園裡一排排的蔬菜澆水。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩認真地拿澆水壺替菜園裡一排排的蔬菜澆水。"
  },
  {
    "id": "L530-S02",
    "text": "我負責記下每場的勝負。",
    "spokenText": "我負責記下每場的勝負",
    "displayLines": [
      "我負責記下",
      "每場的勝負。"
    ],
    "focusChar": "負",
    "imageNotes": "校內下棋比賽，多桌同學兩兩對弈。主角女孩是紀錄員，站在一旁拿筆和紀錄板記下結果，板背朝鏡頭。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。校內下棋比賽，多桌同學兩兩對弈。主角女孩是紀錄員，站在一旁拿筆和紀錄板記下結果，板背朝鏡頭。"
  },
  {
    "id": "L530-S03",
    "text": "大家信任我，選我當班長。",
    "spokenText": "大家信任我選我當班長",
    "displayLines": [
      "大家信任我，",
      "選我當班長。"
    ],
    "focusChar": "任",
    "imageNotes": "固定老師主持班長選舉，主角女孩站在講台旁，許多同學舉手支持她。",
    "zhuyinOverrides": {
      "7": "ㄉㄤ",
      "9": "ㄓㄤˇ"
    },
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。固定老師主持班長選舉，主角女孩站在講台旁，許多同學舉手支持她。"
  },
  {
    "id": "L530-S04",
    "text": "失敗了，換個方法再試試！",
    "spokenText": "失敗了換個方法再試試",
    "displayLines": [
      "失敗了，",
      "換個方法",
      "再試試！"
    ],
    "focusChar": "敗",
    "imageNotes": "固定小光依 xiaoguang.webp。積木橋面塌了，老師鼓勵他移動橋墩再試一次，畫面可見橋面和支撐積木的位置。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。固定小光依 xiaoguang.webp。積木橋面塌了，老師鼓勵他移動橋墩再試一次，畫面可見橋面和支撐積木的位置。"
  },
  {
    "id": "L530-S05",
    "text": "勝出的人可以任選一本書。",
    "spokenText": "勝出的人可以任選一本書",
    "displayLines": [
      "勝出的人",
      "可以任選",
      "一本書。"
    ],
    "focusChar": "任",
    "imageNotes": "說故事比賽後，獲勝的小月戴著獎牌，一手拿金色獎盃，另一手從多本童書中挑一本當獎品。老師伸手示意她自由選擇。小月依 xiaoyue.webp，童書封面以圖畫呈現，獎盃獎牌均無字。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。說故事比賽後，獲勝的小月戴著獎牌，一手拿金色獎盃，另一手從多本童書中挑一本當獎品。老師伸手示意她自由選擇。小月依 xiaoyue.webp，童書封面以圖畫呈現，獎盃獎牌均無字。"
  }
]
```

## Stage 4 定稿

```json
[
  {
    "id": "L530-G01",
    "type": "find-character",
    "sentenceId": "L530-S01",
    "targetChar": "任",
    "targetCharIndex": 8,
    "prompt": "找出句子裡的「任」。"
  },
  {
    "id": "L530-G02",
    "type": "teach-character",
    "sentenceId": "L530-S03",
    "targetChar": "任",
    "targetCharIndex": 3,
    "prompt": "請你幫小兔子念這個字。",
    "teachAudio": {
      "prefixText": "大家信",
      "suffixText": "我選我當班長",
      "prefixSrc": "/assets/lessons/L530/audio/L530-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L530/audio/L530-G02-suffix.m4a"
    }
  },
  {
    "id": "L530-G03",
    "type": "missing-character",
    "sentenceId": "L530-S05",
    "targetChar": "任",
    "targetCharIndex": 6,
    "prompt": "找回不見的字。",
    "missingIndexes": [
      6
    ],
    "options": [
      {
        "id": "O1",
        "text": "月",
        "correct": false
      },
      {
        "id": "O2",
        "text": "任",
        "correct": true
      },
      {
        "id": "O3",
        "text": "門",
        "correct": false
      }
    ]
  },
  {
    "id": "L530-G04",
    "type": "partial-order",
    "sentenceId": "L530-S02",
    "targetChar": "負",
    "targetCharIndex": 1,
    "prompt": "照順序把字卡放回去。",
    "missingIndexes": [
      3,
      4,
      5,
      6
    ],
    "options": [
      {
        "id": "O1",
        "text": "每",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "O2",
        "text": "記",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "O3",
        "text": "場",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "O4",
        "text": "下",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L530-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L530-S04",
    "targetChar": "敗",
    "targetCharIndex": 1,
    "prompt": "先聽每位朋友念，再選出念對的朋友。",
    "options": [
      {
        "id": "correct",
        "text": "失敗了，換個方法再試試！",
        "correct": true,
        "spokenText": "失敗了換個方法再試試",
        "audioSrc": "/assets/lessons/L530/audio/L530-S04.m4a"
      },
      {
        "id": "wrong-one",
        "text": "失敗了，換個方法再看看！",
        "correct": false,
        "spokenText": "失敗了換個方法再看看",
        "audioSrc": "/assets/lessons/L530/audio/L530-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "失敗了，換個地方再試試！",
        "correct": false,
        "spokenText": "失敗了換個地方再試試",
        "audioSrc": "/assets/lessons/L530/audio/L530-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## Browser QA

本機確認五張配圖載入，第三句播放推進到「長」高亮；390 px 寬度預覽已操作 G02 及 G05 三個朗讀按鈕。手機實機錄音及五句全程高亮尚未驗證。
