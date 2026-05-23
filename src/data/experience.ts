export type Experience = {
  id: string;
  company: { en: string; zh: string };
  role: { en: string; zh: string };
  period: { en: string; zh: string };
  description: { en: string[]; zh: string[] };
};

export const experiences: Experience[] = [
  {
    id: "eth-tech",
    company: { en: "Eth Tech", zh: "Eth Tech" },
    role: { en: "Data Science Analyst Intern", zh: "数据科学分析实习生" },
    period: { en: "Aug 2025 – Oct 2025", zh: "2025.08 – 2025.10" },
    description: {
      en: [
        "Causal Inference: Designed and analyzed A/B tests on alternative feature designs to measure impact on user retention and session length, showing that the new design improved daily return rate by 8% and contributing to higher weekly active users.",
        "KPI Analysis: Performed KPI analysis on engagement and monetization metrics (DAU, retention, ARPU), identifying early-user drop off as a key retention challenge and highlighting high-value segments that contributed 25% of revenue.",
        "Machine Learning: Built a logistic regression model to predict user conversion, improving classification accuracy by 12 percentage points compared to a rule-based baseline.",
        "Collaboration: Presented experiment outcomes and KPI performance in weekly review meetings, supporting feature rollout decisions.",
      ],
      zh: [
        "因果推断：设计并分析功能改版的 A/B 测试以评估对留存率和会话时长的影响，使日均回访率提升 8% 并带动了周活跃用户的增长。",
        "KPI 分析：开展 DAU、留存率、ARPU 等核心指标的 KPI 分析，识别新用户早期流失是主要问题并定位贡献 25% 收入的高价值用户群体。",
        "机器学习建模：构建逻辑回归模型预测用户转化率，相比基线规则方法将分类准确率提升 12 个百分点并输出可操作的功能优化建议。",
        "团队协作：参与每周评审会议，展示实验结果与指标表现，支持功能上线决策，并确保分析结论与项目目标一致。",
      ],
    },
  },
  {
    id: "nexttier",
    company: { en: "NextTier", zh: "NextTier" },
    role: { en: "Data Analyst Intern", zh: "数据分析实习生" },
    period: { en: "May 2024 – Aug 2024", zh: "2024.05 – 2024.08" },
    description: {
      en: [
        "Data Infrastructure: Improved data infrastructure by standardizing inconsistent date formats in gaming activity logs, implementing SQL schema fixes and Python validation checks, reducing DAU reporting errors by 9%.",
        "Visualization: Automated weekly/monthly player behavior reports by building SQL workflows and a Tableau dashboard, cutting 4+ hours of manual reporting per week and improving accuracy of DAU and retention insights.",
        "Collaboration: Led weekly sync-up meetings to review data validation progress and align on player behavior analysis goals, improving reporting turnaround time by 15%.",
      ],
      zh: [
        "数据基础架构：通过规范化游戏日志中不一致的日期格式，实施 SQL 表结构调整与 Python 校验程序来改进数据基础架构，使 DAU 报表错误率降低 9%。",
        "可视化与自动化：搭建 SQL 工作流和 Tableau 仪表盘，自动生成周报/月报，节省每周 4 小时以上的人工统计工作，并通过减少手动录入错误提升 DAU 与留存分析的准确性。",
        "团队协作：主导每周数据验证会议，协调团队在玩家行为分析目标上的一致性，使报表产出周期缩短 15%。",
      ],
    },
  },
];
