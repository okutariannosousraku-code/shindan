# 診断システム デプロイ手順書
# オーナー向け作業マニュアル

作成日: 2026-05-24
所要時間: 約15分

---

## 必要なもの

- GitHubアカウント（無料）
- LINEのOA ID（LINE公式アカウント開設後に取得）

---

## STEP 1: GitHubアカウント作成（持っていない場合）

1. https://github.com にアクセス
2. 「Sign up」→ メールアドレス・パスワード・ユーザー名を設定
3. 無料プランで問題なし

---

## STEP 2: リポジトリ作成

1. GitHubにログインし「New repository」をクリック
2. Repository name: `shindan`（半角英字）
3. Public を選択（GitHub Pagesは無料プランでPublicのみ）
4. 「Create repository」をクリック

---

## STEP 3: ファイルをアップロード

1. 作成したリポジトリページで「uploading an existing file」をクリック
2. 以下の5ファイルを全部ドラッグ＆ドロップ：
   ```
   index.html
   result.html
   style.css
   rokusei.js
   results.js
   ```
3. 「Commit changes」をクリック

---

## STEP 4: GitHub Pages を有効化

1. リポジトリの「Settings」をクリック
2. 左メニュー「Pages」をクリック
3. Source: 「Deploy from a branch」を選択
4. Branch: `main` / `/ (root)` を選択
5. 「Save」をクリック
6. 数分後に以下のURLでアクセスできる：

```
https://[GitHubユーザー名].github.io/shindan/
```

---

## STEP 5: LINE OA URLを設定（必須）

`result.html` の以下の行を編集する：

```javascript
// 変更前
const LINE_OA_URL = 'https://line.me/R/ti/p/@XXXXXXXX';

// 変更後（実際のOA IDに差し替え）
const LINE_OA_URL = 'https://line.me/R/ti/p/@あなたのOAID';
```

LINE OA IDの確認方法：
1. LINE Official Account Manager にログイン
2. 「アカウント設定」→「基本情報」
3. 「LINE ID」の値（@から始まる文字列）をコピー

---

## STEP 6: 動作確認チェックリスト

- [ ] 診断フォームが開く（index.html）
- [ ] 生年月日を入力すると星人が自動表示される
- [ ] MBTIタイプを選択できる
- [ ] 「診断結果を見る」でローディングが出てresult.htmlに遷移する
- [ ] 結果ページでモザイクが表示される
- [ ] LINEボタンが正しいOAのURLに飛ぶ
- [ ] スマホで表示が崩れない

---

## STEP 7: TikTokプロフィールに設置

1. TikTokアカウントのプロフィール編集を開く
2. 「ウェブサイト」に診断URLを入力：
   ```
   https://[ユーザー名].github.io/shindan/
   ```
3. ビオに一言追加：「↓ 無料診断」など

---

## 六星占術の計算精度確認

**必ず自分で確認すること：**

1. 自分の生年月日を入れて、正しい星人が出るか確認
2. 知っている人の生年月日でもテスト
3. ズレがあれば `rokusei.js` の `BASE_YEAR` を調整

検証基準：
- 2003/09/11 → 火星人(-) が出ればOK

---

## トラブルシューティング

**Q: ページが表示されない**
→ GitHub Pages の有効化後、反映まで最大5分かかります

**Q: 星人の計算が合わない**
→ `rokusei.js` の BASE_YEAR を 1904±1 で調整してテスト

**Q: LINEボタンが飛ばない**
→ `result.html` の LINE_OA_URL を確認

---

## 費用

| 項目 | 費用 |
|------|------|
| GitHub Pages | 無料 |
| LINE OA | 無料（月1000通まで） |
| ドメイン | 無料（github.io使用） |

**合計: 0円**
