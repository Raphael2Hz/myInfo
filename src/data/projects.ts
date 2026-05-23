export type Project = {
  id: string;
  title: { en: string; zh: string };
  subtitle: { en: string; zh: string };
  description: { en: string[]; zh: string[] };
  tags: string[];
  github?: string;
  demo?: string;
  tableau?: string;
  period: { en: string; zh: string };
};

export const projects: Project[] = [
  {
    id: "email-ab-test",
    title: {
      en: "Email Campaign A/B Testing & Conversion Optimization",
      zh: "邮件营销 A/B 实验与入金率提升分析",
    },
    subtitle: {
      en: "Designed and executed a multi-arm A/B test to evaluate email marketing impact on funding conversion",
      zh: "独立设计并执行多组邮件 A/B 实验，评估邮件营销对未入金用户入金转化率的影响",
    },
    description: {
      en: [
        "Analyzed ~480K unfunded user accounts to determine whether email outreach could increase account funding rate and identify the optimal delivery frequency (daily vs. weekly).",
        "Cleaned and merged multiple data sources (user events, email scheduling, control group rates) using Python to build a unified user-level dataset.",
        "Conducted exploratory data analysis and performed a two-proportion Z-test comparing treatment and control groups.",
        "Found that email recipients had a 3.16% funding rate vs. 1.44% for control — an absolute lift of 1.72pp (+119%), statistically significant (p < 0.001). Recommended adopting a weekly frequency for cost-efficient engagement.",
      ],
      zh: [
        "背景/任务：分析约 48 万未入金用户，评估邮件触达是否能提升入金率，并确定最优发送频率（每日 / 每周）。",
        "执行：使用 Python（Pandas, Seaborn, Statsmodels）对多源数据（用户事件、邮件计划、控制组数据）独立进行清洗与整合，构建统一的用户级分析表。",
        "分析：进行探索性数据分析（EDA）及两比例 Z 检验，对实验组与控制组的入金率差异进行显著性验证。",
        "结果：邮件组入金率为 3.16%，显著高于控制组 1.44%，绝对提升 +1.72 个百分点（+119%），统计显著（p < 0.001）。建议采用每周发送频率以兼顾成本与效率。",
      ],
    },
    tags: ["Python", "Pandas", "Statsmodels", "A/B Testing", "EDA", "Z-test"],
    period: { en: "Jun 2025 – Jul 2025", zh: "2025.06 – 2025.07" },
  },
  {
    id: "olist-ecommerce",
    title: {
      en: "Olist E-commerce Data Visualization & Analysis",
      zh: "Olist 电商数据可视化与分析",
    },
    subtitle: {
      en: "EDA on Olist dataset to identify user behavior patterns, regional performance, and logistics efficiency",
      zh: "基于 Olist 电商交易数据开展用户行为与物流效率分析，通过可视化揭示运营与区域表现模式",
    },
    description: {
      en: [
        "Cleaned and merged six transaction-related tables in Python, and engineered new features such as shipping duration, order time segment, and positive review labels.",
        "Designed and developed three thematic Tableau dashboards (order time heatmaps, monthly order trends, distributions of positive review rates and shipping efficiency).",
        "Visualized over 100,000 order records. Identified peak ordering periods (weekdays 11:00–16:00) and São Paulo (SP) as the region with the highest transaction volume, informing staffing and logistics optimization.",
      ],
      zh: [
        "执行：使用 Python 清洗并合并 6 个交易相关数据表，构造运输时长、下单时间段与好评标签等特征以支撑更精细的物流效率与用户满意度分析。",
        "数据可视化：设计并开发 3 个主题 Tableau 仪表盘（下单时间热力图、月度订单趋势、好评率与运输效率分布）。",
        "结果：可视化超过 10 万条订单记录，发现下单高峰时段集中在工作日 11:00–16:00，并识别圣保罗州为交易量和好评量最高的地区，为人员配置与区域物流优化提供参考。",
      ],
    },
    tags: ["Python", "Pandas", "Tableau", "EDA", "Feature Engineering"],
    period: { en: "Oct 2024 – Nov 2024", zh: "2024.10 – 2024.11" },
    tableau:
      "https://public.tableau.com/views/Olist_17490994289110/sheet2?:language=zh-CN&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
  },
];
