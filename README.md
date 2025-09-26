# 个人作品集网站

这是一个现代化的个人作品集网站，展示了专业开发者的技能和项目经验。

## 项目概述

本项目是一个响应式的个人作品集网站，采用HTML5、CSS3和原生JavaScript构建。网站设计简洁现代，具有良好的用户体验和视觉效果。

### 🖼️ 图片特性
- **在线图片**：使用Unsplash高质量免费图片，无需下载即可直接使用
- **自动优化**：图片自动适配不同设备尺寸
- **快速加载**：使用CDN加速，全球快速访问
- **易于替换**：提供详细的图片替换指南和推荐资源

## 功能特性

### 🎨 设计特性
- **响应式设计**：完美适配桌面、平板和手机设备
- **现代化UI**：采用渐变色彩和卡片式布局
- **平滑动画**：页面加载和交互动画效果
- **专业配色**：精心挑选的配色方案

### ⚡ 功能特性
- **导航菜单**：固定顶部导航，支持移动端汉堡菜单
- **英雄区域**：引人注目的主页横幅
- **关于我部分**：个人介绍和技能展示
- **项目展示**：项目卡片式展示，支持悬停效果
- **联系表单**：功能完整的联系表单，带验证
- **平滑滚动**：页面内链接平滑滚动

### 🔧 技术特性
- **语义化HTML5**：使用现代HTML5标签
- **CSS3动画**：使用CSS3实现动画效果
- **原生JavaScript**：不依赖外部库，轻量级
- **Intersection Observer**：实现滚动动画
- **防抖节流**：优化性能的事件处理

## 文件结构

```
lab03/
├── index.html          # 主页面文件（包含在线图片链接）
├── styles.css          # 样式文件
├── main.js            # JavaScript功能文件
├── images/            # 图片资源文件夹
│   ├── IMAGE_RESOURCES.md   # 图片资源指南
│   ├── DOWNLOAD_GUIDE.md    # 图片下载指南
│   └── README.txt           # 图片使用说明
└── README.md          # 项目说明文档
```

### 🌟 在线图片使用
网站当前使用来自 Unsplash 的高质量在线图片：
- **个人头像**: 专业商务风格肖像
- **项目1**: 现代化Web开发场景
- **项目2**: 移动应用开发展示
- **项目3**: 数据分析可视化

无需下载任何图片即可直接使用！所有图片都经过优化，支持响应式加载。

### 🧪 图片测试
打开 `test-images.html` 文件可以测试所有图片链接是否有效，并提供备用图片选项。

### 🔄 关于部分更新
✅ **个人简介**: 更新为Python Developer，专注于消息中间件、实时数据处理、高可用架构设计
✅ **技能标签**: 按熟练度分级展示（Python、MongoDB、Next.js、ElasticSearch、Rust）
✅ **专业经历**: 添加完整时间线（清华→斯坦福→Google→OpenAI）
✅ **个人成就**: 展示清华大学优秀毕业生、微软MVP、华为开发者认证
✅ **个人照片**: 替换为自定义动漫头像 `https://kirineko.github.io/hita.png`

### 📧 联系模块更新

- **联系表单增强**：重构为包含姓名、邮箱、主题、留言的完整表单，添加标签和验证
- **社交媒体链接**：添加个人网页 `https://kirineko.github.io` 和邮箱 `kirineko@qq.com` 的链接
- **视觉设计升级**：添加卡片式布局、悬停动画效果、渐变按钮和响应式设计
- **用户体验优化**：添加表单焦点状态、提交按钮动画、移动端适配

### 🌐 多语言支持

- **中英文切换**：完整支持中文和英文双语切换
- **智能语言检测**：自动检测浏览器语言偏好
- **本地存储记忆**：记住用户语言选择偏好
- **全面翻译覆盖**：涵盖所有页面内容，包括导航、标题、描述、表单标签等
- **平滑切换动画**：语言切换时添加淡入淡出效果
- **响应式语言选择器**：移动端适配的语言切换按钮

### 🌙 深色模式支持

- **深色/浅色切换**：一键切换深色和浅色主题
- **系统主题检测**：自动检测系统主题偏好
- **本地存储记忆**：记住用户的主题选择
- **平滑过渡动画**：主题切换时添加优雅的过渡效果
- **全面深色适配**：所有组件和元素都适配深色模式
- **响应式主题切换**：主题切换按钮适配移动端

