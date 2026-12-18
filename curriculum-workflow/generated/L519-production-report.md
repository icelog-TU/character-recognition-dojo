# L519「遊」Production E

Package status: dependency-blocked-asset-complete

正式邊界 L515「乘」，R064。加上票、除、旅和遊，允用 523 字，coverage 與 Stage 4 索引均通過。Release 依賴 L516、L517、L518。

- L519-S01 style-lock PASS，cast PASS。固定一家四口整理行李，爸爸舉起富士山與櫻花照片。
- L519-S02 style-lock PASS，cast PASS。教師與同齡學生身份分明，只有主角手放在桌上，泡泡中是遊樂設施。
- L519-S03 style-lock PASS，cast PASS。主角女孩與固定媽媽站在安全月台，女孩問工作人員，小火車在旁。
- L519-S04 style-lock PASS，cast PASS。旅店入口可見行李與門簾，主角女孩在門口望向花車和表演隊，家人陪同。
- L519-S05 style-lock PASS，cast PASS。女孩一手舉票、一手展開園區地圖，地圖有三種設施圖示。

五張 WebP、十段完整生成的 AAC 音訊，共 1511254 bytes。五句以及四段 Stage 4 補充音訊都有 timings。G05 正確項沿用 S05。技術聽辨核對遊的第二聲、樂園的樂讀第四聲、遊行的行讀第二聲，以及 G05 的門票／車票、地圖／畫紙。G05 三個選項平均音量差 0.2 dB。依音訊波形校正 S02「全」的 1 ms 對齊及部分句尾字的時間。

Browser QA: 本機確認五張圖載入，第二句由首字高亮推進到「樂」。手機寬度預覽已操作 G05 的三個朗讀按鈕。手機實機錄音及每句完整高亮同步尚未驗證。

Startup、單課範圍驗證、媒體格式、實際解碼與差異檢查依交包紀錄。全課 verify 留待 Release 整合。
