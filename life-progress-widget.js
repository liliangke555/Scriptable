// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: green; icon-glyph: magic;

// ========== 配置区 ==========
const CONFIG = {
  // 字体大小
  fontSize: {
    date: 10,      // 日期调小
    time: 10,      // 时间调小
    label: 8,      // 标签
    progress: 8,
    quote: 10,      // 励志语句
    weather: 9     // 天气
  },

  // 字体配置（可选：'system', 'rounded', 'serif', 'mono'）
  fontStyle: 'rounded',

  // 配色主题选择（可选：'space', 'misty', 'amber', 'forest', 'violet', 'slate'）
  theme: 'misty',

  // 刷新间隔（分钟），示例：24*60 表示一天刷新一次
  refreshIntervalMinutes: 24 * 60,

  // 进度条配置
  progressBar: {
    height: 6,
    width: 110,  // 调整宽度以适应紧凑布局
    cornerRadius: 2
  },

  // 是否使用壁纸背景（设为 false 则使用渐变背景）
  useWallpaper: false,

  // 励志语句API配置
  quoteAPI: {
    enabled: true, // 是否启用在线API
    url: "https://v1.hitokoto.cn/?c=d&c=i&c=k", // 一言API（d=诗词,i=网易云,k=哲学）
    timeout: 5 // 超时时间（秒）
  },

  // 天气API配置
  weatherAPI: {
    enabled: false, // 是否启用天气功能
    apiKey: "", // OpenWeatherMap API密钥（留空则使用wttr.in）
    timeout: 8,
    useMetric: true // true=摄氏度，false=华氏度
  },

  // 黄历API配置（使用MXNZP免费API）
  huangliAPI: {
    enabled: true, // 是否启用在线黄历API
    appId: "q1whxfeilllejlnq", // MXNZP app_id（留空则使用本地数据）
    appSecret: "xDbtLeQh7yXBy62ROFABosi8jnkgekN5", // MXNZP app_secret（留空则使用本地数据）
    timeout: 30 // 超时时间（秒）
  }
};

