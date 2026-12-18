# L512 鈴 · Production D

`dependency-blocked-asset-complete`

Source main 374ab04ed97fb19c0e61a747dbd725b72db1dee5 through L510「響」 and R064. 516 allowed Han, including provisional L511「按」 and new 鈴. Claim commit 998f2a0a.

Audited exact text, display lines, allowed characters, coverage 鈴3、按2、響2、梯2、樓1、鐘1, all Stage 4 indices, option order and G02 split. 1578002 total asset bytes. G05 mean-volume spread 0.8 dB.

## Images

Built-in ImageGen. The final exported square WebPs were compared with the L058 style set and relevant cast anchors. See L512-image-prompts.json for the exact prompts.

- S01 style-lock PASS, cast PASS. Protagonist girl and mother wait at the still-closed door.
- S02 style-lock PASS, cast PASS. Protagonist girl listens to the glass wind chime beside the moving curtain.
- S03 style-lock PASS, cast PASS. Xiaoguang matches the official cast portrait; he indicates his watch while classmates play.
- S04 style-lock PASS, cast PASS. Protagonist girl reaches the elevator call button for the elderly shopper.
- S05 style-lock PASS, cast PASS. Protagonist girl encourages the puppy at the top of the stairs.

## Audio

Ten AAC files from gpt-4o-mini-tts. Coral by default, Sage for the regenerated G02 prefix. Falling 一 and rising 鈴 checked against the final-file pitch track for the corresponding syllables. 鈴 is standalone ㄌㄧㄥˊ. Exact G02 segments and both complete distractors were independently generated. Nine timed tracks checked. Listening-model judgments are estimates.

## Browser QA

Browser QA in local L512 fixture: Five images rendered and all five sentence controls played to ended. G01, G03 and G04 accepted the intended answers. G02 displayed 鈴 and was skipped. All three G05 option playback controls played to ended. G02 hold-to-record, cue and stitched replay were not exercised. Human listening was not performed.

## S04 elevator call-button correction

Call button mounted on the beige wall outside the elevator frame; the girl presses it. Both door leaves are clear. The final exported WebP passed side-by-side L058 style and recurring-cast checks.

## Final sentence records

