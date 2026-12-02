"use client";

import { useState } from "react";

// 로그인 화면 (모양만 있음)
// 실제 로그인 기능은 Supabase를 연결하는 주차에 붙인다. (docs/04_prd.md 참고)
export default function LoginPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("로그인 기능은 아직 준비 중이에요. 곧 연결할게요.");
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-stone-50 px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <p className="text-4xl font-bold text-stone-800" lang="ja">
            は・が・で
          </p>
          <h1 className="mt-4 text-xl font-semibold text-stone-900">
            조사 정리장
          </h1>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            헷갈린 조사 예문을 뜻과 발음까지 한 번에 확인하고
            <br />
            조사별로 모아 두세요.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-stone-700"
            >
              이메일
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-stone-900 placeholder:text-stone-400 focus:border-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-800/20"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-stone-700"
            >
              비밀번호
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="비밀번호"
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-stone-900 placeholder:text-stone-400 focus:border-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-800/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-stone-900 py-2.5 font-medium text-white transition-colors hover:bg-stone-700"
          >
            로그인
          </button>

          {notice && (
            <p
              role="status"
              className="rounded-lg bg-amber-50 px-3 py-2 text-center text-sm text-amber-800"
            >
              {notice}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-stone-500">
          아직 계정이 없나요?{" "}
          <span className="font-medium text-stone-400">
            회원가입 (준비 중)
          </span>
        </p>
      </div>
    </main>
  );
}
