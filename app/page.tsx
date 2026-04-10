"use client";

import { useEffect, useState } from "react";
import { dailyFeed } from "./lib/daily-feed";
import { DAILY_NEWS_UPDATED_AT, dailyNewsItems } from "./lib/daily-news";
import { roleToolPacks } from "./lib/role-tools";
import { modelGuideItems } from "./lib/model-guide";

type VerdictItem = {
  tag: string;
  title: string;
  summary: string;
  audience: string;
  reason: string;
  action: string;
  sourceName: string;
  sourceUrl: string;
};

type ActionRole = "ordinary" | "creator" | "streamer" | "office";
type ActionGoal =
  | "writing"
  | "office"
  | "live"
  | "coding"
  | "image"
  | "video"
  | "learning";
type ActionAccess = "domesticOnly" | "globalAllowed";
type ActionTime = "10min" | "20min" | "40min";

type GeneratedActionPlan = {
  roleLabel: string;
  goalLabel: string;
  timeLabel: string;
  toolName: string;
  modelName: string;
  step: string;
  prompt: string;
  expected: string;
  caution: string;
  toolUrl: string;
  modelUrl: string;
};

type NewsFeedback = "up" | "down";

const navLinks = [
  { label: "今日报告", href: "#report" },
  { label: "每日资讯", href: "#daily-news" },
  { label: "人群入口", href: "#roles" },
  { label: "工具清单", href: "#tools" },
  { label: "今日行动", href: "#action-generator" },
  { label: "模型分类", href: "#models" },
  { label: "噪音判断", href: "#judgment" },
  { label: "微信订阅", href: "#subscribe" },
];

const heroSignals = ["今日筛选 126 条", "已压缩 109 条", "输出结论 1 条"];

const verdicts: VerdictItem[] = dailyFeed.items;
const domesticNewsCount = dailyNewsItems.filter((item) => item.region === "国内").length;
const globalNewsCount = dailyNewsItems.filter((item) => item.region === "国外").length;

const roleCards = [
  {
    title: "先判断你现在卡在哪",
    points: ["不知道该学什么", "刷了很多资讯但没有行动", "担心自己已经掉队"],
  },
  {
    title: "今天先做这一小步",
    points: ["选 1 个最高频场景", "让 AI 连续帮你做 3 次", "记下最省时的一步并固定下来"],
  },
];

const actionRoleOptions: { value: ActionRole; label: string }[] = [
  { value: "ordinary", label: "普通人" },
  { value: "creator", label: "创作者" },
  { value: "streamer", label: "主播" },
  { value: "office", label: "上班族" },
];

const actionGoalOptions: { value: ActionGoal; label: string }[] = [
  { value: "writing", label: "写作表达" },
  { value: "office", label: "工作办公" },
  { value: "live", label: "直播内容" },
  { value: "coding", label: "编程开发" },
  { value: "image", label: "图片设计" },
  { value: "video", label: "视频制作" },
  { value: "learning", label: "学习提效" },
];

const actionAccessOptions: { value: ActionAccess; label: string }[] = [
  { value: "domesticOnly", label: "只推荐国内可直接用" },
  { value: "globalAllowed", label: "可接受海外模型" },
];

const actionTimeOptions: { value: ActionTime; label: string }[] = [
  { value: "10min", label: "10 分钟" },
  { value: "20min", label: "20 分钟" },
  { value: "40min", label: "40 分钟" },
];

const tagClass =
  "inline-flex rounded-full border border-slate-200/75 bg-white/72 px-3 py-1 text-[11px] text-slate-500";

const newsCardToneByRegion: Record<"国内" | "国外", string> = {
  国内:
    "bg-[linear-gradient(165deg,rgba(248,250,253,0.96),rgba(240,245,252,0.84))] border-slate-200/70",
  国外:
    "bg-[linear-gradient(165deg,rgba(246,250,255,0.96),rgba(237,244,252,0.86))] border-sky-100/70",
};

const roleCardTones = [
  "bg-[linear-gradient(165deg,rgba(247,251,255,0.94),rgba(239,246,255,0.82))]",
  "bg-[linear-gradient(165deg,rgba(249,251,255,0.94),rgba(243,247,255,0.84))]",
];

