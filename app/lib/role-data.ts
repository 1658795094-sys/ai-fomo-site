export type RoleKey = "ordinary" | "creator" | "streamer" | "office";

export type RoleContent = {
  key: RoleKey;
  name: string;
  oneLine: string;
  focus: string;
  ignore: string;
  todayAction: string;
  template: string;
};

export const roleOrder: RoleKey[] = ["ordinary", "creator", "streamer", "office"];

export const roleData: Record<RoleKey, RoleContent> = {
  ordinary: {
    key: "ordinary",
    name: "普通人",
    oneLine: "不用追所有更新，只要先会用最能帮到自己的那一小部分。",
    focus: "优先关注日常高频任务：写消息、查资料、整理信息、做简单总结。",
    ignore: "和你当下生活无关的模型参数、榜单排名、复杂技术细节。",
    todayAction: "把你今天要发的一段文字交给 AI，改写 3 个更清晰版本。",
    template:
      "请把下面这段话改写成 3 个版本：1）更简洁；2）更礼貌；3）更自然口语化。原文：",
  },
  creator: {
    key: "creator",
    name: "创作者",
    oneLine: "少刷工具，多把 AI 用在选题、标题、文案这些产出环节。",
    focus: "优先关注内容效率：选题发散、标题优化、脚本大纲、内容复盘。",
    ignore: "短期热度很高但和你内容生产链路无关的新工具。",
    todayAction: "拿你最近一条内容，用 AI 生成 5 个新标题并选 1 个发布。",
    template:
      "你是内容策划助手，请基于这条内容给我 5 个标题：2 个稳妥、2 个抓眼、1 个争议型。内容如下：",
  },
  streamer: {
    key: "streamer",
    name: "主播",
    oneLine: "先让 AI 帮你提高直播前后效率，不必一上来追复杂玩法。",
    focus: "优先关注直播全流程提效：开播标题、话术结构、私域回复、复盘总结。",
    ignore: "和你直播场景不相关的跨领域 AI 用法，特别是看起来高级但难落地的内容。",
    todayAction: "用 AI 生成今晚直播的 3 段开场话术，先试用其中 1 段。",
    template:
      "请根据我的直播主题，给我 3 段开场话术：1）热情型；2）专业型；3）轻松互动型。直播主题：",
  },
  office: {
    key: "office",
    name: "上班族",
    oneLine: "只盯住和工作直接相关的 AI 用法，先省时间，再谈进阶。",
    focus: "优先关注办公场景：会议纪要、邮件回复、汇报梳理、表格整理。",
    ignore: "与你岗位无关的行业热点和需要大量学习成本的复杂工作流。",
    todayAction: "把今天一段会议记录贴给 AI，产出“3 条结论 + 3 个待办”。",
    template:
      "请把下面这段会议记录整理成：1）3 条关键结论；2）3 个可执行待办（含负责人和截止时间建议）。会议记录：",
  },
};

