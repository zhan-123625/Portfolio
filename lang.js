// 多语言支持配置
const translations = {
    'zh-CN': {
        // 导航
        'nav_home': '首页',
        'nav_about': '关于我',
        'nav_projects': '项目',
        'nav_contact': '联系',
        
        // 首页
        'hero_title': '欢迎来到我的作品集',
        'hero_subtitle': '我是一名专业的开发者，专注于创造优秀的数字体验',
        'cta_button': '查看我的作品',
        
        // 关于我
        'about_title': '关于我',
        'about_role': 'Python Developer',
        'about_description': '我是一名专注于<strong>消息中间件</strong>、<strong>实时数据处理</strong>和<strong>高可用架构设计</strong>的后端开发工程师。拥有丰富的分布式系统开发经验，擅长构建高性能、可扩展的技术解决方案。',
        'about_interests': '在技术之外，我喜欢<strong>Rust</strong>编程语言，热爱动漫文化，特别是《幸运星》、《孤独摇滚》和《摇曳露营》等作品。这些兴趣让我保持创造力和对新事物的好奇心。',
        'skills_title': '技能专长',
        'expert_level': '专家级',
        'intermediate_level': '熟练级',
        'beginner_level': '入门级',
        'timeline_title': '专业经历',
        'openai_role': '软件工程师',
        'google_role': '软件工程师',
        'stanford_degree': '计算机科学硕士',
        'tsinghua_degree': '计算机科学与技术学士',
        'achievements_title': '个人成就',
        'tsinghua_honor': '🏆 清华大学优秀毕业生',
        'microsoft_mvp': '💎 微软MVP',
        'huawei_cert': '🎯 华为开发者认证',
        
        // 项目
        'projects_title': '我的项目',
        'project1_title': '现代化Web应用',
        'project1_desc': '这是一个创新的Web应用程序，展示了现代化的设计理念和技术实现。',
        'project2_title': '移动应用开发',
        'project2_desc': '一个功能丰富的移动应用，提供优秀的用户体验和性能优化。',
        'project3_title': '数据分析平台',
        'project3_desc': '一个数据驱动的解决方案，帮助用户更好地管理和分析信息。',
        'view_demo': '查看演示',
        'view_code': '查看代码',
        
        // 联系
        'contact_title': '联系我',
        'contact_intro': '如果您对我的工作感兴趣，或者想要合作，请随时联系我！我专注于Python开发和分布式系统架构，期待与您交流技术心得。',
        'online_contact': '在线联系',
        'personal_website': '个人网页',
        'email': '邮箱',
        'contact_methods': '联系方式',
        'email_label': '📧 邮箱：',
        'website_label': '🌐 个人网页：',
        'location_label': '📍 地区：',
        'response_time': '💬 回复时间：通常在24小时内回复您的消息',
        'send_message': '发送消息',
        'name_label': '姓名 *',
        'name_placeholder': '请输入您的姓名',
        'email_label_form': '邮箱 *',
        'email_placeholder': '请输入您的邮箱地址',
        'subject_label': '主题',
        'subject_placeholder': '请输入消息主题',
        'message_label': '留言 *',
        'message_placeholder': '请详细描述您的需求或想法...',
        'send_button': '发送消息',
        
        // 页脚
        'footer_copyright': '© 2024 我的作品集. 保留所有权利.',
        'github': 'GitHub',
        'linkedin': 'LinkedIn',
        'twitter': 'Twitter',
        
        // 主题切换
        'theme_toggle': '切换主题模式',
        'theme_light': '浅色模式',
        'theme_dark': '深色模式'
    },
    'en': {
        // 导航
        'nav_home': 'Home',
        'nav_about': 'About',
        'nav_projects': 'Projects',
        'nav_contact': 'Contact',
        
        // 首页
        'hero_title': 'Welcome to My Portfolio',
        'hero_subtitle': 'I am a professional developer focused on creating excellent digital experiences',
        'cta_button': 'View My Work',
        
        // 关于我
        'about_title': 'About Me',
        'about_role': 'Python Developer',
        'about_description': 'I am a backend development engineer specializing in <strong>message middleware</strong>, <strong>real-time data processing</strong>, and <strong>high-availability architecture design</strong>. With extensive experience in distributed system development, I excel at building high-performance and scalable technical solutions.',
        'about_interests': 'Beyond technology, I love the <strong>Rust</strong> programming language and am passionate about anime culture, especially works like "Lucky Star", "Bocchi the Rock", and "Laid-Back Camp". These interests keep me creative and curious about new things.',
        'skills_title': 'Skills & Expertise',
        'expert_level': 'Expert',
        'intermediate_level': 'Intermediate',
        'beginner_level': 'Beginner',
        'timeline_title': 'Professional Experience',
        'openai_role': 'Software Engineer',
        'google_role': 'Software Engineer',
        'stanford_degree': 'Master of Computer Science',
        'tsinghua_degree': 'Bachelor of Computer Science & Technology',
        'achievements_title': 'Achievements',
        'tsinghua_honor': '🏆 Tsinghua University Outstanding Graduate',
        'microsoft_mvp': '💎 Microsoft MVP',
        'huawei_cert': '🎯 Huawei Developer Certification',
        
        // 项目
        'projects_title': 'My Projects',
        'project1_title': 'Modern Web Application',
        'project1_desc': 'This is an innovative web application showcasing modern design concepts and technical implementation.',
        'project2_title': 'Mobile App Development',
        'project2_desc': 'A feature-rich mobile application providing excellent user experience and performance optimization.',
        'project3_title': 'Data Analytics Platform',
        'project3_desc': 'A data-driven solution helping users better manage and analyze information.',
        'view_demo': 'View Demo',
        'view_code': 'View Code',
        
        // 联系
        'contact_title': 'Contact Me',
        'contact_intro': 'If you are interested in my work or want to collaborate, please feel free to contact me! I specialize in Python development and distributed system architecture, and look forward to exchanging technical insights with you.',
        'online_contact': 'Online Contact',
        'personal_website': 'Personal Website',
        'email': 'Email',
        'contact_methods': 'Contact Methods',
        'email_label': '📧 Email:',
        'website_label': '🌐 Personal Website:',
        'location_label': '📍 Location:',
        'response_time': '💬 Response Time: Usually reply within 24 hours',
        'send_message': 'Send Message',
        'name_label': 'Name *',
        'name_placeholder': 'Please enter your name',
        'email_label_form': 'Email *',
        'email_placeholder': 'Please enter your email address',
        'subject_label': 'Subject',
        'subject_placeholder': 'Please enter message subject',
        'message_label': 'Message *',
        'message_placeholder': 'Please describe your needs or ideas in detail...',
        'send_button': 'Send Message',
        
        // 页脚
        'footer_copyright': '© 2024 My Portfolio. All rights reserved.',
        'github': 'GitHub',
        'linkedin': 'LinkedIn',
        'twitter': 'Twitter',
        
        // 主题切换
        'theme_toggle': 'Toggle Theme Mode',
        'theme_light': 'Light Mode',
        'theme_dark': 'Dark Mode'
    }
};

