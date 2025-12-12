// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: pink; icon-glyph: image;

// MXNZP 随机图片 Widget
// 大尺寸展示

const MXNZP_CONFIG = {
  appId: "q1whxfeilllejlnq",
  appSecret: "xDbtLeQh7yXBy62ROFABosi8jnkgekN5",
  apiUrl: "https://www.mxnzp.com/api/image/girl/list/random"
};

// 获取随机图片
async function getRandomImage() {
  try {
    const url = `${MXNZP_CONFIG.apiUrl}?app_id=${MXNZP_CONFIG.appId}&app_secret=${MXNZP_CONFIG.appSecret}`;
    const request = new Request(url);
    const response = await request.loadJSON();

    if (response.code === 1 && response.data && response.data.length > 0) {
      return response.data[0];
    } else {
      console.error("API返回错误: " + response.msg);
      return null;
    }
  } catch (error) {
    console.error("获取图片失败: " + error);
    return null;
  }
}

// 下载图片
async function downloadImage(imageUrl) {
  try {
    const request = new Request(imageUrl);
    const image = await request.loadImage();
    return image;
  } catch (error) {
    console.error("下载图片失败: " + error);
    return null;
  }
}

// 创建 Widget
async function createWidget() {
  const widget = new ListWidget();

  // 获取图片数据
  const imageData = await getRandomImage();

  if (imageData && imageData.imageUrl) {
    // 下载图片
    const image = await downloadImage(imageData.imageUrl);

    if (image) {
      // 设置图片为背景
      widget.backgroundImage = image;

      // 添加渐变遮罩（可选，让底部文字更清晰）
      const gradient = new LinearGradient();
      gradient.locations = [0.0, 0.7, 1.0];
      gradient.colors = [
        new Color("#00000000"),
        new Color("#00000000"),
        new Color("#000000", 0.5)
      ];
      widget.backgroundGradient = gradient;

      // 添加底部信息文字（可选）
      widget.addSpacer();
      const infoStack = widget.addStack();
      infoStack.layoutHorizontally();
      infoStack.addSpacer();

      const infoText = infoStack.addText(imageData.imageSize || "");
      infoText.font = Font.systemFont(10);
      infoText.textColor = Color.white();
      infoText.textOpacity = 0.8;

      infoStack.addSpacer();
    } else {
      // 图片下载失败
      widget.backgroundColor = new Color("#333333");
      const errorText = widget.addText("图片加载失败");
      errorText.font = Font.systemFont(16);
      errorText.textColor = Color.white();
      errorText.centerAlignText();
    }
  } else {
    // API 调用失败
    widget.backgroundColor = new Color("#333333");
    const errorText = widget.addText("获取图片失败");
    errorText.font = Font.systemFont(16);
    errorText.textColor = Color.white();
    errorText.centerAlignText();
  }

  return widget;
}

// 主函数
async function main() {
  const widget = await createWidget();

  if (config.runsInWidget) {
    // 在 Widget 中运行
    Script.setWidget(widget);
  } else {
    // 在 App 中运行，预览大尺寸
    await widget.presentLarge();
  }

  Script.complete();
}

// 运行
await main();
