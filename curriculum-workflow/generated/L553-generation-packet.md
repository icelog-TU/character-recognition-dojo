# L553「茶」生成資料包

Package status: dependency-blocked-asset-complete

新字 茶 ㄔㄚˊ。基準 e63b8b06（L548／R068）。依賴 L549、L550、L551、L552，暫定已學字油、麵、泡、奶。最近一次遠端查核時 L549、L550 已整合，待 L551、L552。拉、牛、杯不在准用範圍。

覆蓋 茶×3、奶×3、泡×2、麵×2、油×1、蛋×1。

## 核准句子

### L553-S01

- text：奶奶泡茶招待客人。
- spokenText：奶奶泡茶招待客人
- focusChar：茶
- displayLines：["奶奶泡茶","招待客人。"]
- Han：8
- imageNotes：慈祥的奶奶坐在客廳茶桌旁，親切地泡茶招待兩位來訪的老朋友。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 全圖無可讀文字、數字或注音。慈祥的奶奶坐在客廳茶桌旁，親切地泡茶招待兩位來訪的老朋友。
- WebP：/assets/lessons/L553/images/L553-S01.webp
- M4A：/assets/lessons/L553/audio/L553-S01.m4a（3732 ms）

### L553-S02

- text：今天的下午茶是奶油麵包。
- spokenText：今天的下午茶是奶油麵包
- focusChar：茶
- displayLines：["今天的下午茶","是奶油麵包。"]
- Han：11
- imageNotes：下午時分，固定媽媽端出剛準備好的奶油麵包，固定女孩和哥哥坐在餐桌前享用下午茶。麵包放在盤中，飲料另放。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。下午時分，固定媽媽端出剛準備好的奶油麵包，固定女孩和哥哥坐在餐桌前享用下午茶。麵包放在盤中，飲料另放。
- WebP：/assets/lessons/L553/images/L553-S02.webp
- M4A：/assets/lessons/L553/audio/L553-S02.m4a（4629 ms）

### L553-S03

- text：超商的茶葉蛋好香！
- spokenText：超商的茶葉蛋好香
- focusChar：茶
- displayLines：["超商的茶葉蛋","好香！"]
- Han：8
- imageNotes：固定女孩站在超商的茶葉蛋鍋旁，聞到香味，露出陶醉表情。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定女孩站在超商的茶葉蛋鍋旁，聞到香味，露出陶醉表情。
- WebP：/assets/lessons/L553/images/L553-S03.webp
- M4A：/assets/lessons/L553/audio/L553-S03.m4a（3544 ms）

### L553-S04

- text：風一吹，麵粉飛得到處都是。
- spokenText：風一吹麵粉飛得到處都是
- focusChar：麵
- displayLines：["風一吹，","麵粉飛得","到處都是。"]
- Han：11
- imageNotes：廚房窗戶突然吹進一陣風，桌上麵粉四處飛散，固定女孩驚訝地閉起眼睛。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。廚房窗戶突然吹進一陣風，桌上麵粉四處飛散，固定女孩驚訝地閉起眼睛。
- WebP：/assets/lessons/L553/images/L553-S04.webp
- M4A：/assets/lessons/L553/audio/L553-S04.m4a（4488 ms）

### L553-S05

- text：走了一整天，腳起水泡了。
- spokenText：走了一整天腳起水泡了
- focusChar：泡
- displayLines：["走了一整天，","腳起水泡了。"]
- Han：10
- imageNotes：固定女孩走了一整天，坐在公園長椅上脫下鞋襪，發現腳後跟有一個小水泡，露出疼痛表情。水泡完整、沒有破皮。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定女孩走了一整天，坐在公園長椅上脫下鞋襪，發現腳後跟有一個小水泡，露出疼痛表情。水泡完整、沒有破皮。
- WebP：/assets/lessons/L553/images/L553-S05.webp
- M4A：/assets/lessons/L553/audio/L553-S05.m4a（4630 ms）

## Stage 4

- G01 find-character，S03 茶@3。找出並點選句中的「茶」。
- G02 teach-character，S01 茶@3。前綴「奶奶泡」和後綴「招待客人」各自錄音。
- G03 missing-character，S02 茶@5，選項「花／茶／車」。
- G04 partial-order，S05 泡@8，缺字索引 [5,6,7,8]。選項「起／水／腳／泡」，正序「腳／起／水／泡」。
- G05 choose-pronunciation，S04 麵@3。正解「風一吹，麵粉飛得到處都是。」兩個錯句完整錄音「風一吹，花粉飛得到處都是。」「風一吹，麵粉飛得滿地都是。」

## 驗收

- 正式 L548／R068 加暫定字「油、麵、泡、奶」與本課「茶」，共 557 字。五句、覆蓋、漢字數、顯示分行及題目索引均核對。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS。奶奶泡茶招待兩位老朋友，三人外觀各有辨識度。 S02 style-lock PASS, cast PASS。固定媽媽端出奶油麵包，固定女孩與哥哥在桌前享用下午茶。 S03 style-lock PASS, cast PASS。固定女孩聞超商鍋中的茶葉蛋，超商陳列與包裝無可讀文字。 S04 style-lock PASS, cast PASS。窗簾隨風揚起，桌上的麵粉散開，固定女孩驚訝閉眼。 S05 style-lock PASS, cast PASS。固定女孩坐在公園長椅，發現後跟的小水泡，皮膚完整。全圖無可讀文字與數字。
- 十段 OpenAI 台灣國語 M4A 由 repo 流程處理、FFmpeg 全部可解碼。字卡「茶」以單字及ㄔㄚˊ獨立生成。S04 和 G05 錄製採「飛得」的輕聲助詞，G05 兩個錯項各用完整句子錄製，三個選項平均響度差為 2.5 dB。S03 與 S05 已重錄。
- 五句與四段 Stage 4 音檔均用最終 M4A 的 AI 轉錄校對、逐字對齊。S03「超商」和 G02「奶奶泡」以不同模型交叉核對。依成品波形複查停頓後的字位，並校正 G05 錯項的極短字位。G05 正解沿用 S04。
- Browser QA：無視窗 Chrome 檢查頁中五張 WebP 解碼成功、十段音檔播至 ended，五句每個字均依時間軸高亮。完整遊戲操作與實體麥克風錄音、重播未驗證。
- 本課資產 15 檔，1,547,982 bytes。五張 WebP 皆為 1024×1024，且低於 250 KiB。
