/* ============================================================
   VSAP受注ページ 利用チーム一覧（BRICKサポーター限定）
   最終更新日時: 2026-12-22 15:30 JST
   ------------------------------------------------------------
   ★ここに載っているチームだけが、専用リンクで受注ページを使えます。
     専用リンク: https://brick-volleyball.github.io/vsap/?team=【キー】
     （キーは半角英小文字・数字・ハイフンのみ。例: brick, abc-vbc）

   【チームを追加するとき】
     1. Firebase の subscriptions/{メール} が status: "active" か確認
     2. 下の VSAP_TEAMS に1ブロック追加（brick をコピーして書き換え）
     3. このファイルをアップロード → 専用リンクをチームへ送る

   【サポーターを解約したチーム】
     ブロックを削除するか、active: false にする。
     → その専用リンクは「現在ご利用いただけません」表示になり、注文できなくなる。

   項目:
     name        … 画面に出すチーム名
     area        … 活動地域（フッターに表示。空でも可）
     email       … 注文メールの送り先
     instagram   … インスタID（@なし。DMの送り先）
     url         … 「← ◯◯へ戻る」ボタンの行き先（空ならインスタへ）
     supporter   … サポーター登録したメール（管理用メモ。画面には出ない）
     active      … true で公開 / false で停止
   ============================================================ */
var VSAP_TEAMS = {
  "brick": {
    name: "BRICK",
    area: "滋賀県長浜市",
    email: "brick.volley@gmail.com",
    instagram: "brick_volley",
    url: "https://brick-volleyball.github.io/",
    supporter: "（運営チーム）",
    active: true
  }


  // ↓ 追加例。使うときは各行の先頭の「// 」を消す（「,」から始まる行も含めて全部）
  // ,"sample-vbc": {
  //   name: "サンプルVBC",
  //   area: "滋賀県彦根市",
  //   email: "sample@example.com",
  //   instagram: "sample_vbc",
  //   url: "",
  //   supporter: "sample@example.com",
  //   active: true
  // }
};
