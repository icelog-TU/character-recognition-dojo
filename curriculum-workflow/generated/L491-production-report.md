# L491「商」Production E

Package status: dependency-blocked-asset-complete

正式邊界 L487「食」，R060；已學 491 字。加入品、零、糖及新字商後為 495 字，coverage 和 Stage 4 索引均通過。

- L491-S01 style-lock PASS，cast PASS。固定母女與店員在無糖食品店，方糖加紅色斜線圖示清楚。
- L491-S02 style-lock PASS，cast PASS。通用店員整理玩具車、機器人和玩偶，分類清楚。
- L491-S03 style-lock PASS，cast PASS。固定母女在商場出口，女孩翻找背包，泡泡清楚畫出座椅上的零錢包。
- L491-S04 style-lock PASS，cast PASS。固定爸爸獨自在家中餐桌前，一手拿著吐司吃早餐，視線看向電視裡的晨間新聞主播。餐桌旁只有爸爸一人，主播只出現在電視螢幕內。
- L491-S05 style-lock PASS，cast PASS。固定女孩抱滿糖果，櫃上可見零錢包，固定媽媽在旁提醒。

五張 WebP、十段完整生成的 AAC 音訊，共 1320526 bytes。五句以及四段 Stage 4 補充音訊都有 timings。G05 正確項沿用 S05。獨立技術聽辨查核新字商、S02 與 G02 的輕聲得，以及三個 G05 完整句音。

Browser QA: 本機正常課程入口確認五張圖載入，S02 播放後觀察到首字高亮，G02 教字畫面可進入，G05 三個播放按鈕皆逐一觸發。實機手機錄音與重播尚未驗證。十段最終 AAC 均已完整解碼與技術聽辨。

Startup、單課範圍驗證、媒體格式、實際解碼與差異檢查依交包紀錄。全課 verify 留待 Release 整合。

交包前重新 fetch，253581637698efcb007acdda33bb46d0242f220f 正式至 L489，共 493 字。品、零已正式納入，暫列只剩糖，Release 依賴只剩 L490。allowedChars 仍為 495 字。

教師回報 S01「糖」聲調及 S04 全家入鏡。S01 整句重錄，成品確認糖 ㄊㄤˊ 並更新 12 字 timing。S04 改成固定爸爸獨自吃早餐看新聞，style-lock 與 cast PASS。實機手機複驗尚未進行。

教師於 dad818806143056ba62d7cf1641039b92f272949 複聽仍聽成「無躺食品」。S01 再獨立重錄整句，核對整句轉錄、12 字逐字時間及實際音高。舊版「糖」發聲段明顯下滑（約 205 降至 124 Hz），新版由較低處升高（約 110 升至 140 Hz），支持 ㄊㄤˊ。G01 共用 S01。新版人工複聽尚未進行。
