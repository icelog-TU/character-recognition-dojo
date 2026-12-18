# L507 鐘 · Production D

`dependency-blocked-asset-complete`

Source main 5a43ff2a39e3ec341216b0279e1b4491250f9881 (L505「吵」 / R062, 509 learned Han). 511 allowed Han, including provisional L506「鬧」 and new 鐘. L506 is the only known main integration dependency. Claim commit 2dc1461d.

Audited exact text, display lines, allowed characters, coverage 鐘3、鬧3、吵2、清2、醒1、夢1, Stage 4 indices, option order and G02 split. 1650171 total asset bytes. G05 mean-volume spread 1.3 dB.

## Images

Built-in ImageGen. The final exported square WebPs were checked against the L058 style set, later refinements and protagonist-family anchors. See L507-image-prompts.json for prompts. The first S04 draft was wide and was not shipped.

- S01 style-lock PASS, cast PASS. Fixed girl wakes next to the ringing twin-bell alarm with a fading candy dream.
- S02 style-lock PASS, cast PASS. Fixed girl and father at a busy copier with a distinct clerk.
- S03 style-lock PASS, cast PASS. Generic boy and mother are visually distinct from the recurring cast.
- S04 style-lock PASS, cast PASS. Matching geometry and awnings show the same market in quiet daylight and at busy night. The recurring girl and mother match across both halves.
- S05 style-lock PASS, cast PASS. The girl looks toward a small distant classroom clock with abstract tick marks.

## Audio

Ten AAC files from gpt-4o-mini-tts, Coral by default; Sage on regenerated S01, S03 and G05 wrong-one. S02 was subsequently regenerated with Coral. 鐘 is standalone ㄓㄨㄥ. The first S01 take said 鬧鈴 and was replaced before packaging. 一 in 一分鐘 and 一聽 has the connected-speech falling fourth tone, verified through final-file F0 tracks. S05 數 is ㄕㄨˋ. The two exact G02 segments and both complete distractors were separately generated. Nine word alignments were adjusted where syllable onsets or tails differed. See timing review and final-file diagnostics. Audio-model tone labels are supplementary to measured pitch.

## Browser QA

Browser QA against local L507 fixture: all five images rendered and all five sentence controls entered and left the playing state. G01, G03 and G04 accepted the approved answers. G02 showed 鐘 and was skipped; hold-to-record, cue and stitched playback were not exercised. All three G05 options played to ended. Manual listening was not performed.

## S02 pronunciation correction

Teacher reported 印 sounding like 硬. Regenerated the full approved question with a clear tongue-tip nasal ending on 印 ㄧㄣˋ. Final M4A transcription matched the entire approved sentence, and the phonetic check identified yìn. Waveform pitch checks verified falling tones on 一 and 印. Updated all 12 character timings. The G02 suffix, which was separately generated, also transcribed as 能印幾張紙 and the phonetic check identified yìn. The replacement has not received teacher listening approval.

## Final sentence records

