# L562「塊」生成資料包

Package status: dependency-blocked-asset-complete

基準 1597e40c（L560／R070）。暫學字石由 L561 引入。新字塊，ㄎㄨㄞˋ。S03 為老師核准的版本 A。

## 教師核准的定稿

### L562-S01

- text：這塊石頭好像一隻鳥！
- spokenText：這塊石頭好像一隻鳥
- displayLines：這塊石頭 / 好像一隻鳥！
- focusChar：塊
- imageNotes：主角女孩在海邊發現一塊天然形成、輪廓像小鳥的石頭，興奮指給爸爸看。石頭的材質清晰可辨。
- 圖檔：/assets/lessons/L562/images/L562-S01.webp
- 音檔：/assets/lessons/L562/audio/L562-S01.m4a

### L562-S02

- text：寶寶的肚子上有個小紅點。
- spokenText：寶寶的肚子上有個小紅點
- displayLines：寶寶的肚子上 / 有個小紅點。
- focusChar：寶
- imageNotes：一般家庭的媽媽替寶寶換衣服時，發現寶寶圓滾滾的肚子上有一個小紅點，露出關心的表情。寶寶穿衣，只露出小範圍腹部。
- 圖檔：/assets/lessons/L562/images/L562-S02.webp
- 音檔：/assets/lessons/L562/audio/L562-S02.m4a

### L562-S03

- text：我和爸爸一塊生火燒水。
- spokenText：我和爸爸一塊生火燒水
- displayLines：我和爸爸一塊 / 生火燒水。
- focusChar：塊
- imageNotes：老師核准版本 A。固定爸爸和女孩在戶外露營，爸爸負責生火，女孩在安全距離幫忙準備小樹枝，旁邊放著準備燒水的水壺。一塊指一起。
- 圖檔：/assets/lessons/L562/images/L562-S03.webp
- 音檔：/assets/lessons/L562/audio/L562-S03.m4a

### L562-S04

- text：肉塊太大了，一口吃不下。
- spokenText：肉塊太大了一口吃不下
- displayLines：肉塊太大了， / 一口吃不下。
- focusChar：塊
- imageNotes：主角女孩用叉子叉起一大塊燉肉，張嘴比劃，發現一口吃不下。
- 圖檔：/assets/lessons/L562/images/L562-S04.webp
- 音檔：/assets/lessons/L562/audio/L562-S04.m4a

### L562-S05

- text：魚肚子裡怎麼會有一顆寶石？
- spokenText：魚肚子裡怎麼會有一顆寶石
- displayLines：魚肚子裡 / 怎麼會有 / 一顆寶石？
- focusChar：石
- imageNotes：童話想像場景。神奇透明小魚肚子裡有一顆閃閃發亮的寶石，主角女孩隔著水族箱驚奇地看著牠。
- 圖檔：/assets/lessons/L562/images/L562-S05.webp
- 音檔：/assets/lessons/L562/audio/L562-S05.m4a

## 讀音與覆蓋

- S03 的「一塊」指「一起」，連讀「一」讀 ㄧˊ。
- 塊 3、石 2、寶 3、肚 2、肉 1、燒 1。寶跨兩句，S02 重複兩次。五句 Han 數依序為 9、11、10、10、12。

## Stage 4 核准資料

- L562-G01 find-character L562-S04 塊@1
- L562-G02 teach-character L562-S03 塊@5
- L562-G03 missing-character L562-S01 塊@1
- L562-G04 partial-order L562-S05 石@11
- L562-G05 choose-pronunciation L562-S02 寶@0
- G02 前綴「我和爸爸一」，後綴「生火燒水」。
- G03 缺字位置 [1]，選項花／塊／門，正解為塊。
- G04 缺字位置 [8,9,10,11]，選項石／顆／寶／一，正序一／顆／寶／石，選項位置 [3,1,2,0]。
- G05 正解原句，完整錯句為「寶寶的手心上有個小紅點。」與「寶寶的肚子上有個小黑點。」。

## 逐張圖像驗收

- S01 style-lock PASS, cast PASS。女孩在海邊指給固定爸爸看，石頭的天然鳥形輪廓與岩石質地可辨。
- S02 style-lock PASS, cast PASS。一般媽媽與穿衣寶寶，腹部一小處的紅點清楚。人物與主角一家區分。
- S03 style-lock PASS, cast PASS。採版本 A，固定父女在露營地分工，女孩準備小樹枝並與火保持距離，水壺清楚。
- S04 style-lock PASS, cast PASS。固定女孩叉起一大塊燉肉，肉塊大小與一口吃不下的動作可辨。
- S05 style-lock PASS, cast PASS。固定女孩隔著水族箱看透明魚，單顆寶石明確位於魚的腹部。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，無可讀文字或數字。S02、S04 首版含多餘人物，退回重製，僅納入複驗通過的圖。

## 音訊與回放

OpenAI 單字輸入生成「塊」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。S03 與 G02 前後綴重錄後經獨立轉錄及聲學複核。S03 的「塊」保留 /ai/ 韻尾，與無兒化的獨立轉錄一致。G02 前綴的「一」保留連讀二聲。
五句及四段 Stage 4 音訊完成 AI 逐字對時。以聲學邊界複核 S01 句尾、S03 連讀、S04 停頓及 G02 短語，保留其餘已驗證的對時。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 1597e40c 至 L560／R070。L561 納入正式課程後，再整合 L562。
