# 图片下载和替换指南

## 当前使用的在线图片

您的网站现在使用的是来自 Unsplash 的在线图片，这些图片都是高质量且免费的：

### 📸 个人头像
- **链接**: https://kirineko.github.io/hita.png
- **描述**: 个性化动漫风格头像（备用：专业商务头像）
- **尺寸**: 300x300 像素（正方形）

### 🌐 项目1 - Web应用
- **链接**: https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop
- **描述**: 现代化网页开发工作场景
- **尺寸**: 600x400 像素（3:2比例）

### 📱 项目2 - 移动应用
- **链接**: https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop
- **描述**: 移动应用开发和界面设计
- **尺寸**: 600x400 像素（3:2比例）

### 📊 项目3 - 数据分析
- **链接**: https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop
- **描述**: 数据分析和可视化
- **尺寸**: 600x400 像素（3:2比例）

## 如何下载这些图片

### 方法1：直接下载（推荐）
1. 复制上述图片链接
2. 在浏览器中打开链接
3. 右键点击图片 → "另存为"
4. 保存到您的 `images/` 文件夹
5. 保持原始文件名或重命名为：
   - `profile-image.jpg`
   - `web-project.jpg`
   - `mobile-project.jpg`
   - `data-project.jpg`

### 方法2：手动下载
1. 访问 Unsplash 网站 (https://unsplash.com)
2. 搜索相关关键词：
   - "professional portrait" (专业肖像)
   - "web development" (网站开发)
   - "mobile app" (移动应用)
   - "data analysis" (数据分析)
3. 选择喜欢的图片
4. 点击下载按钮
5. 调整尺寸（可选）
6. 保存到 `images/` 文件夹

## 如何替换图片

### 选项1：使用本地图片（推荐用于生产环境）
将HTML文件中的在线图片链接替换为本地路径：

```html
<!-- 当前在线图片 -->
<img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" alt="个人照片" class="profile-image">

<!-- 替换为本地图片 -->
<img src="images/profile-image.jpg" alt="个人照片" class="profile-image">
```

### 选项2：继续使用在线图片（适合测试和快速部署）
当前配置已经可以直接使用，无需修改。在线图片的优点：
- ✅ 无需下载和管理文件
- ✅ 自动优化加载速度
- ✅ 高可用性和CDN加速
- ✅ 适合快速原型开发

### 选项3：使用其他图片服务
您也可以使用其他免费的图片服务：

**Pexels**: 
```html
<img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&crop=face" alt="个人照片">
```

**Pixabay**:
```html
<img src="https://cdn.pixabay.com/photo/2016/11/21/12/42/man-1845814_1280.jpg" alt="个人照片">
```

## 图片优化建议

### 尺寸优化
- **头像**: 300x300 像素，文件大小 < 100KB
- **项目图片**: 600x400 像素，文件大小 < 200KB
- **格式**: 使用 JPG 用于照片，PNG 用于需要透明的图片

### 性能优化
1. **压缩图片**: 使用 TinyPNG (https://tinypng.com/) 压缩图片
2. **WebP格式**: 考虑使用 WebP 格式获得更好的压缩率
3. **懒加载**: 可以添加 `loading="lazy"` 属性实现懒加载

### 可访问性
1. **alt文本**: 为所有图片提供有意义的alt文本
2. **标题**: 可以添加 `title` 属性提供额外信息

## 版权问题

当前使用的图片都来自 Unsplash，具有以下特性：
- ✅ 免费使用
- ✅ 可用于商业项目
- ✅ 无需署名（但署名是受欢迎的）
- ✅ 无版权限制

## 故障排除

### 图片不显示
1. 检查网络连接
2. 确认图片链接是否有效
3. 尝试在浏览器中直接打开图片链接
4. 检查浏览器控制台是否有错误信息

### 图片加载慢
1. 考虑使用本地图片
2. 压缩图片文件大小
3. 使用CDN服务
4. 添加图片预加载

### 图片尺寸不合适
1. 调整URL参数中的 `w` (宽度) 和 `h` (高度)
2. 修改 `fit` 参数：`crop`, `contain`, `fill`
3. 使用CSS调整显示尺寸

## 更多资源

- **Unsplash**: https://unsplash.com
- **Pexels**: https://www.pexels.com
- **Pixabay**: https://pixabay.com
- **图片压缩**: https://tinypng.com
- **图片编辑**: https://www.canva.com

---

您的网站现在已经使用了美观的在线图片！如果您想要更多自定义选项或需要帮助优化图片，请随时告诉我。