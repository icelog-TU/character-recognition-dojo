# L594「救」生成資料包

packageStatus dependency-blocked-asset-complete

正式課至 L590、R074，前置 L591、L592、L593，暫用設、防、萬。

## 定稿

- L594-S01 萬一落水，要大叫救命！｜spokenText 萬一落水要大叫救命｜displayLines ["萬一落水，","要大叫救命！"]｜focusChar 救｜imageNotes 游泳教練在泳池邊向主角女孩和同學示範落水時如何大聲求救，孩子們安全站在池邊聽講，不畫真的溺水。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。教練雙手圍住嘴示範，泳池內無人。
- L594-S02 消防員正忙著救火。｜spokenText 消防員正忙著救火｜displayLines ["消防員","正忙著救火。"]｜focusChar 救｜imageNotes 消防員使用消防水帶撲滅小木屋的火，低風險，不災難化。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。水柱對準小木屋外牆局部火苗。
- L594-S03 爸爸設法救出洞裡的小狗。｜spokenText 爸爸設法救出洞裡的小狗｜displayLines ["爸爸設法救出","洞裡的小狗。"]｜focusChar 救｜imageNotes 主角爸爸趴在地洞旁，伸手把受困的小狗抱出來。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。爸爸趴在深洞邊，伸直雙臂托住仍在地面以下的小狗。
- L594-S04 以防萬一，車上備有急救包。｜spokenText 以防萬一車上備有急救包｜displayLines ["以防萬一，","車上備有","急救包。"]｜focusChar 防｜imageNotes 主角爸爸打開汽車後車廂，向主角女孩展示隨車攜帶的急救包。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。紅色急救包內有紗布和繃帶。爸爸左鞋與鞋底完整，地面白線從鞋後通過。
- L594-S05 舞台上的設備都準備好了。｜spokenText 舞台上的設備都準備好了｜displayLines ["舞台上的設備","都準備好了。"]｜focusChar 設｜imageNotes 表演前舞台燈光、音響、麥克風已架設完成，尚未開演。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。紅幕、舞台燈、音箱和立式麥克風，無表演者。

## Stage 4

- {"id":"L594-G01","sentenceId":"L594-S01","type":"find-character","targetChar":"救","targetCharIndex":7,"prompt":"點一下句子裡的「救」。"}
- {"id":"L594-G02","sentenceId":"L594-S03","type":"teach-character","targetChar":"救","targetCharIndex":4,"prompt":"教小兔子念這個字。","teachAudio":{"prefixText":"爸爸設法","suffixText":"出洞裡的小狗","prefixSrc":"/assets/lessons/L594/audio/L594-G02-prefix.m4a","suffixSrc":"/assets/lessons/L594/audio/L594-G02-suffix.m4a"}}
- {"id":"L594-G03","sentenceId":"L594-S02","type":"missing-character","targetChar":"救","targetCharIndex":6,"prompt":"選出不見的字。","missingIndexes":[6],"options":[{"id":"O1","text":"教","correct":false},{"id":"O2","text":"救","correct":true},{"id":"O3","text":"放","correct":false}]}
- {"id":"L594-G04","sentenceId":"L594-S04","type":"partial-order","targetChar":"防","targetCharIndex":1,"prompt":"把字卡排回正確順序。","missingIndexes":[0,1,2,3],"options":[{"id":"O1","text":"萬","correct":true,"correctOrder":2},{"id":"O2","text":"以","correct":true,"correctOrder":0},{"id":"O3","text":"一","correct":true,"correctOrder":3},{"id":"O4","text":"防","correct":true,"correctOrder":1}]}
- {"id":"L594-G05","sentenceId":"L594-S05","type":"choose-pronunciation","targetChar":"設","targetCharIndex":4,"prompt":"聽一聽，選出正確的句子。","options":[{"id":"O1","text":"舞台上的設備都準備好了。","correct":true,"spokenText":"舞台上的設備都準備好了","audioSrc":"/assets/lessons/L594/audio/L594-S05.m4a"},{"id":"O2","text":"車子上的設備都準備好了。","correct":false,"spokenText":"車子上的設備都準備好了","audioSrc":"/assets/lessons/L594/audio/L594-G05-wrong-one.m4a"},{"id":"O3","text":"舞台上的設備快準備好了。","correct":false,"spokenText":"舞台上的設備快準備好了","audioSrc":"/assets/lessons/L594/audio/L594-G05-wrong-two.m4a"}]}

跨句 coverage 救4 萬2 防2 設2 備2 準1。分行、允用字、索引及選項均核對。救讀 ㄐㄧㄡˋ。S05 的備在索引 5 和 8 分別對齊。

## 圖音 QA

以內建 imagegen 製圖，逐張對照 L058 全套、精修例與角色參考，圖中無文字或數字。老師明確同意以 OpenAI 語音 API 生成本課核准文字。10 個音檔獨立生成，5 句與兩個錯項為各自完整錄音，處理時僅修整前後留白與音量。逐字時間在本機由 Faster-Whisper 產生，並以 SenseVoice 和音高曲線交叉檢查。

- L594-S01.webp style-lock PASS，cast PASS。教練示範喊救命，固定女孩與同學在池畔，池內無人。
- L594-S02.webp style-lock PASS，cast N/A。一般消防員以水帶對準木屋局部火苗。
- L594-S03.webp style-lock PASS，cast PASS。固定爸爸趴在深洞旁伸直雙臂，雙手托住地面以下的小狗。
- L594-S04.webp style-lock PASS，cast PASS。固定父女在後車廂前查看急救包，爸爸左鞋輪廓完整，白線從鞋後通過。
- L594-S05.webp style-lock PASS，cast N/A。表演前空舞台，燈光、喇叭與麥克風已架設完成。

Browser QA 在 390 px Chrome 測試頁確認五張 WebP 解碼、十個 M4A 播放完畢，以及九組逐字反白。G05 平均音量差 1.2 dB。全課素材 1266832 bytes。
