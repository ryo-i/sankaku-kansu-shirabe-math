# 三角関数しらべMath

JS の Math オブジェクトを用いて、三角関数の値や単位円の動きを調べられます。応用ページでは、同じ三角比をゲーム、アニメーション、ジェネラティブアートの動きに使います。

## 作ったもの

※参考：[プレビュー](https://sankaku-kansu-shirabe-math.vercel.app/)

## ページ

- Home `/` : 単位円と角度スライダー、ラジアンから双曲線関数までの計算タブ。`/?tab=radian` のように開くと、対応するタブが選ばれます。
- Examples `/examples` : 応用事例の一覧と、座標の向き。見出しは 応用事例。
- 応用ページ:
  - `/examples/orbit` 1. 時間で回す単位円
  - `/examples/circle` 2. 半径と円周上の配置
  - `/examples/move` 3. 斜めに進む
  - `/examples/look` 4. マウスの方を向く
  - `/examples/wave` 5. 波
  - `/examples/distance` 6. 距離と当たり判定
  - `/examples/sphere` 7. 球面の1点
- About `/about` : 使い方と、各知識を使う応用ページへのリンク。
- 今後の展開例 `/next` : 応用のあとに検討する学習と、サイトの作業。Examples と About から進めます。

各応用ページには、p5.js の短いコード、作品での使用例、Three.js と PixiJS の開閉欄、元の三角比への参照、前へ・次へがあります。参照からは About の節と Home へ戻れます。最後の応用からは今後の展開例へ進めます。

## 動かし方

```
npm install
npm run dev
```

## 進捗（コミット）

- ブログ完成、ブログ記事のリンクを追加 [#5](https://github.com/ryo-i/sankaku-kansu-shirabe-math/issues/5)
- TypeScriptの型を追加 [#4](https://github.com/ryo-i/sankaku-kansu-shirabe-math/issues/4)

## 詳細（ブログ）

※参考：[ 【React & p5.js】「三角関数しらべMath」を作った（三角関数の理解を深めるアプリ）](https://www.i-ryo.com/entry/2021/12/31/160217)

## ドキュメント

- 進め方とチェックリスト: [docs/plan.md](docs/plan.md)
- 目次: [docs/index.md](docs/index.md)
