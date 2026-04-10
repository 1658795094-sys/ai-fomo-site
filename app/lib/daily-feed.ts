export type DailyFeedItem = {
  tag: string;
  title: string;
  summary: string;
  audience: string;
  reason: string;
  action: string;
  sourceName: string;
  sourceUrl: string;
};

export type DailyFeedData = {
  dateLabel: string;
  brief: string;
  items: DailyFeedItem[];
};

export const dailyFeed: DailyFeedData = {
  dateLabel: "2026年4月7日",
  brief:
    "AI 仍在快速迭代，但日常工作里先抓高频 ROI 场景，比盯每一次参数变化更有价值。",
  items: [
    {
      tag: "建议关注",
      title: "Kimi 长文档总结",
      summary:
        "在长文档提炼、会议纪要整理场景里，稳定性和速度都在提升，普通用户上手门槛低。",
      audience: "上班族 / 创作者",
      reason: "这是高频刚需场景，能直接减少阅读和整理时间。",
      action: "今天动作：把一份 2000 字以上文档交给 Kimi，输出 3 条可执行要点。",
      sourceName: "Kimi 官网",
      sourceUrl: "https://kimi.moonshot.cn/",
    },
    {
      tag: "建议忽略",
      title: "模型跑分榜单变化",
      summary:
        "榜单每天会波动，但对多数非技术用户的日常任务（写作、汇总、表格）影响不大。",
      audience: "普通人 / 非技术岗位",
      reason: "追榜单很容易焦虑，但短期通常不会改变你的实际结果。",
      action: "今天动作：把原本刷资讯的 20 分钟，改成优化一个固定工作流程。",
      sourceName: "LMArena 排行",
      sourceUrl: "https://lmarena.ai/",
    },
    {
      tag: "暂不必跟",
      title: "Midjourney V7",
      summary:
        "图像质量升级对设计岗位价值高，但对非视觉岗位不属于必须立刻投入的更新。",
      audience: "创作者 / 视觉岗位",
      reason: "你只有在真实设计任务里测试，才知道它是否能带来效率提升。",
      action: "今天动作：如果今天有视觉任务，再花 15 分钟对比 V6 与 V7 出图结果。",
      sourceName: "Midjourney 官网",
      sourceUrl: "https://www.midjourney.com/",
    },
  ],
};
