# L481 生成資料包

## 課程需求

- 課程：L481
- 新字：興（ㄒㄧㄥˋ）
- packageStatus：asset-complete-package
- 正式邊界：origin/main f03e3bc8，L001-L480，484 字，R060
- provisional：無
- Release blockers：無
- allowedChars：正式 484 字加本課興，共 485 個唯一漢字

## 鎖定句子

- L481-S01: 小光對機器人很有興趣。 Spoken: 小光對機器人很有興趣. Lines: 小光對機器人 / 很有興趣。. Focus: 興. Image notes: 機器人展覽，固定小光戴圓眼鏡，蹲在正在動作的機器人前，專心觀察它如何動。使用小光固定 reference，畫面不出現可讀文字或數字。
- L481-S02: 我和小月聊起了各自的興趣。 Spoken: 我和小月聊起了各自的興趣. Lines: 我和小月 / 聊起了 / 各自的興趣。. Focus: 興. Image notes: 主角女孩與固定小月面對面聊天，女孩的思考泡泡呈現畫畫，小月的呈現跳舞。泡泡各自指向本人，使用小月固定 reference；泡泡只有圖像，不放文字。
- L481-S03: 無聊時，我會找爸爸下棋。 Spoken: 無聊時我會找爸爸下棋. Lines: 無聊時， / 我會找爸爸 / 下棋。. Focus: 聊. Image notes: 家中客廳，主角女孩抱著棋盤走向坐著的固定爸爸，邀他下棋。棋盤上不放可讀文字或數字。
- L481-S04: 因為大雨的緣故，無法開賽。 Spoken: 因為大雨的緣故無法開賽. Lines: 因為大雨的 / 緣故， / 無法開賽。. Focus: 無. Image notes: 戶外棒球場下著大雨，跑道與場地積水，球員穿好球衣在遮雨棚下望向空場等待，尚未開賽。沒有比賽動作，不畫雷擊、受傷或可讀比分。
- L481-S05: 小狗看到我，高興得直跳。 Spoken: 小狗看到我高興得直跳. Lines: 小狗看到我， / 高興得直跳。. Focus: 興. Image notes: 主角女孩背書包放學回到一樓家門口，小狗看到她，興奮地朝她跳起來迎接她。女孩站穩並開心張開手，不畫狗撲倒孩子。

## Stage 4

- G01 find-character: S05 興[6]
- G02 teach-character: S01 興[8], prefix 小光對機器人很有, suffix 趣; both independently generated.
- G03 missing-character: S02 興[10], options 心 / 興 / 星.
- G04 partial-order: S04 indexes [7,8,9,10] 無法開賽; card order 開2 / 無0 / 賽3 / 法1.
- G05 choose-pronunciation: S03 聊[1]; correct uses S03 audio; wrong options are complete independently generated sentences.

## Coverage

興3、趣2、聊2、無2、緣1、故1，全部 PASS。五句與 Stage 4 選項 allowed-character audit PASS；displayLines join PASS，每行最多六個可見字元。

## Asset QA

- L481-S01: style-lock PASS; cast PASS. Fixed Xiaoguang with exact round glasses and uniform studies a friendly waving exhibition robot; no arrows, text or symbols. xiaoguang.webp identity anchor; final accepted version omits backpack and preserves the fixed child identity.
- L481-S02: style-lock PASS; cast PASS. Protagonist and fixed Xiaoyue chat face to face; separate wordless bubbles correctly show protagonist painting and Xiaoyue dancing. xiaoyue.webp plus current protagonist family anchors; hair, clips, colors and identities remain distinct.
- L481-S03: style-lock PASS; cast PASS. Protagonist carries a coherent board with black and white pieces toward seated father, who welcomes the invitation. Current protagonist and father family anchors; each person has exactly two natural arms and hands.
- L481-S04: style-lock PASS; cast PASS. Five generic youth players wait under a dugout while heavy rain and puddles cover the empty baseball field; no game action or readable uniform text. Generic players remain distinct from the recurring cast; anatomy and equipment inspected.
- L481-S05: style-lock PASS; cast PASS. Protagonist safely welcomes the family dog in a coherent four-paw mid-jump at the ground-floor home entrance. Current protagonist anchor; girl has two arms/hands and dog has exactly four natural legs/paws.

Five final square 1024px WebP and ten final mono AAC M4A exist under public/assets/lessons/L481/. Rejected S01 arrow candidate and S05 motion-line candidate were not committed. Final G02 suffix 趣 was independently regenerated and AI-listened as qù ㄑㄩˋ. Five sentence timings plus four Stage 4 timing records match exact Han counts. Final listening hashes and results are in L481-listening-evidence.json; structural evidence is in L481-qa-evidence.json and L481-alignment-evidence.json.

## Package intake

PASS on pushed origin/codex/l481-complete-package: 5 images, 10 audio files, all five canonical Stage 4 types, and no blocking package-status defects.
