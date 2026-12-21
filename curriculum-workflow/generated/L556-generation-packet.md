# L556「杯」生成資料包

Package status: dependency-blocked-asset-complete

基準 22bac316（L553／R068）。暫學字拉、牛分別由 L554、L555 引入。新字杯，ㄅㄟ。

## 教師核准的定稿

### L556-S01

- text：杯子空了，是誰喝了我的牛奶？
- spokenText：杯子空了是誰喝了我的牛奶
- displayLines：杯子空了， / 是誰喝了 / 我的牛奶？
- focusChar：杯
- imageNotes：早餐桌前主角女孩拿著完全空了的透明杯子，疑惑地看向主角哥哥，哥哥嘴邊還留著白色牛奶痕跡。透明杯中沒有殘留牛奶。
- 圖檔：/assets/lessons/L556/images/L556-S01.webp
- 音檔：/assets/lessons/L556/audio/L556-S01.m4a

### L556-S02

- text：我拉著爸爸去看小牛。
- spokenText：我拉著爸爸去看小牛
- displayLines：我拉著爸爸 / 去看小牛。
- focusChar：牛
- imageNotes：主角女孩在牧場興奮地拉著主角爸爸的手，往一頭可愛的小牛跑去。
- 圖檔：/assets/lessons/L556/images/L556-S02.webp
- 音檔：/assets/lessons/L556/audio/L556-S02.m4a

### L556-S03

- text：綠茶泡好了，快來喝吧！
- spokenText：綠茶泡好了快來喝吧
- displayLines：綠茶泡好了， / 快來喝吧！
- focusChar：茶
- imageNotes：主角媽媽剛泡好綠茶，透明茶壺裡可見舒展的綠色茶葉與淡黃綠色茶湯，正招呼家人過來喝茶。
- 圖檔：/assets/lessons/L556/images/L556-S03.webp
- 音檔：/assets/lessons/L556/audio/L556-S03.m4a

### L556-S04

- text：這個茶杯是我做的。
- spokenText：這個茶杯是我做的
- displayLines：這個茶杯 / 是我做的。
- focusChar：杯
- imageNotes：主角女孩在手作陶藝教室，開心展示親手製作、外形略微不規則的陶瓷茶杯。
- 圖檔：/assets/lessons/L556/images/L556-S04.webp
- 音檔：/assets/lessons/L556/audio/L556-S04.m4a

### L556-S05

- text：紙杯電話的線要拉緊。
- spokenText：紙杯電話的線要拉緊
- displayLines：紙杯電話的線 / 要拉緊。
- focusChar：杯
- imageNotes：主角女孩和固定小月在教室兩端玩紙杯電話，一人對著紙杯說話，另一人把紙杯靠在耳邊。兩杯底間的線拉得筆直，方形畫面同時看得到兩人和線。小月依 public/assets/reference/lesson-cast/xiaoyue.webp。
- 圖檔：/assets/lessons/L556/images/L556-S05.webp
- 音檔：/assets/lessons/L556/audio/L556-S05.m4a

## 讀音與覆蓋

- S01「空了」的「空」讀 ㄎㄨㄥ。
- 杯 3、牛 2、拉 2、茶 2、奶 1、泡 1。五句 Han 數依序為 12、9、9、8、9。

## Stage 4 核准資料

- L556-G01 find-character L556-S01 杯@0
- L556-G02 teach-character L556-S04 杯@3
- L556-G03 missing-character L556-S05 杯@1
- L556-G04 partial-order L556-S03 茶@1
- L556-G05 choose-pronunciation L556-S02 牛@8
- G02 前綴「這個茶」，後綴「是我做的」。
- G03 缺字位置 [1]，選項魚／杯／雨，正解為杯。
- G04 缺字位置 [0,1,2,3]，選項泡／好／茶／綠，正序綠／茶／泡／好，選項位置 [3,2,0,1]。
- G05 正解原句，完整錯句為「我拉著媽媽去看小牛。」與「我拉著爸爸去看小馬。」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。主角女孩與藍色條紋衣哥哥在早餐桌旁。女孩手中的透明杯完全空了，哥哥嘴邊留有牛奶痕跡。
- S02 style-lock PASS, cast PASS。固定女孩牽拉藍衣爸爸朝小牛前進，兩人與小牛均清楚可見。
- S03 style-lock PASS, cast PASS。固定媽媽正在招呼，透明茶壺內可辨舒展茶葉和淡黃綠茶湯。
- S04 style-lock PASS, cast PASS。固定女孩在陶藝教室展示杯口略不規則的陶瓷茶杯。
- S05 style-lock PASS, cast PASS。固定小月的月牙髮夾、長捲髮、紫色上衣及青綠裙清楚。女孩與小月分別說話和聆聽，兩杯底間的線筆直可辨。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，無可讀文字或數字。

## 音訊與回放

OpenAI 單字輸入生成「杯」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。S01 重錄版本的獨立轉錄符合完整定稿。單字卡重錄後辨識為「杯」，聲學輪廓符合 ㄅㄟ 一聲。
五句及四段 Stage 4 音訊完成 AI 逐字對時。S01 採共用工具重新對時，繼承未變動的其餘八段 AI 對時結果。S01「空」的音高近水平高調，符合 ㄎㄨㄥ。依波形修正 S03 停頓後的起點及 G02 前綴末字結束。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 22bac316 至 L553／R068。L554、L555 納入正式課程且 L555 後的 R069／R070 複習課上線後，再整合 L556。
