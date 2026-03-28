// 每日一句英文小组件
// 适用于 iOS Scriptable

// ========== 配置区 ==========
const FONT_SIZE_CONTENT = 12;
const FONT_SIZE_AUTHOR = 8;

// ========== 主函数 ==========
async function createWidget() {
  const widget = new ListWidget();
  // 判断是否为锁屏组件（锁屏展示空间极小，需要特殊处理）
  const isLockScreen = config.widgetFamily ? config.widgetFamily.includes("accessory") : false;

  if (!isLockScreen) {
    // 正常桌面小组件采用高级的深色宇宙渐变
    const gradient = new LinearGradient();
    gradient.locations = [0, 1];
    gradient.colors = [
      new Color("#1E293B"),
      new Color("#0F172A")
    ];
    widget.backgroundGradient = gradient;
  }

  // 根据情境设置内边距（锁屏无需边距）
  widget.setPadding(isLockScreen ? 0 : 14, isLockScreen ? 0 : 14, isLockScreen ? 0 : 14, isLockScreen ? 0 : 14);

  // 获取每日简短名言
  const quote = await fetchDailyQuote();

  if (!isLockScreen) {
    // 只有非锁屏模式才展示小组件标题
    const titleText = widget.addText("✦ DAILY QUOTE");
    titleText.font = new Font("Futura-CondensedExtraBold", 10);
    titleText.textColor = new Color("#38BDF8");
    titleText.textOpacity = 0.9;
    widget.addSpacer(6);
  }

  // 添加英文内容 (使用极富个性、极其优雅的英文字体)
  const contentText = widget.addText(`“${quote.content}”`);
  // Georgia-BoldItalic 带有古典奢华的报纸排版美感，在锁屏上非常惊艳
  // 如果更喜欢现代风，可换为 AvenirNext-MediumItalic
  contentText.font = new Font("Georgia-BoldItalic", isLockScreen ? 12 : 14);
  contentText.textColor = Color.white();
  // 锁屏组件极其狭窄，允许文字强制缩小
  contentText.minimumScaleFactor = 0.4; 
  contentText.lineLimit = isLockScreen ? 4 : 5;

  widget.addSpacer(2);

  // 添加作者信息
  if (quote.author) {
    const authorText = widget.addText(`- ${quote.author.toUpperCase()}`);
    // AvenirNext-Heavy 是一种极具视觉冲击力的硬核宽体无衬线字体
    authorText.font = new Font("AvenirNext-Heavy", isLockScreen ? 8 : 10);
    authorText.textColor = Color.white();
    authorText.textOpacity = 0.6;
    authorText.rightAlignText();
  }

  if (!isLockScreen) {
    widget.addSpacer(); // 弹性排版到底部
  }

  // 自动刷新机制 (锁屏小组件依赖系统刷新，这里定义次日重载)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  widget.refreshAfterDate = tomorrow;

  return widget;
}

// ========== 获取每日英文句子 ==========
async function fetchDailyQuote() {
  try {
    // 替换为更稳定、无需Token的 DummyJSON 随机名言接口
    const request = new Request("https://dummyjson.com/quotes/random");
    request.timeoutInterval = 5;
    const response = await request.loadJSON();

    let text = response.quote || "";
    
    // 如果是锁屏组件，必须尽可能的短小精悍。若API原句太长则智能截断
    const isLockScreen = config.widgetFamily ? config.widgetFamily.includes("accessory") : false;
    if (isLockScreen && text.length > 55) {
      text = text.substring(0, 52).trim() + "...";
    }

    return {
      content: text || "Stay hungry. Stay foolish.",
      author: response.author || "Steve Jobs"
    };
  } catch (error) {
    console.error("Failed to fetch quote:", error);
    // API失败时使用本地极简短句
    return getFallbackQuote();
  }
}

// ========== 备用极简短句子库 (针对锁屏特化优化的超短句) ==========
function getFallbackQuote() {
  const quotes = [
    { content: "Keep looking up.", author: "Snoopy" },
    { content: "Stay hungry. Stay foolish.", author: "Steve Jobs" },
    { content: "Make it happen.", author: "Michael Jordan" },
    { content: "Less is more.", author: "Mies van der Rohe" },
    { content: "Think different.", author: "Apple" },
    { content: "Dream big, work hard.", author: "Anonymous" },
    { content: "Embrace the journey.", author: "Unknown" },
    { content: "Action is the foundational key.", author: "Picasso" },
    { content: "Simplicity is the ultimate sophistication.", author: "Da Vinci" },
    { content: "Find your fire.", author: "Anonymous" }
  ];

  // 根据日期选择，确保同一天刷新不变更
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const index = dayOfYear % quotes.length;
  
  return quotes[index];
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
