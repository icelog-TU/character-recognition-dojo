# L592「靜」生成資料包

Package status: dependency-blocked-asset-complete

新字 防 ㄈㄤˊ。基準 722346eb（L589／R074）。前置 L590、L591，暫定字備、設。Release 待 L591 合入。

覆蓋 防×3、設×2、備×2、準×2、標×1、目×1。

## 核准句子

### L592-S01

- text：消防車上有哪些設備？
- spokenText：消防車上有哪些設備
- focusChar：防
- displayLines：["消防車上","有哪些設備？"]
- Han：9
- imageNotes：消防員拉開消防車側面器材櫃，向主角女孩和同學介紹水管、頭盔等設備。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細防、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。消防員拉開消防車側面器材櫃，向主角女孩和同學介紹水管、頭盔等設備。
- WebP：/assets/lessons/L592/images/L592-S01.webp
- M4A：/assets/lessons/L592/audio/L592-S01.m4a（3358 ms）

### L592-S02

- text：這件外套又輕又防風。
- spokenText：這件外套又輕又防風
- focusChar：防
- displayLines：["這件外套","又輕又防風。"]
- Han：9
- imageNotes：主角女孩穿輕薄防風外套站在山坡，草和髮絲被風吹向一側，她自在看風景。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細防、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩穿輕薄防風外套站在山坡，草和髮絲被風吹向一側，她自在看風景。
- WebP：/assets/lessons/L592/images/L592-S02.webp
- M4A：/assets/lessons/L592/audio/L592-S02.m4a（5860 ms）

### L592-S03

- text：媽媽準備了防水袋裝手機。
- spokenText：媽媽準備了防水袋裝手機
- focusChar：防
- displayLines：["媽媽準備了","防水袋","裝手機。"]
- Han：11
- imageNotes：去海邊前，主角媽媽把手機放進透明防水袋，桌上有泳衣、泳鏡。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細防、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。去海邊前，主角媽媽把手機放進透明防水袋，桌上有泳衣、泳鏡。
- WebP：/assets/lessons/L592/images/L592-S03.webp
- M4A：/assets/lessons/L592/audio/L592-S03.m4a（5036 ms）

### L592-S04

- text：我的目標是成為設計師。
- spokenText：我的目標是成為設計師
- focusChar：標
- displayLines：["我的目標是","成為設計師。"]
- Han：10
- imageNotes：主角女孩在書桌前畫服裝設計圖，想像泡泡裡是長大後的她在服裝工作室設計衣服。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細防、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩在書桌前畫服裝設計圖，想像泡泡裡是長大後的她在服裝工作室設計衣服。
- WebP：/assets/lessons/L592/images/L592-S04.webp
- M4A：/assets/lessons/L592/audio/L592-S04.m4a（5697 ms）

### L592-S05

- text：鬧鐘的時間怎麼不準了？
- spokenText：鬧鐘的時間怎麼不準了
- focusChar：準
- displayLines：["鬧鐘的時間","怎麼不準了？"]
- Han：10
- imageNotes：主角女孩在臥室拿著床頭鬧鐘對照牆上時鐘，指針時間明顯不同，微皺眉。思考泡泡畫鬧鐘背面打開的電池槽與一顆新電池，表示她猜是不是該換電池，尚未動手。鐘面用刻度。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細防、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩在臥室拿著床頭鬧鐘對照牆上時鐘，指針時間明顯不同，微皺眉。思考泡泡畫鬧鐘背面打開的電池槽與一顆新電池，表示她猜是不是該換電池，尚未動手。鐘面用刻度。
- WebP：/assets/lessons/L592/images/L592-S05.webp
- M4A：/assets/lessons/L592/audio/L592-S05.m4a（3311 ms）

## Stage 4

- G01 find-character，S01 防@1。
- G02 teach-character，S02 防@7。前綴「這件外套又輕又」與後綴「風」各自完整錄音。
- G03 missing-character，S03 防@5，缺字索引 [5]，選項「放／防／房」，正解防。
- G04 partial-order，S04 標@3，缺字索引 [2,3,4,5]。選項「成／目／是／標」，正序「目／標／是／成」。
- G05 choose-pronunciation，S05 準@8。正解「鬧鐘的時間怎麼不準了？」兩個錯句完整錄音「鬧鐘的時間怎麼不對了？」「鬧鐘的時間怎麼又準了？」

## 驗收

- 基準 L589／R074，正式字、暫定字備設與本課「防」共 596 字。五句、涵蓋、漢字數、顯示分行、五題 Stage 4 用字及索引已核。
- 逐張與 L058 全套、細化範例及適用角色參考比對。S01 style-lock PASS, cast PASS，消防員與主角女孩看器材櫃。S02 style-lock PASS, cast PASS，女孩的頭髮和草隨風飄動。S03 style-lock PASS, cast PASS，媽媽放手機進透明防水袋，泳衣與泳鏡可見。S04 style-lock PASS, cast PASS，女孩畫服裝與想像長大後的設計師。S05 style-lock PASS, cast PASS，鬧鐘三點、牆鐘九點，電池槽和新電池均在思考泡泡內。全圖無可讀文字或數字。
- 五句、單字防、G02 前後片段及 G05 兩個錯句共十段獨立錄製，均完成轉檔與解碼。G05 三項平均音量差 0.2 dB。單字「風」重錄後以第二個轉錄模型確認。 依老師指定主詞重錄 S03「媽媽準備了防水袋裝手機」，完整句音及逐字時間已更新。
- 五句、G02 前綴及兩個 G05 錯句以專案 AI 對齊，依音節和停頓修正。單字後綴風以獨立 AI 轉錄核對，加上實測聲音邊界 0–490 ms。G05 正解沿用 S05。
- Browser QA：手機寬度本機 Chrome 檢查頁完成五張 WebP 解碼、十段播放至結束及五句逐字高亮。完整遊戲與實體麥克風錄音重播尚未驗證。 S03 修訂版重新播放至結束，11 字高亮完整。G03 缺字位置與正解已核對。
- 5 張 1024×1024 WebP，均低於 250 KiB，10 段 M4A。課包資產 1,572,381 bytes。
