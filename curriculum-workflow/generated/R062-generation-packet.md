# R062 Production package

Status: asset-complete-package

Claim 13c1879c. Started at L493 / R060; current origin/main 3b2117d43d51e0e917a0809c5cba8f9001799bd1 has L495 and all 499 allowed Han. Pair runs after L495, coverage 30/30 across ten sentences: 顆 and 而 twice, all other targets once. Both prerequisite lessons are integrated. No introduced characters or standalone character-card audio.

## Images

Built-in ImageGen. The prompt set is saved in R061-R062-image-prompts.json. Final exports compared alongside all L058 style examples and the refined family and classmate references. S01 style-lock PASS, cast PASS; S02 style-lock PASS, cast PASS; S03 style-lock PASS, cast PASS; S04 style-lock PASS, cast PASS; S05 style-lock PASS, cast PASS.

## Audio and checks

Nine independently generated M4A audio files. All nine transcriptions and timings were checked against the approved speech after script normalization. Five AAC sentence recordings, two independent G02 segments and two independently generated whole-sentence G05 distractors. Asset folder 1505957 bytes, G05 mean volume spread 0.7 dB.
TTS defaults to coral. S04 was re-rendered in sage and G02 segments in nova. The standalone G02 prefix 光 (ㄍㄨㄤ) was independently generated. Trailing near-silence beginning at 525 ms was shortened and about 155 ms retained; no speech splice.
Whisper alignment and AI phonetic spot checks are recorded separately. AI phonetic outputs can vary, especially on short excerpts.

## Browser QA

390×844 isolated two-review fixture. Both modules displayed two review stages, all five sentence playback controls exercised per module, G01/G03/G04 correct answers accepted, and all three G05 readers played per module. Observed R061-to-R062 navigation. Explicit overrides displayed for 答、應、長、興. G02 targets rendered and skip path worked; true microphone press-and-hold, cue and recorded-character concatenation remain unverified on physical devices. Isolated fixture used only to verify review play and was restored.

## Final approved sentence records

