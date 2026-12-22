# L577「參」生成資料包

packageStatus dependency-blocked-asset-complete

交辦基準為 0af1daa6，正式課至 L573「觀」，複習課至 R072。L574、L575、L576 為前置，暫用字推、派、代。

## 定稿

- L577-S01 我代表學校參加歌唱比賽。｜spokenText 我代表學校參加歌唱比賽｜displayLines ["我代表學校","參加","歌唱比賽。"]｜focusChar 參｜imageNotes 主角女孩穿正式表演服，在校際歌唱比賽的舞台拿麥克風唱歌，台下有評審和其他學校選手。｜imagePrompt 以 L058 全套為畫風參考，依精修範例和各角色情境參考保持比例與人物身份。正方形鉛筆水彩，安全邊界，適合手機辨識，全圖無文字與數字。主角女孩沿用短黑髮、粉色髮夾和學齡前比例，穿玫瑰粉表演服。評審、候場選手與舞台清楚可辨。
- L577-S02 老師帶我們去參觀派出所。｜spokenText 老師帶我們去參觀派出所｜displayLines ["老師帶我們","去參觀","派出所。"]｜focusChar 參｜imageNotes 老師帶全班參觀派出所，警察親切介紹警車和工作設備。｜imagePrompt 以 L058 全套為畫風參考，依精修範例和各角色情境參考保持比例與人物身份。正方形鉛筆水彩，安全邊界，適合手機辨識，全圖無文字與數字。依 L420-S01 的獨立老師形象，青綠外套與低馬尾。警車用雙色車身和車頂燈辨識，警察展示工作無線電。
- L577-S03 奶奶泡的人參茶有點苦。｜spokenText 奶奶泡的人參茶有點苦｜displayLines ["奶奶泡的","人參茶","有點苦。"]｜focusChar 參｜imageNotes 奶奶泡人參茶，桌上有完整人參及切片，主角女孩喝一小口後露出覺得苦的表情。｜imagePrompt 以 L058 全套為畫風參考，依精修範例和各角色情境參考保持比例與人物身份。正方形鉛筆水彩，安全邊界，適合手機辨識，全圖無文字與數字。奶奶依 L552-S04，與固定主角女孩共處溫暖居家桌旁，前景完整人參根和切片輪廓清楚。
- L577-S04 怎麼推測化石的年代？｜spokenText 怎麼推測化石的年代｜displayLines ["怎麼推測","化石的年代？"]｜focusChar 代｜imageNotes 自然科學博物館裡，固定小光看著岩石中的化石，研究人員指著深淺不同、含化石的岩層剖面，向他介紹如何推測年代。｜imagePrompt 以 L058 全套為畫風參考，依精修範例和各角色情境參考保持比例與人物身份。正方形鉛筆水彩，安全邊界，適合手機辨識，全圖無文字與數字。依 xiaoguang.webp 的黑髮側分、圓眼鏡、白襯衫和深藍背心。剖面中的不同岩層各有化石，研究人員指向較低一層。
- L577-S05 搬家時，手推車就派上用場了。｜spokenText 搬家時手推車就派上用場了｜displayLines ["搬家時，","手推車就","派上用場了。"]｜focusChar 派｜imageNotes 成年搬家工人用平板手推車，一次運送好幾個裝滿物品的大紙箱。｜imagePrompt 以 L058 全套為畫風參考，依精修範例和各角色情境參考保持比例與人物身份。正方形鉛筆水彩，安全邊界，適合手機辨識，全圖無文字與數字。成年工人推有平板、把手和滾輪的推車，放數個大紙箱。搬家車及住宅出入口交代搬家場景。

## Stage 4

