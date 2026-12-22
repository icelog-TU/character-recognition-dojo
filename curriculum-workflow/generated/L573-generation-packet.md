# L573「觀」生成資料包

Package status: dependency-blocked-asset-complete

基準 06a5bac3（L569／R070）。暫學字量、計、測分別由 L570–L572 引入。新字觀，ㄍㄨㄢ。

## 教師核准的定稿

### L573-S01

- text：小光計畫今晚觀測流星。
- spokenText：小光計畫今晚觀測流星
- displayLines：小光計畫今晚 / 觀測流星。
- focusChar：觀
- imageNotes：固定小光依 xiaoguang.webp，準備觀星用品，思考泡泡裡是夜空中劃過的流星，呈現今晚的計畫。
- 圖檔：/assets/lessons/L573/images/L573-S01.webp
- 音檔：/assets/lessons/L573/audio/L573-S01.m4a

### L573-S02

- text：觀光客在溫室裡拍照。
- spokenText：觀光客在溫室裡拍照
- displayLines：觀光客在 / 溫室裡拍照。
- focusChar：觀
- imageNotes：植物園大型玻璃溫室內，熱帶植物環繞。兩位與主角家人無關的陌生遊客，一位銀髮橘衫遊客舉起相機拍照，另一位灰白短捲髮、深綠背心與紫圍巾的遊客在旁看花。
- 圖檔：/assets/lessons/L573/images/L573-S02.webp
- 音檔：/assets/lessons/L573/audio/L573-S02.m4a

### L573-S03

- text：我們在台下觀看印度舞。
- spokenText：我們在台下觀看印度舞
- displayLines：我們在台下 / 觀看印度舞。
- focusChar：觀
- imageNotes：舞台上舞者穿色彩鮮豔的印度傳統服飾表演印度舞，主角女孩與家人在台下欣賞。
- 圖檔：/assets/lessons/L573/images/L573-S03.webp
- 音檔：/assets/lessons/L573/audio/L573-S03.m4a

### L573-S04

- text：這台機器能測出你的力量。
- spokenText：這台機器能測出你的力量
- displayLines：這台機器 / 能測出 / 你的力量。
- focusChar：測
- imageNotes：遊樂場裡主角哥哥擊打力量測試機軟墊，旁邊指示燈一路亮起。
- 圖檔：/assets/lessons/L573/images/L573-S04.webp
- 音檔：/assets/lessons/L573/audio/L573-S04.m4a

### L573-S05

- text：下了多少雨？看看雨量計。
- spokenText：下了多少雨看看雨量計
- displayLines：下了多少雨？ / 看看雨量計。
- focusChar：量
- imageNotes：雨後主角女孩與固定小月蹲在校園氣象觀測區，查看透明雨量計收集的雨水，刻度只有短線。小月依 xiaoyue.webp。
- 圖檔：/assets/lessons/L573/images/L573-S05.webp
- 音檔：/assets/lessons/L573/audio/L573-S05.m4a

## 讀音與覆蓋

- 「觀」讀 ㄍㄨㄢ。「力量」、雨量計與錯項中的「量」讀 ㄌㄧㄤˋ。S05 的兩個「看」分別對時。
- 觀 3、測 2、計 2、量 2、度 1、溫 1。五句 Han 數依序為 10、9、10、11、10。

## Stage 4 核准資料

- L573-G01 find-character L573-S02 觀@0
- L573-G02 teach-character L573-S01 觀@6
- L573-G03 missing-character L573-S03 觀@5
- L573-G04 partial-order L573-S04 測@5
- L573-G05 choose-pronunciation L573-S05 量@8
- G02 前綴「小光計畫今晚」，後綴「測流星」。
- G03 缺字位置 [5]，選項冰／觀／門，正解為觀。
- G04 缺字位置 [4,5,6,7]，選項你／出／能／測，正序能／測／出／你，選項位置 [2,3,1,0]。
- G05 正解原句，完整錯句為「下了多少雨？看看雨量表。」與「下了多少雨？看看水量計。」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。小光準備觀星用品，夜空流星出現在思考泡泡。
- S02 style-lock PASS, cast PASS。玻璃溫室裡兩位銀髮遊客的服裝、年齡與外貌皆與主角爸媽清楚區別，其中一位正在拍照。
- S03 style-lock PASS, cast PASS。身穿印度傳統服飾的舞者在台上表演，主角一家在台下觀看。
- S04 style-lock PASS, cast PASS。固定哥哥擊打力量測試機的軟墊，旁邊一列指示燈亮起。
- S05 style-lock PASS, cast PASS。固定女孩與小月在校園查看透明雨量計，只有短線刻度。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，無可讀文字或數字。

## 音訊與回放

OpenAI 單字輸入生成「觀」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。「觀」字卡、G02 後綴與 G05 第一錯句重錄後由兩個模型確認文字。聲學抽查核對「觀」一聲，以及「力量」和雨量計選項中的「量」四聲。
五句及四段 Stage 4 音訊完成 AI 逐字對時。S05 兩個「看」各有獨立且不重疊的逐字區間。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 06a5bac3 至 L569／R070。L570 已進 main，准用字重核一致。Release 待 L571、L572、R071/R072。

## 教師複核修正

S01 依老師回饋整句重錄，雙模型轉錄均辨識「今晚」，並核對「晚」有明顯低音區的第三聲。已重新逐字對時。S02 只更換溫室中的兩位遊客。兩項均通過手機尺寸 Chrome 複驗。
