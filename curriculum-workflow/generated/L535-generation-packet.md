# L535 形 · Production D

`dependency-blocked-asset-complete`

Source main 9aef2c08a878939f4749acba14934edbeaf6fe20 through L530「任」 and R066. 539 allowed Han, including provisional L531「性」, L532「命」, L533「格」 and L534「式」 and new 形. Claim commit a6b5c6b9.

Audited exact text, display lines, allowed characters, coverage 形3、式3、格2、命2、性1、任1, all Stage 4 indices, option order and G02 split. 1532400 total asset bytes. G05 mean-volume spread 0.4 dB.

## Images

Built-in ImageGen. The final exported square WebPs were compared with the L058 style set and relevant cast anchors. See L535-image-prompts.json for the exact prompts. Replaced initial S04 and S05 cast and clothing variants.

- S01 style-lock PASS, cast PASS. The protagonist uses a straight ruler on graph paper to draw a triangle.
- S02 style-lock PASS, cast PASS. The recurring mother holds up a distorted checked shirt.
- S03 style-lock PASS, cast PASS. A generic teacher calmly demonstrates freestyle arm motion in shallow water.
- S04 style-lock PASS, cast PASS. The protagonist chooses between Chinese and Western foods at breakfast.
- S05 style-lock PASS, cast PASS. The protagonist plays an original arcade game where a star hit adds a glowing heart.

## Audio

Ten AAC files from gpt-4o-mini-tts. Taiwan Mandarin. 形 is standalone ㄒㄧㄥˊ. Context checks cover 教 ㄐㄧㄠ, 中式 ㄓㄨㄥ, 命中 ㄓㄨㄥˋ, and the single-syllable G02 suffix 了. Exact G02 segments and both complete distractors were independently generated. Nine timed tracks checked. Listening-model judgments are estimates.

## Browser QA

Browser QA in local L535 fixture: five image cards rendered; S01–S04 individually played to ended; S05 reached all-sentences-complete. G01/G03/G04 accepted intended answers. G02 showed 形 and was skipped. All three G05 tracks played to ended. G02 hold-to-record, cue and stitched replay were not exercised; no human listening.

## Final sentence records

