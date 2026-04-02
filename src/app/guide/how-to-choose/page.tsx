import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "競技ダンスの燕尾服、失���しない選び方",
  description:
    "競技ダンス用燕尾服の選び方を徹底解説。一般の燕尾服との違い、予算の決め方、既製品とオーダーメイドの比較、試着のポイントまで。",
};

function TableOfContents() {
  const sections = [
    { id: "difference", title: "一般の燕尾服との違い" },
    { id: "budget", title: "予算の決め方" },
    { id: "ready-vs-order", title: "既製品 vs オーダーメイド" },
    { id: "fitting", title: "試着時のチェックポイント" },
    { id: "first-choice", title: "初めての1着、お���すめの選び方" },
  ];

  return (
    <nav className="rounded-lg border border-border bg-card p-6">
      <p className="text-sm font-medium text-primary">目次</p>
      <ol className="mt-3 space-y-2">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="text-sm text-muted-fg transition-colors hover:text-accent"
            >
              {i + 1}. {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function InlineCTA() {
  return (
    <div className="my-10 rounded-lg border border-accent/20 bg-accent/5 p-6 md:p-8">
      <p className="font-serif text-lg font-bold text-primary">
        ここまで読んだ方へ
      </p>
      <p className="mt-2 text-sm text-muted-fg">
        テーラー比較表で、あなたの条件に合うテーラーを見つけましょう。
      </p>
      <Link
        href="/compare"
        className="mt-4 inline-flex cursor-pointer items-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
      >
        テーラーを比較する
      </Link>
    </div>
  );
}

export default function HowToChooseGuide() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">
        競技ダンスの燕尾服、
        <br />
        失敗しない選び方
      </h1>
      <p className="mt-4 text-muted-fg">
        初めての燕尾服選びで知っておくべきこ���を、ステップごとに解説します。
      </p>

      <div className="mt-8">
        <TableOfContents />
      </div>

      {/* Section 1 */}
      <section id="difference" className="mt-12">
        <h2 className="text-2xl font-bold text-primary">
          1. 一般の燕尾服との違い
        </h2>
        <p className="mt-4 leading-relaxed">
          競技ダンス用の燕尾服は、結婚式やフォーマルイベントで着る一般的な燕尾服とは全く別物です。
          見た目は似ていても、設計思想が根本から異なります。
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 text-left font-medium text-muted-fg">
                  項目
                </th>
                <th className="py-3 px-4 text-left font-medium">
                  一般の燕尾服
                </th>
                <th className="py-3 pl-4 text-left font-medium">
                  競技ダンス用
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="py-3 pr-4 text-muted-fg">素材</td>
                <td className="py-3 px-4">ウール</td>
                <td className="py-3 pl-4">ポリエステル100%（ストレッチ）</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">縫製</td>
                <td className="py-3 px-4">腕を下ろした状態で美しい</td>
                <td className="py-3 pl-4">腕を上げた状態で最も美しい</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">テール</td>
                <td className="py-3 px-4">自然に垂れる</td>
                <td className="py-3 pl-4">鉛入りで踊りに合わせて舞う</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-muted-fg">シルエット</td>
                <td className="py-3 px-4">伝統的で変わらない</td>
                <td className="py-3 pl-4">トレンドで変化（現在は細身）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed">
          最大の違いは<strong>「腕を上げた状態」</strong>を基準に設計されていること。
          競技ダンスではホールドの姿勢が美しさの基本。この姿勢で最も映える
          シルエットになるよう、肩や背中のラインが計算されています。
        </p>
      </section>

      {/* Section 2 */}
      <section id="budget" className="mt-12">
        <h2 className="text-2xl font-bold text-primary">2. 予算の決め方</h2>
        <p className="mt-4 leading-relaxed">
          競技ダンス用燕尾服の価格帯は、大きく3つに分かれます。
        </p>
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium text-accent">
              既製品: 12万〜17.6万円
            </p>
            <p className="mt-1 text-sm text-muted-fg">
              タカダンスの「レボエアー」等。即納可能でコスパ重視。初心者や、まずは試してみたい方に。
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium text-accent">
              フルオーダー: 21万〜35万円
            </p>
            <p className="mt-1 text-sm text-muted-fg">
              ハセベ、テーラーまなべ等。自分の体型に合わせた完全オーダー。
              長く競技を続ける方に。
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-medium text-accent">中古: 1〜8万円</p>
            <p className="mt-1 text-sm text-muted-fg">
              ヤフオク等で流通。サイズが合えばお得だが、トレンドの変化に注意。
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-fg">
          ※ 燕尾服本体のほか、シャツ・ベスト・パンツ・蝶ネクタイ・シューズ等の
          付属品が必要です。フルセットで揃えると+5〜10万円ほどかかります。
        </p>
      </section>

      {/* Section 3 */}
      <section id="ready-vs-order" className="mt-12">
        <h2 className="text-2xl font-bold text-primary">
          3. 既製品 vs オーダーメイド
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border p-5">
            <h3 className="font-bold text-primary">既製品</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>即納可能。急ぎの場合に対応</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>価格が手頃（12〜17.6万円）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>通販対応で地方からも購入しやすい</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-destructive">-</span>
                <span>サイズ展開に限りがある</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-destructive">-</span>
                <span>細かなフィット感の調整ができない</span>
              </li>
            </ul>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h3 className="font-bold text-primary">フルオーダー</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>体型に完全フィット</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>踊りのスタイルに合わせた調整が可能</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-600">+</span>
                <span>長期的なコスパが高い</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-destructive">-</span>
                <span>納期4〜8週間</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-destructive">-</span>
                <span>価格が高い（21万円〜）</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <InlineCTA />

      {/* Section 4 */}
      <section id="fitting" className="mt-12">
        <h2 className="text-2xl font-bold text-primary">
          4. 試着時のチェックポイント
        </h2>
        <ul className="mt-4 space-y-3">
          {[
            "ホールドの姿勢で肩・背中のラインを確認",
            "腕を上げたときにジャケットが突っ張らないか",
            "テールが踊ったときに自然に動くか",
            "ウエスト周りに余裕があり呼吸しやすいか",
            "パンツの丈とシューズの相性",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A16207"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed">
          可能であれば、実際にダンスシューズを履いて試着しましょう。
          テーラーによっては、試着時に簡単なステップを踏ませてくれるところもあります。
        </p>
      </section>

      {/* Section 5 */}
      <section id="first-choice" className="mt-12">
        <h2 className="text-2xl font-bold text-primary">
          5. 初めての1着、おすすめの選び方
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed">
          <p>
            <strong>競技を始めたばかりの方</strong>には、まず既製品かセミオーダーで
            始めることをおすすめします。体の使い方が変わると最適なフィット感も変わるため、
            最初からフルオーダーにする必要はありません。
          </p>
          <p>
            <strong>ランクが上がってきた方</strong>は、フルオーダーを検討するタイミングです。
            自分の踊りのスタイルが固まってきたら、それに合わせた一着を作ることで
            見栄えが大きく変わります。
          </p>
          <p>
            いずれの場合も、
            <strong>教室の先生や先輩に相談する</strong>
            ことをおすすめします。実際に着ている人の意見は、Webの情報以上に参考になります。
          </p>
        </div>
      </section>

      <InlineCTA />

      {/* Related Articles */}
      <section className="mt-12 border-t border-border pt-10">
        <h2 className="text-lg font-bold text-primary">関連記事</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Link
            href="/guide/price"
            className="group rounded-lg border border-border p-5 transition-shadow hover:shadow-md"
          >
            <h3 className="font-serif font-bold text-primary group-hover:text-accent">
              価格ガイド
            </h3>
            <p className="mt-1 text-sm text-muted-fg">
              燕尾服はいくらかかる？全費用を徹底解説
            </p>
          </Link>
          <Link
            href="/guide/custom-vs-ready"
            className="group rounded-lg border border-border p-5 transition-shadow hover:shadow-md"
          >
            <h3 className="font-serif font-bold text-primary group-hover:text-accent">
              既製品 vs オーダー
            </h3>
            <p className="mt-1 text-sm text-muted-fg">
              あなたに合うのはどっち？メリット・デメリット比較
            </p>
          </Link>
        </div>
      </section>
    </article>
  );
}
