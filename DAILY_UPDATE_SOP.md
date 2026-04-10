# 去焦 AI 每日更新 SOP（固定 20 分钟）

适用日期：2026-04 起  
目标：每天稳定发布 `国内 7 条 + 国外 3 条`，不靠灵感，不断更。

## 第1步（5分钟）：只看固定来源池
不要刷泛资讯，只看官方更新页。

国内来源池（示例）：
- 腾讯云混元文档
- 通义/阿里云模型更新页
- Kimi/Moonshot 官方更新
- 智谱官方新闻
- MiniMax 官方新闻

国外来源池（示例）：
- OpenAI News
- Anthropic News
- Google AI / Gemini API Changelog

## 第2步（7分钟）：先收15条，再砍到10条
筛选规则（必须满足）：
1. 有官方来源链接  
2. 近7~30天内更新（紧急重大可放宽）  
3. 能回答“普通人值不值得学”  
4. 能给“今天就能做的一步”  

固定配比：
- 国内：7条
- 国外：3条

## 第3步（6分钟）：只改一个文件
编辑文件：
- `app/lib/daily-news.ts`

更新内容：
1. 修改 `DAILY_NEWS_UPDATED_AT`
2. 替换 `dailyNewsItems` 为当天10条

每条固定五段，不要多写：
- `whatHappened`（发生了什么）
- `isWorthLearning`（普通人值不值得学）
- `agentImpact`（Agent关联）
- `todayAction`（今天先做）
- `sourceUrl`（官方来源）

## 第4步（2分钟）：本地检查 + 发布
```powershell
cd C:\Users\L\Desktop\ai-fomo-site
npm run dev
```
浏览器看三处：
1. `每日资讯` 默认3条是否正常
2. `展开10条` 是否可点
3. 每条来源链接是否能打开

---

## 每日10条复制模板（直接贴到 `dailyNewsItems` 里改）

```ts
{
  id: "cn-01",
  date: "2026-04-09",
  region: "国内",
  title: "这里写标题",
  whatHappened: "这里写发生了什么（1句）",
  isWorthLearning: "普通人值不值得学：值得/按需/可忽略，并写理由（1句）",
  agentImpact: "Agent 关联：高/中/低，并写理由（1句）",
  todayAction: "今天先做：1个可执行动作（1句）",
  sourceName: "来源名称",
  sourceUrl: "https://官方链接"
}
```

---

## 你每天要避免的3件事
1. 不要追“参数榜单”，只追“可执行变化”
2. 不要超过10条，信息越多越焦虑
3. 不要写长文，用户只需要“判断 + 动作”