```json
[
  {
    "id": "L507-S01",
    "text": "我正做美夢，就被鬧鐘吵醒了。",
    "displayLines": [
      "我正做美夢，",
      "就被鬧鐘",
      "吵醒了。"
    ],
    "spokenText": "我正做美夢就被鬧鐘吵醒了",
    "focusChar": "鐘",
    "imageNotes": "主角女孩剛被床頭正在振鈴的雙鈴鬧鐘吵醒，夢境泡泡裡原本開心玩耍的糖果世界正在消散。用振動線突出鬧鐘，不用文字音效。",
    "imagePrompt": "Square Taiwanese preschool literacy picture-book illustration. Use the first five L058 panels for illustration treatment only. Match warm watercolor and colored pencil, natural light, paper grain, believable child proportions and detailed clean forms. Match recurring identities to lower cast panels where called for. No readable letters or numerals anywhere. Fixed protagonist girl with dark short bob, pink hair clip, round expressive eyes, recognizable pink cardigan and cream blouse where appropriate. A bedroom at morning, medium shot. She has just opened her eyes startled in bed at a twin-bell alarm clock ringing prominently on the bedside table. Clear short curved vibration marks around both bells. Dream bubble fading behind her with a tiny version of herself happily exploring a colorful candy world. The physical bedroom, ringing clock, and evaporating dream are visually distinct. Simplified clock face with hands and dots or ticks only.",
    "approved": true,
    "imageSrc": "/assets/lessons/L507/images/L507-S01.webp",
    "audio": {
      "src": "/assets/lessons/L507/audio/L507-S01.m4a",
      "durationMs": 4642,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 380
        },
        {
          "charIndex": 1,
          "startMs": 380,
          "endMs": 720
        },
        {
          "charIndex": 2,
          "startMs": 720,
          "endMs": 980
        },
        {
          "charIndex": 3,
          "startMs": 980,
          "endMs": 1240
        },
        {
          "charIndex": 4,
          "startMs": 1240,
          "endMs": 1440
        },
        {
          "charIndex": 5,
          "startMs": 2250,
          "endMs": 2580
        },
        {
          "charIndex": 6,
          "startMs": 2580,
          "endMs": 2840
        },
        {
          "charIndex": 7,
          "startMs": 2840,
          "endMs": 3140
        },
        {
          "charIndex": 8,
          "startMs": 3140,
          "endMs": 3480
        },
        {
          "charIndex": 9,
          "startMs": 3480,
          "endMs": 4000
        },
        {
          "charIndex": 10,
          "startMs": 4000,
          "endMs": 4220
        },
        {
          "charIndex": 11,
          "startMs": 4220,
          "endMs": 4490
        }
      ]
    }
  },
  {
    "id": "L507-S02",
    "text": "這台機器一分鐘能印幾張紙？",
    "displayLines": [
      "這台機器",
      "一分鐘能印",
      "幾張紙？"
    ],
    "spokenText": "這台機器一分鐘能印幾張紙",
    "focusChar": "鐘",
    "imageNotes": "影印店，主角女孩和主角爸爸看著大型影印機快速一張接一張送出紙張，女孩好奇地向店員發問。紙面無可讀內容。",
    "imagePrompt": "Square Taiwanese preschool literacy picture-book illustration. Use the first five L058 panels for illustration treatment only. Match warm watercolor and colored pencil, natural light, paper grain, believable child proportions and detailed clean forms. Match recurring identities to lower cast panels where called for. No readable letters or numerals anywhere. Fixed protagonist girl with dark short bob, pink hair clip, round expressive eyes, recognizable pink cardigan and cream blouse where appropriate. At a Taiwanese copy shop she looks up to ask a generic adult clerk a question, her father (the recognizable family father in the cast references, short dark side-parted hair and simple blue shirt) stands beside her. Show a large floor-standing printer in three-quarter view, a small staggered row of blank sheets emerging into output tray, the two watching it. The clerk attentive and visually different from father. Anatomically natural hands, coherent printer structure and physically possible paper feed. Blank sheets and signage, no logos.",
    "approved": true,
    "imageSrc": "/assets/lessons/L507/images/L507-S02.webp",
    "audio": {
      "src": "/assets/lessons/L507/audio/L507-S02.m4a",
      "durationMs": 3760,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 240
        },
        {
          "charIndex": 1,
          "startMs": 240,
          "endMs": 580
        },
        {
          "charIndex": 2,
          "startMs": 580,
          "endMs": 820
        },
        {
          "charIndex": 3,
          "startMs": 820,
          "endMs": 1110
        },
        {
          "charIndex": 4,
          "startMs": 1260,
          "endMs": 1460
        },
        {
          "charIndex": 5,
          "startMs": 1460,
          "endMs": 1680
        },
        {
          "charIndex": 6,
          "startMs": 1680,
          "endMs": 1990
        },
        {
          "charIndex": 7,
          "startMs": 2125,
          "endMs": 2400
        },
        {
          "charIndex": 8,
          "startMs": 2400,
          "endMs": 2605
        },
        {
          "charIndex": 9,
          "startMs": 2615,
          "endMs": 2920
        },
        {
          "charIndex": 10,
          "startMs": 2920,
          "endMs": 3220
        },
        {
          "charIndex": 11,
          "startMs": 3220,
          "endMs": 3570
        }
      ]
    }
  },
  {
    "id": "L507-S03",
    "text": "他一聽要洗頭就大吵大鬧。",
    "displayLines": [
      "他一聽要洗頭",
      "就大吵大鬧。"
    ],
    "spokenText": "他一聽要洗頭就大吵大鬧",
    "focusChar": "鬧",
    "imageNotes": "非固定角色的年幼小男孩雙手抱頭、閉眼大哭，抗拒洗頭；他的媽媽正拿著洗髮精和毛巾準備幫他洗頭。不是固定「他」或主角家人。",
    "imagePrompt": "Square Taiwanese preschool literacy picture-book illustration. Use the first five L058 panels for illustration treatment only. Match warm watercolor and colored pencil, natural light, paper grain, believable child proportions and detailed clean forms. Match recurring identities to lower cast panels where called for. No readable letters or numerals anywhere. At home in a dry bath or wash area, a generic younger boy with a short dark bowl cut holds both sides of his head, eyes shut, crying in open protest over having his hair washed. A generic mother with tied-back hair in a muted apricot top patiently holds a plain shampoo bottle in one hand and folded towel in the other. Both entirely distinct from the fixed sporty boy, protagonist girl and protagonist family. Child fully clothed; washing has not begun. No readable label.",
    "approved": true,
    "imageSrc": "/assets/lessons/L507/images/L507-S03.webp",
    "audio": {
      "src": "/assets/lessons/L507/audio/L507-S03.m4a",
      "durationMs": 4256,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 400
        },
        {
          "charIndex": 1,
          "startMs": 400,
          "endMs": 760
        },
        {
          "charIndex": 2,
          "startMs": 760,
          "endMs": 1080
        },
        {
          "charIndex": 3,
          "startMs": 1080,
          "endMs": 1440
        },
        {
          "charIndex": 4,
          "startMs": 1440,
          "endMs": 1780
        },
        {
          "charIndex": 5,
          "startMs": 1780,
          "endMs": 2080
        },
        {
          "charIndex": 6,
          "startMs": 2480,
          "endMs": 2820
        },
        {
          "charIndex": 7,
          "startMs": 2820,
          "endMs": 3260
        },
        {
          "charIndex": 8,
          "startMs": 3260,
          "endMs": 3420
        },
        {
          "charIndex": 9,
          "startMs": 3420,
          "endMs": 3570
        },
        {
          "charIndex": 10,
          "startMs": 3570,
          "endMs": 4100
        }
      ]
    }
  },
  {
    "id": "L507-S04",
    "text": "夜市白天很冷清，晚上很熱鬧。",
    "displayLines": [
      "夜市白天",
      "很冷清，",
      "晚上很熱鬧。"
    ],
    "spokenText": "夜市白天很冷清晚上很熱鬧",
    "focusChar": "清",
    "imageNotes": "左右對照同一條夜市街道，同視角、相同建築和攤位位置。左邊白天攤販尚未營業，街道空蕩、零星路人；右邊晚上攤燈明亮，人潮滿滿，大家逛街買小吃。凸顯冷清和熱鬧，不加日夜文字標籤。",
    "imagePrompt": "Square Taiwanese preschool literacy picture-book illustration. Use the first five L058 panels for illustration treatment only. Match warm watercolor and colored pencil, natural light, paper grain, believable child proportions and detailed clean forms. Match recurring identities to lower cast panels where called for. No readable letters or numerals anywhere. Two-panel square image divided straight down the middle. Both panels show the EXACT SAME Taiwanese market street from the EXACT SAME eye-level camera, with repeating matching building shapes, stalls and awnings in the SAME positions, like the same photograph taken twice. Strong visual continuity: muted red shop awning at front left, cream tiled corner building farther back, matching teal lantern stall at right. Left in soft clear daylight, shuttered stalls, sparse pedestrians and quiet roadway. Right at night, open same-position food stalls with warm bright lanterns and many shoppers, vendors and snack trays. No daylight/night text, no signs with legible marks. Vibrant nighttime lamplight that keeps all relevant silhouettes legible. Final square revision: Edit this matched Taiwanese night-market comparison into one 1:1 SQUARE total image, exactly 1024 by 1024 or 1254 by 1254, not 2:1. The two unequal times of day appear within the SQUARE on two tall, narrow 1:2 panels side by side, each exactly half total width. Keep the corner tile building, red and teal awnings, same angle, paving, same fixed girl and mother, and well-lit stalls and visitors from reference. Recompose each half horizontally tighter with intact faces and normal body proportions. Both panels must reach all edges of their half with no padding. Day remains sparse, night crowded and serving food. Maintain this precise watercolor-pencil style. No text or visible numerals.",
    "approved": true,
    "imageSrc": "/assets/lessons/L507/images/L507-S04.webp",
    "audio": {
      "src": "/assets/lessons/L507/audio/L507-S04.m4a",
      "durationMs": 5792,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 380
        },
        {
          "charIndex": 1,
          "startMs": 380,
          "endMs": 920
        },
        {
          "charIndex": 2,
          "startMs": 920,
          "endMs": 1560
        },
        {
          "charIndex": 3,
          "startMs": 1560,
          "endMs": 1960
        },
        {
          "charIndex": 4,
          "startMs": 1960,
          "endMs": 2740
        },
        {
          "charIndex": 5,
          "startMs": 2740,
          "endMs": 3020
        },
        {
          "charIndex": 6,
          "startMs": 3020,
          "endMs": 3520
        },
        {
          "charIndex": 7,
          "startMs": 3860,
          "endMs": 4180
        },
        {
          "charIndex": 8,
          "startMs": 4180,
          "endMs": 4480
        },
        {
          "charIndex": 9,
          "startMs": 4480,
          "endMs": 5140
        },
        {
          "charIndex": 10,
          "startMs": 5140,
          "endMs": 5360
        },
        {
          "charIndex": 11,
          "startMs": 5360,
          "endMs": 5640
        }
      ]
    }
  },
  {
    "id": "L507-S05",
    "text": "時鐘太小，看不清上面的數字。",
    "displayLines": [
      "時鐘太小，",
      "看不清",
      "上面的數字。"
    ],
    "spokenText": "時鐘太小看不清上面的數字",
    "focusChar": "鐘",
    "imageNotes": "教室後排的主角女孩瞇眼努力看向遠處牆上的小時鐘，構圖帶到她的側臉和遠處鐘面；時鐘輪廓和指針可辨，數字因小而看不清，不做清晰大特寫。",
    "imagePrompt": "Square Taiwanese preschool literacy picture-book illustration. Use the first five L058 panels for illustration treatment only. Match warm watercolor and colored pencil, natural light, paper grain, believable child proportions and detailed clean forms. Match recurring identities to lower cast panels where called for. No readable letters or numerals anywhere. Fixed protagonist girl with dark short bob, pink hair clip, round expressive eyes, recognizable pink cardigan and cream blouse where appropriate. In a classroom, rear-row desk, shoulder and recognizable side three-quarter profile foreground, the girl squints with her head facing a very small round analog clock on the distant front wall high above the blank green board. View from rear aisle, include both her eye and the distant clock clearly in the same frame. Clock silhouette and two hands recognizable; markers are tiny soft dots, no readable numbers. Do not enlarge or inset the clock.",
    "approved": true,
    "imageSrc": "/assets/lessons/L507/images/L507-S05.webp",
    "audio": {
      "src": "/assets/lessons/L507/audio/L507-S05.m4a",
      "durationMs": 5071,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 540
        },
        {
          "charIndex": 1,
          "startMs": 540,
          "endMs": 880
        },
        {
          "charIndex": 2,
          "startMs": 880,
          "endMs": 1340
        },
        {
          "charIndex": 3,
          "startMs": 1340,
          "endMs": 1760
        },
        {
          "charIndex": 4,
          "startMs": 2180,
          "endMs": 2560
        },
        {
          "charIndex": 5,
          "startMs": 2560,
          "endMs": 2880
        },
        {
          "charIndex": 6,
          "startMs": 2880,
          "endMs": 3140
        },
        {
          "charIndex": 7,
          "startMs": 3410,
          "endMs": 3670
        },
        {
          "charIndex": 8,
          "startMs": 3670,
          "endMs": 3930
        },
        {
          "charIndex": 9,
          "startMs": 3930,
          "endMs": 4230
        },
        {
          "charIndex": 10,
          "startMs": 4320,
          "endMs": 4630
        },
        {
          "charIndex": 11,
          "startMs": 4630,
          "endMs": 4910
        }
      ]
    },
    "zhuyinOverrides": {
      "10": "ㄕㄨˋ"
    }
  }
]
```

