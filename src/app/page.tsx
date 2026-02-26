import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <section className="w-full rounded-3xl border border-white/40 bg-white/80 p-6 shadow-[0_20px_80px_-24px_rgba(59,130,246,0.45)] backdrop-blur-xl sm:p-10 lg:p-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-700">
          <span>✨</span>
          <span>中文版 MBTI 性格测试</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          3 分钟，发现你的
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
            MBTI 人格类型
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          通过 20 道精心设计的问题，快速了解你的性格倾向，并获得专属类型解析、优势短板和同类型名人参考。
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            "共 20 题，约 3-5 分钟完成",
            "实时进度显示，体验流畅",
            "结果含详细性格与成长建议",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 text-sm text-slate-700 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/test"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40"
          >
            开始测试
          </Link>
          <p className="text-sm text-slate-500">所有内容均为中文展示，移动端同样友好。</p>
        </div>
      </section>
    </main>
  );
}
