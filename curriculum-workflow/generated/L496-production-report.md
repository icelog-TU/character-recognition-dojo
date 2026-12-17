# L496「較」Production E

Package status: dependency-blocked-asset-complete

正式邊界 L495「顆」，R060；已學 499 字。加入新字較後為 500 字，coverage 和 Stage 4 索引均通過。Release 依賴 R061／R062。

- L496-S01 style-lock PASS，cast PASS。主角和戴圓眼鏡的小光在夜空下指認一亮一暗的星星。
- L496-S02 style-lock PASS，cast PASS。固定媽媽展示同款紅綠外套，女孩明確指向紅色。
- L496-S03 style-lock PASS，cast PASS。固定爸爸提起裝滿水果的重袋，女孩提另一小袋。
- L496-S04 style-lock PASS，cast PASS。固定爸爸在便利商店操作多功能影印機，出紙口送出紙張。
- L496-S05 style-lock PASS，cast PASS。固定女孩撐開網袋，固定你角色抱恰好兩顆籃球。

五張 WebP、十段完整生成的 AAC 音訊，共 1238468 bytes。五句以及四段 Stage 4 補充音訊都有 timings。G05 正確項沿用 S05。技術聽辨查核較的第四聲、S03 重的第四聲，以及 S05 與 G05 裝得下的輕聲得。

Browser QA: 本機課程確認五圖載入、S05 首字隨播放高亮、G02 畫面及 G05 三個選項可觸發。實機手機錄音與重播尚未驗證。十段最終 AAC 均完整解碼及技術聽辨。

Startup、單課範圍驗證、媒體格式、實際解碼與差異檢查依交包紀錄。全課 verify 留待 Release 整合。
S02「我」與 S05「兩」的字界使用第二次 AI 對齊並參照發聲區段修正；所有逐字區段皆非零、無重疊。G05 選項平均音量差 0.4 dB。

針對審查版 60fdec7f3fd7f69d87a84c2c76f1a17509079aa5 回報「我」聽成高平聲，S03 重新生成整句，並重做 8 字逐字時間。舊版「我」發聲段約 195→181→205 Hz，新版 約 193 Hz 降至 146 Hz，末段維持低位，呈現第三聲的低降，接著「來、拿」各自上揚。成品經技術聽辨與逐字對齊，人工複聽尚未進行。G03 沿用同一段 S03 句音資產。
