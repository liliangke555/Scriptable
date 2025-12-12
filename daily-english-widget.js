// 每日一句英文小组件
// 适用于 iOS Scriptable

// ========== 配置区 ==========
const API_URL = "https://api.quotable.io/random"; // 免费英文名言API
const FONT_SIZE_TITLE = 10;
const FONT_SIZE_CONTENT = 12;
const FONT_SIZE_AUTHOR = 8;

// ========== 主函数 ==========
async function createWidget() {
  const widget = new ListWidget();

  // 设置背景渐变色
  const gradient = new LinearGradient();
  gradient.locations = [0, 1];
  gradient.colors = [
    new Color("#667eea"),
    new Color("#764ba2")
  ];
  widget.backgroundGradient = gradient;

  // 获取每日英文内容
  const quote = await fetchDailyQuote();

  // 添加标题
  const titleText = widget.addText("📖 Daily English");
  titleText.font = Font.boldSystemFont(FONT_SIZE_TITLE);
  titleText.textColor = Color.white();
  titleText.textOpacity = 0.8;

  widget.addSpacer(2);

  // 添加英文内容
  const contentText = widget.addText(quote.content);
  contentText.font = Font.mediumSystemFont(FONT_SIZE_CONTENT);
  contentText.textColor = Color.white();
  contentText.minimumScaleFactor = 0.8; // 允许文字缩小以适应空间

  widget.addSpacer(2);

  // 添加作者或来源
  if (quote.author) {
    const authorText = widget.addText(`— ${quote.author}`);
    authorText.font = Font.italicSystemFont(FONT_SIZE_AUTHOR);
    authorText.textColor = Color.white();
    authorText.textOpacity = 0.7;
    authorText.rightAlignText();
  }

  // 添加更新时间
  widget.addSpacer(1);
  const updateTime = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const timeText = widget.addText(`Updated: ${updateTime}`);
  timeText.font = Font.systemFont(8);
  timeText.textColor = Color.white();
  timeText.textOpacity = 0.5;

  // 设置刷新间隔（每天刷新一次）
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  widget.refreshAfterDate = tomorrow;

  return widget;
}

// ========== 获取每日英文句子 ==========
async function fetchDailyQuote() {
  try {
    // 尝试从API获取
    const request = new Request(API_URL);
    request.timeoutInterval = 10;
    const response = await request.loadJSON();

    return {
      content: response.content || "Every day is a new beginning.",
      author: response.author || "Unknown"
    };
  } catch (error) {
    console.error("Failed to fetch quote:", error);

    // API失败时使用本地备用句子
    return getFallbackQuote();
  }
}

// ========== 备用句子库 ==========
function getFallbackQuote() {
  const quotes = [
    {
      content: "The best time to plant a tree was 20 years ago. The second best time is now.",
      author: "Chinese Proverb"
    },
    {
      content: "Life is what happens when you're busy making other plans.",
      author: "John Lennon"
    },
    {
      content: "The only way to do great work is to love what you do.",
      author: "Steve Jobs"
    },
    {
      content: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill"
    },
    {
      content: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt"
    },
    {
      content: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt"
    },
    {
      content: "It does not matter how slowly you go as long as you do not stop.",
      author: "Confucius"
    },
    {
      content: "Everything you've ever wanted is on the other side of fear.",
      author: "George Addair"
    },
    {
      content: "The only impossible journey is the one you never begin.",
      author: "Tony Robbins"
    },
    {
      content: "In the middle of difficulty lies opportunity.",
      author: "Albert Einstein"
    }
  ];

  // 根据日期选择句子，确保每天相同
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
