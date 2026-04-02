import Link from "next/link";
import { type Tailor, formatPrice, ORDER_TYPE_LABELS } from "@/data/tailors";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? "#A16207" : "none"}
          stroke="#A16207"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      <span className="ml-1 text-sm text-muted-fg">{rating.toFixed(1)}</span>
    </div>
  );
}

export function TailorCard({ tailor }: { tailor: Tailor }) {
  return (
    <div className="group rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="mb-1 text-xs text-muted-fg">{tailor.area}</div>
      <h3 className="font-serif text-xl font-bold text-primary">
        {tailor.name}
      </h3>

      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-fg">価格帯</span>
          <span className="font-medium text-accent">
            {formatPrice(tailor.priceMin)}〜
            {tailor.priceMax ? formatPrice(tailor.priceMax) : ""}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-fg">納期</span>
          <span>
            {tailor.deliveryWeeks ? `${tailor.deliveryWeeks}週間` : "即納可"}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-fg">タイプ</span>
          <span>
            {tailor.orderTypes.map((t) => ORDER_TYPE_LABELS[t]).join(" / ")}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-fg">素材</span>
          <span>{tailor.materials.join(" / ")}</span>
        </div>
      </div>

      <div className="mt-4">
        <StarRating rating={tailor.rating} />
        <span className="text-xs text-muted-fg">
          ({tailor.reviewCount}件のレビュー)
        </span>
      </div>

      <Link
        href={`/tailors/${tailor.slug}`}
        className="mt-5 block cursor-pointer rounded-md bg-accent py-3 text-center text-sm font-medium text-on-accent transition-opacity duration-200 hover:opacity-90"
      >
        詳細を見る
      </Link>
    </div>
  );
}
