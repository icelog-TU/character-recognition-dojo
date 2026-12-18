# L513「趕」Production E

Package status: dependency-blocked-asset-complete

正式邊界 L510「響」，R064；已學 514 字。加入暫列按、鈴及新字趕後為 517 字，coverage 和 Stage 4 索引均通過。Release 依賴 L511、L512。

- L513-S01 style-lock PASS，cast PASS。固定媽媽提醒，主角手指碰到車內紅色下車鈴，窗外有站牌輪廓。
- L513-S02 style-lock PASS，cast PASS。主角按門旁按鈕，神情疑惑，按鈕沒有響鈴提示。
- L513-S03 style-lock PASS，cast PASS。固定爸爸由上方書房跑下樓，一樓桌上的家用座機正在響。
- L513-S04 style-lock PASS，cast PASS。主角停在關起的電梯門前，雙手沒有擋門。
- L513-S05 style-lock PASS，cast 不適用（無固定人類角色）。小狗跑入菜園，幾隻鳥向外飛離。

五張 WebP、十段完整生成的 AAC 音訊，共 1310307 bytes。五句以及四段 Stage 4 補充音訊都有 timings。G05 正確項沿用 S03。技術聽辨查核趕的第三聲、G02 兩段字音及 G05 的家長與樓層方向。

Browser QA: 本機課程確認 S05 播放首字高亮、G02 畫面與 G05 三個選項均可觸發。十段音訊經完整解碼與技術聽辨。手機實機錄音、重播與全句高亮同步尚未驗證。

Startup、單課範圍驗證、媒體格式、實際解碼與差異檢查依交包紀錄。全課 verify 留待 Release 整合。
S05「鳥」依發聲區段校正逐字時間。G05 三段音訊平均音量差 0.8 dB。S03 與 S05 初稿多出家人，修正後只呈現主要動作，初稿未提交。

老師回報 S02「我按了三次」音調不穩，S03「響」聽成二聲。整句重錄 S02 與 S03，並重新製作 G05 媽媽下樓的錯項。原有爸爸上樓錯項經核對「響」為第三聲，沿用原音和逐字時間。成品核對全文、節奏、響的第三聲與逐字時間。人工複聽尚未進行。