```json
[
  {
    "id": "L535-S01",
    "text": "在方格紙上畫個三角形。",
    "displayLines": [
      "在方格紙上",
      "畫個三角形。"
    ],
    "spokenText": "在方格紙上畫個三角形",
    "focusChar": "形",
    "imageNotes": "主角女孩在清楚的方格紙上用直尺畫一個大三角形，尺不露數字。",
    "imagePrompt": "Square Taiwanese children's literacy book illustration, fine colorful watercolor and colored pencil on warm textured paper, believable proportions and expressive faces. First row of reference mosaic is L058 style only, fixed girl and mother match relevant later cast panels, dark short bob with pink hair clip, cream blouse and pink cardigan on girl. No readable text, logos or numbers anywhere. Fixed protagonist girl actually drawing one large three-sided triangle on clearly squared graph paper with a pencil held naturally along a plain straight ruler. Ruler unmarked, graph lines subdued, the triangle is clearly visible. Desk at home.",
    "approved": true,
    "imageSrc": "/assets/lessons/L535/images/L535-S01.webp",
    "audio": {
      "src": "/assets/lessons/L535/audio/L535-S01.m4a",
      "durationMs": 3175,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 340
        },
        {
          "charIndex": 1,
          "startMs": 340,
          "endMs": 700
        },
        {
          "charIndex": 2,
          "startMs": 700,
          "endMs": 900
        },
        {
          "charIndex": 3,
          "startMs": 900,
          "endMs": 1020
        },
        {
          "charIndex": 4,
          "startMs": 1020,
          "endMs": 1500
        },
        {
          "charIndex": 5,
          "startMs": 1500,
          "endMs": 1740
        },
        {
          "charIndex": 6,
          "startMs": 1740,
          "endMs": 2020
        },
        {
          "charIndex": 7,
          "startMs": 2020,
          "endMs": 2340
        },
        {
          "charIndex": 8,
          "startMs": 2340,
          "endMs": 2560
        },
        {
          "charIndex": 9,
          "startMs": 2560,
          "endMs": 2890
        }
      ]
    }
  },
  {
    "id": "L535-S02",
    "text": "這件格子上衣洗到變形了。",
    "displayLines": [
      "這件格子上衣",
      "洗到變形了。"
    ],
    "spokenText": "這件格子上衣洗到變形了",
    "focusChar": "形",
    "imageNotes": "固定媽媽拿著洗壞的格子上衣，領口鬆垮、衣身歪斜、袖子長短不一，格紋也跟著拉歪。",
    "imagePrompt": "Square Taiwanese children's literacy book illustration, fine colorful watercolor and colored pencil on warm textured paper, believable proportions and expressive faces. First row of reference mosaic is L058 style only, fixed girl and mother match relevant later cast panels, dark short bob with pink hair clip, cream blouse and pink cardigan on girl. No readable text, logos or numbers anywhere. Fixed protagonist mother with dark bob and cream blouse holding up a single freshly washed plaid top with both hands. Demonstrate the distorted stretched collar, skewed shape, visibly unequal sleeves and genuinely warped grid fabric. Laundry basket nearby. No other people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L535/images/L535-S02.webp",
    "audio": {
      "src": "/assets/lessons/L535/audio/L535-S02.m4a",
      "durationMs": 3613,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 340
        },
        {
          "charIndex": 1,
          "startMs": 340,
          "endMs": 660
        },
        {
          "charIndex": 2,
          "startMs": 660,
          "endMs": 900
        },
        {
          "charIndex": 3,
          "startMs": 900,
          "endMs": 1100
        },
        {
          "charIndex": 4,
          "startMs": 1100,
          "endMs": 1380
        },
        {
          "charIndex": 5,
          "startMs": 1380,
          "endMs": 1600
        },
        {
          "charIndex": 6,
          "startMs": 1980,
          "endMs": 2380
        },
        {
          "charIndex": 7,
          "startMs": 2380,
          "endMs": 2660
        },
        {
          "charIndex": 8,
          "startMs": 2660,
          "endMs": 3000
        },
        {
          "charIndex": 9,
          "startMs": 3000,
          "endMs": 3240
        },
        {
          "charIndex": 10,
          "startMs": 3240,
          "endMs": 3460
        }
      ]
    }
  },
  {
    "id": "L535-S03",
    "text": "教小孩游自由式要有耐性。",
    "displayLines": [
      "教小孩",
      "游自由式",
      "要有耐性。"
    ],
    "spokenText": "教小孩游自由式要有耐性",
    "focusChar": "式",
    "imageNotes": "成人游泳教練在淺水池裡耐心指導一名年幼孩子練習自由式划手。",
    "imagePrompt": "Square Taiwanese children's literacy book illustration, fine colorful watercolor and colored pencil on warm textured paper, believable proportions and expressive faces. First row of reference mosaic is L058 style only, fixed girl and mother match relevant later cast panels, dark short bob with pink hair clip, cream blouse and pink cardigan on girl. No readable text, logos or numbers anywhere. Fully clothed swim instructor in short-sleeve rashguard, knee-length trunks, calm and attentive, helps a child practice a freestyle arm stroke while standing in the shallow lane of a well-lit indoor swimming pool. Child wears opaque full-coverage rashguard and swim shorts, face up, safe and comforted, with feet supported in the very shallow water. Natural arms, coach models with arm. No fixed family.",
    "approved": true,
    "imageSrc": "/assets/lessons/L535/images/L535-S03.webp",
    "audio": {
      "src": "/assets/lessons/L535/audio/L535-S03.m4a",
      "durationMs": 4162,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 340
        },
        {
          "charIndex": 1,
          "startMs": 340,
          "endMs": 720
        },
        {
          "charIndex": 2,
          "startMs": 720,
          "endMs": 1100
        },
        {
          "charIndex": 3,
          "startMs": 1100,
          "endMs": 1500
        },
        {
          "charIndex": 4,
          "startMs": 1500,
          "endMs": 1690
        },
        {
          "charIndex": 5,
          "startMs": 1690,
          "endMs": 1880
        },
        {
          "charIndex": 6,
          "startMs": 1880,
          "endMs": 2290
        },
        {
          "charIndex": 7,
          "startMs": 2770,
          "endMs": 3060
        },
        {
          "charIndex": 8,
          "startMs": 3060,
          "endMs": 3420
        },
        {
          "charIndex": 9,
          "startMs": 3420,
          "endMs": 3700
        },
        {
          "charIndex": 10,
          "startMs": 3700,
          "endMs": 3940
        }
      ]
    },
    "zhuyinOverrides": {
      "0": "ㄐㄧㄠ"
    }
  },
  {
    "id": "L535-S04",
    "text": "中式、西式早餐任你選。",
    "displayLines": [
      "中式、西式",
      "早餐任你選。"
    ],
    "spokenText": "中式西式早餐任你選",
    "focusChar": "式",
    "imageNotes": "飯店自助早餐台，主角女孩拿餐盤挑選，一邊稀飯、饅頭、蛋餅，另一邊吐司、煎蛋、牛奶。",
    "imagePrompt": "Square Taiwanese children's literacy book illustration, fine colorful watercolor and colored pencil on warm textured paper, believable proportions and expressive faces. First row of reference mosaic is L058 style only, fixed girl and mother match relevant later cast panels, dark short bob with pink hair clip, cream blouse and pink cardigan on girl. No readable text, logos or numbers anywhere. Hotel breakfast buffet. Fixed protagonist girl holds empty plate and looks between a clearly recognizable Chinese breakfast spread of rice porridge, steamed buns and sliced Taiwanese egg pancake on one side, and toast, fried eggs and milk on the other. No food labels.",
    "approved": true,
    "imageSrc": "/assets/lessons/L535/images/L535-S04.webp",
    "audio": {
      "src": "/assets/lessons/L535/audio/L535-S04.m4a",
      "durationMs": 3220,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 460
        },
        {
          "charIndex": 1,
          "startMs": 460,
          "endMs": 700
        },
        {
          "charIndex": 2,
          "startMs": 700,
          "endMs": 1160
        },
        {
          "charIndex": 3,
          "startMs": 1160,
          "endMs": 1400
        },
        {
          "charIndex": 4,
          "startMs": 1400,
          "endMs": 1640
        },
        {
          "charIndex": 5,
          "startMs": 1640,
          "endMs": 1960
        },
        {
          "charIndex": 6,
          "startMs": 2190,
          "endMs": 2560
        },
        {
          "charIndex": 7,
          "startMs": 2560,
          "endMs": 2820
        },
        {
          "charIndex": 8,
          "startMs": 2820,
          "endMs": 3020
        }
      ]
    },
    "zhuyinOverrides": {
      "0": "ㄓㄨㄥ"
    }
  },
  {
    "id": "L535-S05",
    "text": "命中星形圖案就多一條命！",
    "displayLines": [
      "命中星形圖案",
      "就多一條命！"
    ],
    "spokenText": "命中星形圖案就多一條命",
    "focusChar": "形",
    "imageNotes": "主角女孩玩電玩，螢幕中擊中閃亮星形圖案，愛心列多出一顆亮起的愛心表示增加一條命。",
    "imagePrompt": "Square Taiwanese children's literacy book illustration, fine colorful watercolor and colored pencil on warm textured paper, believable proportions and expressive faces. First row of reference mosaic is L058 style only, fixed girl and mother match relevant later cast panels, dark short bob with pink hair clip, cream blouse and pink cardigan on girl. No readable text, logos or numbers anywhere. Side three-quarter view, fixed protagonist girl with a controller looking directly at TV. On TV a simple stylized family-friendly space arcade game features a small colorful spaceship having just struck a clearly shaped bright five-pointed star with a spark of light; top row of three solid hearts plus a fourth newly glowing heart. No people or weapons on game screen, no digits, text or familiar game IP.",
    "approved": true,
    "imageSrc": "/assets/lessons/L535/images/L535-S05.webp",
    "audio": {
      "src": "/assets/lessons/L535/audio/L535-S05.m4a",
      "durationMs": 4139,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 440
        },
        {
          "charIndex": 1,
          "startMs": 440,
          "endMs": 780
        },
        {
          "charIndex": 2,
          "startMs": 780,
          "endMs": 1200
        },
        {
          "charIndex": 3,
          "startMs": 1200,
          "endMs": 1480
        },
        {
          "charIndex": 4,
          "startMs": 1480,
          "endMs": 1780
        },
        {
          "charIndex": 5,
          "startMs": 1780,
          "endMs": 2000
        },
        {
          "charIndex": 6,
          "startMs": 2430,
          "endMs": 2840
        },
        {
          "charIndex": 7,
          "startMs": 2840,
          "endMs": 3220
        },
        {
          "charIndex": 8,
          "startMs": 3220,
          "endMs": 3380
        },
        {
          "charIndex": 9,
          "startMs": 3380,
          "endMs": 3680
        },
        {
          "charIndex": 10,
          "startMs": 3680,
          "endMs": 3975
        }
      ]
    },
    "zhuyinOverrides": {
      "1": "ㄓㄨㄥˋ"
    }
  }
]
```

