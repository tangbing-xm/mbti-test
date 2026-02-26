"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  calculateMbtiType,
  dimensionText,
  mbtiQuestions,
  type Trait,
} from "../../data/mbti";

const TOTAL_QUESTIONS = mbtiQuestions.length;

export default function TestPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Trait[]>([]);
  const [cardVisible, setCardVisible] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentQuestion = mbtiQuestions[currentIndex];
  const answeredCount = answers.length;
  const progress = useMemo(
    () => Math.round((answeredCount / TOTAL_QUESTIONS) * 100),
    [answeredCount],
  );

  const handleSelect = (trait: Trait) => {
    if (isTransitioning) {
      return;
    }

    const nextAnswers = [...answers, trait];
    setAnswers(nextAnswers);
    setIsTransitioning(true);
    setCardVisible(false);

    timerRef.current = setTimeout(() => {
      const isLastQuestion = currentIndex >= TOTAL_QUESTIONS - 1;

      if (isLastQuestion) {
        const mbtiType = calculateMbtiType(nextAnswers);
        router.push(`/result?type=${mbtiType}`);
        return;
      }

      setCurrentIndex((prev) => prev + 1);
      setCardVisible(true);
      setIsTransitioning(false);
    }, 220);
  };

  if (!currentQuestion) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-10">
        <div className="rounded-2xl border border-red-100 bg-white p-6 text-center text-red-500 shadow-lg">
          题目加载失败，请返回首页重新开始。
          <div className="mt-4">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full bg-slate-900 px-5 text-sm font-medium text-white"
            >
              返回首页
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-8 sm:px-6">
      <section className="rounded-3xl border border-white/50 bg-white/85 p-5 shadow-[0_20px_80px_-28px_rgba(79,70,229,0.45)] backdrop-blur-xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">MBTI 性格测试</h1>
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-700"
          >
            返回首页
          </Link>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
            <span>
              已完成 {answeredCount}/{TOTAL_QUESTIONS}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <article
          key={currentQuestion.id}
          className={`mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-200 sm:p-6 ${
            cardVisible
              ? "translate-y-0 opacity-100 animate-fade-slide-in"
              : "-translate-y-2 opacity-0"
          }`}
        >
          <p className="text-xs font-medium tracking-wide text-indigo-600">
            第 {currentIndex + 1} 题 · {dimensionText[currentQuestion.dimension]}
          </p>
          <h2 className="mt-3 text-lg font-semibold leading-8 text-slate-900 sm:text-xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-6 grid gap-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={option.text}
                type="button"
                disabled={isTransitioning}
                onClick={() => handleSelect(option.trait)}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="mb-2 inline-flex rounded-full border border-slate-300 px-2 py-0.5 text-xs font-medium text-slate-600 transition-colors group-hover:border-indigo-300 group-hover:text-indigo-700">
                  选项 {index === 0 ? "A" : "B"}
                </span>
                <p className="text-sm leading-7 text-slate-700 sm:text-base">{option.text}</p>
              </button>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
