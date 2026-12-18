# L508「樓」Production E

Package status: dependency-blocked-asset-complete

正式邊界 L505「吵」，R062；已學 509 字。加入暫列鬧、鐘及新字樓後為 512 字，coverage 和 Stage 4 索引均通過。Release 依賴 L506、L507。

- L508-S01 style-lock PASS，cast PASS。固定爸爸和主角走在橋上，朝鐘樓指去，鐘面只用指針和刻度。
- L508-S02 style-lock PASS，cast PASS。上下兩戶清楚分開，樓上兩個孩子打鬧，樓下主角被吵醒。
- L508-S03 style-lock PASS，cast PASS。固定媽媽拿著取出的電池，鬧鐘電池槽與卸下的背蓋都看得見。
- L508-S04 style-lock PASS，cast PASS。主角在交談的乘客之間側耳聽公車喇叭。
- L508-S05 style-lock PASS，cast PASS。同一家店的一樓是書架，二樓以鉛筆、橡皮擦與筆盒區分。

五張 WebP、十段完整生成的 AAC 音訊，共 1406678 bytes。五句以及四段 Stage 4 補充音訊都有 timings。G05 正確項沿用 S04。技術聽辨查核樓的第二聲、G02 的第二個樓與前段完整尾音二，以及 G05 三個句尾。

Browser QA: 本機已確認 S04 播放首字高亮、G02 畫面、G05 三個播放按鈕可觸發。十段成品已完整解碼及技術聽辨。手機實機錄音、重播及全句高亮同步尚未驗證。

Startup、單課範圍驗證、媒體格式、實際解碼與差異檢查依交包紀錄。全課 verify 留待 Release 整合。
S02、S04、S05 字界依二次 AI 對齊及發聲區段校正。G05 三選項平均音量差 1.8 dB。S01、S04、S05 採修正版配圖，初稿未提交。
