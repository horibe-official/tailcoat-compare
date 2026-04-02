import type { Metadata } from "next";
import { tailors } from "@/data/tailors";
import { TailorCard } from "@/components/tailor-card";

export const metadata: Metadata = {
  title: "テーラー一覧 | 競技ダンス燕尾服",
  description:
    "競技ダンス用燕尾服の主要テーラーを一覧で紹介。ハセベ、テーラーまなべ、タカダンスなど。",
};

export default function TailorsPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-primary md:text-4xl">
            テーラー一覧
          </h1>
          <p className="mt-2 text-muted-fg">
            競技ダンス用燕尾服の主要テーラーをご紹介します
          </p>
        </div>
      </section>
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tailors.map((tailor) => (
              <TailorCard key={tailor.slug} tailor={tailor} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