```json
[
  {
    "id": "L512-S01",
    "text": "我按了門鈴，卻沒人開門。",
    "displayLines": [
      "我按了門鈴，",
      "卻沒人開門。"
    ],
    "spokenText": "我按了門鈴卻沒人開門",
    "focusChar": "鈴",
    "imageNotes": "主角女孩和主角媽媽帶著禮物拜訪朋友，在朋友家門口，女孩剛按過門鈴，兩人疑惑等待，門依然緊閉。",
    "imagePrompt": "Square Taiwanese preschool reading picture book illustration. Use the first row of the mosaic for L058 style only, watercolor and colored pencil, rich warm paper texture and natural proportions. For protagonist girl and mother use the later cast panels: girl black bob pink clip and pink cardigan, mother short dark bob cream blouse. Phone-readable, fully clothed characters, no readable lettering or numerals. Fixed protagonist girl pressing the small doorbell button next to a still fully closed front door of a friend's home. She has just pressed it, fingertip near the button, pausing with a puzzled expression. Her fixed mother beside her holds one neatly wrapped gift with blank wrapping and shares the questioning look. Clearly legible doorbell near child's shoulder, no other people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L512/images/L512-S01.webp",
    "audio": {
      "src": "/assets/lessons/L512/audio/L512-S01.m4a",
      "durationMs": 4150,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 480
        },
        {
          "charIndex": 1,
          "startMs": 480,
          "endMs": 760
        },
        {
          "charIndex": 2,
          "startMs": 760,
          "endMs": 1060
        },
        {
          "charIndex": 3,
          "startMs": 1060,
          "endMs": 1340
        },
        {
          "charIndex": 4,
          "startMs": 1340,
          "endMs": 1620
        },
        {
          "charIndex": 5,
          "startMs": 1740,
          "endMs": 2440
        },
        {
          "charIndex": 6,
          "startMs": 2440,
          "endMs": 2900
        },
        {
          "charIndex": 7,
          "startMs": 2900,
          "endMs": 3280
        },
        {
          "charIndex": 8,
          "startMs": 3280,
          "endMs": 3620
        },
        {
          "charIndex": 9,
          "startMs": 3620,
          "endMs": 3900
        }
      ]
    }
  },
  {
    "id": "L512-S02",
    "text": "風一吹，窗邊的風鈴就響了。",
    "displayLines": [
      "風一吹，",
      "窗邊的風鈴",
      "就響了。"
    ],
    "spokenText": "風一吹窗邊的風鈴就響了",
    "focusChar": "鈴",
    "imageNotes": "主角女孩側耳聽窗邊的玻璃風鈴，風吹動窗簾，風鈴下方空白紙條隨風飄動。",
    "imagePrompt": "Square Taiwanese preschool reading picture book illustration. Use the first row of the mosaic for L058 style only, watercolor and colored pencil, rich warm paper texture and natural proportions. For protagonist girl and mother use the later cast panels: girl black bob pink clip and pink cardigan, mother short dark bob cream blouse. Phone-readable, fully clothed characters, no readable lettering or numerals. Fixed protagonist girl tilts her head to listen next to an open window inside her home. A transparent little Japanese-style glass wind chime hangs near the window, with a clapper and plain blank paper strip visibly fluttering. The same breeze lifts the light curtain. Clearly separate girl from chime, cozy sunny setting.",
    "approved": true,
    "imageSrc": "/assets/lessons/L512/images/L512-S02.webp",
    "audio": {
      "src": "/assets/lessons/L512/audio/L512-S02.m4a",
      "durationMs": 3674,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 360
        },
        {
          "charIndex": 1,
          "startMs": 360,
          "endMs": 720
        },
        {
          "charIndex": 2,
          "startMs": 720,
          "endMs": 1020
        },
        {
          "charIndex": 3,
          "startMs": 1370,
          "endMs": 1720
        },
        {
          "charIndex": 4,
          "startMs": 1720,
          "endMs": 1980
        },
        {
          "charIndex": 5,
          "startMs": 1980,
          "endMs": 2260
        },
        {
          "charIndex": 6,
          "startMs": 2260,
          "endMs": 2520
        },
        {
          "charIndex": 7,
          "startMs": 2520,
          "endMs": 2770
        },
        {
          "charIndex": 8,
          "startMs": 2770,
          "endMs": 3120
        },
        {
          "charIndex": 9,
          "startMs": 3120,
          "endMs": 3240
        },
        {
          "charIndex": 10,
          "startMs": 3240,
          "endMs": 3500
        }
      ]
    }
  },
  {
    "id": "L512-S03",
    "text": "再過一分鐘，上課鈴就要響了。",
    "displayLines": [
      "再過一分鐘，",
      "上課鈴",
      "就要響了。"
    ],
    "spokenText": "再過一分鐘上課鈴就要響了",
    "focusChar": "鈴",
    "imageNotes": "下課時間，操場上同學仍在玩球，固定小光（xiaoguang.webp）指著手錶提醒大家快上課了，鈴還沒響。",
    "imagePrompt": "Square Taiwanese preschool reading picture book illustration. Use the first row of the mosaic for L058 style only, watercolor and colored pencil, rich warm paper texture and natural proportions. For protagonist girl and mother use the later cast panels: girl black bob pink clip and pink cardigan, mother short dark bob cream blouse. Phone-readable, fully clothed characters, no readable lettering or numerals. Taiwanese elementary school recess on the playground. Fixed Xiaoguang as shown in the separate identity image: round glasses, black hair, matching hair silhouette, clothing and colors. He points with his free hand to the wristwatch on his other arm, facing nearby classmates who are still playing with one ball on the court. Watch is very small with simple unreadable interface. None of the students rush indoors yet. No ringing effects. Final revision: Square children's Taiwanese literacy picture-book scene in colored-pencil and warm textured watercolor like reference image. Edit the first image. Keep Xiaoguang in navy sweater vest, glasses, beige shorts, white collar, same black hair, and preserve the school court and kids playing ball. REMOVE the two people on the left (the adult woman and little girl), reconstruct the court and paving behind them. Xiaoguang should turn his attention towards the schoolchildren playing nearby, pointing at his own wristwatch naturally to remind them. Keep his whole body and watch readable, no writing or digits. Only students appear. Second reference is Xiaoguang's official cast portrait.",
    "approved": true,
    "imageSrc": "/assets/lessons/L512/images/L512-S03.webp",
    "audio": {
      "src": "/assets/lessons/L512/audio/L512-S03.m4a",
      "durationMs": 4532,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 380
        },
        {
          "charIndex": 1,
          "startMs": 380,
          "endMs": 700
        },
        {
          "charIndex": 2,
          "startMs": 700,
          "endMs": 1000
        },
        {
          "charIndex": 3,
          "startMs": 1000,
          "endMs": 1260
        },
        {
          "charIndex": 4,
          "startMs": 1260,
          "endMs": 1520
        },
        {
          "charIndex": 5,
          "startMs": 1940,
          "endMs": 2460
        },
        {
          "charIndex": 6,
          "startMs": 2460,
          "endMs": 2760
        },
        {
          "charIndex": 7,
          "startMs": 2760,
          "endMs": 3060
        },
        {
          "charIndex": 8,
          "startMs": 3330,
          "endMs": 3620
        },
        {
          "charIndex": 9,
          "startMs": 3620,
          "endMs": 3980
        },
        {
          "charIndex": 10,
          "startMs": 3980,
          "endMs": 4160
        },
        {
          "charIndex": 11,
          "startMs": 4160,
          "endMs": 4360
        }
      ]
    }
  },
  {
    "id": "L512-S04",
    "text": "我幫老太太按電梯。",
    "displayLines": [
      "我幫老太太",
      "按電梯。"
    ],
    "spokenText": "我幫老太太按電梯",
    "focusChar": "按",
    "imageNotes": "老太太雙手提著沉重的購物袋，主角女孩主動幫忙按電梯外的叫梯按鈕。",
    "imagePrompt": "Square Taiwanese preschool reading picture book illustration. Use the first row of the mosaic for L058 style only, watercolor and colored pencil, rich warm paper texture and natural proportions. For protagonist girl and mother use the later cast panels: girl black bob pink clip and pink cardigan, mother short dark bob cream blouse. Phone-readable, fully clothed characters, no readable lettering or numerals. Fixed protagonist girl reaches for the external call button on the wall beside closed elevator doors. An elderly East Asian woman with silver hair holding a heavy full shopping bag in each hand is grateful; two hands each visibly hold a single bag. The call panel is outside the cabin, simple abstract arrow or a lit plain button only, no digits letters. Clearly correct hand anatomy. Final wall-mounted button correction: undefined",
    "approved": true,
    "imageSrc": "/assets/lessons/L512/images/L512-S04.webp",
    "audio": {
      "src": "/assets/lessons/L512/audio/L512-S04.m4a",
      "durationMs": 3007,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 300
        },
        {
          "charIndex": 1,
          "startMs": 300,
          "endMs": 640
        },
        {
          "charIndex": 2,
          "startMs": 640,
          "endMs": 1040
        },
        {
          "charIndex": 3,
          "startMs": 1040,
          "endMs": 1320
        },
        {
          "charIndex": 4,
          "startMs": 1320,
          "endMs": 1660
        },
        {
          "charIndex": 5,
          "startMs": 1890,
          "endMs": 2260
        },
        {
          "charIndex": 6,
          "startMs": 2260,
          "endMs": 2540
        },
        {
          "charIndex": 7,
          "startMs": 2540,
          "endMs": 2780
        }
      ]
    }
  },
  {
    "id": "L512-S05",
    "text": "小狗不敢自己下樓梯。",
    "displayLines": [
      "小狗不敢",
      "自己下樓梯。"
    ],
    "spokenText": "小狗不敢自己下樓梯",
    "focusChar": "梯",
    "imageNotes": "幼犬趴在樓梯上端，一隻前腳試探性往下伸，還不敢踏出去，主角女孩在下方鼓勵牠。",
    "imagePrompt": "Square Taiwanese preschool reading picture book illustration. Use the first row of the mosaic for L058 style only, watercolor and colored pencil, rich warm paper texture and natural proportions. For protagonist girl and mother use the later cast panels: girl black bob pink clip and pink cardigan, mother short dark bob cream blouse. Phone-readable, fully clothed characters, no readable lettering or numerals. Small puppy crouching low at the top of an indoor household staircase, body and three paws steady on the landing with exactly one front paw tentatively stretching down towards the first lower step. Fixed protagonist girl safely several steps below, looking up to gently encourage the puppy. Show a coherent set of regular stairs and depth, no impossible handrails, pet anatomy subtle; puppy has not started descending.",
    "approved": true,
    "imageSrc": "/assets/lessons/L512/images/L512-S05.webp",
    "audio": {
      "src": "/assets/lessons/L512/audio/L512-S05.m4a",
      "durationMs": 3158,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 520
        },
        {
          "charIndex": 1,
          "startMs": 520,
          "endMs": 760
        },
        {
          "charIndex": 2,
          "startMs": 960,
          "endMs": 1280
        },
        {
          "charIndex": 3,
          "startMs": 1280,
          "endMs": 1540
        },
        {
          "charIndex": 4,
          "startMs": 1540,
          "endMs": 1780
        },
        {
          "charIndex": 5,
          "startMs": 1780,
          "endMs": 2020
        },
        {
          "charIndex": 6,
          "startMs": 2020,
          "endMs": 2480
        },
        {
          "charIndex": 7,
          "startMs": 2480,
          "endMs": 2700
        },
        {
          "charIndex": 8,
          "startMs": 2700,
          "endMs": 2920
        }
      ]
    }
  }
]
```

