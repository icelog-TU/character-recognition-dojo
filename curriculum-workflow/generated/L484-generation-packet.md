# L484 美 Production D

Status: dependency-blocked-asset-complete

Source main 7c230ca26057fc9a51862b7ea78b84a1273be80e (L480 / R060, 484 learned Han). Full allowed list 488, including 興、味、香、美. Release waits for L481–L483. Claim 973e593c.

Allowed characters, coverage, lines, game indices/order, nine alignments, ten AAC decodes, five square WebP sizes and lesson-local production asset validation passed. Assets 1586885 bytes. G05 mean loudness spread 0.5 dB.

## Images

Built-in ImageGen. The exact prompt set and reference composition are recorded in L484-image-prompts.json. Final exports compared alongside the five L058 anchors, refined examples and family/Xiaoyue anchors. S01 style-lock PASS, cast PASS; S02 style-lock PASS, cast PASS; S03 style-lock PASS, cast PASS; S04 style-lock PASS, cast PASS; S05 style-lock PASS, cast PASS.

## Audio

Ten independently generated M4As from gpt-4o-mini-tts. Voice coral except S04 sage. S04 used the homophonic production-only input 大家聊得正高興塗然停電了 to cue rising ㄊㄨˊ. Approved sentence, spokenText and alignment use 突然. Final independent AI audio diagnostic detected xing4 and tu2. G02 prefix and suffix separate and G05 distractors each whole sentence. Only trailing near-silence was trimmed. Nine Whisper alignments matched the approved spoken text after script normalization. Whole-clip generative audio analysis was inconsistent on the G02 suffix; alignment and an independent diagnostic both matched 人魚很有興趣, including xing4. These are technical checks and machine listening.

## Browser QA

390×844 isolated L484 fixture: Stage 1 美 ㄇㄟˇ playback exercised; Stage 3 all five sentence controls played and stage marked complete; 興 overrides visible. Stage 4 G01, G03 and G04 accepted correct responses, G02 showed 美 and the correct sentence, G05 all three readers exercised. Fixture contains only L484, so earlier lessons’ base zhuyin are outside this preview. G02 was skipped with the available control; microphone hold/recording, cue and stitched replay remain unverified. Subjective synchronization was not manually graded.

Shared curriculum JSON restored after scoped validation and preview. Full verify skipped because Release owns the production curriculum integration.

## Final sentence records

