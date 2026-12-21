# L547「炒」生成資料包

Package status: asset-complete-package

新字 炒 ㄔㄠˇ。基準 b322a57a（L546／R068）。依賴與暫定已學字均為空。夫、蒜不在准用範圍。

覆蓋 炒×3、米×2、農×2、豆×2、片×1、田×1。

## 核准句子

### L547-S01

- text：我最喜歡吃豆皮炒米粉。
- spokenText：我最喜歡吃豆皮炒米粉
- focusChar：炒
- displayLines：["我最喜歡吃","豆皮炒米粉。"]
- Han：10
- imageNotes：固定主角女孩開心吃豆皮炒米粉，盤中可辨識細米粉與金黃色豆皮。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定主角女孩開心吃豆皮炒米粉，盤中可辨識細米粉與金黃色豆皮。
- WebP：/assets/lessons/L547/images/L547-S01.webp
- M4A：/assets/lessons/L547/audio/L547-S01.m4a（4631 ms）

### L547-S02

- text：這種米拿來炒飯特別香。
- spokenText：這種米拿來炒飯特別香
- focusChar：炒
- displayLines：["這種米拿來","炒飯特別香。"]
- Han：10
- imageNotes：固定爸爸端出現炒的炒飯，主角女孩靠近聞香。旁邊有裝這種米的透明米罐，炒飯看得出飯粒。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定爸爸端出現炒的炒飯，主角女孩靠近聞香。旁邊有裝這種米的透明米罐，炒飯看得出飯粒。
- WebP：/assets/lessons/L547/images/L547-S02.webp
- M4A：/assets/lessons/L547/audio/L547-S02.m4a（4165 ms）

### L547-S03

- text：小鳥飛進農田吃豆子。
- spokenText：小鳥飛進農田吃豆子
- focusChar：農
- displayLines：["小鳥飛進農田","吃豆子。"]
- Han：9
- imageNotes：幾隻小鳥飛進農田，有的正落地，有的低頭啄食剛播下的豆子，豆子清楚可見。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 全圖無可讀文字、數字或注音。幾隻小鳥飛進農田，有的正落地，有的低頭啄食剛播下的豆子，豆子清楚可見。
- WebP：/assets/lessons/L547/images/L547-S03.webp
- M4A：/assets/lessons/L547/audio/L547-S03.m4a（5393 ms）

### L547-S04

- text：農場主人拿舊照片給記者看。
- spokenText：農場主人拿舊照片給記者看
- focusChar：片
- displayLines：["農場主人","拿舊照片","給記者看。"]
- Han：12
- imageNotes：農場採訪。成人農場主人拿著泛黃的舊照片，指著照片介紹農場以前的模樣。另一名成人記者拿麥克風低頭仔細看，兩人的視線、照片和麥克風都在方形畫面內。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 全圖無可讀文字、數字或注音。農場採訪。成人農場主人拿著泛黃的舊照片，指著照片介紹農場以前的模樣。另一名成人記者拿麥克風低頭仔細看，兩人的視線、照片和麥克風都在方形畫面內。
- WebP：/assets/lessons/L547/images/L547-S04.webp
- M4A：/assets/lessons/L547/audio/L547-S04.m4a（5254 ms）

### L547-S05

- text：媽媽邊炒菜，邊唱歌。
- spokenText：媽媽邊炒菜邊唱歌
- focusChar：炒
- displayLines：["媽媽邊炒菜，","邊唱歌。"]
- Han：8
- imageNotes：固定主角媽媽在廚房拿鍋鏟炒菜，同時開心張口唱歌，兩個動作同時可見。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定主角媽媽在廚房拿鍋鏟炒菜，同時開心張口唱歌，兩個動作同時可見。
- WebP：/assets/lessons/L547/images/L547-S05.webp
- M4A：/assets/lessons/L547/audio/L547-S05.m4a（4469 ms）

## Stage 4

- G01 find-character，S05 炒@3。找出並點選句中的「炒」。
- G02 teach-character，S01 炒@7。前綴「我最喜歡吃豆皮」和後綴「米粉」各自錄音。
- G03 missing-character，S02 炒@5，選項「洗／炒／買」。
- G04 partial-order，S04 片@7，缺字索引 [5,6,7,8]。選項「片／給／舊／照」，正序「舊／照／片／給」。
- G05 choose-pronunciation，S03 農@4。正解「小鳥飛進農田吃豆子。」兩個錯句完整錄音「小鳥飛進農場吃豆子。」「小鳥飛進農田吃瓜子。」

## 驗收

- 正式 L546／R068 加「炒」共 551 字。五句、覆蓋、漢字數、顯示分行及所有題目索引均核對。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS。固定女孩開心吃細米粉，盤中金黃色豆皮清楚可辨。 S02 style-lock PASS, cast PASS。固定爸爸端炒飯，女孩聞香，飯粒與無標籤透明米罐清楚可見。 S03 style-lock PASS, cast N/A。小鳥飛落農田、啄食地上的豆子。 S04 style-lock PASS, cast PASS。農場主人和記者的眼神朝向泛黃舊照片，麥克風清楚可見，兩位成人外觀有別。 S05 style-lock PASS, cast PASS。固定媽媽一手拿鍋鏟炒菜，同時張口唱歌。 S04 初稿的記者近似固定爸爸，重繪稿改用可辨識的獨立記者造型，初稿未納入提交。全圖無可讀文字與數字。
- 十段 OpenAI 台灣國語 M4A 由 repo 流程處理、FFmpeg 全部可解碼，G05 平均響度差 1.7 dB。獨立字卡「炒」以確切漢字及ㄔㄠˇ單獨生成，檢查到第三聲先降後升的音高。S02「種」按ㄓㄨㄥˇ合成，連讀「種米」的音高與三聲變調一致。
- 九段正句及 Stage 4 音檔均用最終 M4A 的 AI 轉錄校對、逐字對齊。S05 依成品語音起點調整兩個「邊」的高亮起始時間。G05 正解沿用 S03。
- Browser QA：無視窗 Chrome 檢查頁中五張 WebP 解碼成功、十段音檔播至 ended，五句每個字均依時間軸高亮。完整遊戲操作與實體麥克風錄音、重播未驗證。
- 本課資產 15 檔，1,652,296 bytes。五張 WebP 皆為 1024×1024，且低於 250 KiB。
