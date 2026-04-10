import { RoleKey } from "./role-data";

export type RoleTool = {
  name: string;
  level: "入门" | "进阶";
  eta: string;
  scene: string;
  useFor: string;
  startAction: string;
  promptTemplate: string;
  url: string;
  note?: string;
  caution?: string;
};

export type RoleToolPack = {
  role: RoleKey;
  title: string;
  intro: string;
  tools: RoleTool[];
};

export const roleToolPacks: RoleToolPack[] = [
  {
    role: "ordinary",
    title: "普通人：先解决日常表达与信息整理",
    intro: "不用学复杂工作流，先把高频小任务交给 AI。",
    tools: [
      {
        name: "通义",
        level: "入门",
        eta: "5 分钟见效",
        scene: "微信消息、日常沟通、简单解释",
        useFor: "改写消息、润色表达、快速解释概念",
        startAction: "把今天要发的一段话改成“简洁版+礼貌版”。",
        promptTemplate:
          "请把这段话改成两个版本：1）简洁直接；2）礼貌自然。保留原意，不要啰嗦。原文：",
        url: "https://tongyi.aliyun.com/",
        caution: "先从你今天真实要发的内容开始，不要空想练习。",
      },
      {
        name: "Kimi",
        level: "入门",
        eta: "10 分钟见效",
        scene: "长文章速读、资料提炼、会议纪要",
        useFor: "长文总结、资料归纳、快速提炼重点",
        startAction: "上传一篇文章，输出“3个重点+1个可执行建议”。",
        promptTemplate:
          "请阅读以下内容，输出：1）3个关键结论；2）1条今天可执行建议；3）一句话总结。内容如下：",
        url: "https://kimi.moonshot.cn/",
        caution: "摘要后一定自己过一遍，确认信息没有被误解。",
      },
    ],
  },
  {
    role: "creator",
    title: "创作者：先提升选题、标题和脚本效率",
    intro: "先让 AI 变成内容助手，再考虑进阶玩法。",
    tools: [
      {
        name: "豆包",
        level: "入门",
        eta: "8 分钟见效",
        scene: "选题发散、脚本大纲、短内容策划",
        useFor: "选题发散、脚本大纲、评论区灵感提炼",
        startAction: "用同一主题生成5个角度，选1个今天就发。",
        promptTemplate:
          "你是内容策划助手。围绕这个主题给我5个内容角度：2个稳妥、2个抓眼、1个反常识。主题：",
        url: "https://www.doubao.com/",
        caution: "只选一个角度执行，别一次开太多题导致拖延。",
      },
      {
        name: "通义",
        level: "进阶",
        eta: "10 分钟见效",
        scene: "标题迭代、文案重写、多版本对比",
        useFor: "标题迭代、文案重写、多版本对比",
        startAction: "拿最近一条内容生成“稳妥/抓眼/争议”3类标题。",
        promptTemplate:
          "基于这条内容，生成3组标题：稳妥型3个、抓眼型3个、争议型2个，并给出推荐顺序。内容：",
        url: "https://tongyi.aliyun.com/",
        caution: "标题先测点击，再决定长期风格，不要凭感觉。",
      },
    ],
  },
  {
    role: "streamer",
    title: "主播：先提高开播前后效率",
    intro: "先做能立刻提升直播节奏的动作，不追复杂玩法。",
    tools: [
      {
        name: "通义",
        level: "入门",
        eta: "5 分钟见效",
        scene: "开播话术、私域回复、直播复盘",
        useFor: "直播开场话术、私域回复、复盘总结",
        startAction: "让 AI 生成3种开场话术，今晚实测1种。",
        promptTemplate:
          "根据我的直播主题，写3版开场话术：热情型/专业型/互动型。每版不超过120字。主题：",
        url: "https://tongyi.aliyun.com/",
        caution: "先实测1版话术，拿数据再优化，别只在纸上改。",
      },
      {
        name: "Kimi",
        level: "进阶",
        eta: "12 分钟见效",
        scene: "直播记录整理、复盘模板输出",
        useFor: "直播脚本整理、素材归档、总结提炼",
        startAction: "把上场直播记录整理为“亮点/问题/改进”三栏。",
        promptTemplate:
          "请把这段直播记录整理成三栏：亮点、问题、改进动作（每栏至少3条）。记录：",
        url: "https://kimi.moonshot.cn/",
        caution: "复盘要带“下次动作”，只总结不行动没价值。",
      },
    ],
  },
  {
    role: "office",
    title: "上班族：先盯住会议、邮件、汇报",
    intro: "只做和岗位直接相关的 AI 应用，先省时间再谈进阶。",
    tools: [
      {
        name: "Kimi",
        level: "入门",
        eta: "8 分钟见效",
        scene: "会议纪要、文档总结、任务拆解",
        useFor: "会议纪要、文档总结、资料速读",
        startAction: "今天把一段会议记录变成“结论+待办+负责人”。",
        promptTemplate:
          "请把这段会议记录整理为：1）3条结论；2）待办事项（含负责人和截止时间建议）。内容：",
        url: "https://kimi.moonshot.cn/",
        caution: "负责人和截止时间必须你自己确认后再发送。",
      },
      {
        name: "通义",
        level: "进阶",
        eta: "6 分钟见效",
        scene: "邮件优化、汇报润色、结构化表达",
        useFor: "邮件优化、汇报润色、结构化表达",
        startAction: "把明天汇报改成“结论先行”版本。",
        promptTemplate:
          "请把这段汇报改成“结论先行”结构：先结论、再依据、最后下一步。控制在300字内。原文：",
        url: "https://tongyi.aliyun.com/",
        caution: "先让 AI 出骨架，再由你补充业务细节。",
      },
    ],
  },
];
