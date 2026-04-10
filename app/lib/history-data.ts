import { RoleKey } from "./role-data";

export type HistoryItem = {
  id: string;
  date: string;
  title: string;
  summary: string;
  relevant: "全部人群" | RoleKey;
  action: string;
};

export const historyItems: HistoryItem[] = [
  {
    id: "2026-03-25-1",
    date: "2026-03-25",
    title: "不是每个新模型都要当天学习",
    summary: "先判断是否和你的工作场景有关，再决定是否投入时间。",
    relevant: "全部人群",
    action: "今天只保留 1 条与你场景直接相关的更新。",
  },
  {
    id: "2026-03-24-1",
    date: "2026-03-24",
    title: "普通人先从高频小任务建立信心",
    summary: "与其刷更多 AI 新闻，不如让 AI 帮你改写一次常用消息。",
    relevant: "ordinary",
    action: "找一条常发消息，让 AI 给你 3 个版本。",
  },
  {
    id: "2026-03-23-1",
    date: "2026-03-23",
    title: "创作者别只看工具演示，先做产出闭环",
    summary: "选题、标题、首段、结尾，这四步跑通比追新更有效。",
    relevant: "creator",
    action: "拿 1 条旧内容，用 AI 重写标题并发布测试。",
  },
  {
    id: "2026-03-22-1",
    date: "2026-03-22",
    title: "主播先优化直播前后，不急着卷实时 AI 特效",
    summary: "直播前脚本和直播后复盘，才是最稳的效率提升点。",
    relevant: "streamer",
    action: "用 AI 生成今晚直播开场的 3 段话术。",
  },
  {
    id: "2026-03-21-1",
    date: "2026-03-21",
    title: "上班族先吃透会议纪要和邮件回复",
    summary: "这两个场景最常见，提升快、风险低、可复用。",
    relevant: "office",
    action: "把今天会议记录丢给 AI，输出 3 条结论 + 3 个待办。",
  },
  {
    id: "2026-03-20-1",
    date: "2026-03-20",
    title: "你看到的是别人结果，不是别人练习过程",
    summary: "不要拿自己第 1 次尝试，和别人第 100 次结果比较。",
    relevant: "全部人群",
    action: "今天只做 1 次小练习，不做横向比较。",
  },
  {
    id: "2026-03-19-1",
    date: "2026-03-19",
    title: "先固定 1 到 2 个工具，再谈组合工作流",
    summary: "频繁切换工具会放大焦虑，稳定流程才会积累手感。",
    relevant: "全部人群",
    action: "删掉 1 个你一个月没打开过的 AI 工具收藏。",
  },
];