```json
[
  {
    "id": "R062-S01",
    "text": "小月對跳舞越來越有興趣了。",
    "spokenText": "小月對跳舞越來越有興趣了",
    "displayLines": [
      "小月對跳舞",
      "越來越",
      "有興趣了。"
    ],
    "focusChar": "興",
    "imageNotes": "固定小月在舞蹈教室主動跟著老師練舞，專注開心；小回想泡泡帶出先前只站在旁邊看，凸顯興趣漸增。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. Xiaoyue is the girl with long softly curled dark chestnut hair, crescent clip, lavender cardigan, cream blouse, teal skirt from montage bottom fourth. She smiles with focused attention and copies a distinct adult female instructor's simple graceful dance arm positions in a mirrored studio; use an airy studio with wood floor and tidy teacher in muted sage. Add one small faded thought inset showing the same Xiaoyue previously standing to the side watching others, not an extra person in the actual room, no text.",
    "approved": true,
    "imageSrc": "/assets/reviews/R062/images/R062-S01.webp",
    "audio": {
      "src": "/assets/reviews/R062/audio/R062-S01.m4a",
      "durationMs": 3979,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 520
        },
        {
          "charIndex": 1,
          "startMs": 520,
          "endMs": 780
        },
        {
          "charIndex": 2,
          "startMs": 780,
          "endMs": 1040
        },
        {
          "charIndex": 3,
          "startMs": 1040,
          "endMs": 1460
        },
        {
          "charIndex": 4,
          "startMs": 1460,
          "endMs": 1960
        },
        {
          "charIndex": 5,
          "startMs": 1960,
          "endMs": 2400
        },
        {
          "charIndex": 6,
          "startMs": 2400,
          "endMs": 2660
        },
        {
          "charIndex": 7,
          "startMs": 2660,
          "endMs": 2840
        },
        {
          "charIndex": 8,
          "startMs": 2840,
          "endMs": 3140
        },
        {
          "charIndex": 9,
          "startMs": 3140,
          "endMs": 3440
        },
        {
          "charIndex": 10,
          "startMs": 3440,
          "endMs": 3660
        },
        {
          "charIndex": 11,
          "startMs": 3660,
          "endMs": 3840
        }
      ]
    },
    "zhuyinOverrides": {
      "9": "ㄒㄧㄥˋ"
    }
  },
  {
    "id": "R062-S02",
    "text": "這種水果很甜，而且能連皮吃。",
    "spokenText": "這種水果很甜而且能連皮吃",
    "displayLines": [
      "這種水果",
      "很甜，而且",
      "能連皮吃。"
    ],
    "focusChar": "甜",
    "imageNotes": "果園試吃洗淨的紅蘋果，主角女孩滿足地咬下一口，近景能辨認帶皮的咬痕與果肉。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. Close view of fixed protagonist girl in a sunny apple orchard. The girl is tasting one freshly washed bright red apple, held near her lips with a clear single crescent BITE through red peel into white flesh still attached to the fruit. Her eyes smile in enjoyment. Leaves, apple trees and a few apples in background; no knife or peeled apple. Main apple clear at mobile size.",
    "approved": true,
    "imageSrc": "/assets/reviews/R062/images/R062-S02.webp",
    "audio": {
      "src": "/assets/reviews/R062/audio/R062-S02.m4a",
      "durationMs": 4115,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 210
        },
        {
          "charIndex": 1,
          "startMs": 210,
          "endMs": 420
        },
        {
          "charIndex": 2,
          "startMs": 420,
          "endMs": 880
        },
        {
          "charIndex": 3,
          "startMs": 880,
          "endMs": 1260
        },
        {
          "charIndex": 4,
          "startMs": 1260,
          "endMs": 1800
        },
        {
          "charIndex": 5,
          "startMs": 1800,
          "endMs": 2200
        },
        {
          "charIndex": 6,
          "startMs": 2200,
          "endMs": 2430
        },
        {
          "charIndex": 7,
          "startMs": 2430,
          "endMs": 2660
        },
        {
          "charIndex": 8,
          "startMs": 2660,
          "endMs": 3020
        },
        {
          "charIndex": 9,
          "startMs": 3020,
          "endMs": 3340
        },
        {
          "charIndex": 10,
          "startMs": 3340,
          "endMs": 3620
        },
        {
          "charIndex": 11,
          "startMs": 3620,
          "endMs": 3920
        }
      ]
    }
  },
  {
    "id": "R062-S03",
    "text": "光聞香味就能認出這種零食。",
    "spokenText": "光聞香味就能認出這種零食",
    "displayLines": [
      "光聞香味",
      "就能認出",
      "這種零食。"
    ],
    "focusChar": "聞",
    "imageNotes": "家裡玩猜零食，主角女孩閉眼聞碗裡的爆米花，開心地猜中。思考泡泡中出現相同爆米花，固定哥哥端碗。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. At a family home tabletop, the same older brother from the family anchor (blue striped shirt, short dark hair) holds a bowl of popcorn at a natural comfortable height for the fixed pink cardigan girl, whose eyes are CLOSED as she leans slightly forward and recognizes the popcorn by smell with a pleased smile. One small soft thought bubble above her shows a clear matching popcorn image. No blindfold, no letters, faces and snack read distinct.",
    "approved": true,
    "imageSrc": "/assets/reviews/R062/images/R062-S03.webp",
    "audio": {
      "src": "/assets/reviews/R062/audio/R062-S03.m4a",
      "durationMs": 3416,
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
          "endMs": 1000
        },
        {
          "charIndex": 3,
          "startMs": 1000,
          "endMs": 1180
        },
        {
          "charIndex": 4,
          "startMs": 1180,
          "endMs": 1600
        },
        {
          "charIndex": 5,
          "startMs": 1600,
          "endMs": 1860
        },
        {
          "charIndex": 6,
          "startMs": 1860,
          "endMs": 2040
        },
        {
          "charIndex": 7,
          "startMs": 2040,
          "endMs": 2300
        },
        {
          "charIndex": 8,
          "startMs": 2300,
          "endMs": 2490
        },
        {
          "charIndex": 9,
          "startMs": 2490,
          "endMs": 2680
        },
        {
          "charIndex": 10,
          "startMs": 2680,
          "endMs": 2980
        },
        {
          "charIndex": 11,
          "startMs": 2980,
          "endMs": 3180
        }
      ]
    }
  },
  {
    "id": "R062-S04",
    "text": "超商買的那袋糖，只剩一顆了。",
    "spokenText": "超商買的那袋糖只剩一顆了",
    "displayLines": [
      "超商買的",
      "那袋糖，",
      "只剩一顆了。"
    ],
    "focusChar": "顆",
    "imageNotes": "主角女孩站在超商外，打開剛買的糖果袋往裡看，俯視袋底只剩一顆包裝糖，神情驚訝，糖果數量需精確。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. Outside Taiwanese convenience shop identifiable by the bright glass door, shelves behind window and plain geometric color stripe with no marks. Use slightly high over-the-shoulder view with fixed girl's short bob/pink clip and startled profile visible. She holds a plain paper candy bag wide open with one hand at each rim. Camera looks down into the bag, muted plain interior with clearly visible base and EXACTLY ONE small wrapped caramel in the center at the bottom. Draw a single candy with two connected pinched wrapper ends; all remaining bag volume empty, no other candy or wrappers anywhere. Put bag opening and remaining single candy prominently.",
    "approved": true,
    "imageSrc": "/assets/reviews/R062/images/R062-S04.webp",
    "audio": {
      "src": "/assets/reviews/R062/audio/R062-S04.m4a",
      "durationMs": 4219,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 460
        },
        {
          "charIndex": 1,
          "startMs": 460,
          "endMs": 760
        },
        {
          "charIndex": 2,
          "startMs": 760,
          "endMs": 1000
        },
        {
          "charIndex": 3,
          "startMs": 1000,
          "endMs": 1280
        },
        {
          "charIndex": 4,
          "startMs": 1280,
          "endMs": 1440
        },
        {
          "charIndex": 5,
          "startMs": 1440,
          "endMs": 1680
        },
        {
          "charIndex": 6,
          "startMs": 1680,
          "endMs": 2000
        },
        {
          "charIndex": 7,
          "startMs": 2000,
          "endMs": 2800
        },
        {
          "charIndex": 8,
          "startMs": 2800,
          "endMs": 3040
        },
        {
          "charIndex": 9,
          "startMs": 3040,
          "endMs": 3400
        },
        {
          "charIndex": 10,
          "startMs": 3400,
          "endMs": 3620
        },
        {
          "charIndex": 11,
          "startMs": 3620,
          "endMs": 3840
        }
      ]
    },
    "zhuyinOverrides": {
      "7": "ㄓˇ"
    }
  },
  {
    "id": "R062-S05",
    "text": "這件用泥土做的作品真美！",
    "spokenText": "這件用泥土做的作品真美",
    "displayLines": [
      "這件用泥土",
      "做的作品",
      "真美！"
    ],
    "focusChar": "品",
    "imageNotes": "陶藝課近景，主角女孩欣賞桌上用泥土塑成的精緻小屋，屋瓦、窗框細節清楚，旁邊留一小團同色濕泥與工具。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. Fixed protagonist girl in a pottery class admires a small sculpted house made of brown clay. Put the house on a work table and show fine roof tile markings and window frames. One little unworked hunk of damp clay in the same earthy hue and simple wooden pottery tools next to the house make material clear. Girl gazes at the tiny building, hands relaxed, warm workshop light, no printed markings.",
    "approved": true,
    "imageSrc": "/assets/reviews/R062/images/R062-S05.webp",
    "audio": {
      "src": "/assets/reviews/R062/audio/R062-S05.m4a",
      "durationMs": 3883,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 280
        },
        {
          "charIndex": 1,
          "startMs": 280,
          "endMs": 620
        },
        {
          "charIndex": 2,
          "startMs": 620,
          "endMs": 980
        },
        {
          "charIndex": 3,
          "startMs": 980,
          "endMs": 1300
        },
        {
          "charIndex": 4,
          "startMs": 1300,
          "endMs": 1500
        },
        {
          "charIndex": 5,
          "startMs": 1500,
          "endMs": 1820
        },
        {
          "charIndex": 6,
          "startMs": 1820,
          "endMs": 2000
        },
        {
          "charIndex": 7,
          "startMs": 2000,
          "endMs": 2260
        },
        {
          "charIndex": 8,
          "startMs": 2260,
          "endMs": 2560
        },
        {
          "charIndex": 9,
          "startMs": 2560,
          "endMs": 3300
        },
        {
          "charIndex": 10,
          "startMs": 3300,
          "endMs": 3640
        }
      ]
    }
  }
]
```

