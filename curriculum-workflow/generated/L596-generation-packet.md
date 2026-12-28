# L596「保」生成資料包

Package status: dependency-blocked-asset-complete

基準 76d48668（L593／R074）。暫學字為救、護，分別對應 L594、L595。

## 教師核准的定稿

### L596-S01

- text：安全帽能保護我們的頭。
- spokenText：安全帽能保護我們的頭
- displayLines：安全帽能保護 / 我們的頭。
- focusChar：保
- imageNotes：主角爸爸幫準備騎腳踏車的主角女孩戴好安全帽，扣上下巴安全扣。
- 圖檔：/assets/lessons/L596/images/L596-S01.webp
- 音檔：/assets/lessons/L596/audio/L596-S01.m4a

### L596-S02

- text：萬一落水，救生衣能保命。
- spokenText：萬一落水救生衣能保命
- displayLines：萬一落水， / 救生衣 / 能保命。
- focusChar：保
- imageNotes：主角一家搭船出遊，船員示範穿救生衣，女孩已穿好，不畫落水。
- 圖檔：/assets/lessons/L596/images/L596-S02.webp
- 音檔：/assets/lessons/L596/audio/L596-S02.m4a

### L596-S03

- text：消防員清點救護設備。
- spokenText：消防員清點救護設備
- displayLines：消防員清點 / 救護設備。
- focusChar：救
- imageNotes：消防員站在打開的救護車後方，逐一清點急救箱、氧氣瓶等救護器材。
- 圖檔：/assets/lessons/L596/images/L596-S03.webp
- 音檔：/assets/lessons/L596/audio/L596-S03.m4a

### L596-S04

- text：保溫杯裡裝的是熱茶。
- spokenText：保溫杯裡裝的是熱茶
- displayLines：保溫杯裡 / 裝的是熱茶。
- focusChar：保
- imageNotes：主角媽媽打開保溫杯，將冒著熱氣的茶倒入杯蓋。
- 圖檔：/assets/lessons/L596/images/L596-S04.webp
- 音檔：/assets/lessons/L596/audio/L596-S04.m4a

### L596-S05

- text：這台車保養一次要一萬塊。
- spokenText：這台車保養一次要一萬塊
- displayLines：這台車 / 保養一次 / 要一萬塊。
- focusChar：保
- imageNotes：汽車保養廠裡，維修人員向主角爸爸說明保養費用，爸爸有點吃驚。
- 圖檔：/assets/lessons/L596/images/L596-S05.webp
- 音檔：/assets/lessons/L596/audio/L596-S05.m4a

## 讀音與覆蓋

- 保讀 ㄅㄠˇ。
- 保 4、護 2、救 2、萬 2、防 1、設 1。五句 Han 數依序為 10、10、9、9、11。

## Stage 4 核准資料

- L596-G01 find-character L596-S01 保@4
- L596-G02 teach-character L596-S05 保@3
- L596-G03 missing-character L596-S02 保@8
- L596-G04 partial-order L596-S03 救@5
- L596-G05 choose-pronunciation L596-S04 保@0
- G02 前綴「這台車」，後綴「養一次要一萬塊」。
- G03 缺字位置 [8]，選項休／保／住，正解保。
- G04 缺字位置 [3,4,5,6]，選項護／清／救／點，正序清／點／救／護，選項位置 [1,3,2,0]。
- G05 正解原句，完整錯句為「保溫杯裡裝的是冰茶。」與「保溫杯裡裝的是牛奶。」。

## 逐張圖像驗收

- S01 畫風與角色 PASS。爸爸幫固定女孩扣好下巴安全扣，旁邊有腳踏車。
- S02 畫風與角色 PASS。船員在甲板示範，固定女孩與家人都穿好救生衣，無人落水。
- S03 畫風與人物 PASS。消防員在救護車後門清點急救箱及氧氣瓶。
- S04 畫風與角色 PASS。固定媽媽將熱茶倒入保溫杯蓋，杯蓋內螺紋與蒸氣可辨。
- S05 畫風與角色 PASS。維修人員向固定爸爸說明保養費用，爸爸微露驚訝。

五張 896×896 WebP 逐張並排比對 L058 全套畫風、五張精修示例及適用角色參考。全課無文字或數字。

## 音訊與回放

十段各自生成，正規化並縮短尾端靜音。獨立轉錄與核准字句一致。單字保讀 ㄅㄠˇ，音高先降後升。G02 前綴 −18.4 LUFS，後綴 −19.4 LUFS。
五句及四段 Stage 4 以 AI 轉錄對時，課內複核簡繁字形，依聲譜校正字界與停頓。前綴尾端縮短，發音時間維持原位。
Browser QA（390×844 Chrome 媒體檢查）五張圖解碼成功，十段音訊播放到結尾，模擬麥克風錄音及回放成功。未做實體手機課程操作與人工主觀聽驗。

## 交付

基準 76d48668 至 L593／R074。L594、L595 尚未合入 main，只阻擋 Release。
