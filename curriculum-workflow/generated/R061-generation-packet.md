# R061 Production package

Status: asset-complete-package

Claim 13c1879c. Started at L493 / R060; current origin/main 3b2117d43d51e0e917a0809c5cba8f9001799bd1 has L495 and all 499 allowed Han. Pair runs after L495, coverage 30/30 across ten sentences: 顆 and 而 twice, all other targets once. Both prerequisite lessons are integrated. No introduced characters or standalone character-card audio.

## Images

Built-in ImageGen. The prompt set is saved in R061-R062-image-prompts.json. Final exports compared alongside all L058 style examples and the refined family and classmate references. S01 style-lock PASS, cast PASS; S02 style-lock PASS, cast PASS; S03 style-lock PASS, cast PASS; S04 style-lock PASS, cast PASS; S05 style-lock PASS, cast PASS.

## Audio and checks

Nine independently generated M4A audio files. All nine transcriptions and timings were checked against the approved speech after script normalization. Five AAC sentence recordings, two independent G02 segments and two independently generated whole-sentence G05 distractors. Asset folder 1429984 bytes, G05 mean volume spread 1.2 dB.
TTS defaults to coral. S03 and G02 suffix were re-rendered in nova. For S02 and the G02 suffix the TTS input uses phonetic cues 達案英該 and 英該, respectively; approved text remains 答案應該 and 應該. No speech splice. Corrected the supplied 長 override from index 4 to Han index 5 in S05 and all G05 options (approved reading ㄔㄤˊ).
Whisper alignment and AI phonetic spot checks are recorded separately. AI phonetic outputs can vary, especially on short excerpts.

## Browser QA

390×844 isolated two-review fixture. Both modules displayed two review stages, all five sentence playback controls exercised per module, G01/G03/G04 correct answers accepted, and all three G05 readers played per module. Observed R061-to-R062 navigation. Explicit overrides displayed for 答、應、長、興. G02 targets rendered and skip path worked; true microphone press-and-hold, cue and recorded-character concatenation remain unverified on physical devices. Isolated fixture used only to verify review play and was restored.

## Final approved sentence records

