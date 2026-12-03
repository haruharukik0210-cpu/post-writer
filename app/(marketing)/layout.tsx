export default function MarketingLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* ヘッダー（レクチャー 10 で作る） */}
      <main className="flex-1">{children}</main>
      {/* フッター（レクチャー 21 で作る） */}
    </div>
  );
}
