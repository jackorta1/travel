export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-14 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; Created by Aboud Elzubair
        </p>
        <p className="text-center text-xs text-muted-foreground md:text-right">
          Visa information is for reference only. Always verify with official sources.
        </p>
      </div>
    </footer>
  );
}
