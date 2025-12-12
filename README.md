# Scriptable Widgets 组件集合

这是一个为 iOS Scriptable 应用开发的小组件集合，包含三个精美的桌面组件。

## 组件列表

### 1. 每日英文小组件 (daily-english-widget.js)

**功能描述:**
- 每日展示一句励志英文名言
- 自动从 API 获取内容，失败时使用本地备用句子库
- 显示作者信息和更新时间
- 每天自动刷新一次

**样式特点:**
- **尺寸:** 小组件 (Small)
- **背景:** 紫色到深紫渐变 (#667eea → #764ba2)
- **配色方案:**
  - 标题: 白色半透明 (80% 不透明度)
  - 内容: 白色，支持自动缩放
  - 作者: 斜体白色，右对齐，70% 不透明度
  - 更新时间: 白色，50% 不透明度
- **字体大小:**
  - 标题: 10pt (加粗)
  - 内容: 12pt (中等)
  - 作者: 8pt (斜体)

**使用场景:**
适合英语学习者每日打卡，在桌面上随时看到励志英文句子。

---

### 2. 随机图片小组件 (random-image-widget.js)

**功能描述:**
- 展示来自 MXNZP API 的随机精美图片
- 支持自动下载和缓存图片
- 底部显示图片尺寸信息
- 加载失败时显示友好提示

**样式特点:**
- **尺寸:** 大组件 (Large)
- **背景:** 随机图片全屏显示
- **渐变遮罩:**
  - 顶部: 完全透明
  - 中部: 完全透明
  - 底部: 黑色半透明 (50% 不透明度)
- **信息文字:**
  - 底部居中显示图片尺寸
  - 白色文字，80% 不透明度
  - 字体大小: 10pt
- **错误提示:**
  - 深灰色背景 (#333333)
  - 白色居中文字，16pt

**使用场景:**
为桌面增添视觉美感，每次刷新都有新的惊喜。

---

### 3. 人生进度小组件 (life-progress-widget.js)

**功能描述:**
- 显示年度进度条
- 展示农历日期和二十四节气
- 显示今日黄历宜忌（程序员版）
- 可选天气信息
- 励志语句（支持在线 API）
- 显示年度第几天、第几周

**样式特点:**
- **尺寸:** 小组件 (Small)
- **背景:** 支持 6 种主题配色
  1. **space (深空蓝)** - 科技感 (#0f0c29 → #302b63 → #24243e)
  2. **misty (薄雾灰)** - 低调优雅 (#232526 → #414345 → #373B3E)
  3. **amber (琥珀金)** - 温暖质感 (#1a1612 → #2d2416 → #3d301f)
  4. **forest (墨绿调)** - 自然沉静 (#0a3d2c → #1a4d3a → #235943)
  5. **violet (深紫罗兰)** - 神秘优雅 (#1a0a2e → #2e1a47 → #3d2557)
  6. **slate (冷灰石板)** - 极简现代 (#1e293b → #334155 → #3f4b5b)

- **字体样式:** 支持 4 种字体风格
  - system: 系统默认 (San Francisco)
  - rounded: 圆润字体 (SF Rounded) - 默认
  - serif: 衬线字体 (Georgia)
  - mono: 等宽字体

- **UI 元素:**
  - 日期信息: emoji 图标 + 日期 + 星期
  - 进度条: 圆角设计，带发光效果
  - 农历信息: 月亮图标 + 农历日期 + 节气
  - 黄历宜忌: 使用 ✔️ 和 ❌ 图标区分
  - 励志语句: 底部显示，支持多行

- **字体大小:**
  - 日期/时间: 10pt
  - 标签: 8pt
  - 进度: 8pt
  - 引言: 10pt
  - 天气: 9pt

**高级配置:**
- 支持自定义刷新间隔
- 可选壁纸背景模式
- 黄历 API 集成 (MXNZP)
- 励志语句 API (一言 Hitokoto)
- 天气 API (OpenWeatherMap 或 wttr.in)

**使用场景:**
全能型桌面组件，适合关注时间管理、传统文化和自我激励的用户。

---

## 安装方法

1. 下载并安装 [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) 应用
2. 将对应的 `.js` 文件导入到 Scriptable 应用中
3. 长按 iOS 桌面空白处，点击左上角 "+" 添加小组件
4. 选择 Scriptable，选择对应尺寸的组件
5. 长按组件进入编辑模式，选择对应的脚本

## 配置说明

### daily-english-widget.js
- 修改 `API_URL` 可以更换名言来源
- 修改 `FONT_SIZE_*` 可以调整字体大小
- 在 `getFallbackQuote()` 函数中添加更多备用句子

### random-image-widget.js
- 需要配置 MXNZP API 的 `appId` 和 `appSecret`
- 组件会自动适配大尺寸 (Large) 展示

### life-progress-widget.js
- 在 `CONFIG` 对象中修改主题: `theme: 'misty'`
- 修改字体风格: `fontStyle: 'rounded'`
- 启用天气功能: `weatherAPI.enabled: true`
- 配置黄历 API: 填写 `huangliAPI` 中的 appId 和 appSecret

## API 密钥获取

- **MXNZP API** (random-image-widget & life-progress-widget): [https://www.mxnzp.com](https://www.mxnzp.com)
- **一言 Hitokoto** (life-progress-widget): 无需密钥，直接使用
- **OpenWeatherMap** (life-progress-widget): [https://openweathermap.org/api](https://openweathermap.org/api)

## 注意事项

- 首次运行时，Scriptable 可能会请求位置权限（用于天气功能）
- 建议在 WiFi 环境下首次加载图片组件
- 某些 API 可能需要科学上网才能访问
- 黄历宜忌数据仅供娱乐参考

## 截图预览

由于是文本文档，无法嵌入截图，建议在 Scriptable 应用中直接预览效果：
- 打开对应脚本
- 点击右下角播放按钮
- 即可看到组件预览

## 技术支持

如有问题或建议，欢迎提交 Issue 或 Pull Request。

## 许可证

MIT License - 自由使用和修改
