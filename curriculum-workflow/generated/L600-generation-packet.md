# L600「證」生成資料包

packageStatus dependency-blocked-asset-complete

正式課至 L596、R074，前置 L597、L598、L599，暫用需、必、求。

## 定稿

- L600-S01 辦護照需要哪些證件？｜spokenText 辦護照需要哪些證件｜displayLines ["辦護照需要","哪些證件？"]｜focusChar 證｜imageNotes 主角爸爸帶主角女孩到辦護照的服務櫃台詢問，桌上有護照、證件照片和文件。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。爸爸左手平放於護照旁。護照封面只有圖案，文件無文字。
- L600-S02 媽媽要求我保證不再玩火。｜spokenText 媽媽要求我保證不再玩火｜displayLines ["媽媽要求我","保證不再","玩火。"]｜focusChar 證｜imageNotes 主角媽媽把紅色打火機和火柴盒收進高處抽屜，嚴肅叮嚀主角女孩，女孩知錯舉手認真保證。無明火。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。媽媽正要關上高處抽屜，裡面清楚可見紅色打火機和印有火焰圖案的火柴盒，女孩舉手保證。
- L600-S03 爸爸會修車，不必向別人求助。｜spokenText 爸爸會修車不必向別人求助｜displayLines ["爸爸會修車，","不必向","別人求助。"]｜focusChar 求｜imageNotes 主角爸爸打開自家汽車引擎蓋，拿工具自信地向主角女孩說話，旁邊放打開的工具箱。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。打開的引擎蓋與工具箱，爸爸手持扳手。
- L600-S04 水和陽光是花草所必需的。｜spokenText 水和陽光是花草所必需的｜displayLines ["水和陽光","是花草","所必需的。"]｜focusChar 必｜imageNotes 明亮的陽台小花園，主角女孩用小澆水壺給花草澆水，清楚看到水流落向根部泥土，陽光從斜上方照亮花朵與綠葉。讓光和水都一眼可見，無文字。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。全圖無文字與數字。陽台花園，主角女孩用澆水壺把水澆到根部泥土，斜上方陽光照亮花朵與葉片。
- L600-S05 你拿到認字證書了！｜spokenText 你拿到認字證書了｜displayLines ["你拿到","認字證書了！"]｜focusChar 證｜imageNotes 老師微笑直視鏡頭，雙手把精美證書朝鏡頭遞出，下緣可見讀者一雙小手準備接過。主角女孩、哥哥、小光、小月在後方鼓掌祝賀。｜imagePrompt 以 L058 全套為畫風參考，精修範例與指定角色參考護持比例和角色身份。正方形細緻鉛筆水彩、留安全邊界、適合手機辨識。僅證書正面可有認字證書四字。老師特批文字及角色例外，第一人稱讀者領獎。證書金色花邊、紅色緞帶、金色獎章，僅正面可有繁體「認字證書」四字。

## Stage 4

