import Link from "next/link";
import { roleData, roleOrder } from "../lib/role-data";

export default function StartPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-sm text-slate-600">
            返回首页
          </Link>
          <p className="text-sm font-medium">去焦 AI</p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-8 md:py-10">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <p className="text-sm text-slate-500">第 1 步 / 选择你的身份</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
            先选人群
            <br />
            再看专属去焦建议
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            你不用看全部内容。点进你的专属页，只看“该关注什么、可忽略什么、今天做什么”。
          </p>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {roleOrder.map((roleKey) => {
            const role = roleData[roleKey];
            return (
              <div key={role.key} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">{role.name}</p>
                <p className="mt-2 text-lg font-semibold">{role.oneLine}</p>
                <Link
                  href={`/role/${role.key}`}
                  className="mt-4 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
                >
                  进入{role.name}专属页
                </Link>
              </div>
            );
          })}
        </section>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">第 2 步 / 加微信领取</p>
          <h2 className="mt-2 text-2xl font-bold">加微信领取每日 AI 去噪</h2>
          <p className="mt-3 leading-7 text-slate-600">
            如果你还不确定选哪类，也可以先加微信领取每日去噪，再慢慢找到最适合自己的节奏。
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
