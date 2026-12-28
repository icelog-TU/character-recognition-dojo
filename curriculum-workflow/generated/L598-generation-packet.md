# L598「靜」生成資料包

Package status: dependency-blocked-asset-complete

新字 必 ㄅㄧˋ。基準 76d48668（L593／R074）。前置 L594 至 L597，暫定字救、護、保、需。Release 待 L597 合入。

覆蓋 必×3、需×2、保×2、護×2、救×1、萬×1。

## 核准句子

### L598-S01

- text：水是生活必需品。
- spokenText：水是生活必需品
- focusChar：必
- displayLines：["水是生活","必需品。"]
- Han：7
- imageNotes：主角女孩在家喝水，思考泡泡呈現洗澡、洗菜、煮飯等生活用水情境。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩在家喝水，思考泡泡呈現洗澡、洗菜、煮飯等生活用水情境。
- WebP：/assets/lessons/L598/images/L598-S01.webp
- M4A：/assets/lessons/L598/audio/L598-S01.m4a（3348 ms）

### L598-S02

- text：飯還在保溫，不必再加熱了。
- spokenText：飯還在保溫不必再加熱了
- focusChar：必
- displayLines：["飯還在保溫，","不必再","加熱了。"]
- Han：11
- imageNotes：主角媽媽打開仍在保溫的電鍋，白飯冒熱氣，主角爸爸準備盛飯。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角媽媽打開仍在保溫的電鍋，白飯冒熱氣，主角爸爸準備盛飯。
- WebP：/assets/lessons/L598/images/L598-S02.webp
- M4A：/assets/lessons/L598/audio/L598-S02.m4a（5105 ms）

### L598-S03

- text：有必要買一萬塊的球鞋嗎？
- spokenText：有必要買一萬塊的球鞋嗎
- focusChar：必
- displayLines：["有必要買","一萬塊的","球鞋嗎？"]
- Han：11
- imageNotes：主角哥哥在運動用品店拿著高級球鞋，主角爸爸看到價格露出難以置信的表情。價牌無可讀數字。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角哥哥在運動用品店拿著高級球鞋，主角爸爸看到價格露出難以置信的表情。價牌無可讀數字。
- WebP：/assets/lessons/L598/images/L598-S03.webp
- M4A：/assets/lessons/L598/audio/L598-S03.m4a（5466 ms）

### L598-S04

- text：這片海需要大家一起保護。
- spokenText：這片海需要大家一起保護
- focusChar：保
- displayLines：["這片海","需要大家","一起保護。"]
- Han：11
- imageNotes：主角女孩和同學參加淨灘，拿夾子和垃圾袋清理海灘。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩和同學參加淨灘，拿夾子和垃圾袋清理海灘。
- WebP：/assets/lessons/L598/images/L598-S04.webp
- M4A：/assets/lessons/L598/audio/L598-S04.m4a（4300 ms）

### L598-S05

- text：護理師教我們怎麼急救。
- spokenText：護理師教我們怎麼急救
- focusChar：護
- displayLines：["護理師教我們","怎麼急救。"]
- Han：10
- imageNotes：護理師在學校用急救假人示範心肺復甦術，同學圍觀學習。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。護理師在學校用急救假人示範心肺復甦術，同學圍觀學習。
- WebP：/assets/lessons/L598/images/L598-S05.webp
- M4A：/assets/lessons/L598/audio/L598-S05.m4a（3797 ms）

## Stage 4

- G01 find-character，S03 必@1。
- G02 teach-character，S01 必@4。前綴「水是生活」與後綴「需品」各自完整錄音。
- G03 missing-character，S02 必@6，選項「心／必／意」，正解必。
- G04 partial-order，S04 保@9，缺字索引 [7,8,9,10]。選項「保／一／護／起」，正序「一／起／保／護」。
- G05 choose-pronunciation，S05 護@0。正解「護理師教我們怎麼急救。」兩個錯句完整錄音「護理師教我們怎麼游泳。」「護理師教我們怎麼洗手。」

## 驗收

- 基準 L593／R074，正式字、暫定字救護保需與本課「必」共 602 字。五句、涵蓋、漢字數、顯示分行、五題 Stage 4 用字及索引已核。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS，固定女孩喝水並想像生活用水。S02 style-lock PASS, cast PASS，爸爸與媽媽、電鍋和熱飯。S03 style-lock PASS, cast PASS，哥哥拿球鞋，爸爸看價牌驚訝。S04 style-lock PASS, cast PASS，主角女孩和同學淨灘。S05 style-lock PASS, cast PASS，學校護理師示範急救假人胸外按壓。全圖無可讀文字或數字。
- 十段 M4A 完成轉檔及解碼，G05 三項平均音量差 0.9 dB。單字必與後綴需品重錄後依轉錄與基頻交叉核對，必為四聲，需為一聲，品為三聲。G05 錯項各自完整錄製。
- 五句、G02 前綴及 G05 錯項完成 AI 對齊，逐字時間依停頓及實際音節校正。G02 後綴短音的轉錄模型有同音字差異，第二模型確認需品，依音節與聲音邊界校正至 0–650、700–1330 ms。正解沿用 S05。
- Browser QA：手機寬度本機 Chrome 檢查頁完成五張 WebP 解碼、十段播放至結束及五句逐字高亮。完整遊戲與實體麥克風錄音重播尚未驗證。
- 5 張 1024×1024 WebP，均低於 250 KiB，10 段 M4A。課包資產 1,545,856 bytes。
