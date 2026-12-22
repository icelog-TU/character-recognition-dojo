# L568「溫」生成資料包

Package status: asset-complete-package

基準 cbd12ba5（L566／R070）。暫學字退由 L567 引入。新字溫，ㄨㄣ。

## 教師核准的定稿

### L568-S01

- text：氣溫變化大，多帶件外套。
- spokenText：氣溫變化大多帶件外套
- displayLines：氣溫變化大， / 多帶件外套。
- focusChar：溫
- imageNotes：主角一家準備上山遊玩，出門前媽媽拿外套提醒主角女孩放進背包。
- 圖檔：/assets/lessons/L568/images/L568-S01.webp
- 音檔：/assets/lessons/L568/audio/L568-S01.m4a

### L568-S02

- text：好消息！小月退燒了！
- spokenText：好消息小月退燒了
- displayLines：好消息！ / 小月退燒了！
- focusChar：退
- imageNotes：小月與她自己的媽媽在小月家。小月已退燒，開心坐在床上。媽媽拿體溫計露出放心笑容，外貌與主角媽媽明顯不同。小月依 xiaoyue.webp。
- 圖檔：/assets/lessons/L568/images/L568-S02.webp
- 音檔：/assets/lessons/L568/audio/L568-S02.m4a

### L568-S03

- text：溫習完功課，我才去玩。
- spokenText：溫習完功課我才去玩
- displayLines：溫習完功課， / 我才去玩。
- focusChar：溫
- imageNotes：主角女孩在書桌前剛溫習完，準備收起課本。窗外是等待她一起玩的小月，依 xiaoyue.webp。
- 圖檔：/assets/lessons/L568/images/L568-S03.webp
- 音檔：/assets/lessons/L568/audio/L568-S03.m4a

### L568-S04

- text：太陽下山後，熱氣才慢慢消退。
- spokenText：太陽下山後熱氣才慢慢消退
- displayLines：太陽下山後， / 熱氣才慢慢 / 消退。
- focusChar：退
- imageNotes：夏日傍晚，太陽剛落下。公園逐漸涼爽，居民散步乘涼。
- 圖檔：/assets/lessons/L568/images/L568-S04.webp
- 音檔：/assets/lessons/L568/audio/L568-S04.m4a

### L568-S05

- text：慢跑完，我喝溫水，不喝冰水。
- spokenText：慢跑完我喝溫水不喝冰水
- displayLines：慢跑完， / 我喝溫水， / 不喝冰水。
- focusChar：溫
- imageNotes：主角女孩慢跑完，拿起裝有溫水的杯子，旁邊另一杯清楚可見冰塊。
- 圖檔：/assets/lessons/L568/images/L568-S05.webp
- 音檔：/assets/lessons/L568/audio/L568-S05.m4a

## 讀音與覆蓋

- S04 的兩個「慢」分別對時，G04 使用第二個「慢」的索引 9。
- 溫 3、退 2、慢 3、消 2、化 1、冰 1。慢跨兩句。五句 Han 數依序為 10、8、9、12、11。

## Stage 4 核准資料

- L568-G01 find-character L568-S03 溫@0
- L568-G02 teach-character L568-S01 溫@1
- L568-G03 missing-character L568-S05 溫@5
- L568-G04 partial-order L568-S04 退@11
- L568-G05 choose-pronunciation L568-S02 退@5
- G02 前綴「氣」，後綴「變化大多帶件外套」，在「大」後保留停頓。
- G03 缺字位置 [5]，選項門／溫／紙，正解為溫。
- G04 缺字位置 [9,10,11]，選項消／退／慢，正序慢／消／退，選項位置 [2,0,1]。
- G05 正解原句，完整錯句為「好消息！小光退燒了！」與「好消息！小月上學了！」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。主角一家準備出門，媽媽提醒女孩將外套放進背包。
- S02 style-lock PASS, cast PASS。固定小月與她自己的媽媽在小月家，短髮眼鏡的媽媽手持體溫計。
- S03 style-lock PASS, cast PASS。主角女孩在屋內收課本，固定小月在窗外等候。
- S04 style-lock PASS, cast PASS。一般居民在夏日傍晚的公園散步乘涼。
- S05 style-lock PASS, cast PASS。主角女孩拿溫水杯，旁邊的另一杯才有冰塊。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，無可讀文字或數字。S04 首版有居民外觀接近固定角色，重製後複驗通過。

## 音訊與回放

OpenAI 單字輸入生成「溫」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。G02 單字前綴重錄，轉錄及降調支持「氣」ㄑㄧˋ。後綴以含逗號的完整短語獨立重錄，在「大」後保留停頓。
五句及四段 Stage 4 音訊完成 AI 逐字對時。S04 的兩個「慢」各有獨立且不重疊的時間區間，G04 缺字為第二個「慢」。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 cbd12ba5 至 L566／R070。L567 已於 9ab258d3 納入 main，L568 准用字已按正式字表重核。

## 教師複核修正

S01 依老師回饋再次整句重錄，雙模型轉錄均辨識為「氣溫」，並核對「溫」一聲的平穩音高。於「大」後、「多」前保留實測 666 ms 的逗點停頓，已重新逐字對時並通過手機尺寸 Chrome 播放。
