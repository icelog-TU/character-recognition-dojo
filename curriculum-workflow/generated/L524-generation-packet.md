# L524 撿 · Production D

`dependency-blocked-asset-complete`

Source main d5908228fe3623982fc18c0d23fcec53f2726db1 through L520「戲」 and R064. 528 allowed Han, including provisional L521「導」, L522「弄」 and L523「丟」 and new 撿. Claim commit 72ad8c55.

Audited exact text, display lines, allowed characters, coverage 撿3、丟2、弄2、導2、戲1、遊1, all Stage 4 indices, option order and G02 split. 1680390 total asset bytes. G05 mean-volume spread 0.1 dB.

## Images

Built-in ImageGen. The final exported square WebPs were compared with the L058 style set and relevant cast anchors. See L524-image-prompts.json for the exact prompts. The first S03 draft was replaced to distinguish the generic cast and is not included.

- S01 style-lock PASS, cast PASS. At the scenic meeting area, a generic tour guide returns a small purse to the protagonist.
- S02 style-lock PASS, cast PASS. The ball moves into open grass while a startled bird flies away on a separate path.
- S03 style-lock PASS, cast PASS. A wardrobe crew member points out a dropped clean stage costume as a young performer reaches for it.
- S04 style-lock PASS, cast PASS. The protagonist and fixed Xiaoyue crouch to pick up red leaves beside a bench in a public park.
- S05 style-lock PASS, cast PASS. The recurring teacher shows the protagonist and Xiaoyue how to arrange leaves into butterfly wings.

## Audio

Ten AAC files from gpt-4o-mini-tts. Taiwan Mandarin. 撿 is standalone ㄐㄧㄢˇ. S02 uses ㄧˋ in 一丟 and the neutral 得 in 嚇得. Exact G02 segments and both complete distractors were independently generated. Nine timed tracks checked. Listening-model judgments are estimates.

## Browser QA

Browser QA on the local L524 fixture: five images and cards rendered; S01–S04 individually played to ended, and S05 reached the all-sentences-complete UI. G01, G03 and G04 accepted the intended answers. G02 showed 撿 and was skipped. All three G05 options individually played to ended. G02 hold-to-record, cue and stitched replay were not exercised. Human listening was not performed.

## Final sentence records

