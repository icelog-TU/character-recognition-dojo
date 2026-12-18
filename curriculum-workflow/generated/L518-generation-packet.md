# L518 旅 · Production D

`dependency-blocked-asset-complete`

Source main dc28cd9613f04e4bf2ebebe38e8c7d0b7d1d0830 through L515「乘」 and R064. 522 allowed Han, including provisional L516「票」 and L517「除」 and new 旅. Claim commit 0e746bf6.

Audited exact text, display lines, allowed characters, coverage 旅3、除2、票2、乘2、搭1、趕1, all Stage 4 indices, option order and G02 split. 1538453 total asset bytes. G05 mean-volume spread 0.3 dB.

## Images

Built-in ImageGen. The final exported square WebPs were compared with the L058 style set and relevant cast anchors. See L518-image-prompts.json for the exact prompts.

- S01 style-lock PASS, cast PASS. The protagonist girl places a train ticket into the outer pocket of her travel bag.
- S02 style-lock PASS, cast PASS. The protagonist girl asks her mother what to bring. The table shows a swimsuit, goggles and a towel.
- S03 style-lock PASS, cast PASS. Generic travelers hurry with luggage toward the boarding gate at dusk.
- S04 style-lock PASS, cast PASS. The protagonist girl compares grouped blocks with blocks to divide among plates.
- S05 style-lock PASS, cast PASS. The protagonist girl opens her guest-room window onto the coast.

## Audio

Ten AAC files from gpt-4o-mini-tts. Taiwan Mandarin. The 行 in 旅行 and the independent G02 suffix uses ㄒㄧㄥˊ. 旅 is standalone ㄌㄩˇ. Exact G02 segments and both complete distractors were independently generated. Nine timed tracks checked. Listening-model judgments are estimates.

## Browser QA

Browser QA in the local L518 fixture. Five sentence cards rendered. S01–S04 individually played to ended, and the lesson showed all five completed after S05 and its follow-on narration. G01, G03 and G04 accepted the intended answers. G02 showed 旅 and was skipped. All three G05 options individually played to ended. G02 hold-to-record, cue, stitched replay and human listening were not exercised.

## Final sentence records