// ========== 高级配色主题库 ==========
const THEMES = {
  // 深空蓝 - 深邃沉稳，科技感
  space: {
    gradient: ["#0f0c29", "#302b63", "#24243e"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#E8E8E8",
    textSecondary: "#D0D0D0",
    textAccent: "#7DD3FC", // 天蓝色强调
    progressBg: "#FFFFFF12",
    progressFill: "#38BDF8",
    progressGlow: "#38BDF860",
    shadow: "#00000070",
    shadowRadius: 3
  },

  // 薄雾灰 - 低调优雅，克制高级
  misty: {
    gradient: ["#232526", "#414345", "#373B3E"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#F5F5F5",
    textSecondary: "#E0E0E0",
    textAccent: "#C0C0C0", // 银灰色强调
    progressBg: "#FFFFFF18",
    progressFill: "#B0B0B0",
    progressGlow: "#B0B0B070",
    shadow: "#00000065",
    shadowRadius: 3
  },

  // 琥珀金 - 温暖质感，奢华内敛
  amber: {
    gradient: ["#1a1612", "#2d2416", "#3d301f"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#F5F0E8",
    textSecondary: "#E8DCC8",
    textAccent: "#F59E0B", // 琥珀色强调
    progressBg: "#FFF5E515",
    progressFill: "#FBBF24",
    progressGlow: "#FBBF2460",
    shadow: "#00000075",
    shadowRadius: 3
  },

  // 墨绿调 - 自然沉静，专注舒适
  forest: {
    gradient: ["#0a3d2c", "#1a4d3a", "#235943"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#F0F5F0",
    textSecondary: "#E0EBE0",
    textAccent: "#6EE7B7", // 翡翠绿强调
    progressBg: "#FFFFFF15",
    progressFill: "#34D399",
    progressGlow: "#34D39960",
    shadow: "#00000070",
    shadowRadius: 3
  },

  // 深紫罗兰 - 神秘优雅，独特气质
  violet: {
    gradient: ["#1a0a2e", "#2e1a47", "#3d2557"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#F5F0FF",
    textSecondary: "#E8DCFF",
    textAccent: "#C084FC", // 紫罗兰强调
    progressBg: "#FFFFFF18",
    progressFill: "#A855F7",
    progressGlow: "#A855F770",
    shadow: "#00000068",
    shadowRadius: 3
  },

  // 冷灰石板 - 极简主义，现代专业
  slate: {
    gradient: ["#1e293b", "#334155", "#3f4b5b"],
    gradientLocations: [0, 0.5, 1],
    textPrimary: "#F8FAFC",
    textSecondary: "#E2E8F0",
    textAccent: "#94A3B8", // 石板灰强调
    progressBg: "#FFFFFF16",
    progressFill: "#64748B",
    progressGlow: "#64748B60",
    shadow: "#00000060",
    shadowRadius: 2.5
  }
};

// 获取当前主题配置
function getThemeColors() {
  return THEMES[CONFIG.theme] || THEMES.space;
}

// ========== 字体样式函数 ==========
function getFont(size, weight = 'regular') {
  const style = CONFIG.fontStyle;

  // 系统默认字体（San Francisco）
  if (style === 'system') {
    switch (weight) {
      case 'bold': return Font.boldSystemFont(size);
      case 'semibold': return Font.semiboldSystemFont(size);
      case 'medium': return Font.mediumSystemFont(size);
      case 'light': return Font.lightSystemFont(size);
      case 'ultralight': return Font.ultraLightSystemFont(size);
      default: return Font.regularSystemFont(size);
    }
  }

  // 圆润字体（SF Rounded）- 现代友好
  if (style === 'rounded') {
    switch (weight) {
      case 'bold': return Font.boldRoundedSystemFont(size);
      case 'semibold': return Font.semiboldRoundedSystemFont(size);
      case 'medium': return Font.mediumRoundedSystemFont(size);
      case 'light': return Font.lightRoundedSystemFont(size);
      case 'ultralight': return Font.ultraLightRoundedSystemFont(size);
      default: return Font.regularRoundedSystemFont(size);
    }
  }

  // 衬线字体（优雅经典）
  if (style === 'serif') {
    return new Font('Georgia', size);
  }

  // 等宽字体（极客风格）
  if (style === 'mono') {
    switch (weight) {
      case 'bold': return Font.boldMonospacedSystemFont(size);
      default: return Font.regularMonospacedSystemFont(size);
    }
  }

  // 默认返回系统字体
  return Font.regularSystemFont(size);
}

// ========== 黄历数据库 ==========
const HUANGLI_ACTIVITIES = {
  // 宜做的事
  yi: [
    "写代码", "修Bug", "提交PR", "Code Review", "学习新技术",
    "重构代码", "写文档", "优化性能", "设计方案", "开会讨论",
    "喝咖啡", "摸鱼", "早睡", "运动", "阅读",
    "听音乐", "社交", "思考人生", "制定计划", "总结复盘",
    "整理桌面", "备份数据", "更新依赖", "写单元测试", "发版上线"
  ],

  // 忌做的事
  ji: [
    "删库跑路", "直接上生产", "熬夜加班", "盲目重构", "过度设计",
    "忽略警告", "跳过测试", "硬编码", "不写注释", "随意改需求",
    "拖延症发作", "忘记提交", "不看文档", "复制粘贴", "忽略异常",
    "暴力调试", "随意合并", "不备份", "裸辞", "和PM争吵"
  ]
};

// ========== 励志语句库 ==========
const MOTIVATIONAL_QUOTES = [
  "今天也要加油哦！",
  "每一天都是新的开始",
  "相信自己，你可以的",
  "保持热爱，奔赴山海",
  "慢慢来，比较快",
  "不负时光，不负自己",
  "把每一天都当作礼物",
  "微小的进步也是进步",
  "今日事，今日毕",
  "生活明朗，万物可爱",
  "人间烟火气，最抚凡人心",
  "热爱可抵岁月漫长",
  "愿你的努力配得上梦想",
  "所有的美好都在路上",
  "时光不负有心人",
  "保持热情，保持期待",
  "用心生活，认真热爱",
  "未来可期，拭目以待",
  "每一步都算数",
  "做自己的小太阳"
];

// ========== 主函数 ==========
async function createWidget() {
  const widget = new ListWidget();
  const theme = getThemeColors();

  // 设置背景
  if (CONFIG.useWallpaper) {
    // 使用壁纸（需要用户手动设置）
    widget.backgroundImage = await getWallpaper();
  } else {
    // 使用主题渐变背景
    const gradient = new LinearGradient();
    gradient.locations = theme.gradientLocations;
    gradient.colors = theme.gradient.map(c => new Color(c));
    widget.backgroundGradient = gradient;
  }

  // 设置内边距
  widget.setPadding(12, 12, 12, 12);

  // 获取当前时间信息
  const now = new Date();
  const dateInfo = getDateInfo(now);

  // 1. 日期信息
  addDateRow(widget, dateInfo);
  widget.addSpacer(5);

  // 2. 年度进度
  addProgressRow(widget, "🚀", dateInfo.yearProgress);
  widget.addSpacer(5);

  // 3. 获取黄历信息（包含农历、节气等）
  const huangli = await fetchHuangliInfo();

  // 显示农历和节气信息
  addLunarInfoRow(widget, huangli);
  widget.addSpacer(5);

  // 4. 今日黄历宜忌
  addHuangliRow(widget, huangli);
  widget.addSpacer(5);

  // 6. 天气信息
  if (CONFIG.weatherAPI.enabled) {
    const weather = await fetchWeatherInfo();
    if (weather) {
      addWeatherRow(widget, weather);
      widget.addSpacer(5);
    }
  }

  widget.addSpacer(); // 弹性空间

  // 7. 励志语句（放在底部）
  const quote = await fetchMotivationalQuote();
  addQuoteRow(widget, quote);

  const refreshMinutes = CONFIG.refreshIntervalMinutes;
  if (typeof refreshMinutes === "number" && refreshMinutes > 0) {
    widget.refreshAfterDate = new Date(Date.now() + refreshMinutes * 60 * 1000);
  }

  return widget;
}

// ========== 添加日期行 ==========
function addDateRow(widget, dateInfo) {
  const theme = getThemeColors();
  const stack = widget.addStack();
  stack.layoutHorizontally();
  stack.centerAlignContent();

  // 日历图标（使用文字符号）
  const icon = stack.addText("🦖");
  icon.font = getFont(8, 'regular');
  icon.textColor = new Color(theme.textAccent);

  stack.addSpacer(3);

  // 日期文本
  const dateText = stack.addText(dateInfo.dateString);
  dateText.font = getFont(CONFIG.fontSize.date, 'medium');
  dateText.textColor = new Color(theme.textAccent);
  dateText.shadowColor = new Color(theme.shadow);
  dateText.shadowRadius = theme.shadowRadius;
  dateText.shadowOffset = new Point(0, 1);

  stack.addSpacer(4);

  // 星期
  const weekText = stack.addText(dateInfo.weekday);
  weekText.font = getFont(CONFIG.fontSize.time, 'regular');
  weekText.textColor = new Color(theme.textSecondary);
  weekText.textOpacity = 0.9;
  weekText.shadowColor = new Color(theme.shadow);
  weekText.shadowRadius = theme.shadowRadius;
  weekText.shadowOffset = new Point(0, 1);
}

// ========== 添加进度行 ==========
function addProgressRow(widget, icon, percentage) {
  const theme = getThemeColors();
  const stack = widget.addStack();
  stack.layoutHorizontally();
  stack.centerAlignContent();

  // 图标（文字符号）
  const iconText = stack.addText(icon);
  iconText.font = getFont(8, 'regular');
  iconText.textColor = new Color(theme.textPrimary);
  iconText.textOpacity = 0.9;

  stack.addSpacer(4);

  // 进度条
  const progressBar = createProgressBar(percentage);
  const progressImage = stack.addImage(progressBar);
  progressImage.imageSize = new Size(CONFIG.progressBar.width, CONFIG.progressBar.height);
}

// ========== 创建进度条图片 ==========
function createProgressBar(percentage) {
  const theme = getThemeColors();
  const width = CONFIG.progressBar.width;
  const height = CONFIG.progressBar.height;

  const context = new DrawContext();
  context.size = new Size(width, height);
  context.opaque = false;
  context.respectScreenScale = true;

  // 背景条
  const bgPath = new Path();
  bgPath.addRoundedRect(
    new Rect(0, 0, width, height),
    CONFIG.progressBar.cornerRadius,
    CONFIG.progressBar.cornerRadius
  );
  context.addPath(bgPath);
  context.setFillColor(new Color(theme.progressBg));
  context.fillPath();

  // 进度条填充
  const fillWidth = (width * percentage) / 100;
  if (fillWidth > 0) {
    // 先绘制发光效果（如果主题支持）
    if (theme.progressGlow) {
      const glowPath = new Path();
      glowPath.addRoundedRect(
        new Rect(-1, -1, fillWidth + 2, height + 2),
        CONFIG.progressBar.cornerRadius,
        CONFIG.progressBar.cornerRadius
      );
      context.addPath(glowPath);
      context.setFillColor(new Color(theme.progressGlow));
      context.fillPath();
    }

    // 绘制主进度条
    const fillPath = new Path();
    fillPath.addRoundedRect(
      new Rect(0, 0, fillWidth, height),
      CONFIG.progressBar.cornerRadius,
      CONFIG.progressBar.cornerRadius
    );
    context.addPath(fillPath);
    context.setFillColor(new Color(theme.progressFill));
    context.fillPath();
  }

  return context.getImage();
}

// ========== 添加励志语句 ==========
function addQuoteRow(widget, quote) {
  const theme = getThemeColors();
  const stack = widget.addStack();
  stack.layoutHorizontally();
  stack.topAlignContent();

  // 图标（文字符号）
  const icon = stack.addText("🦒");
  icon.font = getFont(10, 'regular');
  icon.textColor = new Color(theme.textSecondary);
  icon.textOpacity = 0.8;

  stack.addSpacer(3);

  // 励志语句（支持换行）
  const quoteText = stack.addText(quote);
  quoteText.font = getFont(CONFIG.fontSize.quote, 'light');
  quoteText.textColor = new Color(theme.textSecondary);
  quoteText.textOpacity = 0.95;
  quoteText.lineLimit = 5; // 最多显示2行
  quoteText.minimumScaleFactor = 0.85; // 允许文字缩小
  quoteText.shadowColor = new Color(theme.shadow);
  quoteText.shadowRadius = theme.shadowRadius;
  quoteText.shadowOffset = new Point(0, 1);
}

// ========== 添加天气信息行 ==========
function addWeatherRow(widget, weather) {
  const theme = getThemeColors();
  const stack = widget.addStack();
  stack.layoutHorizontally();
  stack.centerAlignContent();

  // 天气图标（使用文字符号）
  const icon = stack.addText("🌞");
  icon.font = getFont(10, 'regular');
  icon.textColor = new Color(theme.textAccent);

  stack.addSpacer(3);

  // 温度
  const tempText = stack.addText(`${weather.temp}°`);
  tempText.font = getFont(CONFIG.fontSize.weather, 'semibold');
  tempText.textColor = new Color(theme.textAccent);
  tempText.shadowColor = new Color(theme.shadow);
  tempText.shadowRadius = theme.shadowRadius;
  tempText.shadowOffset = new Point(0, 1);

  stack.addSpacer(4);

  // 天气描述
  const descText = stack.addText(weather.description);
  descText.font = getFont(CONFIG.fontSize.label, 'regular');
  descText.textColor = new Color(theme.textSecondary);
  descText.textOpacity = 0.9;
  descText.shadowColor = new Color(theme.shadow);
  descText.shadowRadius = theme.shadowRadius;
  descText.shadowOffset = new Point(0, 1);
}

// ========== 添加农历和节气信息 ==========
function addLunarInfoRow(widget, huangli) {
  const theme = getThemeColors();

  // 第一行：农历 + 节气
  const row1Stack = widget.addStack();
  row1Stack.layoutHorizontally();
  row1Stack.centerAlignContent();

  // 农历图标
  const lunarIcon = row1Stack.addText("🌙");
  lunarIcon.font = getFont(8, 'regular');
  lunarIcon.textColor = new Color(theme.textAccent);

  row1Stack.addSpacer(3);

  // 农历日期
  const lunarText = row1Stack.addText(huangli.lunar || "农历信息");
  lunarText.font = getFont(CONFIG.fontSize.label, 'medium');
  lunarText.textColor = new Color(theme.textPrimary);
  lunarText.textOpacity = 0.95;
  lunarText.shadowColor = new Color(theme.shadow);
  lunarText.shadowRadius = theme.shadowRadius;
  lunarText.shadowOffset = new Point(0, 1);

  row1Stack.addSpacer(6);

  // 节气（如果有）
  if (huangli.solarTerm) {
    const termIcon = row1Stack.addText("🍃");
    termIcon.font = getFont(8, 'regular');
    termIcon.textColor = new Color(theme.textAccent);

    row1Stack.addSpacer(3);

    const termText = row1Stack.addText(huangli.solarTerm);
    termText.font = getFont(CONFIG.fontSize.label, 'medium');
    termText.textColor = new Color(theme.progressFill);
    termText.textOpacity = 0.95;
    termText.shadowColor = new Color(theme.shadow);
    termText.shadowRadius = theme.shadowRadius;
    termText.shadowOffset = new Point(0, 1);
  }

  widget.addSpacer(3);

  // 第二行：第几天 + 第几周
  const row2Stack = widget.addStack();
  row2Stack.layoutHorizontally();
  row2Stack.centerAlignContent();

  // 第几天图标
  const dayIcon = row2Stack.addText("📅");
  dayIcon.font = getFont(8, 'regular');
  dayIcon.textColor = new Color(theme.textAccent);

  row2Stack.addSpacer(3);

  // 第几天文本
  const dayText = row2Stack.addText(huangli.dayOfYear || "第1天");
  dayText.font = getFont(CONFIG.fontSize.label, 'regular');
  dayText.textColor = new Color(theme.textSecondary);
  dayText.textOpacity = 0.9;
  dayText.shadowColor = new Color(theme.shadow);
  dayText.shadowRadius = theme.shadowRadius;
  dayText.shadowOffset = new Point(0, 1);

  row2Stack.addSpacer(6);

  // 第几周图标
  const weekIcon = row2Stack.addText("📊");
  weekIcon.font = getFont(8, 'regular');
  weekIcon.textColor = new Color(theme.textAccent);

  row2Stack.addSpacer(3);

  // 第几周文本
  const weekText = row2Stack.addText(huangli.weekOfYear || "第1周");
  weekText.font = getFont(CONFIG.fontSize.label, 'regular');
  weekText.textColor = new Color(theme.textSecondary);
  weekText.textOpacity = 0.9;
  weekText.shadowColor = new Color(theme.shadow);
  weekText.shadowRadius = theme.shadowRadius;
  weekText.shadowOffset = new Point(0, 1);
}

// ========== 添加黄历信息 ==========
function addHuangliRow(widget, huangli) {
  const theme = getThemeColors();

  // 宜 - 第一行
  const yiStack = widget.addStack();
  yiStack.layoutHorizontally();
  yiStack.centerAlignContent();

  const yiIcon = yiStack.addText("✔️");
  yiIcon.font = getFont(6, 'semibold');
  yiIcon.textColor = new Color(theme.progressFill);

  yiStack.addSpacer(3);

  const yiLabel = yiStack.addText("宜");
  yiLabel.font = getFont(CONFIG.fontSize.label, 'semibold');
  yiLabel.textColor = new Color(theme.textPrimary);
  yiLabel.textOpacity = 0.95;

  yiStack.addSpacer(3);

  const yiContent = yiStack.addText(huangli.yi.join("  "));
  yiContent.font = getFont(CONFIG.fontSize.label, 'regular');
  yiContent.textColor = new Color(theme.textSecondary);
  yiContent.textOpacity = 0.9;
  yiContent.lineLimit = 2;
  yiContent.minimumScaleFactor = 0.8;

  widget.addSpacer(3);

  // 忌 - 第二行
  const jiStack = widget.addStack();
  jiStack.layoutHorizontally();
  jiStack.centerAlignContent();

  const jiIcon = jiStack.addText("❌");
  jiIcon.font = getFont(6, 'semibold');
  jiIcon.textColor = new Color(theme.textAccent);

  jiStack.addSpacer(3);

  const jiLabel = jiStack.addText("忌");
  jiLabel.font = getFont(CONFIG.fontSize.label, 'semibold');
  jiLabel.textColor = new Color(theme.textPrimary);
  jiLabel.textOpacity = 0.95;

  jiStack.addSpacer(3);

  const jiContent = jiStack.addText(huangli.ji.join("  "));
  jiContent.font = getFont(CONFIG.fontSize.label, 'regular');
  jiContent.textColor = new Color(theme.textSecondary);
  jiContent.textOpacity = 0.9;
  jiContent.lineLimit = 2;
  jiContent.minimumScaleFactor = 0.8;
}

// ========== 获取日期信息 ==========
function getDateInfo(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const weekday = weekdays[date.getDay()];

  // 今日进度
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const dayProgress = (totalSeconds / 86400) * 100;

  // 年度进度
  const startOfYear = new Date(year, 0, 1);
  const endOfYear = new Date(year + 1, 0, 1);
  const yearProgress = ((date - startOfYear) / (endOfYear - startOfYear)) * 100;

  return {
    dateString: `${year}/${month}/${day}`,
    weekday: weekday,
    dayProgress: dayProgress,
    yearProgress: yearProgress
  };
}

// ========== 获取电池信息 ==========
function getBatteryInfo() {
  const batteryLevel = Device.batteryLevel();
  const isCharging = Device.isCharging();

  return {
    level: batteryLevel * 100,
    isCharging: isCharging
  };
}

// ========== 获取今日黄历 ==========
function getTodayHuangli() {
  const today = new Date();
  const year = today.getFullYear();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);

  // 根据日期种子随机选择宜忌事项
  // 使用简单的伪随机算法确保每天相同
  function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  // 随机选择3个宜做的事
  const yiItems = [];
  const yiList = [...HUANGLI_ACTIVITIES.yi];
  for (let i = 0; i < 3; i++) {
    const seed = dayOfYear * 100 + i;
    const index = Math.floor(seededRandom(seed) * yiList.length);
    yiItems.push(yiList[index]);
    yiList.splice(index, 1);
  }

  // 随机选择3个忌做的事
  const jiItems = [];
  const jiList = [...HUANGLI_ACTIVITIES.ji];
  for (let i = 0; i < 3; i++) {
    const seed = dayOfYear * 100 + i + 50;
    const index = Math.floor(seededRandom(seed) * jiList.length);
    jiItems.push(jiList[index]);
    jiList.splice(index, 1);
  }

  // 计算年度第几天和第几周
  const startOfYear = new Date(year, 0, 1);
  const diff = today - startOfYear;
  const calculatedDayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  const weekOfYear = Math.ceil(calculatedDayOfYear / 7);

  return {
    yi: yiItems,
    ji: jiItems,
    lunar: "农历加载中...", // 本地无法提供准确农历
    solarTerm: "", // 本地无法提供节气
    dayOfYear: `第${calculatedDayOfYear}天`,
    weekOfYear: `第${weekOfYear}周`
  };
}

// ========== 从API获取黄历信息（优先使用）==========
async function fetchHuangliInfo() {
  // 如果未启用API或未配置appId，使用本地数据
  if (!CONFIG.huangliAPI.enabled || !CONFIG.huangliAPI.appId) {
    return getTodayHuangli();
  }

  try {
    // 格式化日期为 YYYYMMDD
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateStr = `${year}${month}${day}`;

    // 构建请求URL
    const url = `https://www.mxnzp.com/api/holiday/single/${dateStr}?ignoreHoliday=false&app_id=${CONFIG.huangliAPI.appId}&app_secret=${CONFIG.huangliAPI.appSecret}`;

    const request = new Request(url);
    request.timeoutInterval = CONFIG.huangliAPI.timeout;
    const response = await request.loadJSON();

    // 检查响应状态
    if (response && response.code === 1 && response.data) {
      const data = response.data;

      // 解析宜忌数据
      const yiStr = data.suit || "";
      const jiStr = data.avoid || "";

      // 分割字符串并取前3个
      const yiItems = yiStr.split('.').filter(s => s.trim()).slice(0, 3);
      const jiItems = jiStr.split('.').filter(s => s.trim()).slice(0, 3);

      // 计算年度第几天和第几周
      const startOfYear = new Date(year, 0, 1);
      const diff = today - startOfYear;
      const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
      const weekOfYear = Math.ceil(dayOfYear / 7);

      return {
        yi: yiItems.length > 0 ? yiItems : ["诸事皆宜"],
        ji: jiItems.length > 0 ? jiItems : ["无"],
        lunar: data.lunarCalendar || "农历未知", // 农历日期，如"甲辰年十一月初五"
        solarTerm: data.solarTerms || "", // 节气，如"冬至"
        dayOfYear: `第${dayOfYear}天`, // 年度第几天
        weekOfYear: `第${weekOfYear}周`, // 年度第几周
        source: 'api' // 标记数据来源
      };
    }
  } catch (error) {
    console.error("Failed to fetch huangli from API:", error);
  }

  // API失败时，使用本地数据
  return getTodayHuangli();
}

// ========== 获取励志语句（优先从API获取）==========
async function fetchMotivationalQuote() {
  // 如果启用了API，尝试从在线获取
  if (CONFIG.quoteAPI.enabled) {
    try {
      const request = new Request(CONFIG.quoteAPI.url);
      request.timeoutInterval = CONFIG.quoteAPI.timeout;
      const response = await request.loadJSON();

      if (response && response.hitokoto) {
        // 一言API返回的句子
        let quote = response.hitokoto;

        // 如果有来源，可以选择添加（可选）
        // if (response.from) {
        //   quote += ` —— ${response.from}`;
        // }

        return quote;
      }
    } catch (error) {
      console.error("Failed to fetch quote from API:", error);
    }
  }

  // API失败或未启用时，使用本地语句库
  return getDailyQuote();
}

// ========== 获取每日励志语句（本地备用）==========
function getDailyQuote() {
  // 根据日期选择，确保每天显示相同的句子
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const index = dayOfYear % MOTIVATIONAL_QUOTES.length;

  return MOTIVATIONAL_QUOTES[index];
}

// ========== 获取天气信息 ==========
async function fetchWeatherInfo() {
  try {
    // 获取当前位置
    Location.setAccuracyToThreeKilometers();
    const location = await Location.current();

    if (!location) {
      console.log("无法获取位置信息");
      return null;
    }

    let weatherData;

    // 如果有API key，使用OpenWeatherMap
    if (CONFIG.weatherAPI.apiKey) {
      weatherData = await fetchFromOpenWeather(location);
    } else {
      // 否则使用wttr.in（无需API key）
      weatherData = await fetchFromWttr(location);
    }

    return weatherData;
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    return null;
  }
}

// ========== 从OpenWeatherMap获取天气 ==========
async function fetchFromOpenWeather(location) {
  const unit = CONFIG.weatherAPI.useMetric ? "metric" : "imperial";
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${location.latitude}&lon=${location.longitude}&units=${unit}&lang=zh_cn&appid=${CONFIG.weatherAPI.apiKey}`;

  const request = new Request(url);
  request.timeoutInterval = CONFIG.weatherAPI.timeout;
  const data = await request.loadJSON();

  return {
    temp: Math.round(data.main.temp),
    description: data.weather[0].description,
    icon: getWeatherIcon(data.weather[0].id),
    city: data.name
  };
}

// ========== 从wttr.in获取天气（无需API key）==========
async function fetchFromWttr(location) {
  // wttr.in 支持经纬度查询，返回JSON格式
  const url = `https://wttr.in/${location.latitude},${location.longitude}?format=j1&lang=zh`;

  const request = new Request(url);
  request.timeoutInterval = CONFIG.weatherAPI.timeout;
  const data = await request.loadJSON();

  const current = data.current_condition[0];
  const temp = CONFIG.weatherAPI.useMetric ? current.temp_C : current.temp_F;

  // 获取最近的区域名称
  let city = "";
  if (data.nearest_area && data.nearest_area[0]) {
    const area = data.nearest_area[0];
    city = area.areaName[0].value || area.region[0].value || "";
  }

  return {
    temp: Math.round(parseInt(temp)),
    description: current.lang_zh ? current.lang_zh[0].value : current.weatherDesc[0].value,
    icon: getWeatherIconFromCode(current.weatherCode),
    city: city
  };
}

// ========== 根据OpenWeatherMap天气代码获取emoji图标 ==========
function getWeatherIcon(code) {
  // OpenWeatherMap 天气代码
  if (code >= 200 && code < 300) return "⛈️"; // 雷暴
  if (code >= 300 && code < 400) return "🌦️"; // 小雨
  if (code >= 500 && code < 600) return "🌧️"; // 雨
  if (code >= 600 && code < 700) return "❄️"; // 雪
  if (code >= 700 && code < 800) return "🌫️"; // 雾霾
  if (code === 800) return "☀️"; // 晴天
  if (code > 800) return "☁️"; // 多云
  return "🌤️";
}

// ========== 根据wttr.in天气代码获取emoji图标 ==========
function getWeatherIconFromCode(code) {
  // wttr.in 天气代码
  const weatherCode = parseInt(code);
  if ([395, 392, 377, 374, 371, 368, 338, 335, 332].includes(weatherCode)) return "❄️"; // 雪
  if ([365, 362, 359, 356, 353, 350, 326, 323, 320, 317, 314, 311, 308, 305, 302, 299, 296, 293].includes(weatherCode)) return "🌧️"; // 雨
  if ([284, 281].includes(weatherCode)) return "🌨️"; // 冻雨
  if ([266, 263, 260, 185, 182].includes(weatherCode)) return "🌦️"; // 小雨
  if ([200, 386, 389].includes(weatherCode)) return "⛈️"; // 雷暴
  if ([143, 248, 260].includes(weatherCode)) return "🌫️"; // 雾
  if ([119, 122].includes(weatherCode)) return "☁️"; // 多云
  if (weatherCode === 113) return "☀️"; // 晴天
  return "🌤️";
}

// ========== 获取壁纸（如果使用壁纸背景）==========
async function getWallpaper() {
  // 注意：这需要用户在 Scriptable 中手动配置壁纸
  // 可以通过 widget.backgroundImage = await Photos.fromLibrary() 让用户选择
  // 或者使用 FileManager 从特定路径加载

  const fm = FileManager.local();
  const dir = fm.documentsDirectory();
  const path = fm.joinPath(dir, "widget-background.jpg");

  if (fm.fileExists(path)) {
    return fm.readImage(path);
  }

  // 如果没有壁纸，返回 null，将使用渐变背景
  return null;
}

// ========== 执行 ==========
const widget = await createWidget();

if (config.runsInWidget) {
  // 在小组件中运行
  Script.setWidget(widget);
} else {
  // 在App中预览
  widget.presentSmall();
}

Script.complete();
