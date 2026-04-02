import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  tailors,
  getTailorBySlug,
  formatPrice,
  ORDER_TYPE_LABELS,
} from "@/data/tailors";

export function generateStaticParams() {
  return tailors.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tailor = getTailorBySlug(slug);
  if (!tailor) return {};
  return {
    title: `${tailor.name} | 競技ダンス燕尾服`,
    description: `${tailor.name}の燕尾服情報。価格帯${formatPrice(tailor.priceMin)}〜、${tailor.area}。${tailor.features.slice(0, 2).join("、")}。`,
  };
}

export default async function TailorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tailor = getTailorBySlug(slug);
  if (!tailor) notFound();

  const overviewItems = [
    {
      label: "価格帯",
      value: `${formatPrice(tailor.priceMin)}〜${tailor.priceMax ? formatPrice(tailor.priceMax) : ""}`,
      icon: (
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      ),
    },
    {
      label: "素材",
      value: tailor.materials.join(" / "),
      icon: <path d="M20.38 3.46L16 2 12 5.5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6l6 6 6-6h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />,
    },
    {
      label: "納期",
      value: tailor.deliveryWeeks ? `約${tailor.deliveryWeeks}週間` : "即納可",
      icon: (
        <>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </>
      ),
    },
    {
      label: "タイプ",
      value: tailor.orderTypes.map((t) => ORDER_TYPE_LABELS[t]).join(" / "),
      icon: (
        <>
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
        </>
      ),
    },
  ];

  return (
    <>
      <section className="border-b border-border bg-card py-6">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <Link
            href="/compare"
            className="text-sm text-muted-fg transition-colors hover:text-primary"
          >
            ← 比較ページに戻る
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
        <div className="lg:grid lg:grid-cols-[1fr_360px] lg:gap-12">
          {/* Main Content */}
          <div>
            {/* Hero */}
            <div>
              <p className="text-sm text-muted-fg">{tailor.area}</p>
              <h1 className="mt-1 font-serif text-3xl font-bold text-primary md:text-4xl">
                {tailor.name}
              </h1>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-accent">
                  {"★".repeat(Math.round(tailor.rating))}
                  {"☆".repeat(5 - Math.round(tailor.rating))}
                </span>
                <span className="text-sm text-muted-fg">
                  {tailor.rating.toFixed(1)} ({tailor.reviewCount}件のレビュー)
                </span>
              </div>
            </div>

            {/* Overview Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {overviewItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-2">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-muted-fg"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                    <span className="text-xs text-muted-fg">{item.label}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mt-10">
              <h2 className="text-xl font-bold text-primary">特徴</h2>
              <p className="mt-4 leading-relaxed text-foreground/80">
                {tailor.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {tailor.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews Placeholder */}
            <div className="mt-12">
              <h2 className="text-xl font-bold text-primary">レビュー</h2>
              <div className="mt-4 rounded-lg border border-border bg-muted/30 p-8 text-center">
                <p className="text-muted-fg">
                  レビュー機能は近日公開予定です
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
              <p className="text-center text-2xl font-bold text-accent">
                {formatPrice(tailor.priceMin)}〜
              </p>
              <p className="mt-1 text-center text-xs text-muted-fg">
                {tailor.orderTypes
                  .map((t) => ORDER_TYPE_LABELS[t])
                  .join(" / ")}
              </p>
              <a
                href={tailor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block cursor-pointer rounded-md bg-accent py-3.5 text-center text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
              >
                公式サイトを見る
              </a>
              <Link
                href="/compare"
                className="mt-3 block cursor-pointer rounded-md border border-border py-3.5 text-center text-sm font-medium text-secondary transition-colors hover:border-primary"
              >
                他のテーラーと比較する
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card p-4 shadow-[0_-2px_8px_rgba(0,0,0,0.08)] lg:hidden">
        <a
          href={tailor.website}
          target="_blank"
          rel="noopener noreferrer"
          className="block cursor-pointer rounded-md bg-accent py-3.5 text-center text-sm font-medium text-on-accent"
        >
          公式サイトを見る
        </a>
      </div>
      {/* Spacer for mobile sticky CTA */}
      <div className="h-20 lg:hidden" />
    </>
  );
}
