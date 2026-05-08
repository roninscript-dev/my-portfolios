"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full snap-end shrink-0 border-t border-border bg-background py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-1.5 cursor-default">
            <div className="text-primary font-mono font-bold text-lg">
              {`</>`}
            </div>
            <span className="text-lg font-bold text-text-main tracking-wide">
              RONINSCRIPT.DEV
            </span>
          </div>
          <p className="text-text-muted text-sm text-center md:text-left">
            Crafting digital experiences with precision and passion.
          </p>
        </div>

        <div className="text-text-muted text-sm text-center md:text-right">
          <p>© {currentYear} Warit Thonglueang.</p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