```json
[
  {
    "id": "R061-S01",
    "text": "雙手各運一顆球，是他的絕活。",
    "spokenText": "雙手各運一顆球是他的絕活",
    "displayLines": [
      "雙手各運",
      "一顆球，",
      "是他的絕活。"
    ],
    "focusChar": "絕",
    "imageNotes": "固定運動小男孩在球場上，左右手同時各運一顆籃球，畫面正好兩球，各在一手下方，有落地反彈的動感。旁觀同學佩服。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. An outdoor Taiwanese school basketball court. The fixed sporty boy from row 2 column 3 wears his orange T-shirt, navy shorts and red shoes. He is doing a two-ball dribbling drill, knees flexed, arms clearly separated, EXACTLY two orange basketballs in the entire picture, one rebounding a short distance below his extended left palm and the other a short distance below his extended right palm. Both are basketballs, both hands free, palms down. Two small generic classmates on sideline looking impressed, no other balls. Framing must include the court surface and both balls with striking separation.",
    "approved": true,
    "imageSrc": "/assets/reviews/R061/images/R061-S01.webp",
    "audio": {
      "src": "/assets/reviews/R061/audio/R061-S01.m4a",
      "durationMs": 4229,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 400
        },
        {
          "charIndex": 1,
          "startMs": 400,
          "endMs": 820
        },
        {
          "charIndex": 2,
          "startMs": 820,
          "endMs": 1180
        },
        {
          "charIndex": 3,
          "startMs": 1180,
          "endMs": 1440
        },
        {
          "charIndex": 4,
          "startMs": 1440,
          "endMs": 1700
        },
        {
          "charIndex": 5,
          "startMs": 1700,
          "endMs": 1960
        },
        {
          "charIndex": 6,
          "startMs": 1960,
          "endMs": 2300
        },
        {
          "charIndex": 7,
          "startMs": 2300,
          "endMs": 3020
        },
        {
          "charIndex": 8,
          "startMs": 3020,
          "endMs": 3210
        },
        {
          "charIndex": 9,
          "startMs": 3210,
          "endMs": 3400
        },
        {
          "charIndex": 10,
          "startMs": 3400,
          "endMs": 3740
        },
        {
          "charIndex": 11,
          "startMs": 3740,
          "endMs": 4020
        }
      ]
    }
  },
  {
    "id": "R061-S02",
    "text": "這題的答案應該在下一頁。",
    "spokenText": "這題的答案應該在下一頁",
    "displayLines": [
      "這題的答案",
      "應該在",
      "下一頁。"
    ],
    "focusChar": "案",
    "imageNotes": "主角女孩在桌前指著線圈練習冊左頁的圖形題目，另一手掀起右頁一角。中央線圈裝訂與底下未翻的同尺寸紙頁清楚可見，答案仍未揭曉。",
    "imagePrompt": "Edit this precise square colored-pencil and watercolor illustration, preserving the exact girl, pink cardigan and hair clip, face, warm afternoon, room, wood desktop, and left pointing finger (her right hand stays pointing to a simple geometry exercise). Replace the impossible paper geometry with a physically correct real OPEN RING-BOUND workbook. Use an easy-to-read low oblique/top view: two clearly separate matching landscape rectangular pages lie flat side by side, each ends at the CENTER BINDING. A short row of small dark wire loops visibly runs along the central fold, front to back in perspective. Each page has clean separate edges and small punched holes by the loops. The child points at a pattern confined entirely to the left page; no border or pattern spans across the gutter. Her other hand pinches only the outer corner of the TOP RIGHT page, lifting it part-way in a gentle bow hinged solely at that center binding. The top right sheet's lower outer corner lifts as part of that same leaf; the unturned pages underneath remain clearly distinct and flat, slightly offset at the fore edge. Prefer a modest small lift, not a tall triangular sail or a page fused to the tabletop. The next answer remains hidden under the leaf. Strongly prioritize coherent book construction, four corners, central seam and separate paper layers. Keep style, character, one pointed finger and one two-finger pinch. No text or numbers.",
    "approved": true,
    "imageSrc": "/assets/reviews/R061/images/R061-S02.webp",
    "audio": {
      "src": "/assets/reviews/R061/audio/R061-S02.m4a",
      "durationMs": 2887,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 280
        },
        {
          "charIndex": 1,
          "startMs": 280,
          "endMs": 500
        },
        {
          "charIndex": 2,
          "startMs": 500,
          "endMs": 640
        },
        {
          "charIndex": 3,
          "startMs": 640,
          "endMs": 860
        },
        {
          "charIndex": 4,
          "startMs": 860,
          "endMs": 1240
        },
        {
          "charIndex": 5,
          "startMs": 1240,
          "endMs": 1470
        },
        {
          "charIndex": 6,
          "startMs": 1470,
          "endMs": 1700
        },
        {
          "charIndex": 7,
          "startMs": 1700,
          "endMs": 1960
        },
        {
          "charIndex": 8,
          "startMs": 1960,
          "endMs": 2200
        },
        {
          "charIndex": 9,
          "startMs": 2200,
          "endMs": 2440
        },
        {
          "charIndex": 10,
          "startMs": 2440,
          "endMs": 2700
        }
      ]
    },
    "zhuyinOverrides": {
      "3": "ㄉㄚˊ",
      "5": "ㄧㄥ"
    }
  },
  {
    "id": "R061-S03",
    "text": "用手擦眼鏡，反而更髒了。",
    "spokenText": "用手擦眼鏡反而更髒了",
    "displayLines": [
      "用手擦眼鏡，",
      "反而更髒了。"
    ],
    "focusChar": "反",
    "imageNotes": "固定小光摘下圓眼鏡用手指擦鏡片，反而留下大片指紋油痕，皺眉看著剛擦過的鏡片。",
    "imagePrompt": "One square 1:1 illustration for a Taiwanese preschool literacy book. Match supplied montage exactly: first two rows for pencil-and-layered-watercolor treatment, warm practical light, lifelike rounded preschool proportions, tactile paper, clear edges and legible at phone size. Bottom middle family anchor shows fixed father in blue overshirt, fixed older brother in long-sleeved blue stripes, and protagonist girl in pink cardigan, pink clip, short dark bob, cream blouse, navy skirt and pink shoes. Bottom fourth and fifth are fixed Xiaoyue and Xiaoguang ONLY when named. No unrelated duplicate cast, no legible letters, numbers, logos or labels. Xiaoguang, the fixed schoolboy from bottom far right of montage, neat side-parted hair, cream or white short-sleeve shirt, navy vest, khaki shorts. His ROUND glasses are off his face. He is holding the frame away from his face, rubbing one lens with a bare fingertip, frowning at the clearly visible cloudy grease streak and fingerprint on that lens. Glasses large enough to read the smudge, only one physical pair of glasses, no wiping cloth, no muddy splatter.",
    "approved": true,
    "imageSrc": "/assets/reviews/R061/images/R061-S03.webp",
    "audio": {
      "src": "/assets/reviews/R061/audio/R061-S03.m4a",
      "durationMs": 3150,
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
          "endMs": 1020
        },
        {
          "charIndex": 3,
          "startMs": 1020,
          "endMs": 1320
        },
        {
          "charIndex": 4,
          "startMs": 1320,
          "endMs": 1540
        },
        {
          "charIndex": 5,
          "startMs": 1540,
          "endMs": 2060
        },
        {
          "charIndex": 6,
          "startMs": 2060,
          "endMs": 2280
        },
        {
          "charIndex": 7,
          "startMs": 2280,
          "endMs": 2620
        },
        {
          "charIndex": 8,
          "startMs": 2620,
          "endMs": 2740
        },
        {
          "charIndex": 9,
          "startMs": 2740,
          "endMs": 3000
        }
      ]
    }
  },
  {
    "id": "R061-S04",
    "text": "我們真有緣，又是同一組！",
    "spokenText": "我們真有緣又是同一組",
    "displayLines": [
      "我們真有緣，",
      "又是同一組！"
    ],
    "focusChar": "緣",
    "imageNotes": "學校分組活動。四位孩子在教室空地全身入鏡。主角女孩與固定小月拿相同綠色圓卡開心擊掌，兩側同學手持紅色三角形與藍色正方形分組卡。",
    "imagePrompt": "Redraw composition of the exact four children in the source with a wider, square, full-length viewpoint. Same preschool identities, hairstyles and clothing, same detailed warm watercolor and pencil style, sunny classroom. All FOUR children stand naturally and separately on one CLEAR visible open classroom floor; camera shows all four from top of heads to soles of shoes, with generous breathing space and no cropping feet. Remove all tables and chairs from foreground and middle-ground. Place the two lead girls close to center, protagonist pink bob on center-left, Xiaoyue lavender and long curly hair crescent clip on center-right, high-five with their inside hands and hold identical green circle cards with their outside hands. At FAR LEFT with her complete silhouette and both legs visible stand the yellow sweater pigtail girl holding one RED triangular card, and at FAR RIGHT with his complete silhouette and both legs visible stand the blue sweater boy holding one BLUE square. Children stand on nearly the same baseline with small gaps between bodies; no person obscures another child's legs, all eight children's shoes visible. Clear classroom shelves and windows only in far background, no intervening furniture. No text or numerical marks, exactly these four children and their four colored shapes.",
    "approved": true,
    "imageSrc": "/assets/reviews/R061/images/R061-S04.webp",
    "audio": {
      "src": "/assets/reviews/R061/audio/R061-S04.m4a",
      "durationMs": 2980,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 200
        },
        {
          "charIndex": 1,
          "startMs": 200,
          "endMs": 400
        },
        {
          "charIndex": 2,
          "startMs": 400,
          "endMs": 860
        },
        {
          "charIndex": 3,
          "startMs": 860,
          "endMs": 1120
        },
        {
          "charIndex": 4,
          "startMs": 1120,
          "endMs": 1480
        },
        {
          "charIndex": 5,
          "startMs": 1480,
          "endMs": 1840
        },
        {
          "charIndex": 6,
          "startMs": 1840,
          "endMs": 2100
        },
        {
          "charIndex": 7,
          "startMs": 2100,
          "endMs": 2400
        },
        {
          "charIndex": 8,
          "startMs": 2400,
          "endMs": 2600
        },
        {
          "charIndex": 9,
          "startMs": 2600,
          "endMs": 2780
        }
      ]
    }
  },
  {
    "id": "R061-S05",
    "text": "這個故事又長又無聊。",
    "spokenText": "這個故事又長又無聊",
    "displayLines": [
      "這個故事",
      "又長又無聊。"
    ],
    "focusChar": "聊",
    "imageNotes": "固定爸爸拿著封面和紙頁尺寸相同的厚故事書讀故事，未讀部分的紙疊稍厚。主角女孩托腮打呵欠。",
    "imagePrompt": "Edit the attached image preserving the exact dad and little daughter, their face identities/clothing, dad reading with eyes on the book and girl resting cheek on a hand while yawning, warm watercolor and colored pencil in same cozy room. Replace the impossible asymmetric book with one ordinary sturdy blue hardcover of physically correct geometry, oriented directly front-on toward the viewer with the father's arms symmetrically supporting the bottom outer edges. Both blue cover boards are IDENTICAL RECTANGLES of exactly the SAME physical width AND height, align top and bottom nearly perfectly in this front view, with a small vertical central spine/gutter precisely midway. Two page blocks on top have identical individual page size and edge length, exactly fit inside the covers. Only NUMBER OF LEAVES differs: modestly thicker stack of unread pages on reader's right (for example about 1.5x the thickness) shown by a few more horizontal paper edge lines; front view total width equal. Do not stretch one cover, widen any pages, or fan one half into a tall wedge. A thick ordinary book overall, not a gigantic prop, both halves could close flush together. Keep book supported naturally and look down at it. A hint of picture-book illustration is fine if visible, no legible letters or numbers.",
    "approved": true,
    "imageSrc": "/assets/reviews/R061/images/R061-S05.webp",
    "audio": {
      "src": "/assets/reviews/R061/audio/R061-S05.m4a",
      "durationMs": 3574,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 200
        },
        {
          "charIndex": 1,
          "startMs": 200,
          "endMs": 400
        },
        {
          "charIndex": 2,
          "startMs": 400,
          "endMs": 740
        },
        {
          "charIndex": 3,
          "startMs": 740,
          "endMs": 1060
        },
        {
          "charIndex": 4,
          "startMs": 1060,
          "endMs": 1840
        },
        {
          "charIndex": 5,
          "startMs": 1840,
          "endMs": 2280
        },
        {
          "charIndex": 6,
          "startMs": 2280,
          "endMs": 2840
        },
        {
          "charIndex": 7,
          "startMs": 2840,
          "endMs": 3060
        },
        {
          "charIndex": 8,
          "startMs": 3060,
          "endMs": 3340
        }
      ]
    },
    "zhuyinOverrides": {
      "5": "ㄔㄤˊ"
    }
  }
]
```

