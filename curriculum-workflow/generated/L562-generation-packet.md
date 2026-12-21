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
- imageNotes：一般家庭的媽媽替穿衣的寶寶換衣服時，注意到寶寶露出的小範圍腹部上有一個略大的紅點。紅點像一小塊淡紅色胎記，清楚可見。媽媽與寶寶皆非主角家庭。
- 圖檔：/assets/lessons/L562/images/L562-S02.webp
- 音檔：/assets/lessons/L562/audio/L562-S02.m4a

### L562-S03

- text：我和爸爸一塊生火燒水。
- spokenText：我和爸爸一塊生火燒水
- displayLines：我和爸爸一塊 / 生火燒水。
- focusChar：塊
- imageNotes：老師核准版本 A。固定爸爸在露營地照看火堆，旁邊放著水壺。女孩在安全距離蹲下撿小樹枝，一手扶膝，一手拿樹枝。一塊指一起。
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
- imageNotes：魚攤攤販剖開剛處理的魚腹，驚訝發現魚吞下的一顆寶石。寶石清楚位於魚腹的開口內。方形畫面可辨攤販、完整魚身與魚腹裡的寶石，無可讀文字。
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
- S02 style-lock PASS, cast PASS。一般媽媽與穿衣寶寶，腹部紅點略放大為可辨識的淡紅色胎記狀斑點。
- S03 style-lock PASS, cast PASS。維持版本 A 的固定父女及露營場景。女孩一手扶膝，一手撿樹枝，只有兩隻手。
- S04 style-lock PASS, cast PASS。固定女孩叉起一大塊燉肉，肉塊大小與一口吃不下的動作可辨。
- S05 style-lock PASS, cast PASS。魚攤攤販剖魚後，在魚腹開口內發現一顆吞下的寶石。
五張最終 WebP 逐張並排對照 L058 全套風格、精修示例與適用角色參考，無可讀文字或數字。S02、S04 首版含多餘人物，退回重製，僅納入複驗通過的圖。

## 音訊與回放

OpenAI 單字輸入生成「塊」。五句、G02 前後綴和兩個 G05 錯句各自從完整核准文字生成。音訊以課程工具正規化音量並縮短句尾靜音。S03 與 G02 前後綴重錄後經獨立轉錄及聲學複核。S03 的「塊」保留 /ai/ 韻尾，與無兒化的獨立轉錄一致。G02 前綴的「一」保留連讀二聲。
五句及四段 Stage 4 音訊完成 AI 逐字對時。以聲學邊界複核 S01 句尾、S03 連讀、S04 停頓及 G02 短語，保留其餘已驗證的對時。
Browser QA（390×844 Chrome）：五張圖皆成功解碼，十段音訊均播放到結束，模擬麥克風錄音與回放成功。實體裝置的完整課程流程未測試。

## 交付

基準 1597e40c 至 L560／R070。L561 納入正式課程後，再整合 L562。

## 教師複核修正

教師複核修正 S02、S03、S05 圖像；S02 擴大腹部紅點、S03 修正女孩手部、S05 改為魚攤剖魚發現寶石。S02 整句重錄，雙模型轉錄與聲學檢查確認「有個」兩個音節清楚，重新逐字對時；Chrome 390×844 驗證三張修圖與 G05 三段選項音訊。
