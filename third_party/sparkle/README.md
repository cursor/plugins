# SPARKLE

Cursor plugin that connects agents to [SPARKLE](https://biz.s-parkle.co.jp) through SPARKLE's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Order custom-printed apparel from SPARKLE Inc., a printing company in Japan. Describe what you need and get up to three matching items with prices and stock, see printing and embroidery options, and get an itemized estimate in yen including shipping. No sign-in is needed for any of this. After verifying an email address, customers can look up past orders and send an order request, which becomes an order only when they approve our quote. The plugin is free and takes no payments. For companies and organizations in Japan; results are in Japanese.

## Install

Open Cursor Settings -> Plugins, search for **SPARKLE**, and click **Install**. Or run:

```
/add-plugin sparkle
```

## MCP

```json
{
  "mcpServers": {
    "sparkle": {
      "type": "http",
      "url": "https://biz.s-parkle.co.jp/mcp"
    }
  }
}
```

SPARKLE supports dynamic client registration (OAuth 2.1), so there is no client ID or API key to configure. Catalog, stock, and estimate tools work publicly, and each person signs in with their own account to view orders or send an order request.

## What agents can do

| Tool | Description |
| --- | --- |
| `suggest_items` | お客様の希望を文章のまま渡すと、合う商品を値段・写真・在庫つきで 3 つまで返します。例「紺のポロシャツ、S5 M20 L20 LL5。乾きやすいもの」。商品の種類・色・サイズごとの枚数・希望（厚手、安い、ゆったり、子ども用など）を読みます。お名前や連絡先は使いません。unitPrice は加工をするときの商品 1 枚の値段です（加工代は含みません）。お伝えの色があって color が null の商品にはその色がなく、quantities が null の商品には無いサイズがあります。枚数だけでサイズが無いときは、suggestedQuantities に、過去のご注文の割合で分けた目安が入ることがあります（何の割合かは suggestedQuantitiesBasis）。着る方の希望ではなく、平均の目安です。 |
| `get_item` | 1 つの商品の、色とサイズごとの値段（税込・税抜）、色ごとの写真、在庫、商品ページ。値段は商品 1 枚の値段で、withPrinting があれば加工をするときの値段です。 |
| `check_stock` | 商品・色・サイズごとの枚数で、今頼めるかを調べます。前の注文の商品（get_order の bodies）もそのまま調べられます。返るのは入れた行の順で、state は enough（そろう）・short（足りない）・none（在庫なし）・unknown（未確認）・color（その色が今はない）・gone（廃番などで今は選べない）。頼めない行には standIns（近い代わりの商品、3 つまで。same と differs が同じ所と違う所、missingSizes は選べないサイズ、unitPrice は無地の 1 枚の値段で、withPrinting があれば加工をするときの値段）が付きます。standIns は候補で、注文の中身は変わりません。在庫は取り置きしません。 |
| `search_items` | 品番か品名が分かっているときに、ボディ（T シャツ・タオルなど）を探します。返るのはメーカー・品番・品名・色・サイズで、値段と在庫は含みません。 |
| `list_processes` | 選べる加工（プリント・刺繍など）と、それぞれの場所。シルクは色数で値段が変わります（byColors）。priced が false の加工は、データを見て見積で値段をお返事します。インクの色は番号か言葉の指定をお預かりし、この道具は色見本を返しません。 |
| `estimate` | 注文の中身から概算を出します（サイトの注文画面と同じ価格表で計算。保存はしません）。prices は standard が標準の値段、own がこのお客様の値段（メールアドレスを確かめた後）。total は送料込みの合計（税込と税抜）。値段か送料に決まっていないものがあれば null で、そのとき pricedSubtotal（値段の出ている行だけの小計、送料別）が一部の金額です。lines・subtotal・shipping（送料の概算、null は別途）は税抜。unpriced は、値段が決まっていないか、仮の条件で計算していて当社が確かめる項目です。readAs は、色・サイズ・品番を商品の表記に読み替えたもの。shippingNote は、送料の計算で読めなかったこと。speed は納期（お届け日）と料金の関係です。normalFrom 以降は通常の料金、rushFrom からは特急（加工・仕上げと、版代・データ代など初めにかかる費用に rushRate%。desiredDate を入れると lines に特急料金が入ります）、それより前は当社の確認が要り、間に合うとは限りません。rushFrom が null なら特急はありません。どれも今日注文が確定した場合の目安で、デザインの確定・ご入金・お手持ちの商品の到着が遅れると、その分遅れます。speed が無いときの shipOn は出荷日の目安、shipConfirm が true なら日程は担当が工場に確かめてご連絡します。商品だけの注文には、納期の目安は付きません。cheaper は、cheaper.quantity 枚にすると加工費の合計が cheaper.saves 円下がることを表します（税抜。商品代は増え、送料込みの合計は cheaper.total）。steps は、今の枚数と次の枚数帯での合計です（税抜、送料込み）。どちらも、計算できるときだけ付きます。continueUrl は、この商品・枚数・加工を入れた状態でサイトの注文画面を開くリンクで、原稿の入稿や位置の確認を画面でできます（都道府県・校正・加工の大きさは入りません。画面で同じ内容に開けない注文には付きません）。 |
| `list_orders` | このお客様のこれまでのご注文と状況。ref は get_order に渡せる注文の番号です。 |
| `get_order` | 前の注文の中身（order）と、それを今の商品と加工に当てはめたもの（form）。form は estimate と send_order_request の order に、order.bodies は check_stock の lines に渡せる形です（お届け先は入りません。check_stock は 1 回 20 行まで）。left は今の商品や加工に当てはまらず、選び直しが要るもので、form で色や場所が空の行も入ります。finishing は前回の仕上げ（たたみ・袋入れなど）で、form には入っていません。mixed が true なら、前回は商品によって加工が違いました。 |
| `send_order_request` | 注文の依頼をスパークルに送ります。送った依頼はこの道具から取り消せないため、お客様が中身と estimate の概算を見て了承したこと（confirm: true）が要ります。依頼は確定ではなく、見積をお送りしてお客様が承認したときに確定します。受付のメールはお客様のアドレスに届きます。同じ中身を同じ日に送り直しても依頼は 1 件のままです。 |

## Docs

- Website: https://biz.s-parkle.co.jp
- MCP server URL: `https://biz.s-parkle.co.jp/mcp`

Logo is the SPARKLE logo from the vendor's plugin submission.

## License

MIT
