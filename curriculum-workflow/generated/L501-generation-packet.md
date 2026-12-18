# L501 鬆 · Production D

`asset-complete-package`

Source main `e378f7e7` through L500「覺」 and R062. The request records all 505 allowed Han, including 鬆. No lesson dependencies or provisional characters. Claim `b8cbe1e7`.

Allowed characters, display lines, coverage 鬆4、覺2、另2、輕2、挑1、較1, Stage 4 target indices, missing indices and option order verified. Total asset size 1562814 bytes. G05 mean-volume spread 1.8 dB.

## Images

Final WebPs were compared side by side with L058 for style plus the approved refinement and family-cast references recorded in L501-image-prompts.json. No rejected image drafts are included.

- S01 style-lock PASS, cast PASS. The girl shows a loose waistband while the mother offers another pair of trousers.
- S02 style-lock PASS, cast PASS. The girl stretches over finished homework with the pencil down.
- S03 style-lock PASS, cast PASS. A small worm is visible on the apple and the mother points to an intact apple.
- S04 style-lock PASS, cast PASS. The girl crouches and hugs the recovered dog on a park path.
- S05 style-lock PASS, cast PASS. The girl is still awake in bed beside the speaker and warm bedside lamp.

## Audio and timings

Ten gpt-4o-mini-tts AAC files. Coral by default. Sage on S01, S03, S05, G02 prefix/suffix and G05 wrong-two. The standalone 鬆 is ㄙㄨㄥ. The contextual readings are 覺得 ㄐㄩㄝˊ, 睡覺 ㄐㄧㄠˋ, 音樂 ㄩㄝˋ, 挑 ㄊㄧㄠ and 較 ㄐㄧㄠˋ. The two G02 parts and two full G05 distractors were independently generated from the approved spoken text. Nine clips were aligned and normalized against that text. The timing review records the adjusted onsets of 換, 挑 and 放. Independent transcription without supplied text recovered the four G02 suffix syllables through 氣, and S03 recovered the intended ke1 syllables with a homophone spelling. The phonetic review includes AI estimates. Human listening was not performed.

## Browser QA

390×844 local lesson fixture. Stage 1 鬆 ㄙㄨㄥ playback control exercised. All five Stage 3 sentence controls and all three G05 listening controls entered and left the playing state. G01, G03 and G04 accepted the approved answers. G02 showed the correct sentence and target. G02 press-and-hold microphone recording, cue and stitched playback remain unverified. Standalone prefix and suffix verified through file decoding and alignment.

## Final sentence records