## Stage 4

```json
[
  {
    "id": "L512-G01",
    "type": "find-character",
    "sentenceId": "L512-S01",
    "targetChar": "鈴",
    "targetCharIndex": 4
  },
  {
    "id": "L512-G02",
    "type": "teach-character",
    "sentenceId": "L512-S02",
    "targetChar": "鈴",
    "targetCharIndex": 7,
    "teachAudio": {
      "prefixText": "風一吹窗邊的風",
      "suffixText": "就響了",
      "prefixSrc": "/assets/lessons/L512/audio/L512-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L512/audio/L512-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L512/audio/L512-G02-prefix.m4a",
        "durationMs": 3459,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 520
          },
          {
            "charIndex": 1,
            "startMs": 565,
            "endMs": 960
          },
          {
            "charIndex": 2,
            "startMs": 960,
            "endMs": 1360
          },
          {
            "charIndex": 3,
            "startMs": 1870,
            "endMs": 2260
          },
          {
            "charIndex": 4,
            "startMs": 2260,
            "endMs": 2660
          },
          {
            "charIndex": 5,
            "startMs": 2660,
            "endMs": 2940
          },
          {
            "charIndex": 6,
            "startMs": 2940,
            "endMs": 3220
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L512/audio/L512-G02-suffix.m4a",
        "durationMs": 1480,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 420
          },
          {
            "charIndex": 1,
            "startMs": 420,
            "endMs": 1020
          },
          {
            "charIndex": 2,
            "startMs": 1020,
            "endMs": 1240
          }
        ]
      }
    }
  },
  {
    "id": "L512-G03",
    "type": "missing-character",
    "sentenceId": "L512-S03",
    "targetChar": "鈴",
    "targetCharIndex": 7,
    "missingIndexes": [
      7
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "鐘",
        "correct": false
      },
      {
        "id": "correct",
        "text": "鈴",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "聲",
        "correct": false
      }
    ]
  },
  {
    "id": "L512-G04",
    "type": "partial-order",
    "sentenceId": "L512-S04",
    "targetChar": "按",
    "targetCharIndex": 5,
    "missingIndexes": [
      5,
      6,
      7
    ],
    "options": [
      {
        "id": "card-1",
        "text": "梯",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-2",
        "text": "按",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "電",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L512-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L512-S05",
    "targetChar": "梯",
    "targetCharIndex": 8,
    "options": [
      {
        "id": "correct",
        "text": "小狗不敢自己下樓梯。",
        "spokenText": "小狗不敢自己下樓梯",
        "correct": true,
        "audioSrc": "/assets/lessons/L512/audio/L512-S05.m4a"
      },
      {
        "id": "wrong-one",
        "text": "小狗不敢自己上樓梯。",
        "spokenText": "小狗不敢自己上樓梯",
        "correct": false,
        "audioSrc": "/assets/lessons/L512/audio/L512-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "小狗不敢自己爬樓梯。",
        "spokenText": "小狗不敢自己爬樓梯",
        "correct": false,
        "audioSrc": "/assets/lessons/L512/audio/L512-G05-wrong-two.m4a"
      }
    ]
  }
]
```