- {"id":"L577-G01","sentenceId":"L577-S01","type":"find-character","targetChar":"參","targetCharIndex":5,"prompt":"點一下句子裡的「參」。"}
- {"id":"L577-G02","sentenceId":"L577-S02","type":"teach-character","targetChar":"參","targetCharIndex":6,"prompt":"教小兔子念這個字。","teachAudio":{"prefixText":"老師帶我們去","suffixText":"觀派出所","prefixSrc":"/assets/lessons/L577/audio/L577-G02-prefix.m4a","suffixSrc":"/assets/lessons/L577/audio/L577-G02-suffix.m4a"}}
- {"id":"L577-G03","sentenceId":"L577-S03","type":"missing-character","targetChar":"參","targetCharIndex":5,"prompt":"選出不見的字。","missingIndexes":[5],"options":[{"id":"O1","text":"冰","correct":false},{"id":"O2","text":"參","correct":true},{"id":"O3","text":"門","correct":false}]}
- {"id":"L577-G04","sentenceId":"L577-S04","type":"partial-order","targetChar":"代","targetCharIndex":8,"prompt":"把字卡排回正確順序。","missingIndexes":[5,6,7,8],"options":[{"id":"O1","text":"代","correct":true,"correctOrder":3},{"id":"O2","text":"的","correct":true,"correctOrder":1},{"id":"O3","text":"石","correct":true,"correctOrder":0},{"id":"O4","text":"年","correct":true,"correctOrder":2}]}
- {"id":"L577-G05","sentenceId":"L577-S05","type":"choose-pronunciation","targetChar":"派","targetCharIndex":7,"prompt":"聽一聽，選出正確的句子。","options":[{"id":"O1","text":"搬家時，手推車就派上用場了。","correct":true,"spokenText":"搬家時手推車就派上用場了","audioSrc":"/assets/lessons/L577/audio/L577-S05.m4a"},{"id":"O2","text":"搬書時，手推車就派上用場了。","correct":false,"spokenText":"搬書時手推車就派上用場了","audioSrc":"/assets/lessons/L577/audio/L577-G05-wrong-one.m4a"},{"id":"O3","text":"搬家時，小推車就派上用場了。","correct":false,"spokenText":"搬家時小推車就派上用場了","audioSrc":"/assets/lessons/L577/audio/L577-G05-wrong-two.m4a"}]}

主字卡、參加、參觀為 ㄘㄢ。S03 和 G03 的「人參茶」為 ㄖㄣˊ ㄕㄣ ㄔㄚˊ，句內索引 5 使用 ㄕㄣ。跨句覆蓋為參 3、代 2、派 2、推 2、觀 1、測 1。句子及選項允用字、分行還原、每行至多六字和 Han-only 索引已核對。

## 圖音 QA

圖稿使用內建 imagegen。最終 WebP 逐張對照 L058、精修畫風及各角色情境參考。老師明確同意以 OpenAI 語音 API 生成本課核准文字。10 個音檔獨立生成，5 句與兩個錯項為各自完整錄音，處理時僅修整前後留白與音量。逐字時間在本機由 Faster-Whisper 產生，並以 SenseVoice 和音高曲線交叉檢查。

- S01 style-lock PASS，cast PASS。主角女孩為正式表演服，台下評審和側台選手清楚。
- S02 style-lock PASS，cast PASS。老師對照 L420-S01，警車、警察和工作設備清楚。
- S03 style-lock PASS，cast PASS。奶奶對照 L552-S04，女孩對照主角家庭參考，完整人參及切片清楚。
- S04 style-lock PASS，cast PASS。小光對照 xiaoguang.webp，研究人員與小光面貌身形有區別。
- S05 style-lock PASS，cast 不適用。平板手推車、搬家工人、紙箱和搬家車清楚。

五張為 1024 × 1024 WebP，逐張驗收，皆無入圖文字數字。沒有淘汰圖稿。

Browser QA 在 390 px Chrome 測試頁確認五張 WebP 解碼、十個 M4A 播放完畢，以及九組逐字反白。G05 平均音量差 0.5 dB。全課素材 1510504 bytes。
