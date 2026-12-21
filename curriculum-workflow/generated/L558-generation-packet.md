# L558「肉」生成資料包

Package status: dependency-blocked-asset-complete

新字 肉 ㄖㄡˋ。基準 0901f10f（L555／R068）。依賴 L556、L557，暫定已學字杯、燒。L555 後里程碑複習 R069／R070 須先整合再進行 L556 的 Release。肚、寶、魔、王不在准用範圍。

覆蓋 肉×3、燒×2、杯×2、牛×2、拉×1、茶×1。

## 核准句子

### L558-S01

- text：爸爸最拿手的是紅燒牛肉。
- spokenText：爸爸最拿手的是紅燒牛肉
- focusChar：肉
- displayLines：["爸爸最拿手的","是紅燒牛肉。"]
- Han：11
- imageNotes：固定爸爸穿圍裙，自豪地端出一大碗紅燒牛肉，固定家人期待地看著這道料理。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定爸爸穿圍裙，自豪地端出一大碗紅燒牛肉，固定家人期待地看著這道料理。
- WebP：/assets/lessons/L558/images/L558-S01.webp
- M4A：/assets/lessons/L558/audio/L558-S01.m4a（5212 ms）

### L558-S02

- text：這杯水果茶裡的果肉好甜！
- spokenText：這杯水果茶裡的果肉好甜
- focusChar：肉
- displayLines：["這杯水果茶","裡的果肉","好甜！"]
- Han：11
- imageNotes：老師選 B。固定女孩拿著仍裝有水果茶的透明杯，杯裡有許多小塊紅色西瓜果肉。女孩用小湯匙舀起一塊西瓜，露出嘗到甜味的滿足表情。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。老師選 B。固定女孩拿著仍裝有水果茶的透明杯，杯裡有許多小塊紅色西瓜果肉。女孩用小湯匙舀起一塊西瓜，露出嘗到甜味的滿足表情。
- WebP：/assets/lessons/L558/images/L558-S02.webp
- M4A：/assets/lessons/L558/audio/L558-S02.m4a（4750 ms）

### L558-S03

- text：我把牛皮紙袋拉破了。
- spokenText：我把牛皮紙袋拉破了
- focusChar：拉
- displayLines：["我把牛皮紙袋","拉破了。"]
- Han：9
- imageNotes：固定女孩想拉開黏得很緊的棕色牛皮紙袋，太用力把紙袋拉破一大塊，露出懊惱表情。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定女孩想拉開黏得很緊的棕色牛皮紙袋，太用力把紙袋拉破一大塊，露出懊惱表情。
- WebP：/assets/lessons/L558/images/L558-S03.webp
- M4A：/assets/lessons/L558/audio/L558-S03.m4a（4410 ms）

### L558-S04

- text：我發燒時，爸爸倒了杯水給我。
- spokenText：我發燒時爸爸倒了杯水給我
- focusChar：燒
- displayLines：["我發燒時，","爸爸倒了杯水","給我。"]
- Han：12
- imageNotes：固定女孩發燒躺在床上，固定爸爸坐在床邊，將剛倒好的水遞給她。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定女孩發燒躺在床上，固定爸爸坐在床邊，將剛倒好的水遞給她。
- WebP：/assets/lessons/L558/images/L558-S04.webp
- M4A：/assets/lessons/L558/audio/L558-S04.m4a（4010 ms）

### L558-S05

- text：我的肉包被小狗吃了！
- spokenText：我的肉包被小狗吃了
- focusChar：肉
- displayLines：["我的肉包","被小狗吃了！"]
- Han：9
- imageNotes：固定女孩驚訝地看著空盤子，小狗嘴裡還叼著咬了一半、內餡可見的肉包，地上有碎屑。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛與水彩、自然暖光、清晰乾淨的細節、手機可辨的方形構圖。 依各自固定角色參考。 全圖無可讀文字、數字或注音。固定女孩驚訝地看著空盤子，小狗嘴裡還叼著咬了一半、內餡可見的肉包，地上有碎屑。
- WebP：/assets/lessons/L558/images/L558-S05.webp
- M4A：/assets/lessons/L558/audio/L558-S05.m4a（4306 ms）

## Stage 4

- G01 find-character，S01 肉@10。找出並點選句中的「肉」。
- G02 teach-character，S02 肉@8。前綴「這杯水果茶裡的果」和後綴「好甜」各自錄音。
- G03 missing-character，S05 肉@2，選項「門／肉／車」。
- G04 partial-order，S03 牛@2，缺字索引 [2,3,4,5]。選項「袋／紙／牛／皮」，正序「牛／皮／紙／袋」。
- G05 choose-pronunciation，S04 燒@2。正解「我發燒時，爸爸倒了杯水給我。」兩個錯句完整錄音「我發燒時，媽媽倒了杯水給我。」「我發燒時，爸爸倒了杯茶給我。」

## 驗收

- 正式 L555／R068 加暫定字「杯、燒」與本課「肉」，共 562 字。五句、覆蓋、漢字數、顯示分行及題目索引均核對。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS。固定爸爸穿圍裙端紅燒牛肉，媽媽、女孩和哥哥期待地看著。 S02 style-lock PASS, cast PASS。B 版。固定女孩從尚有水果茶的透明杯裡舀起一塊紅西瓜，杯內仍有多塊果肉。 S03 style-lock PASS, cast PASS。固定女孩拉破棕色牛皮紙袋，撕口及懊惱表情清楚。 S04 style-lock PASS, cast PASS。固定女孩發燒躺在床上，固定爸爸在床邊遞給她一杯水。 S05 style-lock PASS, cast PASS。固定女孩盯著空盤，旁邊的小狗叼著半個露餡肉包，地上有碎屑。S05 初稿的驚訝符號已移除，初稿未提交。全圖無可讀文字與數字。
- 十段 OpenAI 台灣國語 M4A 由 repo 流程處理、FFmpeg 全部可解碼。字卡「肉」以單字及ㄖㄡˋ獨立生成，初版尾端停頓過長，已單獨重錄。S04 和 G05 的「倒」讀ㄉㄠˋ，S04 該音節的音高為下降輪廓。G05 兩個錯項各用完整句子錄製，選項平均響度差 0.6 dB。
- 五句與四段 Stage 4 音檔均用最終 M4A 的 AI 轉錄校對、逐字對齊。已依成品波形核對 S04 和 G05 停頓後的起音，校正逐字高亮。G05 正解沿用 S04。
- Browser QA：無視窗 Chrome 檢查頁中五張 WebP 解碼成功、十段音檔播至 ended，五句每個字均依時間軸高亮。完整遊戲操作與實體麥克風錄音、重播未驗證。
- 本課資產 15 檔，1,536,781 bytes。五張 WebP 皆為 1024×1024，且低於 250 KiB。