- {"id":"L600-G01","sentenceId":"L600-S05","type":"find-character","targetChar":"證","targetCharIndex":5,"prompt":"點一下句子裡的「證」。"}
- {"id":"L600-G02","sentenceId":"L600-S02","type":"teach-character","targetChar":"證","targetCharIndex":6,"prompt":"教小兔子念這個字。","teachAudio":{"prefixText":"媽媽要求我保","suffixText":"不再玩火","prefixSrc":"/assets/lessons/L600/audio/L600-G02-prefix.m4a","suffixSrc":"/assets/lessons/L600/audio/L600-G02-suffix.m4a","prefixAudio":{"src":"/assets/lessons/L600/audio/L600-G02-prefix.m4a","durationMs":2123,"charTimings":[{"charIndex":0,"startMs":0,"endMs":220},{"charIndex":1,"startMs":220,"endMs":490},{"charIndex":2,"startMs":490,"endMs":740},{"charIndex":3,"startMs":740,"endMs":920},{"charIndex":4,"startMs":920,"endMs":1160},{"charIndex":5,"startMs":1160,"endMs":1423}],"spokenText":"媽媽要求我保"},"suffixAudio":{"src":"/assets/lessons/L600/audio/L600-G02-suffix.m4a","durationMs":2148,"charTimings":[{"charIndex":0,"startMs":0,"endMs":160},{"charIndex":1,"startMs":160,"endMs":520},{"charIndex":2,"startMs":520,"endMs":840},{"charIndex":3,"startMs":840,"endMs":1493}],"spokenText":"不再玩火"}}}
- {"id":"L600-G03","sentenceId":"L600-S01","type":"missing-character","targetChar":"證","targetCharIndex":7,"prompt":"選出不見的字。","missingIndexes":[7],"options":[{"id":"O1","text":"說","correct":false},{"id":"O2","text":"證","correct":true},{"id":"O3","text":"請","correct":false}]}
- {"id":"L600-G04","sentenceId":"L600-S04","type":"partial-order","targetChar":"必","targetCharIndex":8,"prompt":"把字卡排回正確順序。","missingIndexes":[7,8,9,10],"options":[{"id":"O1","text":"需","correct":true,"correctOrder":2},{"id":"O2","text":"的","correct":true,"correctOrder":3},{"id":"O3","text":"所","correct":true,"correctOrder":0},{"id":"O4","text":"必","correct":true,"correctOrder":1}]}
- {"id":"L600-G05","sentenceId":"L600-S03","type":"choose-pronunciation","targetChar":"求","targetCharIndex":10,"prompt":"聽一聽，選出正確的句子。","options":[{"id":"O1","text":"爸爸會修車，不必向別人求助。","correct":true,"spokenText":"爸爸會修車不必向別人求助","audioSrc":"/assets/lessons/L600/audio/L600-S03.m4a","audio":{"src":"/assets/lessons/L600/audio/L600-S03.m4a","durationMs":3850,"charTimings":[{"charIndex":0,"startMs":0,"endMs":160},{"charIndex":1,"startMs":160,"endMs":420},{"charIndex":2,"startMs":420,"endMs":760},{"charIndex":3,"startMs":760,"endMs":1136},{"charIndex":4,"startMs":1399,"endMs":1540},{"charIndex":5,"startMs":1540,"endMs":1780},{"charIndex":6,"startMs":1780,"endMs":2020},{"charIndex":7,"startMs":2020,"endMs":2240},{"charIndex":8,"startMs":2240,"endMs":2480},{"charIndex":9,"startMs":2480,"endMs":2740},{"charIndex":10,"startMs":2740,"endMs":3056}],"spokenText":"我會修車不必向別人求助"}},{"id":"O2","text":"爸爸會洗車，不必向別人求助。","correct":false,"spokenText":"爸爸會洗車不必向別人求助","audioSrc":"/assets/lessons/L600/audio/L600-G05-wrong-one.m4a","audio":{"src":"/assets/lessons/L600/audio/L600-G05-wrong-one.m4a","durationMs":4200,"charTimings":[{"charIndex":0,"startMs":0,"endMs":280},{"charIndex":1,"startMs":280,"endMs":560},{"charIndex":2,"startMs":560,"endMs":1080},{"charIndex":3,"startMs":1080,"endMs":1501},{"charIndex":4,"startMs":1939,"endMs":2080},{"charIndex":5,"startMs":2080,"endMs":2380},{"charIndex":6,"startMs":2380,"endMs":2640},{"charIndex":7,"startMs":2640,"endMs":2880},{"charIndex":8,"startMs":2880,"endMs":3180},{"charIndex":9,"startMs":3180,"endMs":3460},{"charIndex":10,"startMs":3460,"endMs":3824}],"spokenText":"我會修鞋不必向別人求助"}},{"id":"O3","text":"爸爸會修車，不必向媽媽求助。","correct":false,"spokenText":"爸爸會修車不必向媽媽求助","audioSrc":"/assets/lessons/L600/audio/L600-G05-wrong-two.m4a","audio":{"src":"/assets/lessons/L600/audio/L600-G05-wrong-two.m4a","durationMs":5526,"charTimings":[{"charIndex":0,"startMs":0,"endMs":340},{"charIndex":1,"startMs":340,"endMs":740},{"charIndex":2,"startMs":740,"endMs":1240},{"charIndex":3,"startMs":1240,"endMs":1688},{"charIndex":4,"startMs":2318,"endMs":2520},{"charIndex":5,"startMs":2520,"endMs":2860},{"charIndex":6,"startMs":2860,"endMs":3200},{"charIndex":7,"startMs":3200,"endMs":3430},{"charIndex":8,"startMs":3430,"endMs":3660},{"charIndex":9,"startMs":3660,"endMs":4120},{"charIndex":10,"startMs":4120,"endMs":4503}],"spokenText":"我會修車不必向爸爸求助"}}]}

跨句 coverage 證3 求2 必2 需2 保1 護1。分行、允用字、索引及選項均核對。證讀 ㄓㄥˋ。S02 要求的要讀 ㄧㄠ，必需用需。

## 圖音 QA

以內建 imagegen 製圖，逐張對照 L058 全套、精修例與角色參考，S01 至 S04 無文字或數字。老師特批 S05 文字與角色例外，證書正面僅有繁體「認字證書」四字，螢幕外讀者領獎，主角女孩、哥哥、小光與小月鼓掌。老師明確同意以 OpenAI 語音 API 生成本課核准文字。10 個音檔獨立生成，5 句與兩個錯項為各自完整錄音，處理時僅修整前後留白與音量。逐字時間在本機由 Faster-Whisper 產生，並以 SenseVoice 和音高曲線交叉檢查。

- L600-S01.webp style-lock PASS，cast PASS。固定爸爸與女孩在櫃台，爸爸左手自然平放在護照旁，手腕和五指已放大核對，照片、文件清楚。
- L600-S02.webp style-lock PASS，cast PASS。媽媽收起打火機與火柴，女孩舉手保證，無明火。
- L600-S03.webp style-lock PASS，cast PASS。固定爸爸與女孩在引擎蓋前，扳手與工具箱清楚。
- L600-S04.webp style-lock PASS，cast PASS。主角女孩在陽台澆花，水落向根部泥土，斜射陽光照亮花葉。
- L600-S05.webp style-lock PASS，cast PASS。老師直視鏡頭雙手遞出證書，讀者雙手接過，主角女孩、哥哥、小光、小月鼓掌。特批例外，正面僅有繁體認字證書，逐字正向目檢通過。

Browser QA 在 390 px Chrome 測試頁確認五張 WebP 解碼、十個 M4A 播放完畢，以及九組逐字反白。G05 平均音量差 0.4 dB。全課素材 1200565 bytes。
