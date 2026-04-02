import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "燕尾服はいくらかかる？全費用ガイド",
  description:
    "競技ダンス用燕尾服の価格帯を徹底解説。既製品・オーダーメイド・中古の相場から、付属品の費用まで。",
};

export default function PriceGuidePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">
        燕尾服はいくらかかる？
        <br />
        全費用ガイド
      </h1>
      <p className="mt-4 text-muted-fg">
        競技ダンス用燕尾���にかかる費用の全体像を解説します。
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">燕尾服本体の価格帯</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 text-left font-medium">カテゴリ</th>
                <th className="py-3 px-4 text-left font-medium">価格帯</th>
                <th className="py-3 pl-4 text-left font-medium">特徴</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="py-3 pr-4 font-medium">既製品</td>
                <td className="py-3 px-4 text-accent">12〜17.6万円</td>
                <td className="py-3 pl-4 text-muted-fg">即納、サイズ限定</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">セミオーダー</td>
                <td className="py-3 px-4 text-accent">18〜25万円</td>
                <td className="py-3 pl-4 text-muted-fg">
                  ベースから調整
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">フルオーダー</td>
                <td className="py-3 px-4 text-accent">21〜35万円</td>
                <td className="py-3 pl-4 text-muted-fg">
                  完全オーダーメイド
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">中古</td>
                <td className="py-3 px-4 text-accent">1〜8万円</td>
                <td className="py-3 pl-4 text-muted-fg">
                  サイズ合えばお得
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">付属品の費用</h2>
        <p className="mt-4 leading-relaxed">
          燕尾服本体のほかに、以下の付属品が必要です。
        </p>
        <div className="mt-4 space-y-3">
          {[
            { item: "競技用シャツ", price: "1〜3万円" },
            { item: "ベスト", price: "1〜2万円" },
            { item: "パンツ", price: "3〜5万円" },
            { item: "蝶ネクタイ", price: "3,000〜1万円" },
            { item: "ダンスシューズ", price: "1.5〜3万円" },
            { item: "カフリンクス等の小物", price: "5,000〜2万円" },
          ].map(({ item, price }) => (
            <div
              key={item}
              className="flex justify-between border-b border-border py-2 text-sm"
            >
              <span>{item}</span>
              <span className="text-accent">{price}</span>
            </div>
          ))}
          <div className="flex justify-between py-2 text-sm font-bold">
            <span>付属品合計（目安）</span>
            <span className="text-accent">約7〜16万円</span>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">
          トータル費用の目安
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium">コスパ重視（既製品 + 最低限の付属品）</p>
            <p className="mt-1 text-2xl font-bold text-accent">約20〜30万円</p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium">標準（フルオーダー + 一式）</p>
            <p className="mt-1 text-2xl font-bold text-accent">約30〜45万円</p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium">最高級（ウールフルオーダー + 一式）</p>
            <p className="mt-1 text-2xl font-bold text-accent">約45〜55万円</p>
          </div>
        </div>
      </section>

      <div className="my-10 rounded-lg border border-accent/20 bg-accent/5 p-6">
        <p className="font-serif text-lg font-bold text-primary">
          予算に合ったテーラーを探す
        </p>
        <p className="mt-2 text-sm text-muted-fg">
          比較表で予算フィルターを使って、条件に合うテーラーを見つけましょう。
        </p>
        <Link
          href="/compare"
          className="mt-4 inline-flex cursor-pointer items-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
        >
          テーラーを比較する
        </Link>
      </div>
    </article>
  );
}
