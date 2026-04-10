"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { historyItems } from "../lib/history-data";
import { RoleKey } from "../lib/role-data";

type FilterKey = "all" | RoleKey;

const filterItems: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "全部" },
  { key: "ordinary", label: "普通人" },
  { key: "creator", label: "创作者" },
  { key: "streamer", label: "主播" },
  { key: "office", label: "上班族" },
];

const roleLabel: Record<RoleKey, string> = {
  ordinary: "普通人",
  creator: "创作者",
  streamer: "主播",
  office: "上班族",
};

export default function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") return historyItems;
    return historyItems.filter(
      (item) => item.relevant === activeFilter || item.relevant === "全部人群"
    );
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-sm text-slate-600">
            返回首页
          </Link>
          <p className="text-sm font-medium">去焦 AI · 历史去噪</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 md:py-10">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <p className="text-sm text-slate-500">最近 7 天</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">历史 AI 去噪内容</h1>
          <p className="mt-3 leading-7 text-slate-600">
            先筛选与你身份相关的内容，再决定今天该做哪一个小动作。
          </p>
        </section>

        <section className="mt-5 flex flex-wrap gap-2">
          {filterItems.map((item) => {
            const active = activeFilter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveFilter(item.key)}
                className={`rounded-xl px-4 py-2 text-sm ring-1 transition ${
                  active
                    ? "bg-slate-900 text-white ring-slate-900"
                    : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </section>

        <section className="mt-6 grid gap-4">
          {visibleItems.map((item) => (
            <article key={item.id} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-slate-500">{item.date}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                  {item.relevant === "全部人群" ? "全部人群" : roleLabel[item.relevant]}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{item.summary}</p>
              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">今天动作</p>
                <p className="mt-1 font-medium">{item.action}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-bold">加微信领取每日 AI 去噪</h2>
          <p className="mt-3 leading-7 text-slate-600">
            看完历史内容后，直接去首页加微信领取，每天只花 5 分钟，避免信息过载。
          </p>
          <Link
            href="/#subscribe"
            className="mt-4 inline-block rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white"
          >
            去首页加微信领取
          </Link>
        </section>
      </main>
    </div>
  );
}
