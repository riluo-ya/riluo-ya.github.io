/**
 * portfolio.config.ts
 * --------------------------------------------------------------------
 * 全站文案与数据的唯一来源。改完保存，页面会自动热更新。
 * 日落-ya 的个人名片 · 全站简体中文 · 五屏全留 · 原版高饱和粉配色
 *
 * 可用配色 tone：cream | ink | yellow | pink | blue | lavender | ink-yellow
 * 吉祥物 char：mascot | daisy | globe | hand
 * --------------------------------------------------------------------
 */

export type ToneCard =
  | "cream"
  | "ink"
  | "yellow"
  | "pink"
  | "blue"
  | "lavender"
  | "ink-yellow";

export type MascotKind = "mascot" | "daisy" | "globe" | "hand";

export type LinkCard = {
  /** 大按钮上的平台名（只写平台名，不加小注） */
  label: string;
  /** 跳转地址，邮箱用 mailto: */
  url: string;
  tone: ToneCard;
  bodyColor: string;
  cheekColor: string;
  char: MascotKind;
};

export type PortfolioConfig = {
  identity: {
    /** 首屏圆形贴纸头像，放在 public/ 下，填 / 开头的路径 */
    avatar: string;
    /** 头像无障碍说明 */
    avatarAlt: string;
    /** 巨型主标题 */
    name: string;
    /** 完整称呼，用于页面标题与页脚 */
    fullName: string;
    /** 身份短句 */
    role: string;
    /** 主标题上方那句打招呼 */
    greeting: string;
    /** 首屏副标题 */
    bio: string;
    /** 城市 / 地区 */
    location: string;
    /** 时区小徽章 */
    timezone: string;
    /** 状态小徽章 */
    availability: string;
    /** 关于我那一句，越短越好 */
    about: string[];
  };

  social: {
    email: string;
    emailAlt: string;
    githubHandle: string;
    githubUrl: string;
    bilibiliHandle: string;
    bilibiliUrl: string;
    douyinHandle: string;
    douyinUrl: string;
  };

  branding: {
    monogram: string;
    seriesCode: string;
  };

  /** 首屏右上角小徽章，2-5 个 */
  weightPills: Array<{ label: string; sub: string; tone: ToneCard }>;

  stack: {
    /** 「字型样张」里展示的词 */
    languages: string[];
    /** 每行右侧的小标签 */
    specimenWeights: string[];
    /** 「我常用的」三组标签 */
    chips: Record<string, string[]>;
  };

  /** 样张窗口下方的数字贴纸 */
  stats: Array<{ value: string; label: string; tone: ToneCard }>;

  /** 关于我屏右侧「最近在…」贴纸 */
  recent: Array<{ label: string; sub: string; tone: ToneCard }>;

  /** 第四屏链接大按钮墙 */
  links: LinkCard[];

  marquees: {
    stack: string[];
    work: string[];
    contact: string[];
  };

  copy: {
    hero: {
      heroBadge: string;
      ctaPrimary: string;
      ctaSecondary: string;
      quickLinksLabel: string;
      scrollHint: string;
      speech1: string;
      speech2: string;
    };
    stack: {
      chapterBadge: string;
      titleLine1: string;
      titleLine2: string;
      intro: string;
      specimenIntro: string;
      specimenNote: string;
      browserTitle: string;
    };
    about: {
      chapterBadge: string;
      titleLine1: string;
      titleLine2: string;
      aboutHeader: string;
      recentHeader: string;
      speech1: string;
      speech2: string;
      /** 左栏卡片下方那句轻口吻小字 */
      note: string;
      footerLabel: string;
      meta: string;
    };
    work: {
      chapterBadge: string;
      titleLine1: string;
      titleLine2: string;
      browserTitle: string;
      cta: string;
      badges: string[];
    };
    contact: {
      chapterBadge: string;
      titleLine1: string;
      titleLine2: string;
      speech1: string;
      speech2: string;
      blurb: string;
      cardHeader: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
  };
};

export const config: PortfolioConfig = {
  identity: {
    avatar: "/avatar-placeholder.svg",
    avatarAlt: "日落-ya 的头像（占位图，可替换）",
    name: "日落-ya",
    fullName: "日落-ya",
    role: "山东音游玩家一枚",
    greeting: "嗨，我是",
    bio: "山东音游玩家一枚",
    location: "山东",
    timezone: "CST · UTC+8",
    availability: "随时欢迎来聊",
    about: [
      "山东的 00 后，音游玩家一枚，日常和节奏、谱面打交道。",
    ],
  },

  social: {
    email: "dy.cm@qq.com",
    emailAlt: "riluoya@v.cd",
    githubHandle: "riluo-ya",
    githubUrl: "https://github.com/riluo-ya",
    bilibiliHandle: "日落-ya",
    bilibiliUrl: "https://b23.tv/izoxEft",
    douyinHandle: "riluoyaa",
    douyinUrl: "https://v.douyin.com/pUSfNkia1g0/",
  },

  branding: {
    monogram: "日落",
    seriesCode: "RL-YA / 00后",
  },

  weightPills: [
    { label: "00", sub: "后", tone: "cream" },
    { label: "音", sub: "游", tone: "pink" },
    { label: "爱", sub: "折腾", tone: "yellow" },
    { label: "山", sub: "东", tone: "blue" },
    { label: "欢", sub: "迎", tone: "lavender" },
  ],

  stack: {
    languages: ["VS Code", "剪映", "Figma", "B站", "网易云"],
    specimenWeights: ["分类", "天天用", "很顺手", "常用", "爱刷", "常开"],
    chips: {
      开发向: ["VS Code", "GitHub", "Figma", "Notion", "TypeScript"],
      创作向: ["剪映", "Premiere", "Photoshop", "相机", "网易云"],
      生活向: ["哔哩哔哩", "抖音", "播客", "咖啡", "散步"],
    },
  },

  stats: [
    { value: "00", label: "后 · 出厂年份", tone: "pink" },
    { value: "∞", label: "个还没填完的坑", tone: "yellow" },
  ],

  recent: [
    { label: "✦ 在玩", sub: "音游 · 打榜打到手抽筋", tone: "cream" },
    { label: "♡ 在听", sub: "网易云 · 循环到天亮", tone: "pink" },
    { label: "☆ 在看", sub: "B站 · 教程和番剧各一半", tone: "ink-yellow" },
  ],

  links: [
    {
      label: "GitHub",
      url: "https://github.com/riluo-ya",
      tone: "cream",
      bodyColor: "#ff8fbf",
      cheekColor: "#e23f7a",
      char: "mascot",
    },
    {
      label: "邮箱",
      url: "mailto:dy.cm@qq.com",
      tone: "yellow",
      bodyColor: "#7fd3f7",
      cheekColor: "#ff8fbf",
      char: "daisy",
    },
    {
      label: "哔哩哔哩",
      url: "https://b23.tv/izoxEft",
      tone: "blue",
      bodyColor: "#cdb6ff",
      cheekColor: "#ff8fbf",
      char: "mascot",
    },
    {
      label: "抖音",
      url: "https://v.douyin.com/pUSfNkia1g0/",
      tone: "pink",
      bodyColor: "#ffd24c",
      cheekColor: "#e23f7a",
      char: "globe",
    },
  ],

  marquees: {
    stack: [
      "开发向 · 创作向 · 生活向",
      "我常用的",
      "第二章",
      "顺手就行 · 不排名",
      "★ ★ ★",
    ],
    work: [
      "点一下就到 · 不用记网址",
      "我的链接",
      "第四章",
      "github.com/riluo-ya",
      "★ ★ ★",
    ],
    contact: [
      "日落-ya · 山东音游玩家",
      "山东 · CST · UTC+8",
      "看到就会回",
      "天边燃着橙红日落",
      "★ ★ ★",
    ],
  },

  copy: {
    hero: {
      heroBadge: "★ 00 后 · 爱折腾 · 欢迎来逛",
      ctaPrimary: "给我发邮件 →",
      ctaSecondary: "去 GitHub 逛逛",
      quickLinksLabel: "或者从这里直接逛",
      scrollHint: "↓ 往下翻 ↓",
      speech1: "欢迎来",
      speech2: "我的小角落",
    },
    stack: {
      chapterBadge: "▷ 第二章 · 我常用的",
      titleLine1: "我常",
      titleLine2: "用的",
      intro: "不一定最专业，但都是打开频率最高的那几个。工具不分高低，顺手就行。",
      specimenIntro: "常用清单",
      specimenNote: "左边是天天见的，右边是偶尔翻出来的。折腾过不少，留下来的就这么几个。",
      browserTitle: "常用清单.md — 日落-ya 的电脑",
    },
    about: {
      chapterBadge: "第三章 · 关于我",
      titleLine1: "关于",
      titleLine2: "我",
      aboutHeader: "一句话介绍",
      recentHeader: "最近在…",
      speech1: "天边燃着橙红日落，",
      speech2: "那是梦想永不落幕的光",
      note: "随便逛，别客气 ☆",
      footerLabel: "日落-ya · 第三章 · 关于我",
      meta: "山东 · 00 后 · CST · UTC+8",
    },
    work: {
      chapterBadge: "▷ 第四章 · 我的链接",
      titleLine1: "我的",
      titleLine2: "链接",
      browserTitle: "我的链接 — 日落-ya.home",
      cta: "全部入口都在上面啦 ↑",
      badges: ["常更新", "随手拍", "音游玩家"],
    },
    contact: {
      chapterBadge: "第五章 · 来聊两句",
      titleLine1: "有空",
      titleLine2: "来聊",
      speech1: "都看到这里了呀，",
      speech2: "不如打个招呼？",
      blurb:
        "想聊音游、聊代码，还是单纯路过，都欢迎发封邮件。两个邮箱都能找到我，看到就会回。",
      cardHeader: "在这些地方能找到我",
      ctaPrimary: "发封邮件 →",
      ctaSecondary: "↑ 回到顶部",
    },
  },
};

/* 组件里复用的小工具 */

const TONE_BG: Record<ToneCard, string> = {
  cream: "bg-cream text-ink",
  ink: "bg-ink text-cream",
  yellow: "bg-yellow-sun text-ink",
  pink: "bg-pink-hero text-cream",
  blue: "bg-blue-sky text-ink",
  lavender: "bg-lavender text-ink",
  "ink-yellow": "bg-ink text-yellow-sun",
};

export function toneClasses(tone: ToneCard): string {
  return TONE_BG[tone];
}

const TONE_SUB_COLOR: Record<ToneCard, string> = {
  cream: "text-pink-deep",
  ink: "text-cream/80",
  yellow: "text-ink/70",
  pink: "text-cream/80",
  blue: "text-ink/70",
  lavender: "text-ink/70",
  "ink-yellow": "text-cream",
};

export function toneSubColor(tone: ToneCard): string {
  return TONE_SUB_COLOR[tone];
}