```json
[
  {
    "id": "L518-S01",
    "text": "我把車票收進旅行袋。",
    "displayLines": [
      "我把車票",
      "收進旅行袋。"
    ],
    "spokenText": "我把車票收進旅行袋",
    "focusChar": "旅",
    "imageNotes": "主角女孩在家整理行李，把車票小心收進旅行袋外側口袋，票以車形圖示辨認。",
    "imagePrompt": "Square Taiwanese early-literacy picture-book scene. Use L058 references only for detailed fine colored pencil and warm textured watercolor, natural proportions and believable hands. Use fixed protagonist girl (short dark bob, pink clip, pink cardigan and cream blouse) from family cast examples, not identity from L058. Girl kneels beside one teal soft-sided travel duffel on a bench at home, placing a small pale railway ticket into its separate external zip pocket. Ticket still partly visible between her fingertips and pocket opening. The only mark on it is one tiny recognizable side-view train icon, without letters, digits or barcode. A folded shirt and travel items nearby show packing. Keep exactly one ticket and use anatomically natural fingers. No readable lettering, numerals or logos. Strong focus and no unrequested people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L518/images/L518-S01.webp",
    "audio": {
      "src": "/assets/lessons/L518/audio/L518-S01.m4a",
      "durationMs": 3616,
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
          "startMs": 800,
          "endMs": 1140
        },
        {
          "charIndex": 3,
          "startMs": 1140,
          "endMs": 1440
        },
        {
          "charIndex": 4,
          "startMs": 1690,
          "endMs": 2220
        },
        {
          "charIndex": 5,
          "startMs": 2220,
          "endMs": 2540
        },
        {
          "charIndex": 6,
          "startMs": 2540,
          "endMs": 2900
        },
        {
          "charIndex": 7,
          "startMs": 2900,
          "endMs": 3210
        },
        {
          "charIndex": 8,
          "startMs": 3210,
          "endMs": 3460
        }
      ]
    },
    "zhuyinOverrides": {
      "7": "ㄒㄧㄥˊ"
    }
  },
  {
    "id": "L518-S02",
    "text": "除了門票，還要帶什麼？",
    "displayLines": [
      "除了門票，",
      "還要帶什麼？"
    ],
    "spokenText": "除了門票還要帶什麼",
    "focusChar": "票",
    "imageNotes": "準備去水上樂園，主角女孩拿著門票向媽媽詢問，桌上有泳衣、泳鏡和毛巾。",
    "imagePrompt": "Square Taiwanese early-literacy picture-book scene. Use L058 references only for detailed fine colored pencil and warm textured watercolor, natural proportions and believable hands. Use fixed protagonist girl (short dark bob, pink clip, pink cardigan and cream blouse) from family cast examples, not identity from L058. At home preparing for a water park. The girl holds up her one water-park admission ticket to ask her mother what else to bring; mother is attentive, in cream blouse and dark bob. Arranged visibly on the table are a folded child's swimsuit, distinct swim goggles with strap and two lenses, and a folded bath towel. Ticket has a small wave pictogram and blank surface. Keep table and props structurally coherent. No readable lettering, numerals or logos. Strong focus and no unrequested people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L518/images/L518-S02.webp",
    "audio": {
      "src": "/assets/lessons/L518/audio/L518-S02.m4a",
      "durationMs": 2536,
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
          "endMs": 1600
        },
        {
          "charIndex": 5,
          "startMs": 1600,
          "endMs": 1820
        },
        {
          "charIndex": 6,
          "startMs": 1820,
          "endMs": 2040
        },
        {
          "charIndex": 7,
          "startMs": 2040,
          "endMs": 2170
        },
        {
          "charIndex": 8,
          "startMs": 2170,
          "endMs": 2380
        }
      ]
    }
  },
  {
    "id": "L518-S03",
    "text": "旅客趕著搭乘最後一班飛機。",
    "displayLines": [
      "旅客趕著",
      "搭乘最後",
      "一班飛機。"
    ],
    "spokenText": "旅客趕著搭乘最後一班飛機",
    "focusChar": "旅",
    "imageNotes": "傍晚機場候機大廳，幾名旅客拉著行李箱快步趕往登機門，窗外是準備出發的客機。",
    "imagePrompt": "Square Taiwanese early-literacy picture-book scene. Use L058 references only for detailed fine colored pencil and warm textured watercolor, natural proportions and believable hands. Use generic travelers only. Evening Taiwan airport boarding lounge with full-height windows and dusk sky. A few distinct generic adult travelers hurry toward the gate pulling wheeled suitcases, stride clearly visible. Outside at the gate is one identifiable passenger aircraft awaiting departure. Use dusk and the urgency of the adults to suggest last flight. Gate and monitors have no writing, no digits; no protagonist or family in this scene. No readable lettering, numerals or logos. Strong focus and no unrequested people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L518/images/L518-S03.webp",
    "audio": {
      "src": "/assets/lessons/L518/audio/L518-S03.m4a",
      "durationMs": 4441,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 400
        },
        {
          "charIndex": 1,
          "startMs": 400,
          "endMs": 840
        },
        {
          "charIndex": 2,
          "startMs": 885,
          "endMs": 1280
        },
        {
          "charIndex": 3,
          "startMs": 1280,
          "endMs": 1660
        },
        {
          "charIndex": 4,
          "startMs": 1825,
          "endMs": 2080
        },
        {
          "charIndex": 5,
          "startMs": 2080,
          "endMs": 2580
        },
        {
          "charIndex": 6,
          "startMs": 2580,
          "endMs": 2860
        },
        {
          "charIndex": 7,
          "startMs": 2860,
          "endMs": 3250
        },
        {
          "charIndex": 8,
          "startMs": 3250,
          "endMs": 3500
        },
        {
          "charIndex": 9,
          "startMs": 3500,
          "endMs": 3720
        },
        {
          "charIndex": 10,
          "startMs": 3720,
          "endMs": 4020
        },
        {
          "charIndex": 11,
          "startMs": 4020,
          "endMs": 4280
        }
      ]
    }
  },
  {
    "id": "L518-S04",
    "text": "我會乘法，還不會除法。",
    "displayLines": [
      "我會乘法，",
      "還不會除法。"
    ],
    "spokenText": "我會乘法還不會除法",
    "focusChar": "乘",
    "imageNotes": "主角女孩在做數學題，面對整齊分組的積木能快速算總數，面對另一堆需要平分到幾個盤子的積木則困惑。以實物分組和表情呈現，不印算式。",
    "imagePrompt": "Square Taiwanese early-literacy picture-book scene. Use L058 references only for detailed fine colored pencil and warm textured watercolor, natural proportions and believable hands. Use fixed protagonist girl (short dark bob, pink clip, pink cardigan and cream blouse) from family cast examples, not identity from L058. At a home study table the fixed girl is learning arithmetic with manipulatives. Show exactly THREE separate equally spaced groups of TWO small wooden blocks on her left, aligned and easy to count, and a distinct ungrouped pile of SAME-sized blocks on the right beside THREE empty round shallow plates. She smiles slightly at the orderly groups and looks with a puzzled thoughtful gesture at the pile and plates; one expressive girl in a single coherent scene. Empty plates visible and distinct from blocks. NO worksheets with arithmetic, no writing, numbers, or symbols. No readable lettering, numerals or logos. Strong focus and no unrequested people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L518/images/L518-S04.webp",
    "audio": {
      "src": "/assets/lessons/L518/audio/L518-S04.m4a",
      "durationMs": 3203,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 400
        },
        {
          "charIndex": 1,
          "startMs": 400,
          "endMs": 740
        },
        {
          "charIndex": 2,
          "startMs": 740,
          "endMs": 1120
        },
        {
          "charIndex": 3,
          "startMs": 1120,
          "endMs": 1360
        },
        {
          "charIndex": 4,
          "startMs": 1580,
          "endMs": 1960
        },
        {
          "charIndex": 5,
          "startMs": 1960,
          "endMs": 2190
        },
        {
          "charIndex": 6,
          "startMs": 2190,
          "endMs": 2420
        },
        {
          "charIndex": 7,
          "startMs": 2420,
          "endMs": 2780
        },
        {
          "charIndex": 8,
          "startMs": 2780,
          "endMs": 3000
        }
      ]
    }
  },
  {
    "id": "L518-S05",
    "text": "這家旅店一開窗就能看見海。",
    "displayLines": [
      "這家旅店",
      "一開窗",
      "就能看見海。"
    ],
    "spokenText": "這家旅店一開窗就能看見海",
    "focusChar": "旅",
    "imageNotes": "海邊旅店客房裡，主角女孩雙手剛推開窗，從室內越過她的肩膀清楚看見窗外近處海岸和開闊海面，房內有床和旅行袋。",
    "imagePrompt": "Square Taiwanese early-literacy picture-book scene. Use L058 references only for detailed fine colored pencil and warm textured watercolor, natural proportions and believable hands. Use fixed protagonist girl (short dark bob, pink clip, pink cardigan and cream blouse) from family cast examples, not identity from L058. Inside a seaside inn guest room, viewed from behind and just over the fixed little girl's shoulder. She has just pushed the two open side-hinged casement leaves outward with her hands. Strong simple geometry, open panes remain at left and right, her two separate hands touch the two frames naturally. Through the wide central opening a clear near shoreline curves beside a broad blue sea. Show part of a room bed and a soft travel bag in the interior, apart from the window. No booking counter, no legible writing. No readable lettering, numerals or logos. Strong focus and no unrequested people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L518/images/L518-S05.webp",
    "audio": {
      "src": "/assets/lessons/L518/audio/L518-S05.m4a",
      "durationMs": 4022,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 300
        },
        {
          "charIndex": 1,
          "startMs": 300,
          "endMs": 620
        },
        {
          "charIndex": 2,
          "startMs": 620,
          "endMs": 820
        },
        {
          "charIndex": 3,
          "startMs": 820,
          "endMs": 1080
        },
        {
          "charIndex": 4,
          "startMs": 1395,
          "endMs": 1700
        },
        {
          "charIndex": 5,
          "startMs": 1700,
          "endMs": 1980
        },
        {
          "charIndex": 6,
          "startMs": 1980,
          "endMs": 2220
        },
        {
          "charIndex": 7,
          "startMs": 2570,
          "endMs": 2860
        },
        {
          "charIndex": 8,
          "startMs": 2860,
          "endMs": 3120
        },
        {
          "charIndex": 9,
          "startMs": 3120,
          "endMs": 3360
        },
        {
          "charIndex": 10,
          "startMs": 3360,
          "endMs": 3580
        },
        {
          "charIndex": 11,
          "startMs": 3580,
          "endMs": 3820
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
    "id": "L518-G01",
    "type": "find-character",
    "sentenceId": "L518-S03",
    "targetChar": "旅",
    "targetCharIndex": 0
  },
  {
    "id": "L518-G02",
    "type": "teach-character",
    "sentenceId": "L518-S01",
    "targetChar": "旅",
    "targetCharIndex": 6,
    "teachAudio": {
      "prefixText": "我把車票收進",
      "suffixText": "行袋",
      "prefixSrc": "/assets/lessons/L518/audio/L518-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L518/audio/L518-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L518/audio/L518-G02-prefix.m4a",
        "durationMs": 2136,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 300
          },
          {
            "charIndex": 1,
            "startMs": 300,
            "endMs": 560
          },
          {
            "charIndex": 2,
            "startMs": 560,
            "endMs": 860
          },
          {
            "charIndex": 3,
            "startMs": 860,
            "endMs": 1180
          },
          {
            "charIndex": 4,
            "startMs": 1290,
            "endMs": 1740
          },
          {
            "charIndex": 5,
            "startMs": 1740,
            "endMs": 1940
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L518/audio/L518-G02-suffix.m4a",
        "durationMs": 1265,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 650
          },
          {
            "charIndex": 1,
            "startMs": 735,
            "endMs": 1100
          }
        ]
      }
    }
  },
  {
    "id": "L518-G03",
    "type": "missing-character",
    "sentenceId": "L518-S05",
    "targetChar": "旅",
    "targetCharIndex": 2,
    "missingIndexes": [
      2
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "住",
        "correct": false
      },
      {
        "id": "correct",
        "text": "旅",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "車",
        "correct": false
      }
    ]
  },
  {
    "id": "L518-G04",
    "type": "partial-order",
    "sentenceId": "L518-S02",
    "targetChar": "票",
    "targetCharIndex": 3,
    "missingIndexes": [
      0,
      1,
      2,
      3
    ],
    "options": [
      {
        "id": "card-1",
        "text": "票",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-2",
        "text": "除",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "門",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-4",
        "text": "了",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "L518-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L518-S04",
    "targetChar": "乘",
    "targetCharIndex": 2,
    "options": [
      {
        "id": "correct",
        "text": "我會乘法，還不會除法。",
        "spokenText": "我會乘法還不會除法",
        "correct": true,
        "audioSrc": "/assets/lessons/L518/audio/L518-S04.m4a"
      },
      {
        "id": "wrong-one",
        "text": "我會加法，還不會除法。",
        "spokenText": "我會加法還不會除法",
        "correct": false,
        "audioSrc": "/assets/lessons/L518/audio/L518-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "我會乘法，還不會減法。",
        "spokenText": "我會乘法還不會減法",
        "correct": false,
        "audioSrc": "/assets/lessons/L518/audio/L518-G05-wrong-two.m4a"
      }
    ]
  }
]
```