```json
[
  {
    "id": "L501-S01",
    "text": "這條褲子太鬆了，換另一條吧！",
    "displayLines": [
      "這條褲子",
      "太鬆了，",
      "換另一條吧！"
    ],
    "spokenText": "這條褲子太鬆了換另一條吧",
    "focusChar": "鬆",
    "imageNotes": "服飾店試衣鏡前，主角女孩穿著長褲，雙手提住明顯過寬的褲頭，主角媽媽拿另一條較合身的長褲給她試。重點是腰圍太鬆。",
    "imagePrompt": "Square Taiwanese preschool literacy book illustration, closely match reference mosaic: first rows are L058/refined watercolor and pencil style, layered warm textured paper, believable preschool proportions, readable faces and anatomically natural hands. Fixed girl has short dark bob, pink clip, pink cardigan, cream blouse, navy skirt where applicable; fixed mother cream blouse and short dark bob. Use only relevant characters. No readable letters, numbers, brands or labels. Clothing shop fitting mirror beside little girl, she wears visibly oversized LONG trousers of ordinary length, her two hands holding the loose waistband at left and right sides over her tucked shirt, visible extra fabric at the waist. Mother beside her holds a separate smaller pair of trousers at waist height for the girl to try. Mirror shows a coherent reflection or cropped edge, no extra people, don't emphasize long hems.",
    "approved": true,
    "imageSrc": "/assets/lessons/L501/images/L501-S01.webp",
    "audio": {
      "src": "/assets/lessons/L501/audio/L501-S01.m4a",
      "durationMs": 3894,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 220
        },
        {
          "charIndex": 1,
          "startMs": 220,
          "endMs": 580
        },
        {
          "charIndex": 2,
          "startMs": 580,
          "endMs": 860
        },
        {
          "charIndex": 3,
          "startMs": 860,
          "endMs": 1060
        },
        {
          "charIndex": 4,
          "startMs": 1060,
          "endMs": 1560
        },
        {
          "charIndex": 5,
          "startMs": 1560,
          "endMs": 1820
        },
        {
          "charIndex": 6,
          "startMs": 1820,
          "endMs": 2260
        },
        {
          "charIndex": 7,
          "startMs": 2320,
          "endMs": 2660
        },
        {
          "charIndex": 8,
          "startMs": 2660,
          "endMs": 3060
        },
        {
          "charIndex": 9,
          "startMs": 3060,
          "endMs": 3240
        },
        {
          "charIndex": 10,
          "startMs": 3240,
          "endMs": 3440
        },
        {
          "charIndex": 11,
          "startMs": 3440,
          "endMs": 3680
        }
      ]
    }
  },
  {
    "id": "L501-S02",
    "text": "功課寫完了，我覺得好輕鬆！",
    "displayLines": [
      "功課寫完了，",
      "我覺得",
      "好輕鬆！"
    ],
    "spokenText": "功課寫完了我覺得好輕鬆",
    "focusChar": "鬆",
    "imageNotes": "主角女孩在家中書桌前寫完功課，筆已放下，雙手向上伸懶腰，露出如釋重負的笑容。",
    "imagePrompt": "Square Taiwanese preschool literacy book illustration, closely match reference mosaic: first rows are L058/refined watercolor and pencil style, layered warm textured paper, believable preschool proportions, readable faces and anatomically natural hands. Fixed girl has short dark bob, pink clip, pink cardigan, cream blouse, navy skirt where applicable; fixed mother cream blouse and short dark bob. Use only relevant characters. No readable letters, numbers, brands or labels. At home study desk, only the girl. She has completed her homework, a pencil lying on the desk beside an open exercise book with simple abstract shapes. She sits and stretches both arms overhead, soft relieved happy smile, clearly finished writing.",
    "approved": true,
    "imageSrc": "/assets/lessons/L501/images/L501-S02.webp",
    "audio": {
      "src": "/assets/lessons/L501/audio/L501-S02.m4a",
      "durationMs": 3923,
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
          "endMs": 1000
        },
        {
          "charIndex": 3,
          "startMs": 1000,
          "endMs": 1210
        },
        {
          "charIndex": 4,
          "startMs": 1210,
          "endMs": 1420
        },
        {
          "charIndex": 5,
          "startMs": 2000,
          "endMs": 2113
        },
        {
          "charIndex": 6,
          "startMs": 2113,
          "endMs": 2227
        },
        {
          "charIndex": 7,
          "startMs": 2227,
          "endMs": 2340
        },
        {
          "charIndex": 8,
          "startMs": 2340,
          "endMs": 3240
        },
        {
          "charIndex": 9,
          "startMs": 3240,
          "endMs": 3500
        },
        {
          "charIndex": 10,
          "startMs": 3500,
          "endMs": 3660
        }
      ]
    },
    "zhuyinOverrides": {
      "6": "ㄐㄩㄝˊ"
    }
  },
  {
    "id": "L501-S03",
    "text": "這顆有蟲，挑另一顆比較好。",
    "displayLines": [
      "這顆有蟲，",
      "挑另一顆",
      "比較好。"
    ],
    "spokenText": "這顆有蟲挑另一顆比較好",
    "focusChar": "挑",
    "imageNotes": "水果攤前，主角女孩手上拿著一顆蘋果，表面小洞有一條清楚可見的小蟲，主角媽媽指向旁邊另一顆完好蘋果。",
    "imagePrompt": "Square Taiwanese preschool literacy book illustration, closely match reference mosaic: first rows are L058/refined watercolor and pencil style, layered warm textured paper, believable preschool proportions, readable faces and anatomically natural hands. Fixed girl has short dark bob, pink clip, pink cardigan, cream blouse, navy skirt where applicable; fixed mother cream blouse and short dark bob. Use only relevant characters. No readable letters, numbers, brands or labels. At bright Taiwanese fruit market, fixed girl holds one red apple at chest height, a single tiny clearly visible friendly green caterpillar peeking from a small hole in the apple skin. Mother points at one intact apple nearby, clear pointing gesture while looking at girl. No gross effects, no writing, only one worm.",
    "approved": true,
    "imageSrc": "/assets/lessons/L501/images/L501-S03.webp",
    "audio": {
      "src": "/assets/lessons/L501/audio/L501-S03.m4a",
      "durationMs": 4430,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 440
        },
        {
          "charIndex": 1,
          "startMs": 440,
          "endMs": 720
        },
        {
          "charIndex": 2,
          "startMs": 720,
          "endMs": 1160
        },
        {
          "charIndex": 3,
          "startMs": 1160,
          "endMs": 1460
        },
        {
          "charIndex": 4,
          "startMs": 1880,
          "endMs": 2180
        },
        {
          "charIndex": 5,
          "startMs": 2180,
          "endMs": 2580
        },
        {
          "charIndex": 6,
          "startMs": 2580,
          "endMs": 2820
        },
        {
          "charIndex": 7,
          "startMs": 2820,
          "endMs": 3080
        },
        {
          "charIndex": 8,
          "startMs": 3080,
          "endMs": 3470
        },
        {
          "charIndex": 9,
          "startMs": 3470,
          "endMs": 3860
        },
        {
          "charIndex": 10,
          "startMs": 3860,
          "endMs": 4260
        }
      ]
    },
    "zhuyinOverrides": {
      "4": "ㄊㄧㄠ",
      "9": "ㄐㄧㄠˋ"
    }
  },
  {
    "id": "L501-S04",
    "text": "找到小狗，我才鬆了一口氣。",
    "displayLines": [
      "找到小狗，",
      "我才鬆了",
      "一口氣。"
    ],
    "spokenText": "找到小狗我才鬆了一口氣",
    "focusChar": "鬆",
    "imageNotes": "公園小路旁，主角女孩蹲下抱住剛找回來的小狗，眉頭舒展，閉眼呼出一口氣。",
    "imagePrompt": "Square Taiwanese preschool literacy book illustration, closely match reference mosaic: first rows are L058/refined watercolor and pencil style, layered warm textured paper, believable preschool proportions, readable faces and anatomically natural hands. Fixed girl has short dark bob, pink clip, pink cardigan, cream blouse, navy skirt where applicable; fixed mother cream blouse and short dark bob. Use only relevant characters. No readable letters, numbers, brands or labels. Park footpath, fixed girl crouches to embrace her small gentle dog she has just found, eyes closed and eyebrows softened, visibly relieved smile. The puppy rests safely against her, fitting under her arms, both anatomies natural. Sunny greenery, a path and a little bench; the finding is over, no searching or distress.",
    "approved": true,
    "imageSrc": "/assets/lessons/L501/images/L501-S04.webp",
    "audio": {
      "src": "/assets/lessons/L501/audio/L501-S04.m4a",
      "durationMs": 3598,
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
          "endMs": 980
        },
        {
          "charIndex": 3,
          "startMs": 980,
          "endMs": 1220
        },
        {
          "charIndex": 4,
          "startMs": 1220,
          "endMs": 1920
        },
        {
          "charIndex": 5,
          "startMs": 1920,
          "endMs": 2280
        },
        {
          "charIndex": 6,
          "startMs": 2280,
          "endMs": 2460
        },
        {
          "charIndex": 7,
          "startMs": 2460,
          "endMs": 2720
        },
        {
          "charIndex": 8,
          "startMs": 2720,
          "endMs": 2920
        },
        {
          "charIndex": 9,
          "startMs": 2920,
          "endMs": 3140
        },
        {
          "charIndex": 10,
          "startMs": 3140,
          "endMs": 3360
        }
      ]
    }
  },
  {
    "id": "L501-S05",
    "text": "睡覺前，聽點輕音樂放鬆一下。",
    "displayLines": [
      "睡覺前，",
      "聽點輕音樂",
      "放鬆一下。"
    ],
    "spokenText": "睡覺前聽點輕音樂放鬆一下",
    "focusChar": "鬆",
    "imageNotes": "睡前，主角女孩躺在家中床上，蓋好被子，神情放鬆，床頭小音響正在播放柔和音樂，暖色床頭燈。尚未睡著。",
    "imagePrompt": "Square Taiwanese preschool literacy book illustration, closely match reference mosaic: first rows are L058/refined watercolor and pencil style, layered warm textured paper, believable preschool proportions, readable faces and anatomically natural hands. Fixed girl has short dark bob, pink clip, pink cardigan, cream blouse, navy skirt where applicable; fixed mother cream blouse and short dark bob. Use only relevant characters. No readable letters, numbers, brands or labels. At bedtime, fixed girl lies in her own home bed under a blanket, with open relaxed eyes and restful gentle smile, still awake. Her face and the small clearly identifiable tabletop speaker on the nightstand are both readable; small soft abstract music notes to convey quiet music, no lettering or digits, warm bedside lamp, no headphones, no other people.",
    "approved": true,
    "imageSrc": "/assets/lessons/L501/images/L501-S05.webp",
    "audio": {
      "src": "/assets/lessons/L501/audio/L501-S05.m4a",
      "durationMs": 4544,
      "charTimings": [
        {
          "charIndex": 0,
          "startMs": 0,
          "endMs": 380
        },
        {
          "charIndex": 1,
          "startMs": 380,
          "endMs": 840
        },
        {
          "charIndex": 2,
          "startMs": 840,
          "endMs": 1260
        },
        {
          "charIndex": 3,
          "startMs": 1260,
          "endMs": 1700
        },
        {
          "charIndex": 4,
          "startMs": 1700,
          "endMs": 2000
        },
        {
          "charIndex": 5,
          "startMs": 2000,
          "endMs": 2360
        },
        {
          "charIndex": 6,
          "startMs": 2360,
          "endMs": 2600
        },
        {
          "charIndex": 7,
          "startMs": 2600,
          "endMs": 2820
        },
        {
          "charIndex": 8,
          "startMs": 3200,
          "endMs": 3680
        },
        {
          "charIndex": 9,
          "startMs": 3680,
          "endMs": 3900
        },
        {
          "charIndex": 10,
          "startMs": 3900,
          "endMs": 4110
        },
        {
          "charIndex": 11,
          "startMs": 4110,
          "endMs": 4320
        }
      ]
    },
    "zhuyinOverrides": {
      "1": "ㄐㄧㄠˋ",
      "7": "ㄩㄝˋ"
    }
  }
]
```

