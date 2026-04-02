import Link from "next/link";
import { tailors } from "@/data/tailors";
import { TailorCard } from "@/components/tailor-card";

function HeroSection() {
  return (
    <section className="bg-primary py-20 text-on-primary md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          競技ダンスの燕尾服、
          <br />
          ここで比較。
        </h1>
        <p className="mt-6 max-w-xl text-lg text-on-primary/70">
          価格・素材・納期を一覧比較。
          <br />
          あなたに合った一着が見つかる。
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/compare"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-accent px-8 py-4 text-base font-medium text-on-accent transition-opacity duration-200 hover:opacity-90"
          >
            テーラーを比較する
          </Link>
          <Link
            href="/guide/how-to-choose"
            className="inline-flex cursor-pointer items-center justify-center rounded-md border border-on-primary/30 px-8 py-4 text-base font-medium text-on-primary transition-colors duration-200 hover:border-on-primary/60"
          >
            初めての方はこちら
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      title: "価格がわからない",
      description: "「お問い合わせ」ばかりで、相場すら掴めない",
      icon: (
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      ),
    },
    {
      title: "比較できない",
      description: "テーラーごとに情報がバラバラで、横断的に比べられない",
      icon: (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </>
      ),
    },
    {
      title: "何から始めれば",
      description: "初めての燕尾服、どこに行って何を聞けばいいかわからない",
      icon: (
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
      ),
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
          「どこで買えばいいの？」
        </h2>
        <p className="mt-3 text-center text-muted-fg">
          競技ダンスの燕尾服選び、こんな悩みありませんか？
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-lg border border-border bg-card p-8 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                  aria-hidden="true"
                >
                  {problem.icon}
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-primary">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm text-muted-fg">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { number: "1", title: "条件を選ぶ", description: "予算・タイプ・エリアで絞り込み" },
    { number: "2", title: "比較する", description: "一覧テーブルで横断比較" },
    { number: "3", title: "問い合わせる", description: "気になるテーラーに直接連絡" },
  ];

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
          3ステップで見つかる
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl font-bold text-on-accent">
                {step.number}
              </div>
              <h3 className="mt-4 text-lg font-bold text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-fg">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedTailorsSection() {
  const featured = tailors.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
          主要テーラー
        </h2>
        <p className="mt-3 text-center text-muted-fg">
          競技ダンス燕尾服の代表的なテーラーをご紹介
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((tailor) => (
            <TailorCard key={tailor.slug} tailor={tailor} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/compare"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-accent px-8 py-4 text-base font-medium text-on-accent transition-opacity duration-200 hover:opacity-90"
          >
            すべてのテーラーを比較する
          </Link>
        </div>
      </div>
    </section>
  );
}

function GuideSection() {
  const guides = [
    {
      href: "/guide/how-to-choose",
      title: "選び方ガイド",
      description: "初めての燕尾服、失敗しない選び方を解説",
    },
    {
      href: "/guide/price",
      title: "価格ガイド",
      description: "燕尾服はいくらかかる？全費用を徹底解説",
    },
    {
      href: "/guide/custom-vs-ready",
      title: "既製品 vs オーダー",
      description: "あなたに合うのはどっち？メリット・デメリット比較",
    },
  ];

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-primary md:text-3xl">
          初めての方へ
        </h2>
        <p className="mt-3 text-center text-muted-fg">
          まず読むべき3つの記事
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group rounded-lg border border-border bg-card p-6 transition-shadow duration-200 hover:shadow-md"
            >
              <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent">
                {guide.title}
              </h3>
              <p className="mt-2 text-sm text-muted-fg">
                {guide.description}
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-accent">
                読む →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturedTailorsSection />
      <GuideSection />
    </>
  );
}
