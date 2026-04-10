export type ModelGuideItem = {
  modelType: string;
  modelName: string;
  region: "国内" | "国外";
  bestFor: string;
  people: string;
  whenToUse: string;
  avoidWhen: string;
  officialUrl: string;
  accessNote?: string;
};

export const modelGuideItems: ModelGuideItem[] = [
  // -----------------------------
  // 国内：通用/写作
  // -----------------------------
  {
    modelType: "通用对话",
    modelName: "通义千问",
    region: "国内",
    bestFor: "日常问答、文案改写、办公表达",
    people: "普通人 / 上班族 / 创作者",
    whenToUse: "你需要快速得到可读、可发、可执行的文本内容时",
    avoidWhen: "要求非常长文档深度提炼时",
    officialUrl: "https://tongyi.aliyun.com/",
  },
  {
    modelType: "长文档处理",
    modelName: "Kimi",
    region: "国内",
    bestFor: "长文总结、资料提炼、会议纪要",
    people: "上班族 / 学生 / 创作者",
    whenToUse: "你要处理 2000 字以上内容并提取重点时",
    avoidWhen: "只需一句话问答时（会有些重）",
    officialUrl: "https://kimi.moonshot.cn/",
  },
  {
    modelType: "内容创作",
    modelName: "豆包",
    region: "国内",
    bestFor: "选题发散、脚本结构、评论区灵感整理",
    people: "创作者 / 主播",
    whenToUse: "你需要批量产出标题、角度、脚本大纲时",
    avoidWhen: "你只需要简单润色一句话时",
    officialUrl: "https://www.doubao.com/",
  },
  {
    modelType: "通用写作",
    modelName: "文心一言",
    region: "国内",
    bestFor: "通用问答、办公写作、学习解释",
    people: "普通人 / 上班族",
    whenToUse: "你需要中文解释、写作和改写时",
    avoidWhen: "你只做极短文本且对速度要求极高时",
    officialUrl: "https://yiyan.baidu.com/",
  },

  // -----------------------------
  // 国内：编程
  // -----------------------------
  {
    modelType: "推理/代码",
    modelName: "DeepSeek",
    region: "国内",
    bestFor: "逻辑推理、代码解释、问题拆解",
    people: "技术岗 / 进阶用户",
    whenToUse: "你需要严谨推理和分步骤分析时",
    avoidWhen: "你只想快速生成短文案时",
    officialUrl: "https://www.deepseek.com/",
  },
  {
    modelType: "编程助手",
    modelName: "通义灵码",
    region: "国内",
    bestFor: "代码补全、注释生成、报错定位",
    people: "程序员 / 技术团队",
    whenToUse: "你在 IDE 里高频写代码、修 bug 时",
    avoidWhen: "你完全不写代码时",
    officialUrl: "https://tongyi.aliyun.com/lingma",
  },
  {
    modelType: "编程助手",
    modelName: "MarsCode",
    region: "国内",
    bestFor: "代码生成、重构建议、工程片段改写",
    people: "程序员 / 学习编程人群",
    whenToUse: "你需要快速生成样板代码并二次修改时",
    avoidWhen: "你没有代码上下文就盲目全量生成时",
    officialUrl: "https://www.marscode.com/",
  },
  {
    modelType: "编程模型",
    modelName: "CodeGeeX",
    region: "国内",
    bestFor: "多语言代码补全、解释与问答",
    people: "程序员 / 技术岗",
    whenToUse: "你需要中英文混合代码辅助时",
    avoidWhen: "你只做文案写作时",
    officialUrl: "https://codegeex.cn/",
  },

  // -----------------------------
  // 国内：图片/视频
  // -----------------------------
  {
    modelType: "图片生成",
    modelName: "通义万相",
    region: "国内",
    bestFor: "海报草图、配图、风格尝试",
    people: "创作者 / 设计相关岗位",
    whenToUse: "你需要快速出多版视觉草稿时",
    avoidWhen: "你没有明确视觉目标时",
    officialUrl: "https://tongyi.aliyun.com/wanxiang/",
  },
  {
    modelType: "图片/视频创作",
    modelName: "即梦 AI",
    region: "国内",
    bestFor: "短视频素材、图片创意、视觉脚本验证",
    people: "创作者 / 主播",
    whenToUse: "你要做短内容封面和视频素材时",
    avoidWhen: "你只需要纯文本输出时",
    officialUrl: "https://jimeng.jianying.com/",
  },
  {
    modelType: "视频生成",
    modelName: "可灵 AI",
    region: "国内",
    bestFor: "文生视频、图生视频、短视频创意片段",
    people: "创作者 / 主播 / 营销团队",
    whenToUse: "你要快速验证视频创意、做开场片段时",
    avoidWhen: "你没有明确镜头和脚本目标时",
    officialUrl: "https://klingai.com/",
  },
  {
    modelType: "视频生成",
    modelName: "Vidu",
    region: "国内",
    bestFor: "创意短视频片段、多镜头视觉尝试",
    people: "创作者 / 视觉岗位",
    whenToUse: "你要快速迭代不同镜头风格时",
    avoidWhen: "你当前主要需求是文本办公时",
    officialUrl: "https://www.vidu.studio/",
  },

  // -----------------------------
  // 国外：通用/写作
  // -----------------------------
  {
    modelType: "通用助手（海外）",
    modelName: "ChatGPT",
    region: "国外",
    bestFor: "多场景对话、写作、代码、知识助手",
    people: "有海外访问条件的进阶用户",
    whenToUse: "你需要跨语言、多工具配合和稳定英文内容时",
    avoidWhen: "你当前网络无法稳定访问海外服务时",
    officialUrl: "https://chatgpt.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "通用助手（海外）",
    modelName: "Claude",
    region: "国外",
    bestFor: "长文本写作、总结、结构化输出",
    people: "创作者 / 办公用户 / 技术用户",
    whenToUse: "你需要更稳的长文本理解和表达时",
    avoidWhen: "你当前网络无法稳定访问海外服务时",
    officialUrl: "https://claude.ai/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "通用助手（海外）",
    modelName: "Gemini",
    region: "国外",
    bestFor: "搜索结合问答、多模态输入",
    people: "进阶用户 / 海外协作用户",
    whenToUse: "你需要结合检索与多模态提问时",
    avoidWhen: "你只做中文本地办公任务时",
    officialUrl: "https://gemini.google.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },

  // -----------------------------
  // 国外：编程
  // -----------------------------
  {
    modelType: "编程助手（海外）",
    modelName: "Claude Code",
    region: "国外",
    bestFor: "代码重构、复杂任务拆解、工程级改动建议",
    people: "程序员 / 技术团队",
    whenToUse: "你在做多文件改动和复杂代码任务时",
    avoidWhen: "你是零代码用户时",
    officialUrl: "https://www.anthropic.com/claude-code",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "编程助手（海外）",
    modelName: "GitHub Copilot",
    region: "国外",
    bestFor: "IDE 内代码补全、函数生成、注释解释",
    people: "程序员 / 技术岗",
    whenToUse: "你需要在现有项目里快速补全代码时",
    avoidWhen: "你不写代码时",
    officialUrl: "https://github.com/features/copilot",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "编程助手（海外）",
    modelName: "Cursor",
    region: "国外",
    bestFor: "AI 辅助编码、重构、项目级搜索和改写",
    people: "程序员 / 独立开发者",
    whenToUse: "你想把 AI 深度集成到编码流程时",
    avoidWhen: "你只做文案工作时",
    officialUrl: "https://www.cursor.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },

  // -----------------------------
  // 国外：图片/视频
  // -----------------------------
  {
    modelType: "图像生成（海外）",
    modelName: "Midjourney",
    region: "国外",
    bestFor: "创意图像、视觉风格探索",
    people: "设计师 / 视觉创作者",
    whenToUse: "你今天有明确视觉产出任务时",
    avoidWhen: "你没有视觉任务、只是跟风尝试时",
    officialUrl: "https://www.midjourney.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "图像生成（海外）",
    modelName: "Adobe Firefly",
    region: "国外",
    bestFor: "商用设计素材、风格图像生成与编辑",
    people: "设计师 / 品牌团队",
    whenToUse: "你需要和 Adobe 设计流程联动时",
    avoidWhen: "你只要快速草图且不在 Adobe 生态时",
    officialUrl: "https://firefly.adobe.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "视频生成（海外）",
    modelName: "Runway",
    region: "国外",
    bestFor: "短视频生成、素材扩展、视频编辑增强",
    people: "创作者 / 视频团队",
    whenToUse: "你需要快速产出可用视频片段时",
    avoidWhen: "你没有视频内容需求时",
    officialUrl: "https://runwayml.com/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
  {
    modelType: "视频生成（海外）",
    modelName: "Pika",
    region: "国外",
    bestFor: "创意短视频、特效化片段生成",
    people: "创作者 / 新媒体团队",
    whenToUse: "你要快速做有视觉冲击力的短视频时",
    avoidWhen: "你只需要图文内容时",
    officialUrl: "https://pika.art/",
    accessNote: "使用条件：需具备可访问海外服务的网络环境及可用账号，具体以官方最新要求为准。",
  },
];