## Stage 4

```json
[
  {
    "id": "L535-G01",
    "type": "find-character",
    "sentenceId": "L535-S01",
    "targetChar": "形",
    "targetCharIndex": 9
  },
  {
    "id": "L535-G02",
    "type": "teach-character",
    "sentenceId": "L535-S02",
    "targetChar": "形",
    "targetCharIndex": 9,
    "teachAudio": {
      "prefixText": "這件格子上衣洗到變",
      "suffixText": "了",
      "prefixSrc": "/assets/lessons/L535/audio/L535-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L535/audio/L535-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L535/audio/L535-G02-prefix.m4a",
        "durationMs": 2946,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 200
          },
          {
            "charIndex": 1,
            "startMs": 200,
            "endMs": 600
          },
          {
            "charIndex": 2,
            "startMs": 600,
            "endMs": 880
          },
          {
            "charIndex": 3,
            "startMs": 880,
            "endMs": 1100
          },
          {
            "charIndex": 4,
            "startMs": 1100,
            "endMs": 1380
          },
          {
            "charIndex": 5,
            "startMs": 1380,
            "endMs": 1610
          },
          {
            "charIndex": 6,
            "startMs": 1960,
            "endMs": 2380
          },
          {
            "charIndex": 7,
            "startMs": 2380,
            "endMs": 2580
          },
          {
            "charIndex": 8,
            "startMs": 2580,
            "endMs": 2740
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L535/audio/L535-G02-suffix.m4a",
        "durationMs": 402,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 245
          }
        ]
      }
    }
  },
  {
    "id": "L535-G03",
    "type": "missing-character",
    "sentenceId": "L535-S05",
    "targetChar": "形",
    "targetCharIndex": 3,
    "missingIndexes": [
      3
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "月",
        "correct": false
      },
      {
        "id": "correct",
        "text": "形",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "門",
        "correct": false
      }
    ]
  },
  {
    "id": "L535-G04",
    "type": "partial-order",
    "sentenceId": "L535-S04",
    "targetChar": "式",
    "targetCharIndex": 1,
    "missingIndexes": [
      6,
      7,
      8
    ],
    "options": [
      {
        "id": "card-1",
        "text": "選",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-2",
        "text": "任",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "你",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L535-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L535-S03",
    "targetChar": "式",
    "targetCharIndex": 6,
    "options": [
      {
        "id": "correct",
        "text": "教小孩游自由式要有耐性。",
        "spokenText": "教小孩游自由式要有耐性",
        "correct": true,
        "audioSrc": "/assets/lessons/L535/audio/L535-S03.m4a",
        "zhuyinOverrides": {
          "0": "ㄐㄧㄠ"
        }
      },
      {
        "id": "wrong-one",
        "text": "教小孩游自由式要有耐心。",
        "spokenText": "教小孩游自由式要有耐心",
        "correct": false,
        "audioSrc": "/assets/lessons/L535/audio/L535-G05-wrong-one.m4a",
        "zhuyinOverrides": {
          "0": "ㄐㄧㄠ"
        }
      },
      {
        "id": "wrong-two",
        "text": "教小孩游自由式要有信心。",
        "spokenText": "教小孩游自由式要有信心",
        "correct": false,
        "audioSrc": "/assets/lessons/L535/audio/L535-G05-wrong-two.m4a",
        "zhuyinOverrides": {
          "0": "ㄐㄧㄠ"
        }
      }
    ]
  }
]
```