## Final Stage 4 records

```json
[
  {
    "id": "R062-G01",
    "type": "find-character",
    "sentenceId": "R062-S01",
    "targetChar": "興",
    "targetCharIndex": 9
  },
  {
    "id": "R062-G02",
    "type": "teach-character",
    "sentenceId": "R062-S03",
    "targetChar": "聞",
    "targetCharIndex": 1,
    "teachAudio": {
      "prefixText": "光",
      "suffixText": "香味就能認出這種零食",
      "prefixSrc": "/assets/reviews/R062/audio/R062-G02-prefix.m4a",
      "suffixSrc": "/assets/reviews/R062/audio/R062-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/reviews/R062/audio/R062-G02-prefix.m4a",
        "durationMs": 680,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 525
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/reviews/R062/audio/R062-G02-suffix.m4a",
        "durationMs": 2786,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 380
          },
          {
            "charIndex": 1,
            "startMs": 380,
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
            "endMs": 1360
          },
          {
            "charIndex": 5,
            "startMs": 1360,
            "endMs": 1640
          },
          {
            "charIndex": 6,
            "startMs": 1640,
            "endMs": 1810
          },
          {
            "charIndex": 7,
            "startMs": 1810,
            "endMs": 1980
          },
          {
            "charIndex": 8,
            "startMs": 1980,
            "endMs": 2340
          },
          {
            "charIndex": 9,
            "startMs": 2340,
            "endMs": 2560
          }
        ]
      }
    }
  },
  {
    "id": "R062-G03",
    "type": "missing-character",
    "sentenceId": "R062-S02",
    "targetChar": "甜",
    "targetCharIndex": 5,
    "missingIndexes": [
      5
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "香",
        "correct": false
      },
      {
        "id": "correct",
        "text": "甜",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "美",
        "correct": false
      }
    ]
  },
  {
    "id": "R062-G04",
    "type": "partial-order",
    "sentenceId": "R062-S04",
    "targetChar": "顆",
    "targetCharIndex": 10,
    "missingIndexes": [
      7,
      8,
      9,
      10
    ],
    "options": [
      {
        "id": "card-1",
        "text": "一",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-2",
        "text": "只",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-3",
        "text": "顆",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-4",
        "text": "剩",
        "correct": true,
        "correctOrder": 1
      }
    ]
  },
  {
    "id": "R062-G05",
    "type": "choose-pronunciation",
    "sentenceId": "R062-S05",
    "targetChar": "品",
    "targetCharIndex": 8,
    "options": [
      {
        "id": "correct",
        "text": "這件用泥土做的作品真美！",
        "spokenText": "這件用泥土做的作品真美",
        "correct": true,
        "audioSrc": "/assets/reviews/R062/audio/R062-S05.m4a"
      },
      {
        "id": "wrong-one",
        "text": "這件用木頭做的作品真美！",
        "spokenText": "這件用木頭做的作品真美",
        "correct": false,
        "audioSrc": "/assets/reviews/R062/audio/R062-G05-wrong-one.m4a"
      },
      {
        "id": "wrong-two",
        "text": "這件用彩紙做的作品真美！",
        "spokenText": "這件用彩紙做的作品真美",
        "correct": false,
        "audioSrc": "/assets/reviews/R062/audio/R062-G05-wrong-two.m4a"
      }
    ]
  }
]
```
