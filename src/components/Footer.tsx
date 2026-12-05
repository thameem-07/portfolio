export default function Footer() {
  return (
    <footer className="editorial-border-t py-12 px-6 md:px-12 max-w-7xl mx-auto w-full text-xs font-mono text-[#8C948F]">
      <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
        <div>
          <span className="text-[#F4F5F2] font-semibold">MOHAMED THAMEEM</span>
          <span className="mx-2 text-[#242925]">/</span>
          <span>B.TECH INFORMATION TECHNOLOGY</span>
        </div>

        <div className="text-left sm:text-right">
          <span>TYPOGRAPHY · WHITESPACE · SUBTLE MOTION</span>
          <p className="text-[11px] text-[#8C948F]/60 mt-1">
            Built to understand. Tested to break. Refined to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
