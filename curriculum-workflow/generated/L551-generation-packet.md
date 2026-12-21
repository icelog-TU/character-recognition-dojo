# L551「泡」生成資料包

Package status: dependency-blocked-asset-complete

基準 b322a57a（L546／R068）。暫學字炒、蛋、油、麵分別由 L547–L550 引入。新字泡，ㄆㄠˋ。

## 教師核准的定稿

### L551-S01

- text：我吃泡麵一定要加蛋。
- spokenText：我吃泡麵一定要加蛋
- displayLines：我吃泡麵 / 一定要加蛋。
- focusChar：泡
- imageNotes：主角女孩坐在餐桌前，開心看著一碗熱騰騰的泡麵，麵上有一顆清楚可辨的荷包蛋。
- 圖檔：/assets/lessons/L551/images/L551-S01.webp
- 音檔：/assets/lessons/L551/audio/L551-S01.m4a

### L551-S02

- text：炒米粉時，加一點香油。
- spokenText：炒米粉時加一點香油
- displayLines：炒米粉時， / 加一點香油。
- focusChar：油
- imageNotes：主角媽媽在廚房炒米粉，用小瓶香油往米粉上滴幾滴，細米粉可辨。
- 圖檔：/assets/lessons/L551/images/L551-S02.webp
- 音檔：/assets/lessons/L551/audio/L551-S02.m4a

### L551-S03

- text：麵包裡有蛋和小黃瓜。
- spokenText：麵包裡有蛋和小黃瓜
- displayLines：麵包裡有蛋 / 和小黃瓜。
- focusChar：麵
- imageNotes：食物特寫。切開的麵包裡有看得出蛋黃和蛋白的蛋沙拉及幾片新鮮小黃瓜。餡料斷面朝向觀者，兩樣都清楚可見。
- 圖檔：/assets/lessons/L551/images/L551-S03.webp
- 音檔：/assets/lessons/L551/audio/L551-S03.m4a

### L551-S04

- text：小月吹的泡泡比我的大！
- spokenText：小月吹的泡泡比我的大
- displayLines：小月吹的泡泡 / 比我的大！
- focusChar：泡
- imageNotes：主角女孩與固定小月在公園吹泡泡。小月吹出一個特別大的泡泡，主角女孩吹出的泡泡明顯小得多，兩個泡泡各自緊接對應吹泡環。小月依 public/assets/reference/lesson-cast/xiaoyue.webp。
- 圖檔：/assets/lessons/L551/images/L551-S04.webp
- 音檔：/assets/lessons/L551/audio/L551-S04.m4a

### L551-S05

- text：以前的人點油燈看書。
- spokenText：以前的人點油燈看書
- displayLines：以前的人 / 點油燈看書。
- focusChar：油
- imageNotes：古代書生穿傳統服飾，夜晚坐在木桌前，靠一盞點亮的油燈讀書。油燈的油盤、燈芯與火光清楚可辨，畫面沒有可讀文字或數字。
- 圖檔：/assets/lessons/L551/images/L551-S05.webp
- 音檔：/assets/lessons/L551/audio/L551-S05.m4a

## 讀音與覆蓋

- 泡麵的「泡」和吹泡泡的兩個「泡」均讀 ㄆㄠˋ。
- 泡 3、麵 2、油 2、蛋 2、炒 1、米 1。五句 Han 數依序為 9、9、9、10、9。

## Stage 4 核准資料

- L551-G01 find-character L551-S01 泡@2
- L551-G02 teach-character L551-S04 泡@4
- L551-G03 missing-character L551-S05 油@5
- L551-G04 partial-order L551-S03 麵@0
- L551-G05 choose-pronunciation L551-S02 炒@0
- G02 前綴「小月吹的」，後綴「泡比我的大」。
- G03 缺字位置 [5]，選項手／油／米，正解為油。
- G04 缺字位置 [3,4,5,6]，選項蛋／小／有／和，正序有／蛋／和／小，選項位置 [2,0,3,1]。
- G05 正解原句，完整錯句為「炒米粉時，加一點豆油。」與「炒麵條時，加一點香油。」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。主角女孩的粉色髮夾、深色短髮與服裝一致；暖色餐桌前可看見熱泡麵及一顆荷包蛋。
- S02 style-lock PASS, cast PASS。固定媽媽在廚房持小玻璃瓶，香油滴入可辨識的細米粉。
- S03 style-lock PASS, cast N/A。無人物，麵包切面露出蛋黃、蛋白與數片小黃瓜。
- S04 style-lock PASS, cast PASS。小月的長捲髮、月牙髮夾與紫衫配青綠裙符合固定參考；她的大泡泡與主角女孩的小泡泡分別緊接兩人的吹泡環。
- S05 style-lock PASS, cast PASS。古代書生穿傳統服飾，木桌上的淺油盤、燈芯與火焰清楚，書頁無可讀文字。

## 音訊與回放

OpenAI 單字輸入生成「泡」，五句、G02 前後綴和兩個 G05 錯句以各自的完整文字獨立生成。重錄後的單字卡經兩個模型辨識為「泡」，G02 後綴逐字確認完整保留「泡比我的大」。使用課程音訊流程正規化音量並縮短句尾靜音。
五句及四段 Stage 4 音訊完成 AI 逐字對時。以音高與語音區段檢查獨立字卡與泡麵、泡泡的去聲。S04 的兩個「泡」在可見聲學邊界校正。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 b322a57a 至 L546／R068。L547、L548、L549、L550 依序納入正式課程後再整合 L551。

依 Editor 核准更正 G05 兩個完整錯句，差異索引為 [7]、[1,2]。兩段分開重錄及逐字對時，雙模型轉錄比對符合定稿，390×844 Chrome 播放三個選項皆到結束。