// 当前语言
let currentLang = 'zh-CN';

// 获取浏览器语言
function getBrowserLanguage() {
    const lang = navigator.language || navigator.userLanguage;
    return lang.startsWith('zh') ? 'zh-CN' : 'en';
}

// 初始化语言
function initLanguage() {
    const savedLang = localStorage.getItem('preferredLanguage');
    currentLang = savedLang || getBrowserLanguage();
    applyTranslations();
    updateLanguageSelector();
}

// 应用翻译
function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = translations[currentLang][key];
        
        if (translation) {
            // 如果元素是输入框的占位符
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.innerHTML = translation;
            }
        }
    });
    
    // 更新页面标题
    document.title = currentLang === 'zh-CN' ? '个人作品集 - 我的专业展示' : 'Portfolio - Professional Showcase';
    
    // 更新HTML lang属性
    document.documentElement.lang = currentLang;
}

// 切换语言
function switchLanguage(lang) {
    if (lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        applyTranslations();
        updateLanguageSelector();
        
        // 添加切换动画效果
        document.body.style.opacity = '0.8';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 200);
    }
}

// 更新语言选择器
function updateLanguageSelector() {
    const selector = document.querySelector('.language-selector');
    if (selector) {
        const buttons = selector.querySelectorAll('.lang-btn');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-lang') === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

// 创建语言选择器
function createLanguageSelector() {
    const selector = document.createElement('div');
    selector.className = 'language-selector';
    selector.innerHTML = `
        <button class="lang-btn ${currentLang === 'zh-CN' ? 'active' : ''}" data-lang="zh-CN" onclick="switchLanguage('zh-CN')">中文</button>
        <button class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en" onclick="switchLanguage('en')">English</button>
    `;
    return selector;
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
} else {
    initLanguage();
}