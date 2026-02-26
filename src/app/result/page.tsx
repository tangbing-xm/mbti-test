import Link from "next/link";
import { getMbtiProfile, isMbtiType } from "../../data/mbti";

type ResultPageProps = {
  searchParams: Promise<{ type?: string | string[] }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const resolvedSearchParams = await searchParams;
  const rawType = resolvedSearchParams.type;
  const typeFromQuery = (Array.isArray(rawType) ? rawType[0] : rawType ?? "").toUpperCase();
  const isValidType = isMbtiType(typeFromQuery);
  const profile = getMbtiProfile(typeFromQuery);

  if (!isValidType || !profile) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-10 sm:px-6">
        <section className="w-full rounded-3xl border border-white/50 bg-white/90 p-8 text-center shadow-xl backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-slate-900">未找到有效测试结果</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            请先完成测试，我们会为你生成完整的 MBTI 人格分析。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/test"
              className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 text-sm font-semibold text-white"
            >
              立即开始测试
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-semibold text-slate-700"
            >
              返回首页
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="rounded-3xl border border-white/60 bg-white/85 p-6 shadow-[0_20px_80px_-28px_rgba(79,70,229,0.45)] backdrop-blur-xl sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-indigo-600">你的测试结果</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              {typeFromQuery}
            </h1>
            <p className="mt-3 text-xl font-semibold text-slate-800">{profile.title}</p>
            <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">{profile.tagline}</p>
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
            MBTI 仅用于性格倾向参考
          </div>
        </div>

        <p className="mt-7 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 sm:text-base">
          {profile.description}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
            <h2 className="text-lg font-semibold text-emerald-800">核心优势</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-emerald-900">
              {profile.strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
            <h2 className="text-lg font-semibold text-amber-800">潜在短板</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-amber-900">
              {profile.weaknesses.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </div>

        <article className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/60 p-5">
          <h2 className="text-lg font-semibold text-sky-800">同类型名人</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.famousPeople.map((person) => (
              <span
                key={person}
                className="rounded-full border border-sky-200 bg-white px-3 py-1 text-sm text-sky-800"
              >
                {person}
              </span>
            ))}
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
          <h2 className="text-lg font-semibold text-violet-800">成长建议</h2>
          <p className="mt-2 text-sm leading-7 text-violet-900 sm:text-base">{profile.growthTip}</p>
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/test"
            className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
          >
            再测一次
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700"
          >
            返回首页
          </Link>
        </div>
      </section>
    </main>
  );
}
