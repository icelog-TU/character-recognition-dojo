# L579「平」生成資料包

Package status: dependency-blocked-asset-complete

基準 d58bcd7d（L575／R072）。交辦時的暫學字為推、派、代、參、價，依序對應 L574–L578。新字平，ㄆㄧㄥˊ。S04 採老師核准版本 A。

## 教師核准的定稿

### L579-S01

- text：這家平價餐廳常常客滿。
- spokenText：這家平價餐廳常常客滿
- displayLines：這家平價餐廳 / 常常客滿。
- focusChar：平
- imageNotes：樸實的家庭式餐廳，座位全滿，門外有人排隊等候。
- 圖檔：/assets/lessons/L579/images/L579-S01.webp
- 音檔：/assets/lessons/L579/audio/L579-S01.m4a

### L579-S02

- text：這場球賽打成了平手。
- spokenText：這場球賽打成了平手
- displayLines：這場球賽 / 打成了平手。
- focusChar：平
- imageNotes：足球賽結束，兩隊互相握手，記分板顯示同分 2:2。老師核准的圖文例外僅適用於本圖記分板上的比分數字，不加隊名或其他文字。
- 圖檔：/assets/lessons/L579/images/L579-S02.webp
- 音檔：/assets/lessons/L579/audio/L579-S02.m4a

### L579-S03

- text：大家推派小月代表全班參賽。
- spokenText：大家推派小月代表全班參賽
- displayLines：大家推派小月 / 代表全班 / 參賽。
- focusChar：代
- imageNotes：教室裡同學推薦固定小月（xiaoyue.webp）代表全班參加歌唱比賽，小月驚喜，大家鼓掌。
- 圖檔：/assets/lessons/L579/images/L579-S03.webp
- 音檔：/assets/lessons/L579/audio/L579-S03.m4a

### L579-S04

- text：海參特價，媽媽買了兩盒。
- spokenText：海參特價媽媽買了兩盒
- displayLines：海參特價， / 媽媽買了 / 兩盒。
- focusChar：價
- imageNotes：老師核准版本 A。固定媽媽在海鮮市場挑海參，購物籃清楚可數恰好兩盒透明包裝。海參深褐、長條、有突起；促銷不出現文字或數字。
- 圖檔：/assets/lessons/L579/images/L579-S04.webp
- 音檔：/assets/lessons/L579/audio/L579-S04.m4a

### L579-S05

- text：媽媽交代我們把點心平分。
- spokenText：媽媽交代我們把點心平分
- displayLines：媽媽交代我們 / 把點心平分。
- focusChar：平
- imageNotes：主角女孩和哥哥在餐桌前，六塊相同小餅乾已平分到兩個盤子，每盤三塊，固定媽媽在旁看著。
- 圖檔：/assets/lessons/L579/images/L579-S05.webp
- 音檔：/assets/lessons/L579/audio/L579-S05.m4a

## 讀音與覆蓋

- 新字「平」讀 ㄆㄧㄥˊ。S03「參賽」的「參」讀 ㄘㄢ，S04 與兩個錯項中的「海參」讀 ㄕㄣ。
- 平 3、價 2、參 2、代 2、派 1、推 1。五句 Han 數依序為 10、9、12、10、11。

## Stage 4 核准資料

- L579-G01 find-character L579-S02 平@7
- L579-G02 teach-character L579-S01 平@2
- L579-G03 missing-character L579-S05 平@9
- L579-G04 partial-order L579-S03 代@6
- L579-G05 choose-pronunciation L579-S04 價@3
- G02 前綴「這家」，後綴「價餐廳常常客滿」。
- G03 缺字位置 [9]，選項冰／平／門，正解為平。
- G04 缺字位置 [6,7,8,9]，選項班／表／代／全，正序代／表／全／班，選項位置 [2,1,3,0]。
- G05 正解原句，完整錯句為「海參特價，媽媽買了三盒。」與「海參特價，爸爸買了兩盒。」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。家庭式餐廳座位全滿，門外有人排隊。
- S02 style-lock PASS, cast PASS。兩隊賽後互相握手，記分板顯示 2:2。老師核准的圖文例外僅限本圖記分板的比分。
- S03 style-lock PASS, cast PASS。同學為獲推派參賽的固定小月鼓掌。
- S04 style-lock PASS, cast PASS。採版本 A，固定媽媽挑海參，購物籃恰好兩盒透明包裝。
- S05 style-lock PASS, cast PASS。固定女孩、哥哥與媽媽同框，六塊相同餅乾平分成兩盤，各三塊。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，僅 S02 記分板的 2:2 為老師核准的唯一數字例外。其餘畫面無可讀文字或數字。S02、S03、S04 重製後複驗通過。S02 唯一數字為老師核准的記分板 2:2，無其他文字、數字或隊名。

## 音訊與回放

OpenAI 單字輸入生成「平」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。獨立語音複核辨識 S03「參賽」為 ㄘㄢ；G05 第一錯句辨識「海參」為 ㄕㄣ，其餘兩段「海參」的小節母音與之相符。字卡「平」核對上揚的二聲。G02 後綴重錄後，原音轉錄第一音節為同音「駕」，保留塞擦起音並核對四聲。
五句及四段 Stage 4 音訊完成 AI 逐字對時。只補做有同音字形差異的句子及重錄後綴。按實測語音段調整明顯停頓兩端。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 d58bcd7d 至 L575／R072。L574、L575 已進 main，准用字重核一致。Release 待 L576、L577、L578。

## 教師複核修正

依教師複核，G02 後綴「價餐廳常常客滿」以及 G05 錯句「海參特價，爸爸買了兩盒。」各自完整重錄。核對「餐」的起音與清晰韻尾，正式音檔峰值低於 0 dBFS；核對「爸爸」連讀，第二個「爸」較短較輕。兩段均重新逐字對時並通過手機尺寸 Chrome 播放。
