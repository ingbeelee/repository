import Link from "next/link";

export default function NextScreen() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center gap-10 bg-gradient-to-b from-black to-[#605c9b] px-6 text-center text-white">
      <p className="text-sm font-light">다음 화면입니다</p>
      <Link
        href="/"
        className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold transition-colors hover:bg-white/10 md:text-base"
      >
        처음으로
      </Link>
    </div>
  );
}