```json
[
  {
    "id": "L484-S01",
    "text": "海上的日出真美！",
    "spokenText": "海上的日出真美",
    "displayLines": [
      "海上的日出",
      "真美！"
    ],
    "focusChar": "美",
    "imageNotes": "固定主角一家四口在海邊欣賞日出，金色陽光映在海面。",
    "imagePrompt": "L058 style only; refined L115/L118/L119/L128 style; approved fixed cast; square; no legible marks. 固定主角一家四口在海邊欣賞日出，金色陽光映在海面。",
    "approved": true,
    "imageSrc": "/assets/lessons/L484/images/L484-S01.webp",
    "audio": {
      "src": "/assets/lessons/L484/audio/L484-S01.m4a",
      "durationMs": 2444,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 240
        },
        {
          "charIndex": 1,
          "startMs": 240,
          "endMs": 680
        },
        {
          "charIndex": 2,
          "startMs": 680,
          "endMs": 940
        },
        {
          "charIndex": 3,
          "startMs": 940,
          "endMs": 1140
        },
        {
          "charIndex": 4,
          "startMs": 1140,
          "endMs": 1480
        },
        {
          "charIndex": 5,
          "startMs": 1480,
          "endMs": 1920
        },
        {
          "charIndex": 6,
          "startMs": 1920,
          "endMs": 2220
        }
      ]
    }
  },
  {
    "id": "L484-S02",
    "text": "風把花的香味吹進教室。",
    "spokenText": "風把花的香味吹進教室",
    "displayLines": [
      "風把花的香味",
      "吹進教室。"
    ],
    "focusChar": "香",
    "imageNotes": "教室窗外鮮花盛開，微風吹動窗簾，主角女孩閉眼享受花香。",
    "imagePrompt": "L058 style only; refined L115/L118/L119/L128 style; approved fixed cast; square; no legible marks. 教室窗外鮮花盛開，微風吹動窗簾，主角女孩閉眼享受花香。",
    "approved": true,
    "imageSrc": "/assets/lessons/L484/images/L484-S02.webp",
    "audio": {
      "src": "/assets/lessons/L484/audio/L484-S02.m4a",
      "durationMs": 4173,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 440
        },
        {
          "charIndex": 1,
          "startMs": 440,
          "endMs": 820
        },
        {
          "charIndex": 2,
          "startMs": 820,
          "endMs": 1220
        },
        {
          "charIndex": 3,
          "startMs": 1220,
          "endMs": 1560
        },
        {
          "charIndex": 4,
          "startMs": 1560,
          "endMs": 1840
        },
        {
          "charIndex": 5,
          "startMs": 1840,
          "endMs": 2120
        },
        {
          "charIndex": 6,
          "startMs": 2120,
          "endMs": 3020
        },
        {
          "charIndex": 7,
          "startMs": 3020,
          "endMs": 3360
        },
        {
          "charIndex": 8,
          "startMs": 3360,
          "endMs": 3720
        },
        {
          "charIndex": 9,
          "startMs": 3720,
          "endMs": 3920
        }
      ]
    }
  },
  {
    "id": "L484-S03",
    "text": "小月對美人魚很有興趣。",
    "spokenText": "小月對美人魚很有興趣",
    "displayLines": [
      "小月對美人魚",
      "很有興趣。"
    ],
    "focusChar": "美",
    "imageNotes": "固定小月（xiaoyue.webp）在圖書館專心翻閱美人魚繪本，身旁另有幾本同主題的書，靠插畫表明主題。",
    "imagePrompt": "L058 style only; refined L115/L118/L119/L128 style; approved fixed cast; square; no legible marks. 固定小月（xiaoyue.webp）在圖書館專心翻閱美人魚繪本，身旁另有幾本同主題的書，靠插畫表明主題。",
    "approved": true,
    "imageSrc": "/assets/lessons/L484/images/L484-S03.webp",
    "audio": {
      "src": "/assets/lessons/L484/audio/L484-S03.m4a",
      "durationMs": 3458,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 420
        },
        {
          "charIndex": 1,
          "startMs": 420,
          "endMs": 640
        },
        {
          "charIndex": 2,
          "startMs": 640,
          "endMs": 940
        },
        {
          "charIndex": 3,
          "startMs": 940,
          "endMs": 1280
        },
        {
          "charIndex": 4,
          "startMs": 1280,
          "endMs": 1520
        },
        {
          "charIndex": 5,
          "startMs": 1520,
          "endMs": 1760
        },
        {
          "charIndex": 6,
          "startMs": 1760,
          "endMs": 2230
        },
        {
          "charIndex": 7,
          "startMs": 2230,
          "endMs": 2700
        },
        {
          "charIndex": 8,
          "startMs": 2700,
          "endMs": 3040
        },
        {
          "charIndex": 9,
          "startMs": 3040,
          "endMs": 3280
        }
      ]
    },
    "zhuyinOverrides": {
      "8": "ㄒㄧㄥˋ"
    }
  },
  {
    "id": "L484-S04",
    "text": "大家聊得正高興，突然停電了。",
    "spokenText": "大家聊得正高興突然停電了",
    "displayLines": [
      "大家聊得",
      "正高興，",
      "突然停電了。"
    ],
    "focusChar": "興",
    "imageNotes": "晚上固定主角一家在客廳開心聊天時突然停電，保留笑意與驚訝神情，大家抬頭看熄滅的燈。窗外微光照出表情。",
    "imagePrompt": "L058 style only; refined L115/L118/L119/L128 style; approved fixed cast; square; no legible marks. 晚上固定主角一家在客廳開心聊天時突然停電，保留笑意與驚訝神情，大家抬頭看熄滅的燈。窗外微光照出表情。",
    "approved": true,
    "imageSrc": "/assets/lessons/L484/images/L484-S04.webp",
    "audio": {
      "src": "/assets/lessons/L484/audio/L484-S04.m4a",
      "durationMs": 5017,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 320
        },
        {
          "charIndex": 1,
          "startMs": 320,
          "endMs": 640
        },
        {
          "charIndex": 2,
          "startMs": 640,
          "endMs": 1080
        },
        {
          "charIndex": 3,
          "startMs": 1080,
          "endMs": 1560
        },
        {
          "charIndex": 4,
          "startMs": 1560,
          "endMs": 1940
        },
        {
          "charIndex": 5,
          "startMs": 1940,
          "endMs": 2220
        },
        {
          "charIndex": 6,
          "startMs": 2220,
          "endMs": 2540
        },
        {
          "charIndex": 7,
          "startMs": 2540,
          "endMs": 3400
        },
        {
          "charIndex": 8,
          "startMs": 3400,
          "endMs": 3940
        },
        {
          "charIndex": 9,
          "startMs": 3940,
          "endMs": 4360
        },
        {
          "charIndex": 10,
          "startMs": 4360,
          "endMs": 4600
        },
        {
          "charIndex": 11,
          "startMs": 4600,
          "endMs": 4880
        }
      ]
    },
    "zhuyinOverrides": {
      "6": "ㄒㄧㄥˋ"
    }
  },
  {
    "id": "L484-S05",
    "text": "爸爸做的香雞排真美味！",
    "spokenText": "爸爸做的香雞排真美味",
    "displayLines": [
      "爸爸做的",
      "香雞排",
      "真美味！"
    ],
    "focusChar": "美",
    "imageNotes": "固定爸爸穿圍裙端出剛做好的金黃香雞排，主角女孩手中那份已咬一口，表情滿足。",
    "imagePrompt": "L058 style only; refined L115/L118/L119/L128 style; approved fixed cast; square; no legible marks. 固定爸爸穿圍裙端出剛做好的金黃香雞排，主角女孩手中那份已咬一口，表情滿足。",
    "approved": true,
    "imageSrc": "/assets/lessons/L484/images/L484-S05.webp",
    "audio": {
      "src": "/assets/lessons/L484/audio/L484-S05.m4a",
      "durationMs": 3174,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 220
        },
        {
          "charIndex": 1,
          "startMs": 220,
          "endMs": 440
        },
        {
          "charIndex": 2,
          "startMs": 440,
          "endMs": 880
        },
        {
          "charIndex": 3,
          "startMs": 880,
          "endMs": 1180
        },
        {
          "charIndex": 4,
          "startMs": 1180,
          "endMs": 1620
        },
        {
          "charIndex": 5,
          "startMs": 1620,
          "endMs": 1740
        },
        {
          "charIndex": 6,
          "startMs": 1740,
          "endMs": 2040
        },
        {
          "charIndex": 7,
          "startMs": 2040,
          "endMs": 2520
        },
        {
          "charIndex": 8,
          "startMs": 2520,
          "endMs": 2710
        },
        {
          "charIndex": 9,
          "startMs": 2710,
          "endMs": 2900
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
    "id": "L484-G01",
    "type": "find-character",
    "sentenceId": "L484-S01",
    "targetChar": "美",
    "targetCharIndex": 6
  },
  {
    "id": "L484-G02",
    "type": "teach-character",
    "sentenceId": "L484-S03",
    "targetChar": "美",
    "targetCharIndex": 3,
    "teachAudio": {
      "prefixText": "小月對",
      "suffixText": "人魚很有興趣",
      "prefixSrc": "/assets/lessons/L484/audio/L484-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L484/audio/L484-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L484/audio/L484-G02-prefix.m4a",
        "durationMs": 2197,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 820
          },
          {
            "charIndex": 1,
            "startMs": 820,
            "endMs": 1120
          },
          {
            "charIndex": 2,
            "startMs": 1120,
            "endMs": 1960
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L484/audio/L484-G02-suffix.m4a",
        "durationMs": 3017,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 460
          },
          {
            "charIndex": 1,
            "startMs": 460,
            "endMs": 940
          },
          {
            "charIndex": 2,
            "startMs": 940,
            "endMs": 1500
          },
          {
            "charIndex": 3,
            "startMs": 1500,
            "endMs": 2060
          },
          {
            "charIndex": 4,
            "startMs": 2060,
            "endMs": 2580
          },
          {
            "charIndex": 5,
            "startMs": 2580,
            "endMs": 2820
          }
        ]
      }
    }
  },
  {
    "id": "L484-G03",
    "type": "missing-character",
    "sentenceId": "L484-S05",
    "targetChar": "美",
    "targetCharIndex": 8,
    "missingIndexes": [
      8
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "大",
        "correct": false
      },
      {
        "id": "correct",
        "text": "美",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "天",
        "correct": false
      }
    ]
  },
  {
    "id": "L484-G04",
    "type": "partial-order",
    "sentenceId": "L484-S04",
    "targetChar": "突",
    "targetCharIndex": 7,
    "missingIndexes": [
      7,
      8,
      9,
      10
    ],
    "options": [
      {
        "id": "card-1",
        "text": "停",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-2",
        "text": "突",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "電",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-4",
        "text": "然",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L484-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L484-S02",
    "targetChar": "香",
    "targetCharIndex": 4,
    "options": [
      {
        "id": "correct",
        "text": "風把花的香味吹進教室。",
        "spokenText": "風把花的香味吹進教室",
        "correct": true,
        "audioSrc": "/assets/lessons/L484/audio/L484-S02.m4a"
      },
      {
        "id": "wrong-one",
        "text": "風把花的香味吹進房間。",
        "spokenText": "風把花的香味吹進房間",
        "correct": false,
        "audioSrc": "/assets/lessons/L484/audio/L484-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "風把花的香味吹進客廳。",
        "spokenText": "風把花的香味吹進客廳",
        "correct": false,
        "audioSrc": "/assets/lessons/L484/audio/L484-G05-wrong-two.m4a"
      }
    ]
  }
]
```

## S05 seating correction

Removed the unused chair and reposed the mother standing beside the father. The children remain seated. The father presents the chicken cutlet and the girl holds her bitten piece. The corrected exported WebP passed the side-by-side L058 style and recurring family checks. See the technical QA record for the current image hash and package size.
