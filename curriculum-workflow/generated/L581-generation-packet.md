# L581「靜」生成資料包

Package status: dependency-blocked-asset-complete

新字 靜 ㄐㄧㄥˋ。基準 cb155cc7（L578／R072）。前置 L579、L580，暫定已學字平、安。Release 待 L579、L580 合入。

覆蓋 靜×3、安×2、平×2、價×2、參×1、代×1。

## 核准句子

### L581-S01

- text：老師交代過，參觀時要安靜。
- spokenText：老師交代過參觀時要安靜
- focusChar：靜
- displayLines：["老師交代過，","參觀時","要安靜。"]
- Han：11
- 注音覆寫：{"5":"ㄘㄢ"}
- imageNotes：老師帶全班參觀美術館，主角女孩將食指放在嘴唇前，提醒交談的同學小聲一點。老師和主角媽媽外觀明顯不同。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。老師帶全班參觀美術館，主角女孩將食指放在嘴唇前，提醒交談的同學小聲一點。老師和主角媽媽外觀明顯不同。
- WebP：/assets/lessons/L581/images/L581-S01.webp
- M4A：/assets/lessons/L581/audio/L581-S01.m4a（4660 ms）

### L581-S02

- text：平靜的水面像一面鏡子。
- spokenText：平靜的水面像一面鏡子
- focusChar：靜
- displayLines：["平靜的水面","像一面鏡子。"]
- Han：10
- imageNotes：清晨湖面平滑，遠山、樹木和白雲在水中形成清楚、上下對應的倒影。全圖無人物。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。全圖無可讀文字或數字。清晨湖面平滑，遠山、樹木和白雲在水中形成清楚、上下對應的倒影。全圖無人物。
- WebP：/assets/lessons/L581/images/L581-S02.webp
- M4A：/assets/lessons/L581/audio/L581-S02.m4a（6451 ms）

### L581-S03

- text：先冷靜下來，再告訴我怎麼了。
- spokenText：先冷靜下來再告訴我怎麼了
- focusChar：靜
- displayLines：["先冷靜下來，","再告訴我","怎麼了。"]
- Han：12
- imageNotes：主角女孩哭著激動地想說明事情，主角媽媽蹲下來溫柔地安撫她。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩哭著激動地想說明事情，主角媽媽蹲下來溫柔地安撫她。
- WebP：/assets/lessons/L581/images/L581-S03.webp
- M4A：/assets/lessons/L581/audio/L581-S03.m4a（4977 ms）

### L581-S04

- text：平安夜，玩具店大特價！
- spokenText：平安夜玩具店大特價
- focusChar：平
- displayLines：["平安夜，","玩具店","大特價！"]
- Han：9
- imageNotes：平安夜的玩具店，店門有聖誕樹、彩燈和節慶裝飾，店內焦點為玩具促銷陳列，一般家長帶孩子挑選禮物。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。全圖無可讀文字或數字。平安夜的玩具店，店門有聖誕樹、彩燈和節慶裝飾，店內焦點為玩具促銷陳列，一般家長帶孩子挑選禮物。
- WebP：/assets/lessons/L581/images/L581-S04.webp
- M4A：/assets/lessons/L581/audio/L581-S04.m4a（3753 ms）

### L581-S05

- text：爸爸買相機前會先比價。
- spokenText：爸爸買相機前會先比價
- focusChar：價
- displayLines：["爸爸買相機前","會先比價。"]
- Han：10
- 注音覆寫：{"3":"ㄒㄧㄤˋ"}
- imageNotes：主角爸爸在相機店查看實物相機，同時拿手機比較另一家店的同款相機。手機螢幕以同款商品照辨認，沒有文字或數字。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角爸爸在相機店查看實物相機，同時拿手機比較另一家店的同款相機。手機螢幕以同款商品照辨認，沒有文字或數字。
- WebP：/assets/lessons/L581/images/L581-S05.webp
- M4A：/assets/lessons/L581/audio/L581-S05.m4a（4645 ms）

## Stage 4

- G01 find-character，S01 靜@10。
- G02 teach-character，S03 靜@2。前綴「先冷」與後綴「下來再告訴我怎麼了」各自完整錄音。
- G03 missing-character，S02 靜@1，選項「冰／靜／門」，正解靜。
- G04 partial-order，S04 平@0，缺字索引 [0,1,2]。選項「夜／平／安」，正序「平／安／夜」。
- G05 choose-pronunciation，S05 價@9。正解「爸爸買相機前會先比價。」兩個錯句完整錄音「媽媽買相機前會先比價。」「爸爸買手機前會先比價。」，相機的相讀 ㄒㄧㄤˋ。

## 驗收

- 基準 L578／R072；正式字及暫定字「平、安」與本課「靜」共 585 字。五句、涵蓋、漢字數、顯示分行、五題 Stage 4 用字及索引已核。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS，主角女孩提醒小聲，老師與媽媽造型有區別。S02 style-lock PASS, cast N/A，湖面倒影清楚且無人物。S03 style-lock PASS, cast PASS，固定女孩與媽媽相符。S04 style-lock PASS, cast PASS，一般客人、平安夜玩具店、兩處促銷陳列。S05 style-lock PASS, cast PASS，爸爸與先前角色一致，實物和手機相片可辨為同款相機。全圖無可讀文字或數字。
- 全課十段 M4A 以專案流程產生及轉檔，兩個 G05 錯項各以完整句獨立錄製。核對參觀的參讀 ㄘㄢ，相機的相在正解及第一錯項均讀 ㄒㄧㄤˋ，單字靜讀 ㄐㄧㄥˋ。G02 前綴重新錄製至兩個轉錄模型均辨識「先冷」，並以最終 M4A 對齊。G05 三個選項平均音量最大相差 0.7 dB。
- 以 AI 轉錄逐字對齊五句與四段獨立 Stage 4 錄音，並依語音位置校正停頓、重疊與句尾。G05 正解沿用 S05。
- Browser QA：手機寬度的本機 Chrome 檢查頁已驗證五張 WebP 解碼、十段音檔播放到結束與五句逐字高亮。完整遊戲操作及實體麥克風錄音與重播尚未驗證。
- 5 張 1024×1024 WebP，均低於 250 KiB，10 段 M4A。課包資產 1,520,622 bytes。
