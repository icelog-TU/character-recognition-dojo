# L590「備」生成資料包

Package status: dependency-blocked-asset-complete

基準 179cf8b9（L585／R074）。暫學字為節、目、標、準，分別對應 L586、L587、L588、L589。

## 教師核准的定稿

### L590-S01

- text：我們在準備晚會的節目。
- spokenText：我們在準備晚會的節目
- displayLines：我們在準備 / 晚會的節目。
- focusChar：備
- imageNotes：固定女孩和同學在學校禮堂舞台排練話劇，有人整理道具、有人試穿表演服，台下尚無觀眾。
- 圖檔：/assets/lessons/L590/images/L590-S01.webp
- 音檔：/assets/lessons/L590/audio/L590-S01.m4a

### L590-S02

- text：相機沒電了，還好有備用電池。
- spokenText：相機沒電了還好有備用電池
- displayLines：相機沒電了， / 還好有 / 備用電池。
- focusChar：備
- imageNotes：全家出遊，固定爸爸的相機沒電，從攝影背包取出另一顆備用電池。
- 圖檔：/assets/lessons/L590/images/L590-S02.webp
- 音檔：/assets/lessons/L590/audio/L590-S02.m4a

### L590-S03

- text：自備午餐可以節省不少錢。
- spokenText：自備午餐可以節省不少錢
- displayLines：自備午餐 / 可以節省 / 不少錢。
- focusChar：備
- imageNotes：固定媽媽在家把飯菜裝進便當盒，自己帶去上班，旁邊有上班提袋。
- 圖檔：/assets/lessons/L590/images/L590-S03.webp
- 音檔：/assets/lessons/L590/audio/L590-S03.m4a

### L590-S04

- text：標題用紅色比較醒目。
- spokenText：標題用紅色比較醒目
- displayLines：標題用紅色 / 比較醒目。
- focusChar：標
- imageNotes：固定女孩用紅色彩色筆寫海報上方的大標題「小鳥」，下方是較小的黑字「在樹上唱歌」和小鳥插圖。老師核准僅本圖海報出現文字，全圖無數字。
- 圖檔：/assets/lessons/L590/images/L590-S04.webp
- 音檔：/assets/lessons/L590/audio/L590-S04.m4a

### L590-S05

- text：小月的日文發音很標準。
- spokenText：小月的日文發音很標準
- displayLines：小月的日文 / 發音很標準。
- focusChar：準
- imageNotes：固定小月（xiaoyue.webp）在日文教室朗讀，日文老師面帶笑容豎起大拇指稱讚她的發音，書面不露可讀文字。
- 圖檔：/assets/lessons/L590/images/L590-S05.webp
- 音檔：/assets/lessons/L590/audio/L590-S05.m4a

## 讀音與覆蓋

- 備 ㄅㄟˋ。S02「相機」的相讀 ㄒㄧㄤˋ，S03「節省」的省讀 ㄕㄥˇ。
- 備 3、準 2、標 2、目 2、節 2、省 1。五句 Han 數依序為 10、12、11、9、10。

## Stage 4 核准資料

- L590-G01 find-character L590-S03 備@1
- L590-G02 teach-character L590-S01 備@4
- L590-G03 missing-character L590-S02 備@8
- L590-G04 partial-order L590-S04 標@0
- L590-G05 choose-pronunciation L590-S05 準@9
- G02 前綴「我們在準」，後綴「晚會的節目」。
- G03 缺字位置 [8]，選項冰／備／門，正解備。
- G04 缺字位置 [0,1,2]，選項用／標／題，正序標／題／用，選項位置 [1,2,0]。
- G05 正解原句，完整錯句為「小月的中文發音很標準。」與「小光的日文發音很標準。」。

## 逐張圖像驗收

- S01 畫風與角色 PASS。固定女孩和同學在台上排練，樹木道具、蝴蝶服裝與空座位清楚。
- S02 畫風與角色 PASS。固定爸爸從攝影包取出備用電池，相機螢幕熄滅，家人在後方。
- S03 畫風與角色 PASS。依老師回饋修正媽媽的眼型、視線與臉部角度，並排比對舊圖、L058、精修示例與 L585-S01 固定媽媽。媽媽看著便當盒裝飯菜，桌旁有工作提袋。
- S04 畫風與角色 PASS。固定女孩以紅筆寫海報，逐字核對紅色大字「小鳥」、黑色小字「在樹上唱歌」與小鳥插圖。只有本圖海報獲准出現文字。
- S05 畫風與角色 PASS。小月的長捲髮、月形髮夾、紫外套及綠裙與 xiaoyue.webp 一致，老師微笑豎起大拇指。書頁無可讀文字。

五張 896×896 WebP 逐張並排比對 L058 全套畫風、五張精修示例及適用角色參考。S04 只有海報獲准出現文字。全課無數字。

## 音訊與回放

十段均各自生成，正規化及縮短句尾靜音。備讀 ㄅㄟˋ，S02 相機的相讀 ㄒㄧㄤˋ，S03 節省的省讀 ㄕㄥˇ。以音高與聲譜複核。S03 和 G02 前綴重錄並獨立轉錄。單字及前綴皆約 −18 LUFS，後綴 −17 LUFS。
五句及四段 Stage 4 以 AI 轉錄對時，課內複核簡繁字形和小月同音轉錄「小岳」，依聲譜修正字界與停頓。
Browser QA（390×844 Chrome 媒體檢查）五張圖解碼成功，十段音訊播放到結尾，模擬麥克風錄音及回放成功。未做實體手機課程操作與人工主觀聽驗。

## 交付

基準 179cf8b9 至 L585／R074。主線 1af66ab7 已合入 L586、L587，Release 待 L588、L589。