## Stage 4

```json
[
  {
    "id": "L501-G01",
    "type": "find-character",
    "sentenceId": "L501-S02",
    "targetChar": "鬆",
    "targetCharIndex": 10
  },
  {
    "id": "L501-G02",
    "type": "teach-character",
    "sentenceId": "L501-S04",
    "targetChar": "鬆",
    "targetCharIndex": 6,
    "teachAudio": {
      "prefixText": "找到小狗我才",
      "suffixText": "了一口氣",
      "prefixSrc": "/assets/lessons/L501/audio/L501-G02-prefix.m4a",
      "suffixSrc": "/assets/lessons/L501/audio/L501-G02-suffix.m4a",
      "prefixAudio": {
        "src": "/assets/lessons/L501/audio/L501-G02-prefix.m4a",
        "durationMs": 3046,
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
            "endMs": 1120
          },
          {
            "charIndex": 3,
            "startMs": 1120,
            "endMs": 1400
          },
          {
            "charIndex": 4,
            "startMs": 1400,
            "endMs": 2260
          },
          {
            "charIndex": 5,
            "startMs": 2260,
            "endMs": 2540
          }
        ]
      },
      "suffixAudio": {
        "src": "/assets/lessons/L501/audio/L501-G02-suffix.m4a",
        "durationMs": 1600,
        "charTimings": [
          {
            "charIndex": 0,
            "startMs": 0,
            "endMs": 335
          },
          {
            "charIndex": 1,
            "startMs": 335,
            "endMs": 675
          },
          {
            "charIndex": 2,
            "startMs": 715,
            "endMs": 1000
          },
          {
            "charIndex": 3,
            "startMs": 1045,
            "endMs": 1460
          }
        ]
      }
    }
  },
  {
    "id": "L501-G03",
    "type": "missing-character",
    "sentenceId": "L501-S01",
    "targetChar": "鬆",
    "targetCharIndex": 5,
    "missingIndexes": [
      5
    ],
    "options": [
      {
        "id": "wrong-one",
        "text": "重",
        "correct": false
      },
      {
        "id": "correct",
        "text": "鬆",
        "correct": true
      },
      {
        "id": "wrong-two",
        "text": "緊",
        "correct": false
      }
    ]
  },
  {
    "id": "L501-G04",
    "type": "partial-order",
    "sentenceId": "L501-S03",
    "targetChar": "挑",
    "targetCharIndex": 4,
    "missingIndexes": [
      4,
      5,
      6,
      7
    ],
    "options": [
      {
        "id": "card-1",
        "text": "顆",
        "correct": true,
        "correctOrder": 3
      },
      {
        "id": "card-2",
        "text": "另",
        "correct": true,
        "correctOrder": 1
      },
      {
        "id": "card-3",
        "text": "挑",
        "correct": true,
        "correctOrder": 0
      },
      {
        "id": "card-4",
        "text": "一",
        "correct": true,
        "correctOrder": 2
      }
    ]
  },
  {
    "id": "L501-G05",
    "type": "choose-pronunciation",
    "sentenceId": "L501-S05",
    "targetChar": "鬆",
    "targetCharIndex": 9,
    "options": [
      {
        "id": "correct",
        "text": "睡覺前，聽點輕音樂放鬆一下。",
        "spokenText": "睡覺前聽點輕音樂放鬆一下",
        "correct": true,
        "audioSrc": "/assets/lessons/L501/audio/L501-S05.m4a",
        "zhuyinOverrides": {
          "1": "ㄐㄧㄠˋ",
          "7": "ㄩㄝˋ"
        }
      },
      {
        "id": "wrong-one",
        "text": "上課前，聽點輕音樂放鬆一下。",
        "spokenText": "上課前聽點輕音樂放鬆一下",
        "correct": false,
        "audioSrc": "/assets/lessons/L501/audio/L501-G05-wrong-one.m4a",
        "zhuyinOverrides": {
          "7": "ㄩㄝˋ"
        }
      },
      {
        "id": "wrong-two",
        "text": "睡覺前，聽點輕音樂休息一下。",
        "spokenText": "睡覺前聽點輕音樂休息一下",
        "correct": false,
        "audioSrc": "/assets/lessons/L501/audio/L501-G05-wrong-two.m4a",
        "zhuyinOverrides": {
          "1": "ㄐㄧㄠˋ",
          "7": "ㄩㄝˋ"
        }
      }
    ]
  }
]
```

## G02 suffix pronunciation correction

The teacher heard 一 as ㄧˊ in the original pre-merge version. The complete approved suffix 了一口氣 was generated again as a single take with 一 read ㄧˋ. The final waveform shows the falling pitch on 一. An independent transcription recovered all four Han characters. Updated the suffix audio timing and sound-level evidence. The new recording has not yet been reviewed by the teacher.