## 快速开始

### 1. 克隆或下载项目
```bash
# 如果项目已存在，直接进入项目目录
cd lab03
```

### 2. 准备图片资源
将您的个人照片和项目截图放入 `images/` 文件夹：
- `profile-placeholder.jpg` - 替换为您的个人照片
- `project1.jpg`, `project2.jpg`, `project3.jpg` - 替换为您的项目截图

### 3. 自定义内容
编辑 `index.html` 文件，替换以下内容：
- 个人信息（姓名、邮箱、电话、地址）
- 项目信息（标题、描述、链接）
- 技能标签
- 社交媒体链接

### 4. 运行项目
由于这是一个静态网站，您可以通过以下方式查看：

#### 方法1：直接打开
1. 双击 `index.html` 文件
2. 或右键选择 "使用浏览器打开"

#### 方法2：使用本地服务器（推荐）
如果您有Python环境：
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后访问 `http://localhost:8000`

#### 方法3：使用Node.js
如果您有Node.js环境，可以安装 `http-server`：
```bash
npm install -g http-server
http-server
```

## 自定义指南

### 修改个人信息
在 `index.html` 中找到以下部分进行修改：

```html
<!-- 联系信息 -->
<div class="contact-item">
    <span class="contact-label">邮箱：</span>
    <span class="contact-value">your.email@example.com</span>
</div>
```

### 添加更多项目
在项目展示部分复制项目卡片结构：

```html
<div class="project-card">
    <img src="images/project4.jpg" alt="项目4" class="project-image">
    <div class="project-info">
        <h3>新项目标题</h3>
        <p>项目描述...</p>
        <div class="project-links">
            <a href="#" class="project-link">查看演示</a>
            <a href="#" class="project-link">查看代码</a>
        </div>
    </div>
</div>
```

### 修改技能标签
在关于我部分修改技能标签：

```html
<div class="skill-tags">
    <span class="skill-tag">您的技能1</span>
    <span class="skill-tag">您的技能2</span>
    <!-- 添加更多技能 -->
</div>
```

### 调整配色方案
在 `styles.css` 中修改CSS变量或颜色值：

```css
/* 主要颜色 */
--primary-color: #3498db;
--secondary-color: #2c3e50;
--accent-color: #667eea;
```

### 图片自定义
网站使用在线图片，您可以选择：

#### 选项1：使用现有在线图片（推荐）
当前图片已经优化，可以直接使用，无需任何操作。

#### 选项2：替换为其他在线图片
1. 查看 `images/IMAGE_RESOURCES.md` 获取更多图片推荐
2. 在 `index.html` 中找到对应的图片链接
3. 替换为新的Unsplash/Pexels图片链接

#### 选项3：使用本地图片
1. 下载图片到 `images/` 文件夹
2. 修改 `index.html` 中的图片路径：
```html
<!-- 从在线图片 -->
<img src="https://images.unsplash.com/photo-xxx" alt="个人照片">

<!-- 改为本地图片 -->
<img src="images/your-photo.jpg" alt="个人照片">
```

详细指南请参考 `images/DOWNLOAD_GUIDE.md`

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- 移动端浏览器

## 性能优化

- 图片懒加载（可扩展）
- CSS和JavaScript文件压缩
- 防抖和节流优化
- 现代浏览器API使用

## 扩展建议

### 可添加的功能
1. **多语言支持**：添加中英文切换
2. **深色模式**：支持明暗主题切换
3. **博客集成**：添加博客文章展示
4. **加载动画**：页面加载时的动画效果
5. **图片画廊**：项目图片的灯箱效果
6. **PDF下载**：简历下载功能

### SEO优化
1. 添加meta标签
2. 优化图片alt属性
3. 添加结构化数据
4. 生成sitemap

### 部署建议
1. **GitHub Pages**：免费静态网站托管
2. **Netlify**：现代化的静态网站托管
3. **Vercel**：高性能静态网站托管
4. **阿里云OSS**：国内访问速度优化

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目。

## 许可证

MIT License - 您可以自由使用、修改和分发这个项目的代码。

## 联系方式

如果您有任何问题或建议，请通过以下方式联系：
- 邮箱：your.email@example.com
- GitHub Issues

---

**祝您使用愉快！** 🚀