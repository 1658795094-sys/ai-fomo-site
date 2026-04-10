export type DailyNewsItem = {
  id: string;
  date: string;
  region: "国内" | "国外";
  title: string;
  whatHappened: string;
  isWorthLearning: string;
  agentImpact: string;
  todayAction: string;
  sourceName: string;
  sourceUrl: string;
};

export const DAILY_NEWS_UPDATED_AT = "2026-04-10";

export const dailyNewsItems: DailyNewsItem[] = [
  {
    id: "cn-01",
    date: "2026-04-01",
    region: "国内",
    title: "腾讯云第三方模型 Anthropic 兼容接口更新，支持 GLM-5 / Kimi K2.5 / MiniMax M2.5",
    whatHappened:
      "腾讯云文档最近更新时间为 2026-04-01，第三方模型 Anthropic 兼容接口支持 GLM-5、Kimi K2.5、MiniMax M2.5，并给出接入 Claude Code 的说明。",
    isWorthLearning:
      "普通人值不值得学：中等。小白不用立刻学接口，但要知道国内已经能用同一套调用方式接入多模型。",
    agentImpact:
      "Agent 关联：高。对“一个 Agent 切换多个模型”的稳定落地很关键。",
    todayAction:
      "如果你在用 Claude Code / Cline / Cursor，今天先固定 1 个任务，仅测试一次“国内 Anthropic 兼容接口”链路。",
    sourceName: "腾讯云｜第三方大模型 Anthropic 兼容接口",
    sourceUrl: "https://cloud.tencent.com/document/product/1772/130011",
  },
  {
    id: "cn-02",
    date: "2026-03-25",
    region: "国内",
    title: "腾讯云 Token Plan 更新，国产主流模型可统一订阅切换",
    whatHappened:
      "腾讯云 Token Plan 文档最近更新时间为 2026-03-25，明确可在一个套餐下切换 Hunyuan、GLM-5、Kimi K2.5、MiniMax M2.5 等模型。",
    isWorthLearning:
      "普通人值不值得学：值得。你不用盲追模型名，重点是建立“同预算下按任务切模型”的意识。",
    agentImpact:
      "Agent 关联：高。套餐化 + 多模型切换能明显降低 Agent 试错成本。",
    todayAction:
      "选一个固定任务（如“会后纪要转行动清单”），只对比 2 个模型输出，不要一次测太多。",
    sourceName: "腾讯云｜Token Plan 套餐概览",
    sourceUrl: "https://cloud.tencent.com/document/product/1772/129449/",
  },
  {
    id: "cn-03",
    date: "2026-03-18",
    region: "国内",
    title: "MiniMax 发布 M2.7，强化 Agent Teams 与复杂任务执行",
    whatHappened:
      "MiniMax 在 2026-03-18 发布 M2.7，强调自进化、Agent Teams、复杂技能协同和动态工具搜索能力。",
    isWorthLearning:
      "普通人值不值得学：值得关注。你不需要看跑分，重点看它能不能一次做完你的真实多步骤任务。",
    agentImpact:
      "Agent 关联：高。官方核心叙事就是面向 Agent 任务复杂度升级。",
    todayAction:
      "把你手里一个“至少 3 步”的任务交给模型，观察是否能减少来回追问。",
    sourceName: "MiniMax News｜MiniMax M2.7",
    sourceUrl: "https://www.minimax.io/news/minimax-m27-en",
  },
  {
    id: "cn-04",
    date: "2026-03-01",
    region: "国内",
    title: "腾讯云第三方模型 OpenAI 兼容接口新增 GLM-5 / Kimi K2.5 / MiniMax M2.5",
    whatHappened:
      "腾讯云第三方大模型 OpenAI 兼容接口文档最近更新时间为 2026-03-01，新增多款 2026 年模型与预览型号。",
    isWorthLearning:
      "普通人值不值得学：值得。核心价值是你未来换模型不必大改流程。",
    agentImpact:
      "Agent 关联：高。统一 OpenAI 兼容层，是做 Agent 的基础设施能力。",
    todayAction:
      "今天先把你常用提示词固定下来，并用两种模型各跑 1 次，记录差异。",
    sourceName: "腾讯云｜第三方大模型 OpenAI 兼容接口",
    sourceUrl: "https://cloud.tencent.com/document/product/1772/128806",
  },
  {
    id: "cn-05",
    date: "2026-02-12",
    region: "国内",
    title: "智谱发布 GLM-5（发布说明），主打 Agent 工程与复杂系统任务",
    whatHappened:
      "Z.AI 发布说明页面显示，GLM-5 在 2026-02-12 发布，定位复杂工程与长链路 Agent 任务。",
    isWorthLearning:
      "普通人值不值得学：值得关注。你未必立刻用 GLM-5，但可以把它当成“国内高强度任务”备选项。",
    agentImpact:
      "Agent 关联：高。GLM-5 的定位本身就是 Agent 工程底座能力。",
    todayAction:
      "如果你有技术同伴，今天做 1 次 GLM-5 与 Kimi/DeepSeek 的同任务对比。",
    sourceName: "Z.AI Developer Docs｜New Released",
    sourceUrl: "https://docs.z.ai/release-notes/new-released",
  },
  {
    id: "cn-06",
    date: "2026-01-27",
    region: "国内",
    title: "Kimi K2.5 上线，多模态 + 256K 上下文 + 思考模式",
    whatHappened:
      "Kimi 官方文档给出 K2.5 发布说明（2026-01-27），支持视觉+文本输入、思考模式与 Agent 任务，提供 256K 上下文。",
    isWorthLearning:
      "普通人值不值得学：值得。尤其创作者和上班族，长上下文对“长文整理/素材归纳”很实用。",
    agentImpact:
      "Agent 关联：高。官方把 K2.5 定位成对话与 Agent 双场景模型。",
    todayAction:
      "拿一篇 2000 字文章，要求输出“3 个重点 + 1 条今天动作”，看是否一次达标。",
    sourceName: "Kimi API｜Kimi K2.5 快速开始",
    sourceUrl: "https://platform.moonshot.cn/docs/guide/kimi-k2-5-quickstart",
  },
  {
    id: "cn-07",
    date: "2025-12-01",
    region: "国内",
    title: "DeepSeek-V3.2 正式版发布，强调推理与 Agent 工具调用",
    whatHappened:
      "DeepSeek 官方更新日志显示 2025-12-01 升级到 V3.2，并强调思考模式与工具调用结合能力。",
    isWorthLearning:
      "普通人值不值得学：值得关注。对“复杂问题拆解+执行”场景，V3.2 的思考能力更有参考价值。",
    agentImpact:
      "Agent 关联：高。官方明示该版本面向 Agent 场景优化。",
    todayAction:
      "把你最近一个多步骤任务交给 DeepSeek，观察是否能减少中途纠错次数。",
    sourceName: "DeepSeek API Docs｜Change Log",
    sourceUrl: "https://api-docs.deepseek.com/updates/",
  },
  {
    id: "global-01",
    date: "2026-03-05",
    region: "国外",
    title: "OpenAI 发布 GPT-5.4，强化专业工作与原生 computer-use",
    whatHappened:
      "OpenAI 于 2026-03-05 发布 GPT-5.4，覆盖 ChatGPT、API、Codex，并强调 1M 上下文与原生 computer-use。",
    isWorthLearning:
      "普通人值不值得学：按访问条件。能稳定访问海外服务可关注；不稳定访问就先用国内模型替代。",
    agentImpact:
      "Agent 关联：高。computer-use + 工具检索能力对跨应用 Agent 很关键。",
    todayAction:
      "如果你能稳定访问，先拿一个重复办公任务做端到端测试；不能稳定访问则先跳过。",
    sourceName: "OpenAI｜Introducing GPT-5.4",
    sourceUrl: "https://openai.com/index/introducing-gpt-5-4/",
  },
  {
    id: "global-02",
    date: "2026-02-17",
    region: "国外",
    title: "Anthropic 发布 Claude Sonnet 4.6，成为默认 Sonnet 模型",
    whatHappened:
      "Anthropic 于 2026-02-17 发布 Sonnet 4.6，覆盖 coding、computer use、agent planning，并提供 1M 上下文（beta）。",
    isWorthLearning:
      "普通人值不值得学：按访问条件。能稳定访问再学，不要为追新模型增加焦虑。",
    agentImpact:
      "Agent 关联：高。长上下文 + 规划能力，对多步骤 Agent 任务更友好。",
    todayAction:
      "如果你能稳定访问，挑一个“长文总结+改写”任务，比较 Sonnet 4.6 与国内模型差异。",
    sourceName: "Anthropic｜Introducing Claude Sonnet 4.6",
    sourceUrl: "https://www.anthropic.com/news/claude-sonnet-4-6?hsLang=en",
  },
  {
    id: "global-03",
    date: "2025-12-17",
    region: "国外",
    title: "Google Gemini API 最近公开更新：Gemini 3 Flash Preview",
    whatHappened:
      "Google Gemini API Release Notes 显示最近公开模型更新为 2025-12-17 的 Gemini 3 Flash Preview（截至 2026-04-10 未见更新条目）。",
    isWorthLearning:
      "普通人值不值得学：一般。普通用户知道趋势即可，重点还是先把手里任务跑通。",
    agentImpact:
      "Agent 关联：中高。Google 生态的工具链能力适合做检索、实时信息与多模态流程。",
    todayAction:
      "如果你主要在国内使用，先把它当行业参考，不要作为唯一工作流依赖。",
    sourceName: "Google AI｜Gemini API Release Notes",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/changelog",
  },
];
