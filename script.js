const header = document.querySelector("[data-header]");
const year = document.querySelector("[data-year]");
const languageToggle = document.querySelector("[data-language-toggle]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const pageName = document.body.dataset.page || "home";

const translations = {
  zh: {
    pageTitle: "刘依萌 | 海外市场经理 & SEO 经理",
    brandName: "刘依萌",
    navProfile: "Profile",
    navWork: "Work",
    navContact: "Contact",
    navMore: "More",
    contactMe: "联系我",
    heroEyebrow: "Personal Profile · Global Marketing · SEO",
    heroName: "刘依萌",
    heroRole: "海外市场经理 / SEO 经理",
    heroCopy:
      "我专注于海外市场增长、搜索流量建设与品牌内容策略，帮助业务在国际市场中建立更清晰的表达、更稳定的获客路径和更可持续的增长机制。",
    aboutTitle: "关于我",
    aboutOne:
      "Hello，很高兴认识你。我是刘依萌，目前从事海外市场推广的工作有三年了，目前专注于内容营销和SEO运营。致力于让产品在搜索环境中被更多人看见，并产生兴趣和转化。",
    skillOne: "海外市场策略",
    skillTwo: "SEO 增长",
    skillThree: "关键词研究",
    skillFour: "内容营销",
    skillFive: "品牌本地化",
    skillSix: "数据分析",
    workTitle: "工作内容展示",
    workOneTitle: "海外市场拓展",
    workOneCopy:
      "围绕目标国家和用户画像，分析竞争格局、渠道机会与品牌表达方式，支持业务进入新市场并建立初始认知。",
    workOnePointA: "市场调研",
    workOnePointB: "竞品分析",
    workOnePointC: "渠道规划",
    workTwoTitle: "SEO 增长体系",
    workTwoCopy:
      "从关键词研究、页面结构、内容规划到效果跟踪，搭建更稳定的自然搜索增长路径，提升国际用户发现品牌的效率。",
    workTwoPointA: "关键词地图",
    workTwoPointB: "内容集群规划",
    workTwoPointC: "排名与流量监测",
    workThreeTitle: "内容与本地化表达",
    workThreeCopy:
      "结合海外用户语境、行业术语和品牌定位，优化英文内容表达，让网站、文章和推广材料更可信、更易转化。",
    workThreePointA: "英文内容优化",
    workThreePointB: "品牌信息架构",
    workThreePointC: "转化文案支持",
    experienceTitle: "职业经历",
    timelineNowDate: "当前",
    timelineNowTitle: "海外市场经理 / SEO 经理",
    timelineNowCopy:
      "负责海外市场相关策略、SEO 增长、内容规划与跨团队协作，围绕国际用户获取和品牌曝光持续推进工作。",
    timelineNextDate: "持续补充",
    timelineNextTitle: "项目案例待更新",
    timelineNextCopy:
      "后续可以加入具体项目名称、负责内容、增长结果、关键指标和可公开的案例链接。",
    timelineEarlierDate: "能力积累",
    timelineEarlierTitle: "国际化营销能力建设",
    timelineEarlierCopy:
      "持续积累海外市场洞察、搜索引擎优化、英文内容表达、数据复盘和品牌本地化相关经验。",
    contactTitle: "期待新的合作与交流",
    contactCopy: "如果你想了解我的项目经验、讨论合作机会，或需要一份更完整的简历，可以通过以下方式联系我。",
    backTop: "Back to top",
    backHome: "Back to home",
    morePageTitle: "刘依萌 | More",
    moreEyebrow: "Beyond Work",
    moreHeroTitle: "工作之外的我",
    moreHeroCopy:
      "这里用来记录我的个人兴趣、生活灵感和持续探索的事物。项目案例会在首页慢慢补全，而这里更像一个轻松的个人侧面。",
    interestTitle: "个人兴趣",
    interestOneTitle: "城市与旅行观察",
    interestOneCopy: "喜欢观察不同城市的节奏、街区、文化和日常生活，也关注这些体验如何影响人的表达与选择。",
    interestTwoTitle: "语言与跨文化内容",
    interestTwoCopy: "对语言、语境和文化差异很感兴趣，也喜欢思考同一件事在不同市场中应该如何被更自然地表达。",
    interestThreeTitle: "阅读与长期学习",
    interestThreeCopy: "通过阅读、资料整理和复盘持续吸收新观点，把零散的信息慢慢沉淀成自己的判断和方法。",
    interestFourTitle: "影像与生活记录",
    interestFourCopy: "喜欢用照片和文字记录生活中的细节，也希望这个页面未来可以扩展成更个人化的灵感墙。",
    moreNextTitle: "这里可以继续扩展",
    moreNextCopy: "后续可以加入照片、旅行地图、书影音清单、喜欢的品牌案例，或者你想公开展示的任何个人兴趣内容。",
  },
  en: {
    pageTitle: "Yimeng Liu | Overseas Marketing & SEO Manager",
    brandName: "Yimeng Liu",
    navProfile: "Profile",
    navWork: "Work",
    navContact: "Contact",
    navMore: "More",
    contactMe: "Contact",
    heroEyebrow: "Personal Profile · Global Marketing · SEO",
    heroName: "Yimeng Liu",
    heroRole: "Overseas Marketing Manager / SEO Manager",
    heroCopy:
      "I focus on overseas market growth, organic search acquisition, and brand content strategy, helping businesses build clearer communication, stronger discovery paths, and sustainable growth in international markets.",
    aboutTitle: "About Me",
    aboutOne:
      "Hello, nice to meet you. I am Yimeng Liu, and I have been working in overseas marketing for three years. I currently focus on content marketing and SEO operations, helping products become more visible in search environments and turn attention into interest and conversion.",
    skillOne: "Overseas strategy",
    skillTwo: "SEO growth",
    skillThree: "Keyword research",
    skillFour: "Content marketing",
    skillFive: "Brand localization",
    skillSix: "Data analysis",
    workTitle: "Selected Work",
    workOneTitle: "Overseas Market Expansion",
    workOneCopy:
      "Analyze target countries, user profiles, competitive landscapes, channel opportunities, and brand messaging to support new market entry and early-stage awareness.",
    workOnePointA: "Market research",
    workOnePointB: "Competitor analysis",
    workOnePointC: "Channel planning",
    workTwoTitle: "SEO Growth System",
    workTwoCopy:
      "Build a steadier organic growth path from keyword research, page structure, and content planning to performance tracking, helping international users discover the brand more efficiently.",
    workTwoPointA: "Keyword mapping",
    workTwoPointB: "Content cluster planning",
    workTwoPointC: "Ranking and traffic tracking",
    workThreeTitle: "Content and Localization",
    workThreeCopy:
      "Optimize English content based on overseas user context, industry language, and brand positioning, making websites, articles, and marketing materials more credible and conversion-ready.",
    workThreePointA: "English content optimization",
    workThreePointB: "Brand information architecture",
    workThreePointC: "Conversion copy support",
    experienceTitle: "Experience",
    timelineNowDate: "Now",
    timelineNowTitle: "Overseas Marketing Manager / SEO Manager",
    timelineNowCopy:
      "Responsible for overseas marketing strategy, SEO growth, content planning, and cross-functional collaboration around international user acquisition and brand visibility.",
    timelineNextDate: "To be updated",
    timelineNextTitle: "Project Cases Coming Soon",
    timelineNextCopy:
      "Specific project names, responsibilities, growth outcomes, key metrics, and public case links can be added here later.",
    timelineEarlierDate: "Capability building",
    timelineEarlierTitle: "International Marketing Practice",
    timelineEarlierCopy:
      "Continuously building experience in overseas market insight, search engine optimization, English content communication, data review, and brand localization.",
    contactTitle: "Open to New Conversations",
    contactCopy:
      "For project details, collaboration opportunities, or a more complete resume, feel free to reach out through the channels below.",
    backTop: "Back to top",
    backHome: "Back to home",
    morePageTitle: "Yimeng Liu | More",
    moreEyebrow: "Beyond Work",
    moreHeroTitle: "Beyond Work",
    moreHeroCopy:
      "This page is for personal interests, everyday inspiration, and the things I keep exploring. Project cases can grow on the main page, while this space shows a lighter personal side.",
    interestTitle: "Personal Interests",
    interestOneTitle: "Cities and Travel",
    interestOneCopy:
      "I enjoy observing the rhythm, neighborhoods, culture, and everyday details of different cities, and how those experiences shape expression and choices.",
    interestTwoTitle: "Language and Culture",
    interestTwoCopy:
      "I am interested in language, context, and cultural differences, especially how one idea can be expressed more naturally across markets.",
    interestThreeTitle: "Reading and Learning",
    interestThreeCopy:
      "Through reading, organizing notes, and reflection, I keep turning scattered information into clearer judgment and reusable methods.",
    interestFourTitle: "Visual Life Notes",
    interestFourCopy:
      "I like recording small details through photos and writing, and this page can later grow into a more personal inspiration wall.",
    moreNextTitle: "Room to Grow",
    moreNextCopy:
      "Later, this page can include photos, travel maps, reading and media lists, favorite brand cases, or any personal interests you want to share publicly.",
  },
};

if (year) {
  year.textContent = new Date().getFullYear();
}

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

const applyLanguage = (language) => {
  const dictionary = translations[language] || translations.zh;

  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = pageName === "more" ? dictionary.morePageTitle : dictionary.pageTitle;

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  if (languageToggle) {
    languageToggle.textContent = language === "zh" ? "EN" : "中文";
    languageToggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
  }

  localStorage.setItem("preferred-language", language);
};

const initialLanguage = localStorage.getItem("preferred-language") || "zh";

updateHeader();
applyLanguage(initialLanguage);

window.addEventListener("scroll", updateHeader, { passive: true });
languageToggle?.addEventListener("click", () => {
  const nextLanguage = document.documentElement.lang === "zh-CN" ? "en" : "zh";
  applyLanguage(nextLanguage);
});