```json
[
  {
    "id": "L524-S01",
    "text": "導遊撿到了我弄丟的皮包。",
    "displayLines": [
      "導遊撿到了",
      "我弄丟的",
      "皮包。"
    ],
    "spokenText": "導遊撿到了我弄丟的皮包",
    "focusChar": "撿",
    "imageNotes": "景點集合處，成人導遊拿著帶隊小旗，把剛撿到的小皮包交還主角女孩，她驚喜伸手接回。",
    "imagePrompt": "Square Taiwanese children's reading illustration. Match the first row's L058 fine colored pencil and warm textured watercolor style only, and the lower cast panels for protagonist. Warm natural light, expressive believable proportions, phone-readable scene. No letters, digits, logos or readable markings. At a scenic tourist meeting point outdoors, an adult tour guide with short hair and a neat teal jacket holds a plain small guide flag in one hand and hands a small brown coin purse back to the fixed little girl with the other. She reaches out in delighted surprise. Show a plausible transfer between clearly distinct hands; just one purse. No readable signs.",
    "approved": true,
    "imageSrc": "/assets/lessons/L524/images/L524-S01.webp",
    "audio": {
      "src": "/assets/lessons/L524/audio/L524-S01.m4a",
      "durationMs": 3648,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 320
        },
        {
          "charIndex": 1,
          "startMs": 320,
          "endMs": 700
        },
        {
          "charIndex": 2,
          "startMs": 700,
          "endMs": 1020
        },
        {
          "charIndex": 3,
          "startMs": 1020,
          "endMs": 1220
        },
        {
          "charIndex": 4,
          "startMs": 1220,
          "endMs": 1420
        },
        {
          "charIndex": 5,
          "startMs": 1755,
          "endMs": 2120
        },
        {
          "charIndex": 6,
          "startMs": 2120,
          "endMs": 2380
        },
        {
          "charIndex": 7,
          "startMs": 2380,
          "endMs": 2600
        },
        {
          "charIndex": 8,
          "startMs": 2600,
          "endMs": 2920
        },
        {
          "charIndex": 9,
          "startMs": 2920,
          "endMs": 3200
        },
        {
          "charIndex": 10,
          "startMs": 3200,
          "endMs": 3400
        }
      ]
    }
  },
  {
    "id": "L524-S02",
    "text": "我一丟球，小鳥就嚇得飛走了。",
    "displayLines": [
      "我一丟球，",
      "小鳥就嚇得",
      "飛走了。"
    ],
    "spokenText": "我一丟球小鳥就嚇得飛走了",
    "focusChar": "丟",
    "imageNotes": "主角女孩在草地玩球，剛出手的球落向空地，附近小鳥受驚振翅飛離，女孩沒有瞄準小鳥。",
    "imagePrompt": "Square Taiwanese children's reading illustration. Match the first row's L058 fine colored pencil and warm textured watercolor style only, and the lower cast panels for protagonist. Warm natural light, expressive believable proportions, phone-readable scene. No letters, digits, logos or readable markings. On a grassy public park lawn, the fixed girl has just tossed a colorful play ball into empty grass. It travels visibly AWAY from and far to one side of a small bird, leaving a clear wide gap between trajectories. The startled bird flies up away from both. One ball and one bird. The girl has a surprised, gentle expression; no contact, aiming, or aggression.",
    "approved": true,
    "imageSrc": "/assets/lessons/L524/images/L524-S02.webp",
    "audio": {
      "src": "/assets/lessons/L524/audio/L524-S02.m4a",
      "durationMs": 4491,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 340
        },
        {
          "charIndex": 1,
          "startMs": 455,
          "endMs": 750
        },
        {
          "charIndex": 2,
          "startMs": 780,
          "endMs": 1080
        },
        {
          "charIndex": 3,
          "startMs": 1080,
          "endMs": 1480
        },
        {
          "charIndex": 4,
          "startMs": 1885,
          "endMs": 2210
        },
        {
          "charIndex": 5,
          "startMs": 2210,
          "endMs": 2600
        },
        {
          "charIndex": 6,
          "startMs": 2820,
          "endMs": 3140
        },
        {
          "charIndex": 7,
          "startMs": 3140,
          "endMs": 3370
        },
        {
          "charIndex": 8,
          "startMs": 3370,
          "endMs": 3620
        },
        {
          "charIndex": 9,
          "startMs": 3620,
          "endMs": 3840
        },
        {
          "charIndex": 10,
          "startMs": 3840,
          "endMs": 4020
        },
        {
          "charIndex": 11,
          "startMs": 4020,
          "endMs": 4320
        }
      ]
    },
    "zhuyinOverrides": {
      "7": "ㄒㄧㄚˋ",
      "8": "˙ㄉㄜ"
    }
  },
  {
    "id": "L524-S03",
    "text": "戲服掉了，快撿起來，別弄髒了！",
    "displayLines": [
      "戲服掉了，",
      "快撿起來，",
      "別弄髒了！"
    ],
    "spokenText": "戲服掉了快撿起來別弄髒了",
    "focusChar": "撿",
    "imageNotes": "舞台後方衣架旁，成人服裝工作人員指向剛滑落的華麗戲服，穿日常衣服的小演員正彎腰要撿，戲服尚乾淨。",
    "imagePrompt": "Square Taiwanese children's reading illustration. Match the first row's L058 fine colored pencil and warm textured watercolor style only, and the lower cast panels for protagonist. Warm natural light, expressive believable proportions, phone-readable scene. No letters, digits, logos or readable markings. In the backstage wardrobe of a theater, behind the stage curtain and beside a rolling costume rack, a generic adult wardrobe worker points to one clean ornate stage costume that has just slid onto the smooth floor. A generic young child performer in plain everyday clothes bends down and reaches toward it. Costume is clean and vivid, draped clearly on floor, not worn. Generic cast only. Final cast revision: Edit the provided square warm Taiwan watercolor and colored-pencil illustration. Keep the stage wardrobe, red curtain, rolling costume rack, and the ornate clean blue and gold costume on the floor. Keep the two characters at their same positions and actions but replace their identities clearly: on the right, a generic young BOY actor with short straight black hair, no hair accessories, muted olive-green everyday t-shirt, dark shorts and navy shoes, leaning to pick up the fallen costume; on the left, the adult wardrobe worker is a middle-aged woman in a charcoal-gray apron and rust-red rolled-sleeve blouse with an unmistakable short salt-and-pepper pixie cut. She gestures toward the fallen costume. Keep the scene warm, believable and richly textured. No writing or numbers and no additional people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L524/images/L524-S03.webp",
    "audio": {
      "src": "/assets/lessons/L524/audio/L524-S03.m4a",
      "durationMs": 3999,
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
          "endMs": 1100
        },
        {
          "charIndex": 3,
          "startMs": 1100,
          "endMs": 1440
        },
        {
          "charIndex": 4,
          "startMs": 1440,
          "endMs": 1820
        },
        {
          "charIndex": 5,
          "startMs": 1820,
          "endMs": 2180
        },
        {
          "charIndex": 6,
          "startMs": 2180,
          "endMs": 2420
        },
        {
          "charIndex": 7,
          "startMs": 2420,
          "endMs": 2660
        },
        {
          "charIndex": 8,
          "startMs": 2780,
          "endMs": 3060
        },
        {
          "charIndex": 9,
          "startMs": 3060,
          "endMs": 3420
        },
        {
          "charIndex": 10,
          "startMs": 3420,
          "endMs": 3600
        },
        {
          "charIndex": 11,
          "startMs": 3600,
          "endMs": 3840
        }
      ]
    }
  },
  {
    "id": "L524-S04",
    "text": "我和小月在公園裡撿紅葉。",
    "displayLines": [
      "我和小月",
      "在公園裡",
      "撿紅葉。"
    ],
    "spokenText": "我和小月在公園裡撿紅葉",
    "focusChar": "撿",
    "imageNotes": "秋日公園步道旁有長椅，主角女孩與固定小月（xiaoyue.webp）蹲下撿地上完整的紅葉。",
    "imagePrompt": "Square Taiwanese children's reading illustration. Match the first row's L058 fine colored pencil and warm textured watercolor style only, and the lower cast panels for protagonist. Warm natural light, expressive believable proportions, phone-readable scene. No letters, digits, logos or readable markings. Autumn public park with a curving pedestrian path and wooden bench clearly visible. Two distinct girls crouch on the ground and each picks up a separate whole bright red fallen maple leaf by its stem, not picking from trees. The fixed protagonist is in pink cardigan with short dark bob and pink clip. Xiaoyue is a distinct second girl appearing exactly as the second attached official identity portrait; maintain her hair silhouette, outfit colors and age. Only two girls.",
    "approved": true,
    "imageSrc": "/assets/lessons/L524/images/L524-S04.webp",
    "audio": {
      "src": "/assets/lessons/L524/audio/L524-S04.m4a",
      "durationMs": 4257,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 380
        },
        {
          "charIndex": 1,
          "startMs": 380,
          "endMs": 740
        },
        {
          "charIndex": 2,
          "startMs": 740,
          "endMs": 1140
        },
        {
          "charIndex": 3,
          "startMs": 1140,
          "endMs": 1380
        },
        {
          "charIndex": 4,
          "startMs": 1790,
          "endMs": 2100
        },
        {
          "charIndex": 5,
          "startMs": 2100,
          "endMs": 2420
        },
        {
          "charIndex": 6,
          "startMs": 2420,
          "endMs": 2600
        },
        {
          "charIndex": 7,
          "startMs": 2600,
          "endMs": 3180
        },
        {
          "charIndex": 8,
          "startMs": 3180,
          "endMs": 3560
        },
        {
          "charIndex": 9,
          "startMs": 3560,
          "endMs": 3880
        },
        {
          "charIndex": 10,
          "startMs": 3880,
          "endMs": 4000
        }
      ]
    }
  },
  {
    "id": "L524-S05",
    "text": "老師指導我們用樹葉作畫。",
    "displayLines": [
      "老師指導我們",
      "用樹葉作畫。"
    ],
    "spokenText": "老師指導我們用樹葉作畫",
    "focusChar": "導",
    "imageNotes": "教室美術桌，固定老師示範將紅黃綠葉片拼貼成蝴蝶，主角女孩與小月跟著擺葉片。",
    "imagePrompt": "Square Taiwanese children's reading illustration. Match the first row's L058 fine colored pencil and warm textured watercolor style only, and the lower cast panels for protagonist. Warm natural light, expressive believable proportions, phone-readable scene. No letters, digits, logos or readable markings. In a classroom at a shared art table, the recurring calm teacher with tidy classroom clothing and a hair silhouette distinct from the mother shows the two fixed girls how to arrange actual red yellow and green leaves into a recognizable butterfly. The butterfly body and paired wings are made only from leaves. Both the short-bob pink-cardigan protagonist and official Xiaoyue from the separate portrait are at the table arranging a separate leaf each, no pens or brushes. Teacher has glasses, neat tied hair and muted slate-blue classroom blouse, visually distinct from mother. One butterfly shape, clearly readable, realistic hands.",
    "approved": true,
    "imageSrc": "/assets/lessons/L524/images/L524-S05.webp",
    "audio": {
      "src": "/assets/lessons/L524/audio/L524-S05.m4a",
      "durationMs": 4194,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 400
        },
        {
          "charIndex": 1,
          "startMs": 400,
          "endMs": 800
        },
        {
          "charIndex": 2,
          "startMs": 1015,
          "endMs": 1380
        },
        {
          "charIndex": 3,
          "startMs": 1380,
          "endMs": 1560
        },
        {
          "charIndex": 4,
          "startMs": 1560,
          "endMs": 1850
        },
        {
          "charIndex": 5,
          "startMs": 1850,
          "endMs": 2140
        },
        {
          "charIndex": 6,
          "startMs": 2205,
          "endMs": 2620
        },
        {
          "charIndex": 7,
          "startMs": 2620,
          "endMs": 3080
        },
        {
          "charIndex": 8,
          "startMs": 3080,
          "endMs": 3320
        },
        {
          "charIndex": 9,
          "startMs": 3320,
          "endMs": 3780
        },
        {
          "charIndex": 10,
          "startMs": 3780,
          "endMs": 3980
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
    "id": "L524-G01",
    "type": "find-character",
    "sentenceId": "L524-S02",
    "targetChar": "丟",
    "targetCharIndex": 2
  },
  {
    "id": "L524-G02",
    "type": "teach-character",
    "sentenceId": "L524-S01",
    "targetChar": "撿",
    "targetCharIndex": 2,
    "teachAudio": {
      "prefixText": "導遊",
      "suffixText": "到了我弄丟的皮包",
      "prefixSrc": "/assets/lessons/L524/audio/L524-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L524/audio/L524-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L524/audio/L524-G02-prefix.m4a",
        "durationMs": 1172,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 580
          },
          {
            "charIndex": 1,
            "startMs": 580,
            "endMs": 1010
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L524/audio/L524-G02-suffix.m4a",
        "durationMs": 3257,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 240
          },
          {
            "charIndex": 1,
            "startMs": 240,
            "endMs": 480
          },
          {
            "charIndex": 2,
            "startMs": 900,
            "endMs": 1300
          },
          {
            "charIndex": 3,
            "startMs": 1300,
            "endMs": 1640
          },
          {
            "charIndex": 4,
            "startMs": 1640,
            "endMs": 1860
          },
          {
            "charIndex": 5,
            "startMs": 1860,
            "endMs": 2400
          },
          {
            "charIndex": 6,
            "startMs": 2400,
            "endMs": 2780
          },
          {
            "charIndex": 7,
            "startMs": 2780,
            "endMs": 3090
          }
        ]
      }
    }
  },
  {
    "id": "L524-G03",
    "type": "missing-character",
    "sentenceId": "L524-S03",
    "targetChar": "撿",
    "targetCharIndex": 5,
    "missingIndexes": [
      5
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "拿",
        "correct": false
      },
      {
        "id": "correct",
        "text": "撿",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "找",
        "correct": false
      }
    ]
  },
  {
    "id": "L524-G04",
    "type": "partial-order",
    "sentenceId": "L524-S05",
    "targetChar": "導",
    "targetCharIndex": 3,
    "missingIndexes": [
      2,
      3,
      4,
      5
    ],
    "options": [
      {
        "id": "card-1",
        "text": "導",
        "correct": true,
        "correctOrder": 1
      },
      {
        "id": "card-2",
        "text": "們",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-3",
        "text": "指",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-4",
        "text": "我",
        "correct": true,
        "correctOrder": 2
      }
    ]
  },
  {
    "id": "L524-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L524-S04",
    "targetChar": "撿",
    "targetCharIndex": 8,
    "options": [
      {
        "id": "correct",
        "text": "我和小月在公園裡撿紅葉。",
        "spokenText": "我和小月在公園裡撿紅葉",
        "correct": true,
        "audioSrc": "/assets/lessons/L524/audio/L524-S04.m4a"
      },
      {
        "id": "wrong-one",
        "text": "我和小月在公園裡撿綠葉。",
        "spokenText": "我和小月在公園裡撿綠葉",
        "correct": false,
        "audioSrc": "/assets/lessons/L524/audio/L524-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "我和小月在公園裡撿紅花。",
        "spokenText": "我和小月在公園裡撿紅花",
        "correct": false,
        "audioSrc": "/assets/lessons/L524/audio/L524-G05-wrong-two.m4a"
      }
    ]
  }
]
```
