export default function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} 留言板. 保留所有权利。
          </p>
          <p className="text-center text-sm text-muted-foreground md:text-right">
            使用 React + Supabase 构建
          </p>
        </div>
      </div>
    </footer>
  );
}
