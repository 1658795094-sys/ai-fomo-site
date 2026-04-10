"use client";

import { useState } from "react";
import Link from "next/link";
import { RoleContent } from "../../lib/role-data";

type Props = {
  role: RoleContent;
  prevRoleSlug: string;
  prevRoleName: string;
  nextRoleSlug: string;
  nextRoleName: string;
};

const wechatLead = {
  id: "iC7L5-",
  note: "去焦 AI",
};

export default function RolePageClient({
  role,
  prevRoleSlug,
  prevRoleName,
  nextRoleSlug,
  nextRoleName,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(role.template);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(wechatLead.id);
      setWechatCopied(true);
      setTimeout(() => setWechatCopied(false), 1800);
    } catch {
      setWechatCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-sm text-slate-600">
            返回首页
          </Link>
          <p className="text-sm font-medium">去焦 AI</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-8 md:py-10">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <p className="text-sm text-slate-500">{role.name}专属去焦页</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
            先别追全部更新
            <br />
            先把你的场景跑通
          </h1>
          <p className="mt-4 leading-7 text-slate-600">{role.oneLine}</p>
        </section>

        <section className="mt-6 grid gap-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">你今天该关注</p>
            <p className="mt-2 text-lg font-semibold">{role.focus}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">你今天可以忽略</p>
            <p className="mt-2 text-lg font-semibold">{role.ignore}</p>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-slate-900 p-6 text-white shadow-lg">
          <p className="text-sm text-slate-300">今天先做这一件事</p>
          <p className="mt-2 text-2xl font-bold leading-tight">{role.todayAction}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-5 rounded-2xl bg-white px-5 py-3 font-medium text-slate-900"
          >
            {copied ? "已复制模板" : "复制动作模板"}
          </button>
        </section>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-bold">加微信领取每日 AI 去噪</h2>
          <p className="mt-3 leading-7 text-slate-600">
            看完这页后，如果你想每天收到更适合{role.name}的去噪内容，再加微信即可。
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              微信号：<span className="font-semibold text-slate-900">{wechatLead.id}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyWechat}
              className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-white"
            >
              {wechatCopied ? "已复制微信号" : "复制微信号"}
            </button>
            <a
              href="weixin://"
              className="block w-full rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-slate-900"
            >
              打开微信去添加
            </a>
            <p className="text-sm text-slate-500">路径：微信 → 通讯录 → 添加朋友 → 搜索微信号</p>
          </div>
        </section>

        <section className="mt-6 flex items-center justify-between gap-3">
          <Link
            href={`/role/${prevRoleSlug}`}
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-center text-sm shadow-sm ring-1 ring-slate-200"
          >
            上一类：{prevRoleName}
          </Link>
          <Link
            href={`/role/${nextRoleSlug}`}
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-center text-sm shadow-sm ring-1 ring-slate-200"
          >
            下一类：{nextRoleName}
          </Link>
        </section>
      </main>
    </div>
  );
}
