# L583「費」生成資料包

packageStatus dependency-blocked-asset-complete

交辦基準為 cb155cc7，正式課至 L578「價」，複習課至 R072。L579、L580、L581、L582 為前置，開工暫用字平、安、靜、浪。製作期間已合入的依賴已自阻擋清單移除，發布待 L582。

## 定稿

- L583-S01 吃多少就拿多少，別浪費食物。｜spokenText 吃多少就拿多少別浪費食物｜displayLines ["吃多少","就拿多少，","別浪費食物。"]｜focusChar 費｜imageNotes 自助餐廳，主角女孩拿著餐盤正準備夾取大量食物，主角媽媽在旁提醒她適量取餐。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。固定女孩拿餐盤和夾子，固定媽媽在旁溫和提醒。自助取餐區以食物托盤呈現，無標價牌。
- L583-S02 聽著海浪聲，我慢慢平靜下來。｜spokenText 聽著海浪聲我慢慢平靜下來｜displayLines ["聽著海浪聲，","我慢慢","平靜下來。"]｜focusChar 浪｜imageNotes 主角女孩坐在海邊安全處，閉眼聆聽海浪聲，臉上淚痕未乾、神情逐漸放鬆。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。固定女孩坐在離水線有距離的乾燥安穩處，眼睛閉著、淚痕淡淡可見，浪花在後方。
- L583-S03 寶寶睡著了，請安靜一點。｜spokenText 寶寶睡著了請安靜一點｜displayLines ["寶寶睡著了，","請安靜一點。"]｜focusChar 靜｜imageNotes 一般媽媽照顧熟睡寶寶，向正在玩玩具的較大孩子做出小聲一點的手勢。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。一般家庭，媽媽蓄高馬尾、穿芥黃針織外套，食指靠近嘴唇。寶寶熟睡，較大孩子安靜玩積木。
- L583-S04 這家安親班怎麼收費？｜spokenText 這家安親班怎麼收費｜displayLines ["這家安親班","怎麼收費？"]｜focusChar 費｜imageNotes 主角媽媽帶女孩參觀安親班，在櫃台向工作人員詢問收費方式，後方有學生正在寫功課。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。固定母女問櫃台工作人員，背景看得見安親班學生寫功課，使用無可讀文字符號的空白本子。
- L583-S05 運費比書的價錢還貴！｜spokenText 運費比書的價錢還貴｜displayLines ["運費比書的","價錢還貴！"]｜focusChar 費｜imageNotes 主角爸爸在家用平板買一本書，看到結帳金額露出驚訝表情。老師明確核准僅本圖數字入圖，書本圖示旁 30，貨車圖示旁 80。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。只准平板螢幕上的 30 與 80。固定爸爸的驚訝神情與平板同時清楚。螢幕恰為兩列，第一列書本圖示旁 30，第二列貨車圖示旁 80。全圖無其他文字、數字、標籤、貨幣符號或商標。

## Stage 4

- {"id":"L583-G01","sentenceId":"L583-S04","type":"find-character","targetChar":"費","targetCharIndex":8,"prompt":"點一下句子裡的「費」。"}
- {"id":"L583-G02","sentenceId":"L583-S01","type":"teach-character","targetChar":"費","targetCharIndex":9,"prompt":"教小兔子念這個字。","teachAudio":{"prefixText":"吃多少就拿多少別浪","suffixText":"食物","prefixSrc":"/assets/lessons/L583/audio/L583-G02-prefix.m4a","suffixSrc":"/assets/lessons/L583/audio/L583-G02-suffix.m4a"}}
- {"id":"L583-G03","sentenceId":"L583-S05","type":"missing-character","targetChar":"費","targetCharIndex":1,"prompt":"選出不見的字。","missingIndexes":[1],"options":[{"id":"O1","text":"冰","correct":false},{"id":"O2","text":"費","correct":true},{"id":"O3","text":"門","correct":false}]}
- {"id":"L583-G04","sentenceId":"L583-S02","type":"partial-order","targetChar":"浪","targetCharIndex":3,"prompt":"把字卡排回正確順序。","missingIndexes":[2,3,4],"options":[{"id":"O1","text":"聲","correct":true,"correctOrder":2},{"id":"O2","text":"海","correct":true,"correctOrder":0},{"id":"O3","text":"浪","correct":true,"correctOrder":1}]}
- {"id":"L583-G05","sentenceId":"L583-S03","type":"choose-pronunciation","targetChar":"靜","targetCharIndex":7,"prompt":"聽一聽，選出正確的句子。","options":[{"id":"O1","text":"寶寶睡著了，請安靜一點。","correct":true,"spokenText":"寶寶睡著了請安靜一點","audioSrc":"/assets/lessons/L583/audio/L583-S03.m4a"},{"id":"O2","text":"寶寶睡著了，請小聲一點。","correct":false,"spokenText":"寶寶睡著了請小聲一點","audioSrc":"/assets/lessons/L583/audio/L583-G05-wrong-one.m4a"},{"id":"O3","text":"寶寶睡著了，請安靜一下。","correct":false,"spokenText":"寶寶睡著了請安靜一下","audioSrc":"/assets/lessons/L583/audio/L583-G05-wrong-two.m4a"}]}

主字卡讀 ㄈㄟˋ。S02「聽著」的著讀輕聲，S03 與 G05 全部選項「睡著」的著讀 ㄓㄠˊ。跨句覆蓋為費 3、浪 2、靜 2、安 2、平 1、價 1。句子及選項允用字、分行還原、每行至多六字和 Han-only 索引已核對。

## 圖音 QA

老師明確核准僅 L583-S05 平板入圖數字。書本圖示旁 30，貨車圖示旁 80，畫面不得出現其他文字或數字。S01、S02、S03、S04 全圖無文字與數字。

圖稿使用內建 imagegen。最終 WebP 逐張對照 L058、精修畫風及各角色情境參考。老師明確同意以 OpenAI 語音 API 生成本課核准文字。10 個音檔獨立生成，5 句與兩個錯項為各自完整錄音，處理時僅修整前後留白與音量。逐字時間在本機由 Faster-Whisper 產生，並以 SenseVoice 和音高曲線交叉檢查。

- L583-S01 style-lock PASS，cast PASS。固定女孩和媽媽依家族圖比對。女孩用夾子夾起大量食物，媽媽指向她的餐盤提醒。無文字、數字。
- L583-S02 style-lock PASS，cast PASS。依家族圖比對固定女孩。她坐在海邊乾燥處，閉眼、淚痕可見，後方海浪清楚。無文字、數字。
- L583-S03 style-lock PASS，cast N/A。一般家庭角色以髮型與衣著和主角家人區分。媽媽做小聲手勢、寶寶熟睡、較大孩子在玩積木。無文字、數字。
- L583-S04 style-lock PASS，cast PASS。依家族圖比對固定母女，櫃台工作人員與媽媽的髮型和衣著有別，後方學生在寫功課。無文字、數字。
- L583-S05 style-lock PASS，cast PASS。依家族圖比對固定爸爸。平板上排書本圖示旁 30，下排貨車圖示旁 80，全圖無其他文字或數字。符合老師核准的 S05 單圖例外。

五張 WebP 為 1024 × 1024，總計 1042960 bytes。沒有淘汰圖稿。

Browser QA 在 390 px Chrome 測試頁確認五張 WebP 解碼、十個 M4A 播放完畢，以及九組逐字反白。G05 平均音量差 0.5 dB。全課素材 1499773 bytes。