const toolPackToneByRole: Record<string, string> = {
  ordinary: "bg-[linear-gradient(165deg,rgba(247,252,249,0.95),rgba(240,249,244,0.84))]",
  creator: "bg-[linear-gradient(165deg,rgba(248,251,255,0.95),rgba(239,246,255,0.84))]",
  streamer: "bg-[linear-gradient(165deg,rgba(249,250,255,0.95),rgba(242,245,255,0.84))]",
  office: "bg-[linear-gradient(165deg,rgba(248,252,255,0.95),rgba(241,247,255,0.84))]",
};

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<(typeof modelGuideItems)[number] | null>(null);
  const [modelKeyword, setModelKeyword] = useState("");
  const [modelRegionFilter, setModelRegionFilter] = useState("全部");
  const [modelTypeFilter, setModelTypeFilter] = useState("全部");
  const [modelAudienceFilter, setModelAudienceFilter] = useState("全部");
  const [modelAccessFilter, setModelAccessFilter] = useState("全部");
  const [actionRole, setActionRole] = useState<ActionRole>("ordinary");
  const [actionGoal, setActionGoal] = useState<ActionGoal>("writing");
  const [actionAccess, setActionAccess] = useState<ActionAccess>("domesticOnly");
  const [actionTime, setActionTime] = useState<ActionTime>("20min");
  const [actionPlan, setActionPlan] = useState<GeneratedActionPlan | null>(null);
  const [copiedActionPrompt, setCopiedActionPrompt] = useState(false);
  const [showModelList, setShowModelList] = useState(false);
  const [showAllDailyNews, setShowAllDailyNews] = useState(false);
  const [newsFeedback, setNewsFeedback] = useState<Record<string, NewsFeedback>>({});
  const wechatId = "iC7L5-";

  const getFeedbackPriority = (id: string) => {
    if (newsFeedback[id] === "up") return 2;
    if (newsFeedback[id] === "down") return 0;
    return 1;
  };

  const orderedDailyNewsItems = [...dailyNewsItems].sort((a, b) => {
    const feedbackDiff = getFeedbackPriority(b.id) - getFeedbackPriority(a.id);
    if (feedbackDiff !== 0) return feedbackDiff;
    return b.date.localeCompare(a.date);
  });

  const visibleDailyNewsItems = showAllDailyNews
    ? orderedDailyNewsItems
    : orderedDailyNewsItems.slice(0, 3);
  const feedbackCount = Object.keys(newsFeedback).length;
  const usefulCount = Object.values(newsFeedback).filter((value) => value === "up").length;
  const irrelevantCount = Object.values(newsFeedback).filter((value) => value === "down").length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wechatId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const openWechat = () => {
    window.location.href = "weixin://";
  };

  const handleCopyPrompt = async (copyKey: string, promptTemplate: string) => {
    try {
      await navigator.clipboard.writeText(promptTemplate);
      setCopiedPrompt(copyKey);
      setTimeout(() => setCopiedPrompt(null), 1600);
    } catch {
      setCopiedPrompt(null);
    }
  };

  const splitScenes = (scene: string) =>
    scene
      .split(/[、，,]/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4);

  const getModelCategory = (modelType: string) => {
    if (modelType.includes("视频")) return "视频创作";
    if (modelType.includes("图")) return "图片设计";
    if (modelType.includes("编程") || modelType.includes("代码")) return "编程开发";
    return "写作通用";
  };

  const matchAudience = (people: string, audience: string) => {
    if (audience === "全部") return true;
    if (audience === "普通人") return /普通人|小白/.test(people);
    if (audience === "创作者") return /创作者|内容|新媒体/.test(people);
    if (audience === "主播") return /主播|直播/.test(people);
    if (audience === "上班族") return /上班族|办公|职场/.test(people);
    if (audience === "开发者") return /程序员|开发|技术|工程/.test(people);
    return true;
  };

  const regionOptions = ["全部", "国内", "国外"];
  const typeOptions = ["全部", "写作通用", "编程开发", "图片设计", "视频创作"];
  const audienceOptions = ["全部", "普通人", "创作者", "主播", "上班族", "开发者"];
  const accessOptions = ["全部", "国内可直接用", "需要海外网络条件"];

  const normalizedKeyword = modelKeyword.trim().toLowerCase();
  const filteredModelItems = modelGuideItems.filter((item) => {
    const category = getModelCategory(item.modelType);
    const accessTag = item.accessNote ? "需要海外网络条件" : "国内可直接用";

    const matchRegion = modelRegionFilter === "全部" || item.region === modelRegionFilter;
    const matchType = modelTypeFilter === "全部" || category === modelTypeFilter;
    const matchPeople = matchAudience(item.people, modelAudienceFilter);
    const matchAccess = modelAccessFilter === "全部" || accessTag === modelAccessFilter;
    const matchKeyword =
      normalizedKeyword.length === 0 ||
      [item.modelName, item.modelType, item.bestFor, item.people, item.whenToUse]
        .join(" ")
        .toLowerCase()
        .includes(normalizedKeyword);

    return matchRegion && matchType && matchPeople && matchAccess && matchKeyword;
  });

  const hasModelFilter =
    normalizedKeyword.length > 0 ||
    modelRegionFilter !== "全部" ||
    modelTypeFilter !== "全部" ||
    modelAudienceFilter !== "全部" ||
    modelAccessFilter !== "全部";

  const getGoalKeywords = (goal: ActionGoal) => {
    switch (goal) {
      case "writing":
        return ["写", "文案", "标题", "表达", "改写", "脚本"];
      case "office":
        return ["会议", "邮件", "汇报", "纪要", "办公", "文档"];
      case "live":
        return ["直播", "开场", "复盘", "素材", "话术"];
      case "coding":
        return ["代码", "编程", "重构", "bug", "工程"];
      case "image":
        return ["图片", "海报", "视觉", "设计", "图像"];
      case "video":
        return ["视频", "镜头", "片段", "短视频"];
      case "learning":
      default:
        return ["总结", "学习", "资料", "提炼", "速读"];
    }
  };

  const goalToModelCategory: Record<ActionGoal, string> = {
    writing: "写作通用",
    office: "写作通用",
    live: "视频创作",
    coding: "编程开发",
    image: "图片设计",
    video: "视频创作",
    learning: "写作通用",
  };

  const buildActionPlan = (
    role: ActionRole,
    goal: ActionGoal,
    access: ActionAccess,
    time: ActionTime
  ): GeneratedActionPlan => {
    const roleLabel = actionRoleOptions.find((item) => item.value === role)?.label ?? "普通人";
    const goalLabel = actionGoalOptions.find((item) => item.value === goal)?.label ?? "写作表达";
    const timeLabel = actionTimeOptions.find((item) => item.value === time)?.label ?? "20 分钟";

    const rolePack = roleToolPacks.find((item) => item.role === role) ?? roleToolPacks[0];
    const goalKeywords = getGoalKeywords(goal);
    const matchedTool =
      rolePack.tools.find((tool) => {
        const searchText = `${tool.scene} ${tool.useFor} ${tool.startAction}`.toLowerCase();
        return goalKeywords.some((keyword) => searchText.includes(keyword.toLowerCase()));
      }) ?? rolePack.tools[0];

    const category = goalToModelCategory[goal];
    const modelCandidates = modelGuideItems.filter((item) => {
      if (getModelCategory(item.modelType) !== category) return false;
      if (access === "domesticOnly") return !item.accessNote;
      return true;
    });

    const pickedModel =
      modelCandidates.find((item) => !item.accessNote) ?? modelCandidates[0] ?? modelGuideItems[0];

    const expected =
      time === "10min"
        ? "产出 1 个可直接使用版本，今天就能上线使用。"
        : time === "20min"
        ? "产出 2-3 个版本并对比，选出 1 个最稳版本执行。"
        : "产出完整草稿 + 优化版 + 复盘记录，形成可复用模板。";

    return {
      roleLabel,
      goalLabel,
      timeLabel,
      toolName: matchedTool.name,
      modelName: pickedModel.modelName,
      step: matchedTool.startAction,
      prompt: matchedTool.promptTemplate,
      expected,
      caution:
        matchedTool.caution ??
        "先执行 1 次再调整，不要一开始追求“最完美方案”。",
      toolUrl: matchedTool.url,
      modelUrl: pickedModel.officialUrl,
    };
  };

  const handleGenerateAction = () => {
    setActionPlan(buildActionPlan(actionRole, actionGoal, actionAccess, actionTime));
    setCopiedActionPrompt(false);
  };

  const handleCopyActionPrompt = async () => {
    if (!actionPlan) return;
    try {
      await navigator.clipboard.writeText(actionPlan.prompt);
      setCopiedActionPrompt(true);
      setTimeout(() => setCopiedActionPrompt(false), 1800);
    } catch {
      setCopiedActionPrompt(false);
    }
  };

  const handleNewsFeedback = (id: string, value: NewsFeedback) => {
    setNewsFeedback((prev) => {
      if (prev[id] === value) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: value };
    });
  };

  useEffect(() => {
    if (!activeModel) {
      document.body.style.overflow = "";
      return;
    }

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModel(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [activeModel]);

  useEffect(() => {
    setActionPlan(buildActionPlan(actionRole, actionGoal, actionAccess, actionTime));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("qj-daily-news-feedback-v1");
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<string, NewsFeedback>;
      if (parsed && typeof parsed === "object") {
        setNewsFeedback(parsed);
      }
    } catch {
      // ignore invalid local cache
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("qj-daily-news-feedback-v1", JSON.stringify(newsFeedback));
  }, [newsFeedback]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#eef3fa] text-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#f7faff_0%,#eef3fa_42%,#ecf2f9_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(75%_60%_at_50%_0%,rgba(255,255,255,0.96),rgba(255,255,255,0))]" />
      <div className="pointer-events-none absolute inset-x-0 top-[340px] h-[560px] bg-[linear-gradient(180deg,rgba(229,239,250,0.18),rgba(232,242,252,0.4),rgba(239,246,253,0.15))]" />

      <header className="relative mx-auto max-w-[1120px] px-5 pb-3 pt-6 md:px-8 md:pt-8">
        <nav className="flex items-center justify-between">
          <a href="#home" className="text-sm font-semibold tracking-wide text-slate-900">
            去焦 AI
          </a>
          <div className="hidden items-center gap-8 text-[11px] text-slate-500 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-slate-800">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#subscribe"
            className="rounded-full border border-slate-700/12 bg-[#11213f] px-4 py-2 text-xs font-medium text-white shadow-[0_5px_14px_rgba(17,33,63,0.16)] transition hover:bg-[#0f1d37]"
          >
            加微信领取
          </a>
        </nav>
      </header>

      <main className="relative pb-20">
        <section id="home" className="mx-auto max-w-[1120px] px-5 pt-10 md:px-8 md:pt-14">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
            <div>
              <p className="inline-flex rounded-full border border-slate-200/80 bg-white/65 px-3 py-1 text-[10px] tracking-[0.08em] text-slate-400">
                首页导览
              </p>

              <h1 className="mt-6 text-[42px] font-semibold leading-[1.2] text-slate-900 md:text-[62px] md:leading-[1.16]">
                别再被 AI 更新
                <span className="mt-1 block text-slate-400 italic">追着跑了</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 md:text-lg md:leading-9">
                在噪音汹涌的 AI 时代，我们替你先做筛选。每天清晨 8 点，只交付你真正有价值的 1%。
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#report"
                  className="rounded-full border border-slate-200/80 bg-white/90 px-6 py-3 text-sm font-medium text-slate-800 shadow-[0_6px_16px_rgba(15,23,42,0.06)] transition hover:bg-white"
                >
                  查看今日报告
                </a>
                <a href="#judgment" className="text-sm font-medium text-slate-500 transition hover:text-slate-800">
                  先看判断板
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-2.5 text-[11px] text-slate-500">
                {heroSignals.map((signal) => (
                  <span
                    key={signal}
                    className="rounded-full border border-slate-200/70 bg-white/55 px-3 py-1.5"
                  >
                    {signal}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-white/65 bg-[linear-gradient(165deg,rgba(255,255,255,0.58),rgba(240,247,255,0.45))] p-5 shadow-[0_10px_24px_rgba(15,23,42,0.05)] md:p-6">
              <div className="rounded-[24px] border border-slate-200/55 bg-[linear-gradient(165deg,rgba(255,255,255,0.93),rgba(243,248,255,0.86))] p-6 shadow-[0_7px_18px_rgba(15,23,42,0.045)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.08em] text-slate-400">系统噪音报告</p>
                    <h2 id="report" className="mt-2 text-[30px] font-semibold leading-tight text-slate-900">
                      今日 AI 噪音报告
                    </h2>
                    <p className="mt-1 text-[10px] text-slate-500">08:30 实时同步</p>
                  </div>
                  <span className="rounded-full border border-slate-200/80 px-3 py-1 text-[10px] text-slate-400">
                    {dailyFeed.dateLabel}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div>
                    <p className="text-[11px] text-slate-400">噪音占比</p>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100/90">
                      <div className="h-1.5 w-[39%] rounded-full bg-slate-600/85" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-500">39%</p>
                  </div>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200/85 text-center">
                    <div>
                      <div className="text-2xl font-semibold text-slate-900">09</div>
                      <div className="text-[10px] text-slate-400">条信号</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-800/15 bg-[#142541]/95 p-5 text-white shadow-[0_8px_16px_rgba(15,23,42,0.14)]">
                <p className="text-[10px] tracking-[0.08em] text-slate-300">今日提醒</p>
                <p className="mt-2 text-sm leading-6 text-slate-100/90">
                  {dailyFeed.brief}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="judgment"
          className="bg-[linear-gradient(180deg,rgba(234,241,250,0.72),rgba(239,246,253,0.92))] py-16 md:py-20"
        >
          <div className="mx-auto max-w-[1120px] px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                  今日去噪判断板
                </h2>
                <p className="mt-2 text-sm text-slate-500">每条都给你：判断、原因、动作和来源，读完就能做事。</p>
              </div>
              <p className="rounded-full border border-slate-200/75 bg-white/56 px-3 py-1 text-[10px] text-slate-400">
                今日判断
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {verdicts.map((card, index) => (
                <article
                  key={card.title}
                    className={`rounded-[30px] border p-7 shadow-[0_9px_24px_rgba(15,23,42,0.048)] transition hover:-translate-y-0.5 ${
                      index % 3 === 0
                        ? "border-slate-200/70 bg-[linear-gradient(165deg,rgba(250,252,255,0.95),rgba(243,247,252,0.86))]"
                        : index % 3 === 1
                        ? "border-sky-100/70 bg-[linear-gradient(165deg,rgba(247,251,255,0.95),rgba(240,246,253,0.86))]"
                        : "border-indigo-100/70 bg-[linear-gradient(165deg,rgba(249,250,255,0.95),rgba(242,245,255,0.86))]"
                  }`}
                >
                  <p className={tagClass}>{card.tag}</p>
                  <h3 className="mt-4 text-[30px] font-semibold leading-[1.25] text-slate-900">{card.title}</h3>

                  <div className="mt-4 space-y-2.5 text-[15px] leading-7 text-slate-600/95">
                    <p>
                      <span className="text-slate-400">是什么：</span>
                      {card.summary}
                    </p>
                    <p>
                      <span className="text-slate-400">适用人群：</span>
                      {card.audience}
                    </p>
                    <p>
                      <span className="text-slate-400">为什么：</span>
                      {card.reason}
                    </p>
                  </div>

                  <div className="mt-5 min-h-[120px] rounded-2xl border border-slate-200/65 bg-[#f6f9fd] p-4 text-sm leading-6 text-slate-700 shadow-[0_6px_14px_rgba(15,23,42,0.035)]">
                    <p className="text-slate-400">今天动作：</p>
                    <p className="mt-1">{card.action}</p>
                  </div>

                  <div className="mt-4 text-sm text-slate-500">
                    <span className="text-slate-400">来源：</span>
                    <a
                      href={card.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
                    >
                      {card.sourceName}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="daily-news" className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">每日 AI 资讯（固定 10 条）</p>
              <h2 className="mt-3 text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                国内 7 条 + 国外 3 条
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                截止 {DAILY_NEWS_UPDATED_AT}：只保留有官方来源的更新，并补上“普通人是否值得学”和“Agent 关联”。
              </p>
              {!showAllDailyNews && (
                <p className="mt-2 text-xs text-slate-400">默认先看 3 条重点，减少信息负担。</p>
              )}
              <p className="mt-2 text-xs text-slate-400">
                已反馈 {feedbackCount} 条：有用 {usefulCount} · 不相关 {irrelevantCount}
              </p>
              {feedbackCount > 0 && (
                <p className="mt-1 text-xs text-slate-400">列表已按你的反馈优先级自动排序（有用优先）。</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs text-slate-700">
                国内 {domesticNewsCount} 条
              </span>
              <span className="rounded-full border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs text-sky-700">
                国外 {globalNewsCount} 条
              </span>
              <a
                href="#subscribe"
                className="rounded-full border border-slate-200 bg-white px-4 py-1 text-xs text-slate-600 transition hover:text-slate-800"
              >
                加微信领每日去噪
              </a>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {visibleDailyNewsItems.map((item) => (
              <article
                key={item.id}
                className={`rounded-[26px] border p-6 shadow-[0_8px_20px_rgba(15,23,42,0.04)] ${newsCardToneByRegion[item.region]}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600">
                      {item.date}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] ${
                        item.region === "国内"
                          ? "bg-slate-100 text-slate-700"
                          : "bg-sky-50 text-sky-700"
                      }`}
                    >
                      {item.region}
                    </span>
                    {newsFeedback[item.id] && (
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] ${
                          newsFeedback[item.id] === "up"
                            ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                            : "border-amber-200 bg-amber-50 text-amber-700"
                        }`}
                      >
                        你的标记：{newsFeedback[item.id] === "up" ? "有用" : "不相关"}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-8 text-slate-900">{item.title}</h3>

                <div className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                  <p>
                    <span className="text-slate-400">发生了什么：</span>
                    {item.whatHappened}
                  </p>
                  <p>
                    <span className="text-slate-400">普通人是否值得学：</span>
                    {item.isWorthLearning}
                  </p>
                  <p>
                    <span className="text-slate-400">Agent 关联：</span>
                    {item.agentImpact}
                  </p>
                </div>

                <div
                  className={`mt-4 rounded-2xl border p-4 text-sm leading-6 text-slate-700 ${
                    item.region === "国内"
                      ? "border-slate-200/70 bg-slate-100/55"
                      : "border-sky-100/70 bg-sky-50/45"
                  }`}
                >
                  <span className="text-slate-400">今天先做：</span>
                  {item.todayAction}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNewsFeedback(item.id, "up")}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      newsFeedback[item.id] === "up"
                        ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 bg-white text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    有用
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNewsFeedback(item.id, "down")}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      newsFeedback[item.id] === "down"
                        ? "border-amber-300 bg-amber-50 text-amber-700"
                        : "border-slate-200 bg-white text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    不相关
                  </button>
                  <span className="text-[11px] text-slate-400">点一次记录，再点一次可取消。</span>
                </div>

                <p className="mt-4 text-sm text-slate-500">
                  <span className="text-slate-400">来源：</span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
                  >
                    {item.sourceName}
                  </a>
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllDailyNews((prev) => !prev)}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm text-slate-700 shadow-[0_6px_16px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:text-slate-900"
            >
              {showAllDailyNews ? "收起每日 10 条" : "展开查看全部 10 条"}
            </button>
          </div>
        </section>

        <section id="roles" className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-20">
          <div className="grid gap-5 md:grid-cols-2">
            {roleCards.map((card, index) => (
              <div
                key={card.title}
                className={`rounded-[30px] border border-slate-200/72 p-8 shadow-[0_8px_20px_rgba(15,23,42,0.038)] ${roleCardTones[index % roleCardTones.length]}`}
              >
                <p className="text-[10px] tracking-[0.08em] text-slate-400">状态自检</p>
                <h3 className="mt-3 text-[30px] font-semibold leading-[1.28] text-slate-900">{card.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                  {card.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="tools"
          className="bg-[linear-gradient(180deg,rgba(232,240,250,0.62),rgba(239,246,253,0.84))] py-16 md:py-20"
        >
          <div className="mx-auto max-w-[1120px] px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] tracking-[0.08em] text-slate-400">按人群选工具</p>
                <h2 className="mt-3 text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                  不同人群，不同起步方案
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                  每类只保留 2 个最实用工具，并补全上手时长、适用场景、起步动作、可复制提示词和避坑提醒。
                </p>
              </div>
              <a
                href="/start"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-600 transition hover:text-slate-800"
              >
                进入专属页
              </a>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {roleToolPacks.map((pack) => (
                <article
                  key={pack.role}
                  className={`rounded-[30px] border border-slate-200/70 p-7 shadow-[0_8px_20px_rgba(15,23,42,0.04)] ${
                    toolPackToneByRole[pack.role] ??
                    "bg-[linear-gradient(165deg,rgba(248,251,255,0.95),rgba(240,246,253,0.84))]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="max-w-[88%] text-[28px] font-semibold leading-[1.3] text-slate-900">
                      {pack.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] text-slate-500">
                        2 个起步工具
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-100/70 px-3 py-1 text-[11px] text-slate-700">
                        先易后难
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-500">{pack.intro}</p>

                  <div className="mt-6 space-y-4">
                    {pack.tools.map((tool, toolIndex) => {
                      const copyKey = `${pack.role}-${tool.name}`;
                      const sceneTags = splitScenes(tool.scene);

                      return (
                        <div
                          key={tool.name}
                          className="rounded-2xl border border-slate-200/70 bg-[#f8fafd] p-4 shadow-[0_4px_12px_rgba(15,23,42,0.025)] sm:p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">
                                {toolIndex + 1}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-lg font-semibold text-slate-800">{tool.name}</p>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                                      tool.level === "入门"
                                        ? "bg-slate-100 text-slate-700"
                                        : "bg-sky-50 text-sky-700"
                                    }`}
                                  >
                                    {tool.level}
                                  </span>
                                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] text-slate-500">
                                    {tool.eta}
                                  </span>
                                </div>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                  <span className="text-slate-400">适合做：</span>
                                  {tool.useFor}
                                </p>
                              </div>
                            </div>
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noreferrer"
                              className="shrink-0 pt-1 text-xs text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-700"
                            >
                              官方入口
                            </a>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {sceneTags.map((tag) => (
                              <span
                                key={`${tool.name}-${tag}`}
                                className="rounded-full border border-slate-200/75 bg-white/75 px-2.5 py-1 text-[11px] text-slate-500"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-slate-200/70 bg-white p-3">
                              <p className="text-xs text-slate-400">先做这一步</p>
                              <p className="mt-1 text-sm leading-6 text-slate-700">{tool.startAction}</p>
                            </div>
                            <div className="rounded-xl border border-slate-200/70 bg-[#f6f9fd] p-3">
                              <p className="text-xs text-slate-400">可直接复制提示词</p>
                              <p className="mt-1 max-h-[72px] overflow-hidden text-sm leading-6 text-slate-700">
                                {tool.promptTemplate}
                              </p>
                            </div>
                          </div>

                          {tool.caution && (
                            <div className="mt-3 rounded-xl border border-amber-200/60 bg-amber-50/60 p-3 text-sm leading-6 text-amber-900/90">
                              <span className="text-amber-700/85">小白注意：</span>
                              {tool.caution}
                            </div>
                          )}
                          {tool.note && (
                            <div className="mt-2 rounded-xl border border-slate-200/70 bg-white/85 p-3 text-sm leading-6 text-slate-600">
                              <span className="text-slate-400">使用说明：</span>
                              {tool.note}
                            </div>
                          )}

                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyPrompt(copyKey, tool.promptTemplate)}
                              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-700 transition hover:bg-slate-50"
                            >
                              {copiedPrompt === copyKey ? "已复制起步提示词" : "复制起步提示词"}
                            </button>
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-600 transition hover:text-slate-800"
                            >
                              打开官网
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="action-generator" className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">一键生成今日行动</p>
              <h2 className="mt-3 text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                选身份、选目标，直接给你今天该做什么
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                不用再纠结学哪个。我们按你的身份和目标，直接给“工具 + 模型 + 今日一步 + 可复制提示词”。
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] text-slate-500">
              先执行，再优化
            </span>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[28px] border border-slate-200/70 bg-white/84 p-6 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
              <p className="text-xs text-slate-400">第 1 步：填写你的情况</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-500">你的身份</span>
                  <select
                    value={actionRole}
                    onChange={(event) => setActionRole(event.target.value as ActionRole)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-300"
                  >
                    {actionRoleOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-500">今日目标</span>
                  <select
                    value={actionGoal}
                    onChange={(event) => setActionGoal(event.target.value as ActionGoal)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-300"
                  >
                    {actionGoalOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-500">可投入时间</span>
                  <select
                    value={actionTime}
                    onChange={(event) => setActionTime(event.target.value as ActionTime)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-300"
                  >
                    {actionTimeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-500">使用条件</span>
                  <select
                    value={actionAccess}
                    onChange={(event) => setActionAccess(event.target.value as ActionAccess)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-300"
                  >
                    {actionAccessOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                onClick={handleGenerateAction}
                className="mt-5 rounded-full border border-slate-200 bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                一键生成今日行动
              </button>
            </div>

            <div className="rounded-[28px] border border-slate-200/70 bg-white/84 p-6 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
              <p className="text-xs text-slate-400">第 2 步：按下面执行</p>
              {actionPlan ? (
                <>
                  <h3 className="mt-3 text-[28px] font-semibold leading-[1.25] text-slate-900">
                    {actionPlan.roleLabel} · {actionPlan.goalLabel} 今日行动
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-500">
                      时间预算：{actionPlan.timeLabel}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-500">
                      工具：{actionPlan.toolName}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-500">
                      模型：{actionPlan.modelName}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-slate-200/70 bg-[#f8fafd] p-4">
                      <p className="text-xs text-slate-400">今天先做这一步</p>
                      <p className="mt-1 text-sm leading-7 text-slate-700">{actionPlan.step}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200/70 bg-[#f8fafd] p-4">
                      <p className="text-xs text-slate-400">预期结果</p>
                      <p className="mt-1 text-sm leading-7 text-slate-700">{actionPlan.expected}</p>
                    </div>
                    <div className="rounded-xl border border-amber-200/60 bg-amber-50/60 p-4">
                      <p className="text-xs text-amber-700/85">小白注意</p>
                      <p className="mt-1 text-sm leading-7 text-amber-900/90">{actionPlan.caution}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200/70 bg-white p-4">
                      <p className="text-xs text-slate-400">可复制提示词</p>
                      <p className="mt-1 text-sm leading-7 text-slate-700">{actionPlan.prompt}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyActionPrompt}
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-700 transition hover:bg-slate-50"
                    >
                      {copiedActionPrompt ? "已复制提示词" : "复制今日提示词"}
                    </button>
                    <a
                      href={actionPlan.toolUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-700 transition hover:bg-slate-50"
                    >
                      打开工具
                    </a>
                    <a
                      href={actionPlan.modelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-700 transition hover:bg-slate-50"
                    >
                      打开模型入口
                    </a>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-sm text-slate-500">点击“一键生成今日行动”即可生成。</p>
              )}
            </div>
          </div>
        </section>

        <section
          id="models"
          className="mx-auto max-w-[1120px] bg-[linear-gradient(180deg,rgba(236,243,251,0.45),rgba(242,247,253,0.65))] px-5 py-16 md:px-8 md:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">大模型分类指南</p>
              <h2 className="mt-3 text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                什么人，什么时候，用哪种模型
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                覆盖写作、编程、图片、视频四大类。国内产品优先推荐；海外模型保留说明并标注使用条件。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {showModelList && (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] text-slate-500">
                  命中 {filteredModelItems.length} / {modelGuideItems.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  if (showModelList) setActiveModel(null);
                  setShowModelList((prev) => !prev);
                }}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-700 transition hover:bg-slate-50"
              >
                {showModelList ? "收起大模型列表" : "展开大模型列表"}
              </button>
            </div>
          </div>

          {showModelList ? (
            <>
          <div className="mt-8 rounded-[26px] border border-slate-200/70 bg-[linear-gradient(165deg,rgba(255,255,255,0.84),rgba(241,247,254,0.74))] p-4 shadow-[0_6px_14px_rgba(15,23,42,0.03)] md:p-5">
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 md:grid-cols-[1fr_auto]">
                <input
                  value={modelKeyword}
                  onChange={(event) => setModelKeyword(event.target.value)}
                  placeholder="搜索模型名 / 适合做什么 / 人群（如：编程、普通人、视频）"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-300"
                />

                <button
                  type="button"
                  onClick={() => {
                    setModelKeyword("");
                    setModelRegionFilter("全部");
                    setModelTypeFilter("全部");
                    setModelAudienceFilter("全部");
                    setModelAccessFilter("全部");
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 transition hover:text-slate-800"
                >
                  清空筛选
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">地区：</span>
                {regionOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModelRegionFilter(option)}
                    className={`rounded-full px-3 py-1.5 text-xs transition ${
                      modelRegionFilter === option
                        ? "border border-slate-300 bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">类型：</span>
                {typeOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModelTypeFilter(option)}
                    className={`rounded-full px-3 py-1.5 text-xs transition ${
                      modelTypeFilter === option
                        ? "border border-slate-300 bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">人群：</span>
                {audienceOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModelAudienceFilter(option)}
                    className={`rounded-full px-3 py-1.5 text-xs transition ${
                      modelAudienceFilter === option
                        ? "border border-slate-300 bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">可用条件：</span>
                {accessOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModelAccessFilter(option)}
                    className={`rounded-full px-3 py-1.5 text-xs transition ${
                      modelAccessFilter === option
                        ? "border border-slate-300 bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <p>
              当前显示 {filteredModelItems.length} 个模型
              {hasModelFilter ? "（已应用筛选）" : ""}
            </p>
            <p>点击卡片可展开详情</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {filteredModelItems.map((item) => (
              <article
                key={item.modelName}
                role="button"
                tabIndex={0}
                onClick={() => setActiveModel(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveModel(item);
                  }
                }}
                className={`group cursor-pointer rounded-[28px] border p-6 shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-[0_12px_24px_rgba(15,23,42,0.07)] ${
                  item.region === "国内"
                    ? "border-slate-200/70 bg-[linear-gradient(165deg,rgba(250,252,255,0.95),rgba(242,247,252,0.84))]"
                    : "border-sky-100/70 bg-[linear-gradient(165deg,rgba(246,251,255,0.95),rgba(239,245,253,0.84))]"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] text-slate-500">
                    {item.modelType}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] ${
                      item.region === "国内"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-sky-50 text-sky-700"
                    }`}
                  >
                    {item.region}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] ${
                      item.accessNote
                        ? "bg-amber-50 text-amber-700"
                        : "bg-sky-50 text-sky-700"
                    }`}
                  >
                    {item.accessNote ? "需条件" : "可直接用"}
                  </span>
                </div>

                <h3 className="mt-3 text-[26px] font-semibold leading-[1.25] text-slate-900">{item.modelName}</h3>

                <div className="mt-3 space-y-1.5 text-sm leading-7 text-slate-600">
                  <p>
                    <span className="text-slate-400">适合做：</span>
                    {item.bestFor}
                  </p>
                  <p>
                    <span className="text-slate-400">适合人群：</span>
                    {item.people}
                  </p>
                </div>

                <p className="mt-4 text-xs text-slate-400">点击卡片查看完整详情</p>
              </article>
            ))}
          </div>

          {filteredModelItems.length === 0 && (
            <div className="mt-6 rounded-[24px] border border-slate-200/70 bg-white/75 p-8 text-center">
              <p className="text-base font-medium text-slate-700">没有匹配到结果</p>
              <p className="mt-2 text-sm text-slate-500">你可以先点“清空筛选”，或者换个关键词试试。</p>
            </div>
          )}
            </>
          ) : (
            <div className="mt-8 rounded-[24px] border border-slate-200/70 bg-white/75 p-6 text-sm text-slate-500">
              模型列表已收起。你想看时，点右上角“展开大模型列表”即可。
            </div>
          )}
        </section>

        <section id="subscribe" className="mx-auto max-w-[1120px] px-5 pb-10 md:px-8 md:pb-16">
          <p className="text-[10px] tracking-[0.08em] text-slate-400">每日平静交付</p>
          <h2 className="mt-3 text-[42px] font-semibold leading-[1.2] text-slate-900 md:text-[56px]">
            每天清晨 8 点
            <br />
            在微信遇见平静
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            我们只推送真正有用的判断：2 条国内 + 1 条国外，再给你 1 条今天就能做的动作建议。
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div className="rounded-[32px] border border-slate-700/16 bg-[#1a2b4a]/94 p-8 text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5">
                  <p className="text-sm font-medium">每天 3 条去噪</p>
                  <p className="mt-2 text-xs leading-6 text-slate-300/95">不刷屏，不灌水，只发“该看什么、可忽略什么”。</p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5">
                  <p className="text-sm font-medium">动作建议直达</p>
                  <p className="mt-2 text-xs leading-6 text-slate-300/95">每天 1 条可执行动作，帮助你把信息变成结果。</p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/45 bg-white/92 p-5 text-slate-900 shadow-[0_6px_14px_rgba(15,23,42,0.08)]">
                <p className="text-[10px] tracking-[0.08em] text-slate-400">微信号</p>
                <p className="mt-2 text-2xl font-semibold">{wechatId}</p>
                <p className="mt-1 text-xs text-slate-500">搜索微信号添加好友，备注“去焦 AI”优先通过</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                  >
                    {copied ? "已复制微信号" : "复制微信号"}
                  </button>
                  <button
                    type="button"
                    onClick={openWechat}
                    className="rounded-full border border-slate-300/85 bg-slate-100 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200/85"
                  >
                    打开微信去添加
                  </button>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[320px] lg:translate-y-2">
              <div className="rounded-[44px] border-[7px] border-[#10213f] bg-white/96 px-4 py-5 shadow-[0_16px_28px_rgba(15,23,42,0.14)]">
                <div className="mx-auto mb-4 h-1.5 w-24 rounded-full bg-slate-200" />
                <p className="text-[10px] tracking-[0.08em] text-slate-400">晨间摘要</p>

                <div className="mt-3 rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">08:00 已送达</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">今日判断：先做高频 ROI 工作流</p>
                </div>

                <div className="mt-3 rounded-2xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">快速摘要</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">今天不追参数榜单，先把会议纪要与邮件流程交给 AI。</p>
                </div>

                <div className="mt-3 rounded-2xl bg-[#132542] p-3 text-white">
                  <p className="text-xs text-slate-300">今日动作</p>
                  <p className="mt-1 text-sm">把你今天的一段文字交给 AI，改写 3 个版本。</p>
                </div>
              </div>

              <div className="absolute -right-7 top-32 rounded-2xl border border-slate-200/65 bg-white/84 px-3 py-2 text-[10px] leading-5 text-slate-500 shadow-[0_6px_14px_rgba(15,23,42,0.06)] backdrop-blur-sm">
                每天早上 8 点
                <br />
                推送 1 条核心判断
              </div>
            </div>
          </div>
        </section>

        {activeModel && (
          <div className="fixed inset-0 z-50 flex items-end justify-center p-4 md:items-center md:p-8">
            <button
              type="button"
              aria-label="关闭模型详情"
              className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
              onClick={() => setActiveModel(null)}
            />

            <div className="relative z-10 w-full max-w-3xl rounded-[30px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_64px_rgba(15,23,42,0.24)] md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] text-slate-500">
                      {activeModel.modelType}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] ${
                        activeModel.region === "国内"
                          ? "bg-slate-100 text-slate-700"
                          : "bg-sky-50 text-sky-700"
                      }`}
                    >
                      {activeModel.region}
                    </span>
                  </div>
                  <h3 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">
                    {activeModel.modelName}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModel(null)}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs text-slate-600 transition hover:text-slate-900"
                >
                  关闭
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/70 bg-[#f8fafd] p-4">
                  <p className="text-xs text-slate-400">适合做什么</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{activeModel.bestFor}</p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 bg-[#f8fafd] p-4">
                  <p className="text-xs text-slate-400">适合人群</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{activeModel.people}</p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 bg-[#f8fafd] p-4">
                  <p className="text-xs text-slate-400">什么时候用</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{activeModel.whenToUse}</p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 bg-[#f8fafd] p-4">
                  <p className="text-xs text-slate-400">什么时候别用</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{activeModel.avoidWhen}</p>
                </div>
              </div>

              {activeModel.accessNote && (
                <div className="mt-4 rounded-2xl border border-amber-200/60 bg-amber-50/70 p-4 text-sm leading-7 text-amber-900/90">
                  <span className="font-medium text-amber-700">使用条件：</span>
                  {activeModel.accessNote}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={activeModel.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  打开官方入口
                </a>
                <button
                  type="button"
                  onClick={() => setActiveModel(null)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
                >
                  返回列表
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="relative border-t border-slate-200/75 bg-[#f4f7fc]">
        <div className="mx-auto max-w-[1120px] px-5 py-10 md:px-8 md:py-14">
          <div className="grid gap-8 text-sm text-slate-500 sm:grid-cols-2 md:grid-cols-5">
            <div>
              <p className="font-semibold text-slate-900">去焦 AI</p>
              <p className="mt-3 leading-7">给普通人、创作者、主播和上班族，一个不慌的 AI 判断入口。</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">产品</p>
              <p className="mt-3">今日报告</p>
              <p className="mt-2">人群入口</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">资源</p>
              <p className="mt-3">历史判断</p>
              <p className="mt-2">方法论</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">关于</p>
              <p className="mt-3">项目介绍</p>
              <p className="mt-2">联系我们</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.08em] text-slate-400">条款</p>
              <p className="mt-3">隐私说明</p>
              <p className="mt-2">服务条款</p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200/75 pt-6 text-[10px] tracking-[0.08em] text-slate-400">
            © 2026 去焦 AI · 安静判断，稳定行动。
          </div>
        </div>
      </footer>
    </div>
  );
}
