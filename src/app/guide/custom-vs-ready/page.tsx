import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "既製品 vs オーダーメイド | どちらを選ぶべき？",
  description:
    "競技ダンス用燕尾服の既製品とオーダーメイド、それぞれのメリット・デメリットを徹底比較。あなたに合った選び方がわかります。",
};

export default function CustomVsReadyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">
        既製品 vs オーダーメイド
      </h1>
      <p className="mt-4 text-muted-fg">
        あなたに合うのはどっち？メリット・デメリットを徹底比較します。
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">比較一覧</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 text-left font-medium text-muted-fg">
                  項目
                </th>
                <th className="py-3 px-4 text-left font-medium">既製品</th>
                <th className="py-3 pl-4 text-left font-medium">
                  フルオーダー
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="py-3 pr-4 text-muted-fg">価格</td>
                <td className="py-3 px-4">12〜17.6万円</td>
                <td className="py-3 pl-4">21〜35万円</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">納期</td>
                <td className="py-3 px-4">即納〜1週間</td>
                <td className="py-3 pl-4">4〜8週間</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">フィット感</td>
                <td className="py-3 px-4">標準サイズ</td>
                <td className="py-3 pl-4">完全フィット</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">カスタマイズ</td>
                <td className="py-3 px-4">不可〜微調整</td>
                <td className="py-3 pl-4">自由</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">おすすめ</td>
                <td className="py-3 px-4">初心者、急ぎ</td>
                <td className="py-3 pl-4">中級者以上</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">
          こんな人には既製品がおすすめ
        </h2>
        <ul className="mt-4 space-y-2 text-sm">
          {[
            "競技を始めたばかりで、まずは試してみたい",
            "大会が近く、すぐに必要",
            "予算を抑えたい",
            "体型が標準的で、サイズが合いやすい",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 text-accent">-</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-primary">
          こんな人にはフルオーダーがおすすめ
        </h2>
        <ul className="mt-4 space-y-2 text-sm">
          {[
            "踊りのスタイルが固まってきた中級者以上",
            "体型が標準から外れる（長身、細身、がっしり等）",
            "見た目の完成度を追求したい",
            "長期的に競技を続ける予定がある",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 text-accent">-</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="my-10 rounded-lg border border-accent/20 bg-accent/5 p-6">
        <p className="font-serif text-lg font-bold text-primary">
          テーラーを比較して選ぶ
        </p>
        <p className="mt-2 text-sm text-muted-fg">
          既製品対応・フルオーダー対応のテーラーを一覧で比較できます。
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
