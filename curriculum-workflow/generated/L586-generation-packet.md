# L586「靜」生成資料包

Package status: asset-complete-package

新字 節 ㄐㄧㄝˊ。基準 02deb11b（L585／R072）。普通課無前置及暫定字。里程碑 R073、R074 為 Release 依賴。R073、R074 已於 179cf8b9 合入。

覆蓋 節×3、省×2、免×2、費×2、浪×1、靜×1。

## 核准句子

### L586-S01

- text：少開冷氣，可以節省電費。
- spokenText：少開冷氣可以節省電費
- focusChar：節
- displayLines：["少開冷氣，","可以節省","電費。"]
- Han：10
- 注音覆寫：{"7":"ㄕㄥˇ"}
- imageNotes：主角媽媽用遙控器關掉冷氣，打開窗戶，窗簾隨著自然風吹動。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角媽媽用遙控器關掉冷氣，打開窗戶，窗簾隨著自然風吹動。
- WebP：/assets/lessons/L586/images/L586-S01.webp
- M4A：/assets/lessons/L586/audio/L586-S01.m4a（4558 ms）

### L586-S02

- text：小月跟著音樂的節拍跳舞。
- spokenText：小月跟著音樂的節拍跳舞
- focusChar：節
- displayLines：["小月跟著","音樂的節拍","跳舞。"]
- Han：11
- 注音覆寫：{"5":"ㄩㄝˋ"}
- imageNotes：固定小月依 xiaoyue.webp，在舞蹈教室跟著老師播放的音樂輕快踏步跳舞。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。固定小月依 xiaoyue.webp，在舞蹈教室跟著老師播放的音樂輕快踏步跳舞。
- WebP：/assets/lessons/L586/images/L586-S02.webp
- M4A：/assets/lessons/L586/audio/L586-S02.m4a（5919 ms）

### L586-S03

- text：這節課，大家都在安靜地看書。
- spokenText：這節課大家都在安靜地看書
- focusChar：節
- displayLines：["這節課，","大家都在","安靜地看書。"]
- Han：12
- imageNotes：小學教室裡全班同學坐在各自座位上，安靜閱讀自己喜歡的書。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。全圖無可讀文字或數字。小學教室裡全班同學坐在各自座位上，安靜閱讀自己喜歡的書。
- WebP：/assets/lessons/L586/images/L586-S03.webp
- M4A：/assets/lessons/L586/audio/L586-S03.m4a（5316 ms）

### L586-S04

- text：先買好票，免排隊，又省時間。
- spokenText：先買好票免排隊又省時間
- focusChar：免
- displayLines：["先買好票，","免排隊，","又省時間。"]
- Han：11
- 注音覆寫：{"8":"ㄕㄥˇ"}
- imageNotes：遊樂園入口，主角一家四口持預購門票直接入場，旁邊售票窗口仍大排長龍，兩條動線分明。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。遊樂園入口，主角一家四口持預購門票直接入場，旁邊售票窗口仍大排長龍，兩條動線分明。
- WebP：/assets/lessons/L586/images/L586-S04.webp
- M4A：/assets/lessons/L586/audio/L586-S04.m4a（4977 ms）

### L586-S05

- text：把紙翻過來用，免得浪費。
- spokenText：把紙翻過來用免得浪費
- focusChar：浪
- displayLines：["把紙","翻過來用，","免得浪費。"]
- Han：10
- imageNotes：主角女孩正準備拿新紙畫畫，主角爸爸提醒她翻用已畫過一面的紙，畫面清楚呈現翻起的紙背仍空白。
- imagePrompt：L058 兒童繪本畫風，細緻彩鉛水彩、清楚的暖光細節、方形構圖。依固定角色各自的參考，L058 僅為畫風。全圖無可讀文字或數字。主角女孩正準備拿新紙畫畫，主角爸爸提醒她翻用已畫過一面的紙，畫面清楚呈現翻起的紙背仍空白。
- WebP：/assets/lessons/L586/images/L586-S05.webp
- M4A：/assets/lessons/L586/audio/L586-S05.m4a（3521 ms）

## Stage 4

- G01 find-character，S03 節@1。
- G02 teach-character，S01 節@6。前綴「少開冷氣可以」與後綴「省電費」各自完整錄音。
- G03 missing-character，S02 節@7，選項「冰／節／門」，正解節。
- G04 partial-order，S04 免@4，缺字索引 [4,5,6]。選項「隊／免／排」，正序「免／排／隊」。
- G05 choose-pronunciation，S05 浪@8。正解「把紙翻過來用，免得浪費。」兩個錯句完整錄音「把書翻過來用，免得浪費。」「把紙翻過來看，免得浪費。」

## 驗收

- 基準 L585／R072，正式字與本課「節」共 590 字。五句、涵蓋、漢字數、顯示分行、五題 Stage 4 用字及索引已核。
- 逐張比對最終 WebP、L058 全套、細化範例及適用角色參考。S01 style-lock PASS, cast PASS，媽媽關冷氣、窗簾飄動。S02 style-lock PASS, cast PASS，小月的月形髮夾、長捲髮和服裝與獨立參考一致。S03 style-lock PASS, cast PASS，教室各自閱讀。S04 style-lock PASS, cast PASS，主角一家四口持票入場，旁側購票隊伍清楚。S05 style-lock PASS, cast PASS，爸爸與女孩及紙背空白清楚。全圖無可讀文字或數字。
- 十段 M4A 完成轉檔和解碼。S03 重錄後為「這節課」，S05 以核准標點重錄，停頓在「用」後。核對單字節ㄐㄧㄝˊ、S01、S04及 G02 後綴的省ㄕㄥˇ、S02 音樂的樂ㄩㄝˋ。G05 三段獨立全句錄音平均音量差 1.5 dB。
- 五句與四段遊戲錄音均以最終 M4A 轉錄、逐字對齊並按停頓及音節修正。G05 正解沿用 S05。
- Browser QA：手機寬度的本機 Chrome 檢查頁完成五張 WebP 解碼、十段播放至結束及五句逐字高亮。完整遊戲與實體麥克風錄音重播尚未驗證。
- 5 張 1024×1024 WebP，均低於 250 KiB，10 段 M4A。課包資產 1,467,014 bytes。
