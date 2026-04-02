"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  tailors,
  formatPrice,
  ORDER_TYPE_LABELS,
  type OrderType,
} from "@/data/tailors";

type BudgetFilter = "all" | "under15" | "15to25" | "25to35" | "over35";
type AreaFilter = "all" | "東京" | "関西" | "全国対応（通販）";

export default function ComparePage() {
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [orderType, setOrderType] = useState<OrderType | "all">("all");
  const [area, setArea] = useState<AreaFilter>("all");

  const filtered = useMemo(() => {
    return tailors.filter((t) => {
      if (budget !== "all") {
        const min = t.priceMin;
        if (budget === "under15" && min >= 150000) return false;
        if (budget === "15to25" && (min < 150000 || min >= 250000))
          return false;
        if (budget === "25to35" && (min < 250000 || min >= 350000))
          return false;
        if (budget === "over35" && min < 350000) return false;
      }
      if (orderType !== "all" && !t.orderTypes.includes(orderType))
        return false;
      if (area !== "all" && t.area !== area) return false;
      return true;
    });
  }, [budget, orderType, area]);

  const activeFilters = [budget, orderType, area].filter(
    (f) => f !== "all"
  ).length;

  return (
    <>
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-primary md:text-4xl">
            テーラー比較
          </h1>
          <p className="mt-2 text-muted-fg">
            条件に合ったテーラーを見つけましょう
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value as BudgetFilter)}
              className="h-11 cursor-pointer rounded-md border border-border bg-card px-4 text-sm"
            >
              <option value="all">予算</option>
              <option value="under15">〜15万円</option>
              <option value="15to25">15〜25万円</option>
              <option value="25to35">25〜35万円</option>
              <option value="over35">35万円〜</option>
            </select>
            <select
              value={orderType}
              onChange={(e) =>
                setOrderType(e.target.value as OrderType | "all")
              }
              className="h-11 cursor-pointer rounded-md border border-border bg-card px-4 text-sm"
            >
              <option value="all">タイプ</option>
              <option value="ready">既製品</option>
              <option value="semi-order">セミオーダー</option>
              <option value="full-order">フルオーダー</option>
            </select>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value as AreaFilter)}
              className="h-11 cursor-pointer rounded-md border border-border bg-card px-4 text-sm"
            >
              <option value="all">エリア</option>
              <option value="東京">東京</option>
              <option value="関西">関西</option>
              <option value="全国対応（通販）">全国対応（通販）</option>
            </select>
            {activeFilters > 0 && (
              <button
                type="button"
                onClick={() => {
                  setBudget("all");
                  setOrderType("all");
                  setArea("all");
                }}
                className="h-11 cursor-pointer rounded-md px-4 text-sm text-muted-fg transition-colors hover:text-primary"
              >
                リセット
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-fg">
                条件に一致するテーラーが見つかりませんでした
              </p>
              <button
                type="button"
                onClick={() => {
                  setBudget("all");
                  setOrderType("all");
                  setArea("all");
                }}
                className="mt-4 cursor-pointer text-sm font-medium text-accent"
              >
                フィルターをリセット
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[700px] text-sm">
                  <thead>
                    <tr className="bg-primary text-on-primary">
                      <th className="rounded-tl-md px-4 py-3 text-left font-medium">
                        テーラー
                      </th>
                      <th className="px-4 py-3 text-left font-medium">
                        価格帯
                      </th>
                      <th className="px-4 py-3 text-left font-medium">素材</th>
                      <th className="px-4 py-3 text-left font-medium">
                        タイプ
                      </th>
                      <th className="px-4 py-3 text-left font-medium">納期</th>
                      <th className="px-4 py-3 text-left font-medium">
                        エリア
                      </th>
                      <th className="px-4 py-3 text-left font-medium">
                        評価
                      </th>
                      <th className="rounded-tr-md px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((t, i) => (
                      <tr
                        key={t.slug}
                        className={`border-b border-border transition-colors hover:bg-accent/[0.04] ${
                          i % 2 === 0 ? "bg-background" : "bg-card"
                        }`}
                      >
                        <td className="px-4 py-4 font-serif font-bold text-primary">
                          {t.name}
                        </td>
                        <td className="px-4 py-4 font-medium text-accent">
                          {formatPrice(t.priceMin)}〜
                        </td>
                        <td className="px-4 py-4">{t.materials.join(", ")}</td>
                        <td className="px-4 py-4">
                          {t.orderTypes
                            .map((ot) => ORDER_TYPE_LABELS[ot])
                            .join(", ")}
                        </td>
                        <td className="px-4 py-4">
                          {t.deliveryWeeks
                            ? `${t.deliveryWeeks}週間`
                            : "即納可"}
                        </td>
                        <td className="px-4 py-4">{t.area}</td>
                        <td className="px-4 py-4">
                          <span className="text-accent">
                            {"★".repeat(Math.round(t.rating))}
                          </span>
                          <span className="ml-1 text-muted-fg">
                            {t.rating.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            href={`/tailors/${t.slug}`}
                            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
                          >
                            詳細
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="space-y-4 md:hidden">
                {filtered.map((t) => (
                  <div
                    key={t.slug}
                    className="rounded-lg border border-border bg-card p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-primary">
                          {t.name}
                        </h3>
                        <p className="text-xs text-muted-fg">{t.area}</p>
                      </div>
                      <span className="text-lg font-medium text-accent">
                        {formatPrice(t.priceMin)}〜
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-fg">
                      <span className="rounded-full bg-muted px-3 py-1">
                        {t.materials[0]}
                      </span>
                      <span className="rounded-full bg-muted px-3 py-1">
                        {t.orderTypes
                          .map((ot) => ORDER_TYPE_LABELS[ot])
                          .join(" / ")}
                      </span>
                      <span className="rounded-full bg-muted px-3 py-1">
                        {t.deliveryWeeks
                          ? `${t.deliveryWeeks}週間`
                          : "即納可"}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-accent">
                          {"★".repeat(Math.round(t.rating))}
                        </span>
                        <span className="ml-1 text-muted-fg">
                          ({t.reviewCount}件)
                        </span>
                      </div>
                      <Link
                        href={`/tailors/${t.slug}`}
                        className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-accent"
                      >
                        詳細
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
