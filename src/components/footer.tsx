import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-on-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg font-bold">燕尾服比較</p>
            <p className="mt-2 text-sm text-on-primary/70">
              競技ダンスの燕尾服を
              <br />
              価格・素材・納期で横断比較
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">コンテンツ</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/compare"
                  className="text-sm text-on-primary/70 transition-colors duration-200 hover:text-on-primary"
                >
                  テーラー比較
                </Link>
              </li>
              <li>
                <Link
                  href="/tailors"
                  className="text-sm text-on-primary/70 transition-colors duration-200 hover:text-on-primary"
                >
                  テーラー一覧
                </Link>
              </li>
              <li>
                <Link
                  href="/guide/how-to-choose"
                  className="text-sm text-on-primary/70 transition-colors duration-200 hover:text-on-primary"
                >
                  初心者ガイド
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">サイトについて</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-on-primary/70 transition-colors duration-200 hover:text-on-primary"
                >
                  運営者情報
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-on-primary/20 pt-8 text-center text-xs text-on-primary/50">
          &copy; {new Date().getFullYear()} 燕尾服比較. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
