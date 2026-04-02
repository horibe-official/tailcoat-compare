export type OrderType = "ready" | "semi-order" | "full-order";

export interface Tailor {
  slug: string;
  name: string;
  area: string;
  priceMin: number;
  priceMax: number | null;
  orderTypes: OrderType[];
  materials: string[];
  deliveryWeeks: number | null;
  features: string[];
  description: string;
  website: string;
  rating: number;
  reviewCount: number;
}

export const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  ready: "既製品",
  "semi-order": "セミオーダー",
  "full-order": "フルオーダー",
};

export const tailors: Tailor[] = [
  {
    slug: "hasebe",
    name: "ハセベ",
    area: "東京",
    priceMin: 250000,
    priceMax: null,
    orderTypes: ["full-order"],
    materials: ["ポリエステル100%"],
    deliveryWeeks: 6,
    features: [
      "業界シェア約8割",
      "競技ダンス専門",
      "豊富な実績",
      "フィッティング重視",
    ],
    description:
      "競技ダンス用燕尾服���国内最大手。業界シェア約8割を誇り、プロ・アマ問わず多くのダンサーに支持されている。ポリエステル100%のストレッチ素材を使用し、腕を上げた状態で最も美しく見えるよう独自の縫製技術を持つ。テールには鉛を仕込み、踊りで美しく舞う設計。",
    website: "https://example.com/hasebe",
    rating: 4.5,
    reviewCount: 24,
  },
  {
    slug: "tailor-manabe",
    name: "テーラーまなべ",
    area: "東京",
    priceMin: 330000,
    priceMax: null,
    orderTypes: ["full-order"],
    materials: ["ウール"],
    deliveryWeeks: 8,
    features: [
      "ウール至上主義",
      "最高級路線",
      "独自の美学",
      "こだわりの素材選定",
    ],
    description:
      "ウール素材にこだわる最高級テーラー。ポリエステル全盛の中、ウールならではの上質な光沢と落ち感を追求。価格は高めだが、素材と仕立ての質で他を圧倒する。長年のダンサーに根強いファンが多い。",
    website: "https://example.com/manabe",
    rating: 4.8,
    reviewCount: 8,
  },
  {
    slug: "tailor-miyabi",
    name: "テーラー雅",
    area: "関西",
    priceMin: 260000,
    priceMax: null,
    orderTypes: ["full-order"],
    materials: ["ポリエステル", "混紡"],
    deliveryWeeks: 6,
    features: [
      "関西拠点",
      "5種類の生地オプション",
      "丁寧なカウンセリング",
      "リピーター多数",
    ],
    description:
      "関西を拠点とするテーラー。5種類の生地から選べる豊富なオプションが特徴。初心者にも丁寧なカウンセリングで対応し、体型や踊りのスタイルに合わせた提案を行う。",
    website: "https://example.com/miyabi",
    rating: 4.3,
    reviewCount: 15,
  },
  {
    slug: "takadance",
    name: "タカダンス",
    area: "全国対応（通販）",
    priceMin: 176000,
    priceMax: 250000,
    orderTypes: ["ready", "semi-order"],
    materials: ["ポリエステル100%"],
    deliveryWeeks: null,
    features: [
      "既製品「レボエアー」",
      "即納可能",
      "コストパフォーマンス",
      "全国通販対応",
    ],
    description:
      "既製品「レボエアー」シリーズで知られる。フルオーダーに比べ手頃な価格で、即納可能な点が初心者に人気。全国通販に対応しており、地方在住のダンサーにもアクセスしやすい。セミオーダーでのサイズ調整も可能。",
    website: "https://example.com/takadance",
    rating: 4.2,
    reviewCount: 31,
  },
  {
    slug: "paso-doble",
    name: "パソドブレ",
    area: "東京",
    priceMin: 210000,
    priceMax: null,
    orderTypes: ["full-order"],
    materials: ["ポリエステル"],
    deliveryWeeks: 5,
    features: [
      "競技ダンス専門",
      "モダンなシルエット",
      "細身デザイン",
      "若手ダンサーに人気",
    ],
    description:
      "競技ダンス専門のテーラー。現在のトレンドである細身シルエットに強みがあり、若手ダンサーを中心に支持を集めている。納期も比較的短く、急ぎの場合にも対応可能。",
    website: "https://example.com/paso-doble",
    rating: 4.1,
    reviewCount: 12,
  },
  {
    slug: "ads-japan",
    name: "ADS JAPAN",
    area: "東京",
    priceMin: 200000,
    priceMax: 300000,
    orderTypes: ["full-order", "semi-order"],
    materials: ["ポリエステル", "混紡"],
    deliveryWeeks: 6,
    features: [
      "海外ブランド取扱",
      "インポート素材",
      "デザインバリエーション豊富",
      "カスタマイズ自由度高",
    ],
    description:
      "海外ブランドの取り扱いもあるテーラー。インポート素材を使用したデザインバリエーションの豊富さが特徴。フルオーダーに加え、セミオーダーでの対応も可能で、予算に応じた選択肢を提案してくれる。",
    website: "https://example.com/ads-japan",
    rating: 4.0,
    reviewCount: 9,
  },
];

export function formatPrice(price: number): string {
  return `${(price / 10000).toFixed(1)}万円`;
}

export function getTailorBySlug(slug: string): Tailor | undefined {
  return tailors.find((t) => t.slug === slug);
}