## Stage 4

```json
[
  {
    "id": "L507-G01",
    "type": "find-character",
    "sentenceId": "L507-S01",
    "targetChar": "鐘",
    "targetCharIndex": 8
  },
  {
    "id": "L507-G02",
    "type": "teach-character",
    "sentenceId": "L507-S02",
    "targetChar": "鐘",
    "targetCharIndex": 6,
    "teachAudio": {
      "prefixText": "這台機器一分",
      "suffixText": "能印幾張紙",
      "prefixSrc": "/assets/lessons/L507/audio/L507-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L507/audio/L507-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L507/audio/L507-G02-prefix.m4a",
        "durationMs": 2701,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 300
          },
          {
            "charIndex": 1,
            "startMs": 300,
            "endMs": 720
          },
          {
            "charIndex": 2,
            "startMs": 720,
            "endMs": 980
          },
          {
            "charIndex": 3,
            "startMs": 980,
            "endMs": 1260
          },
          {
            "charIndex": 4,
            "startMs": 1830,
            "endMs": 2200
          },
          {
            "charIndex": 5,
            "startMs": 2200,
            "endMs": 2510
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L507/audio/L507-G02-suffix.m4a",
        "durationMs": 2221,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 560
          },
          {
            "charIndex": 1,
            "startMs": 560,
            "endMs": 1020
          },
          {
            "charIndex": 2,
            "startMs": 1020,
            "endMs": 1340
          },
          {
            "charIndex": 3,
            "startMs": 1340,
            "endMs": 1680
          },
          {
            "charIndex": 4,
            "startMs": 1680,
            "endMs": 2010
          }
        ]
      }
    }
  },
  {
    "id": "L507-G03",
    "type": "missing-character",
    "sentenceId": "L507-S05",
    "targetChar": "鐘",
    "targetCharIndex": 1,
    "missingIndexes": [
      1
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "時",
        "correct": false
      },
      {
        "id": "correct",
        "text": "鐘",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "重",
        "correct": false
      }
    ]
  },
  {
    "id": "L507-G04",
    "type": "partial-order",
    "sentenceId": "L507-S04",
    "targetChar": "清",
    "targetCharIndex": 6,
    "missingIndexes": [
      3,
      4,
      5,
      6
    ],
    "options": [
      {
        "id": "card-1",
        "text": "清",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-2",
        "text": "天",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "冷",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-4",
        "text": "很",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L507-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L507-S03",
    "targetChar": "鬧",
    "targetCharIndex": 10,
    "options": [
      {
        "id": "correct",
        "text": "他一聽要洗頭就大吵大鬧。",
        "spokenText": "他一聽要洗頭就大吵大鬧",
        "correct": true,
        "audioSrc": "/assets/lessons/L507/audio/L507-S03.m4a"
      },
      {
        "id": "wrong-one",
        "text": "他一聽要洗手就大吵大鬧。",
        "spokenText": "他一聽要洗手就大吵大鬧",
        "correct": false,
        "audioSrc": "/assets/lessons/L507/audio/L507-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "他一聽要洗臉就大吵大鬧。",
        "spokenText": "他一聽要洗臉就大吵大鬧",
        "correct": false,
        "audioSrc": "/assets/lessons/L507/audio/L507-G05-wrong-two.m4a"
      }
    ]
  }
]
```
