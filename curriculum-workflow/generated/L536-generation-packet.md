# L536「狀」生成資料包

## 教師核准定稿與 Production 交付

- Package status: dependency-blocked-asset-complete
- 正式邊界 L530，依賴 L531–L535。

```json
[
  {
    "id": "L536-S01",
    "text": "天上的雲奇形怪狀。",
    "spokenText": "天上的雲奇形怪狀",
    "displayLines": [
      "天上的雲",
      "奇形怪狀。"
    ],
    "focusChar": "狀",
    "imageNotes": "主角女孩和固定小月躺在草地上看雲，天空白雲輪廓像小馬、魚和大手。小月依 xiaoyue.webp，三個輪廓仍為雲朵。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。主角女孩和固定小月躺在草地上看雲，天空白雲輪廓像小馬、魚和大手。小月依 xiaoyue.webp，三個輪廓仍為雲朵。"
  },
  {
    "id": "L536-S02",
    "text": "每一格都畫不同的形狀。",
    "spokenText": "每一格都畫不同的形狀",
    "displayLines": [
      "每一格都畫",
      "不同的形狀。"
    ],
    "focusChar": "狀",
    "imageNotes": "固定主角女孩在六格畫紙上每格畫一種不同圖形：圓形、三角形、正方形、星形、愛心形、月牙形。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。固定主角女孩在六格畫紙上每格畫一種不同圖形：圓形、三角形、正方形、星形、愛心形、月牙形。"
  },
  {
    "id": "L536-S03",
    "text": "這盒糖有各式各樣的形狀。",
    "spokenText": "這盒糖有各式各樣的形狀",
    "displayLines": [
      "這盒糖有",
      "各式各樣的",
      "形狀。"
    ],
    "focusChar": "狀",
    "imageNotes": "打開的彩色糖果盒特寫，糖果本身有水果、星星、花、小熊等不同造型，形狀清楚可辨。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。打開的彩色糖果盒特寫，糖果本身有水果、星星、花、小熊等不同造型，形狀清楚可辨。"
  },
  {
    "id": "L536-S04",
    "text": "這間日式小店有格子窗。",
    "spokenText": "這間日式小店有格子窗",
    "displayLines": [
      "這間日式小店",
      "有格子窗。"
    ],
    "focusChar": "式",
    "imageNotes": "日式小店的木外牆、屋簷和醒目木格子窗，固定主角女孩和媽媽從店前經過。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。日式小店的木外牆、屋簷和醒目木格子窗，固定主角女孩和媽媽從店前經過。"
  },
  {
    "id": "L536-S05",
    "text": "一場大火差點要了他的性命。",
    "spokenText": "一場大火差點要了他的性命",
    "displayLines": [
      "一場大火",
      "差點要了",
      "他的性命。"
    ],
    "focusChar": "命",
    "imageNotes": "成年男子披毯坐在安全區，由消防員照顧。遠處有消防車與少量煙霧，失火房屋的屋頂局部燒塌，露出焦黑屋架，窗框及外牆留有明顯燒損。",
    "imagePrompt": "課程正方形鉛筆與水彩繪本畫風，固定角色依 cast reference，無可讀文字或數字。成年男子披毯坐在安全區，由消防員照顧。遠處有消防車與少量煙霧，失火房屋的屋頂局部燒塌，露出焦黑屋架，窗框及外牆留有明顯燒損。"
  }
]
```

## Stage 4 定稿

```json
[
  {
    "id": "L536-G01",
    "type": "find-character",
    "sentenceId": "L536-S01",
    "targetChar": "狀",
    "targetCharIndex": 7,
    "prompt": "找出句子裡的「狀」。"
  },
  {
    "id": "L536-G02",
    "type": "teach-character",
    "sentenceId": "L536-S02",
    "targetChar": "狀",
    "targetCharIndex": 9,
    "prompt": "請你幫小兔子念這個字。",
    "teachAudio": {
      "prefixText": "每一格都畫不同的形",
      "suffixText": "",
      "prefixSrc": "/assets/lessons/L536/audio/L536-G02-prefix.m4a"
    }
  },
  {
    "id": "L536-G03",
    "type": "missing-character",
    "sentenceId": "L536-S03",
    "targetChar": "狀",
    "targetCharIndex": 10,
    "prompt": "找回不見的字。",
    "missingIndexes": [
      10
    ],
    "options": [
      {
        "id": "O1",
        "text": "門",
        "correct": false
      },
      {
        "id": "O2",
        "text": "狀",
        "correct": true
      },
      {
        "id": "O3",
        "text": "花",
        "correct": false
      }
    ]
  },
  {
    "id": "L536-G04",
    "type": "partial-order",
    "sentenceId": "L536-S04",
    "targetChar": "式",
    "targetCharIndex": 3,
    "prompt": "照順序把字卡放回去。",
    "missingIndexes": [
      7,
      8,
      9
    ],
    "options": [
      {
        "id": "O1",
        "text": "窗",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "O2",
        "text": "格",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "O3",
        "text": "子",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L536-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L536-S05",
    "targetChar": "命",
    "targetCharIndex": 11,
    "prompt": "先聽每位朋友念，再選出念對的朋友。",
    "options": [
      {
        "id": "correct",
        "text": "一場大火差點要了他的性命。",
        "correct": true,
        "spokenText": "一場大火差點要了他的性命",
        "audioSrc": "/assets/lessons/L536/audio/L536-S05.m4a"
      },
      {
        "id": "wrong-one",
        "text": "一場大雨差點要了他的性命。",
        "correct": false,
        "spokenText": "一場大雨差點要了他的性命",
        "audioSrc": "/assets/lessons/L536/audio/L536-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "一場大火差點要了我的性命。",
        "correct": false,
        "spokenText": "一場大火差點要了我的性命",
        "audioSrc": "/assets/lessons/L536/audio/L536-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## Browser QA

本機確認五張配圖載入，第二句播放可高亮到句末「狀」。390 px 寬度預覽操作 G02 重播及 G05 三個朗讀按鈕。手機實機錄音和五句全程高亮尚未驗證。
