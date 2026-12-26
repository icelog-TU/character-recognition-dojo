# L588「標」生成資料包

packageStatus dependency-blocked-asset-complete

正式課至 L585、R074，前置 L586、L587，暫用節、目。

## 定稿

- L588-S01 我的目標是打進決賽。｜spokenText 我的目標是打進決賽｜displayLines ["我的目標是","打進決賽。"]｜focusChar 標｜imageNotes 主角女孩穿運動服持羽球拍在球場練習，思考泡泡裡想像自己打進決賽。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。練習中的女孩與決賽進行中的想像場景，無獎盃。
- L588-S02 路標要醒目，免得有人走錯路。｜spokenText 路標要醒目免得有人走錯路｜displayLines ["路標要醒目，","免得有人","走錯路。"]｜focusChar 標｜imageNotes 山林步道岔路口有醒目的黃色方向箭頭路標，製作路標的工人正在安裝路標。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。黃色箭頭指向其一支路，工人戴安全帽，左手托住木板下緣，右手用螺絲起子固定，旁邊放著工具箱。
- L588-S03 這節課要做樹葉標本。｜spokenText 這節課要做樹葉標本｜displayLines ["這節課要做","樹葉標本。"]｜focusChar 標｜imageNotes 自然課老師展示樹葉標本，桌上有不同形狀和顏色的葉子。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。綠外套低馬尾老師展示壓平的葉片，桌面有不同葉形。
- L588-S04 走這條近路，能節省多少時間？｜spokenText 走這條近路能節省多少時間｜displayLines ["走這條近路，","能節省","多少時間？"]｜focusChar 節｜imageNotes 主角爸爸和女孩研究遊樂園導覽地圖，爸爸指出穿過花園直達目的地的近路，以圖形呈現路線。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。地圖以花園、摩天輪與路線圖形表達近路。
- L588-S05 減免報名費，省了不少錢！｜spokenText 減免報名費省了不少錢｜displayLines ["減免報名費，","省了不少錢！"]｜focusChar 免｜imageNotes 兒童繪畫比賽報名櫃台，主角媽媽帶女孩報名，原本拿出幾張鈔票，現在只需交付一部分，開心把剩餘的錢收回錢包。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。一張鈔票已付，剩餘鈔票放回錢包，鈔票無文字或數字。

## Stage 4

- {"id":"L588-G01","sentenceId":"L588-S03","type":"find-character","targetChar":"標","targetCharIndex":7,"prompt":"點一下句子裡的「標」。"}
- {"id":"L588-G02","sentenceId":"L588-S01","type":"teach-character","targetChar":"標","targetCharIndex":3,"prompt":"教小兔子念這個字。","teachAudio":{"prefixText":"我的目","suffixText":"是打進決賽","prefixSrc":"/assets/lessons/L588/audio/L588-G02-prefix.m4a","suffixSrc":"/assets/lessons/L588/audio/L588-G02-suffix.m4a"}}
- {"id":"L588-G03","sentenceId":"L588-S02","type":"missing-character","targetChar":"標","targetCharIndex":1,"prompt":"選出不見的字。","missingIndexes":[1],"options":[{"id":"O1","text":"冰","correct":false},{"id":"O2","text":"標","correct":true},{"id":"O3","text":"門","correct":false}]}
- {"id":"L588-G04","sentenceId":"L588-S04","type":"partial-order","targetChar":"節","targetCharIndex":6,"prompt":"把字卡排回正確順序。","missingIndexes":[6,7,8,9],"options":[{"id":"O1","text":"少","correct":true,"correctOrder":3},{"id":"O2","text":"節","correct":true,"correctOrder":0},{"id":"O3","text":"多","correct":true,"correctOrder":2},{"id":"O4","text":"省","correct":true,"correctOrder":1}]}
- {"id":"L588-G05","sentenceId":"L588-S05","type":"choose-pronunciation","targetChar":"免","targetCharIndex":1,"prompt":"聽一聽，選出正確的句子。","options":[{"id":"O1","text":"減免報名費，省了不少錢！","correct":true,"spokenText":"減免報名費省了不少錢","audioSrc":"/assets/lessons/L588/audio/L588-S05.m4a"},{"id":"O2","text":"減免報名費，省了不少事！","correct":false,"spokenText":"減免報名費省了不少事","audioSrc":"/assets/lessons/L588/audio/L588-G05-wrong-one.m4a"},{"id":"O3","text":"減免報名費，省了好多錢！","correct":false,"spokenText":"減免報名費省了好多錢","audioSrc":"/assets/lessons/L588/audio/L588-G05-wrong-two.m4a"}]}

跨句 coverage 標3 目2 節2 省2 免2 費1。分行、允用字、索引及選項均核對。標讀 ㄅㄧㄠ。S04、S05 與 G05 錯項的省讀 ㄕㄥˇ。

## 圖音 QA

以內建 imagegen 製圖，逐張對照 L058 全套、精修例與角色參考，圖中無文字或數字。老師明確同意以 OpenAI 語音 API 生成本課核准文字。10 個音檔獨立生成，5 句與兩個錯項為各自完整錄音，處理時僅修整前後留白與音量。逐字時間在本機由 Faster-Whisper 產生，並以 SenseVoice 和音高曲線交叉檢查。

- L588-S01.webp style-lock PASS，cast PASS。固定女孩練球，泡泡內是決賽，無獎盃。
- L588-S02.webp style-lock PASS，cast N/A。一般路標工人左手從下方托住路標，拇指在正面，其餘手指扣住背面。右手用螺絲起子固定木板。
- L588-S03.webp style-lock PASS，cast PASS。固定老師與女孩，對照 L420-S01，展示樹葉標本。
- L588-S04.webp style-lock PASS，cast PASS。固定爸爸和女孩指向穿過花園的近路。
- L588-S05.webp style-lock PASS，cast PASS。固定媽媽和女孩在繪畫比賽櫃台，桌上有一張已付鈔票，其餘收回錢包，無數字。

Browser QA 在 390 px Chrome 測試頁確認五張 WebP 解碼、十個 M4A 播放完畢，以及九組逐字反白。G05 平均音量差 2.7 dB。全課素材 1455312 bytes。
