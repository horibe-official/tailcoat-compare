import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "サイトについて",
  description: "燕尾服比較サイトの運営情報。",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="font-serif text-3xl font-bold text-primary">
        サイトについて
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed">
        <p>
          「燕尾服比較」は、競技ダンスの燕尾服選びに必要な情報を
          一箇所にまとめた比較サイトです。
        </p>
        <p>
          競技ダンスの燕尾服は一般のフォーマルウェアとは全く異なる専門品ですが、
          テーラーの情報はWeb上にほとんど存在せず、
          価格も「お問い合わせ」のケースが大半です。
        </p>
        <p>
          このサイトでは、価格帯・素材・納期・対応タイプなどの情報を
          横断的に比較できる形で整理し、
          初めて燕尾服を購入する方でも迷わず選べるようサポートします。
        </p>
        <h2 className="pt-4 text-xl font-bold text-primary">免責事項</h2>
        <p className="text-sm text-muted-fg">
          掲載情報は調査時点のものであり、最新の価格・仕様は各テーラーに直接ご確認ください。
          当サイトは特定のテーラーを推奨するものではありません。
        </p>
      </div>
    </article>
  );
}
