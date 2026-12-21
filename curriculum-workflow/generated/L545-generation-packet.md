# L545「農」生成資料包

Package status: dependency-blocked-asset-complete

基準 f93e2299（L540／R068）。暫學字黃、田、片、豆分別由 L541–L544 引入。新字農，ㄋㄨㄥˊ。

## 教師核准的定稿

### L545-S01

- text：大風吹倒了田裡的農作物。
- spokenText：大風吹倒了田裡的農作物
- displayLines：大風吹倒了 / 田裡的 / 農作物。
- focusChar：農
- imageNotes：一大片原本直立的玉米植株被強風吹得朝同一方向倒伏，成人農民站在田邊查看損害。
- 圖檔：/assets/lessons/L545/images/L545-S01.webp
- 音檔：/assets/lessons/L545/audio/L545-S01.m4a

### L545-S02

- text：農場裡的乾草堆得像小山。
- spokenText：農場裡的乾草堆得像小山
- displayLines：農場裡的乾草 / 堆得像小山。
- focusChar：農
- imageNotes：農場木屋旁金黃色乾草堆成一座小山，比主角女孩高出好幾倍。女孩站在旁邊仰頭驚訝看著，旁邊有幾捆已綁好的乾草。
- 圖檔：/assets/lessons/L545/images/L545-S02.webp
- 音檔：/assets/lessons/L545/audio/L545-S02.m4a

### L545-S03

- text：這片田不種瓜了，改種綠豆。
- spokenText：這片田不種瓜了改種綠豆
- displayLines：這片田 / 不種瓜了， / 改種綠豆。
- focusChar：田
- imageNotes：主角女孩和爸爸在綠豆田旁，爸爸指著綠豆植株解說，回憶泡泡呈現同一片田以前種滿西瓜，清楚分隔現在與過去。
- 圖檔：/assets/lessons/L545/images/L545-S03.webp
- 音檔：/assets/lessons/L545/audio/L545-S03.m4a

### L545-S04

- text：紅豆和花生都是農作物。
- spokenText：紅豆和花生都是農作物
- displayLines：紅豆和花生 / 都是農作物。
- focusChar：農
- imageNotes：田邊成人農民展示紅豆和花生：一邊是剝開豆莢的紅豆，另一邊是剛從泥土裡拔出、根部掛著帶殼花生的植株。
- 圖檔：/assets/lessons/L545/images/L545-S04.webp
- 音檔：/assets/lessons/L545/audio/L545-S04.m4a

### L545-S05

- text：可以多加幾片小黃瓜嗎？
- spokenText：可以多加幾片小黃瓜嗎
- displayLines：可以多加幾片 / 小黃瓜嗎？
- focusChar：片
- imageNotes：早餐店主角女孩點三明治，指著裝滿小黃瓜薄片的食材盒請店員多加幾片。以單指指向食材盒。
- 圖檔：/assets/lessons/L545/images/L545-S05.webp
- 音檔：/assets/lessons/L545/audio/L545-S05.m4a

## 讀音與覆蓋

- S01「倒」讀 ㄉㄠˇ。S02「乾」讀 ㄍㄢ，「堆」是動詞。S03 兩個「種」讀 ㄓㄨㄥˋ。
- 農 3、豆 2、片 2、田 2、黃 1、瓜 2。五句 Han 數依序為 11、11、11、10、10。

## Stage 4 核准資料

- L545-G01 find-character L545-S02 農@0
- L545-G02 teach-character L545-S01 農@8
- L545-G03 missing-character L545-S04 農@7
- L545-G04 partial-order L545-S03 田@2
- L545-G05 choose-pronunciation L545-S05 片@5
- G02 前綴「大風吹倒了田裡的」，後綴「作物」。
- G03 缺字位置 [7]，選項門／農／手，正解為農。
- G04 缺字位置 [7,8,9,10]，選項種／豆／改／綠，正序改／種／綠／豆，選項位置 [2,0,3,1]。
- G05 正解原句，兩個完整錯句為「可以多加兩片小黃瓜嗎？」與「可以少加幾片小黃瓜嗎？」。

## 照圖驗收

- S01 style-lock PASS, cast PASS。暖色鉛筆水彩與自然光一致。成人農民在田邊查看向同一方向倒伏的大片玉米。
- S02 style-lock PASS, cast PASS。主角女孩的髮型、粉色髮夾、衣著與幼兒比例一致；女孩仰望遠高於自己的乾草堆，木屋旁可見綁好的乾草捆。
- S03 style-lock PASS, cast PASS。固定主角女孩與藍衣爸爸並肩，指向正在生長的綠豆；西瓜只出現在分隔清楚的回憶泡泡。
- S04 style-lock PASS, cast PASS。田邊農民與 S01 一致；剝開的豆莢露出紅豆，帶殼花生仍掛著植株的根。
- S05 style-lock PASS, cast PASS。主角女孩以單指指向小黃瓜薄片的食材盒，三明治另放在旁，店員有獨立角色造型。
- S02、S04、S05 首版退回重製。

## 音訊與回放

使用 OpenAI TTS，以獨立單字輸入錄製「農」，以獨立輸入錄製 G02 前後綴與整句 G05 錯句。十檔通過 repo 音訊正規化，並以偵測到的語音結束位置縮短句尾靜音。
五句與四段 Stage 4 音訊均完成 AI 轉錄與對時，符合核准文本。G05 第二錯句的「少」起點依前方實測停頓校正。
Browser QA（390×844 Chrome 媒體測試）：五圖皆成功解碼，十段音訊都播放到結束，模擬麥克風錄音與回放成功。未在實體裝置操作完整課程流程。

## 交付

基準 f93e2299 至 L540／R068；L541、L542、L543、L544 須依序納入正式課程後再整合 L545。