## Final Stage 4 records

```json
[
  {
    "id": "R061-G01",
    "type": "find-character",
    "sentenceId": "R061-S01",
    "targetChar": "絕",
    "targetCharIndex": 10
  },
  {
    "id": "R061-G02",
    "type": "teach-character",
    "sentenceId": "R061-S02",
    "targetChar": "案",
    "targetCharIndex": 4,
    "teachAudio": {
      "prefixText": "這題的答",
      "suffixText": "應該在下一頁",
      "prefixSrc": "/assets/reviews/R061/audio/R061-G02-prefix.m4a",
      "suffixSrc": "/assets/reviews/R061/audio/R061-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/reviews/R061/audio/R061-G02-prefix.m4a",
        "durationMs": 1244,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 320
          },
          {
            "charIndex": 1,
            "startMs": 320,
            "endMs": 560
          },
          {
            "charIndex": 2,
            "startMs": 560,
            "endMs": 760
          },
          {
            "charIndex": 3,
            "startMs": 760,
            "endMs": 1000
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/reviews/R061/audio/R061-G02-suffix.m4a",
        "durationMs": 2934,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 340
          },
          {
            "charIndex": 1,
            "startMs": 340,
            "endMs": 680
          },
          {
            "charIndex": 2,
            "startMs": 680,
            "endMs": 1660
          },
          {
            "charIndex": 3,
            "startMs": 1660,
            "endMs": 1930
          },
          {
            "charIndex": 4,
            "startMs": 1930,
            "endMs": 2200
          },
          {
            "charIndex": 5,
            "startMs": 2200,
            "endMs": 2560
          }
        ]
      }
    }
  },
  {
    "id": "R061-G03",
    "type": "missing-character",
    "sentenceId": "R061-S03",
    "targetChar": "反",
    "targetCharIndex": 5,
    "missingIndexes": [
      5
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "回",
        "correct": false
      },
      {
        "id": "correct",
        "text": "反",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "友",
        "correct": false
      }
    ]
  },
  {
    "id": "R061-G04",
    "type": "partial-order",
    "sentenceId": "R061-S04",
    "targetChar": "緣",
    "targetCharIndex": 4,
    "missingIndexes": [
      2,
      3,
      4
    ],
    "options": [
      {
        "id": "card-1",
        "text": "有",
        "correct": true,
        "correctOrder": 1
      },
      {
        "id": "card-2",
        "text": "緣",
        "correct": true,
        "correctOrder": 2
      },
      {
        "id": "card-3",
        "text": "真",
        "correct": true,
        "correctOrder": 0
      }
    ]
  },
  {
    "id": "R061-G05",
    "type": "choose-pronunciation",
    "sentenceId": "R061-S05",
    "targetChar": "聊",
    "targetCharIndex": 8,
    "options": [
      {
        "id": "correct",
        "text": "這個故事又長又無聊。",
        "spokenText": "這個故事又長又無聊",
        "correct": true,
        "audioSrc": "/assets/reviews/R061/audio/R061-S05.m4a",
        "zhuyinOverrides": {
          "5": "ㄔㄤˊ"
        }
      },
      {
        "id": "wrong-one",
        "text": "這個故事又長又有趣。",
        "spokenText": "這個故事又長又有趣",
        "correct": false,
        "audioSrc": "/assets/reviews/R061/audio/R061-G05-wrong-one.m4a",
        "zhuyinOverrides": {
          "5": "ㄔㄤˊ"
        }
      },
      {
        "id": "wrong-two",
        "text": "這個故事又長又好笑。",
        "spokenText": "這個故事又長又好笑",
        "correct": false,
        "audioSrc": "/assets/reviews/R061/audio/R061-G05-wrong-two.m4a",
        "zhuyinOverrides": {
          "5": "ㄔㄤˊ"
        }
      }
    ]
  }
]
```

## Teacher review revisions

S02 uses a physically joined workbook with a single page turning. S04 shows all four children standing with their complete silhouettes and colored cards visible. S05 uses a symmetrical hardcover with matching page dimensions. All three final exports passed side-by-side comparison with L058 and the relevant cast references. Current R061 asset folder size 1429984 bytes.

## G02 suffix audio repair

Teacher reported the final 頁 was inaudible. Re-rendered the whole suffix 應該在下一頁 in coral with the phonetic cue 英該 for the first two syllables. Six Han alignments match the approved text. An independent AI review of the whole recording and a separate review of the ending both identify the final ㄧㄝˋ. The final word is aligned at 2200–2560 ms and the M4A retains its natural tail. No speech splicing. Current R061 folder size 1429984 bytes.
