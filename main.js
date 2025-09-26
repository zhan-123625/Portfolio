// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏相关功能
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 移动端菜单切换
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 滚动时添加导航栏阴影效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // 平滑滚动到指定部分
    window.scrollToSection = function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // 项目卡片动画效果
    const projectCards = document.querySelectorAll('.project-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 初始化项目卡片动画
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // 技能标签动画
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.1}s`;
        tag.classList.add('fade-in');
    });

    // 表单处理函数
    window.handleSubmit = function(event) {
        event.preventDefault();
        
        // 获取表单数据
        const form = event.target;
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;

        // 简单的表单验证
        if (!name || !email || !message) {
            alert('请填写所有必填字段！');
            return;
        }

        // 邮箱格式验证
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('请输入有效的邮箱地址！');
            return;
        }

        // 模拟提交过程
        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        submitButton.textContent = '发送中...';
        submitButton.disabled = true;

        // 模拟异步提交
        setTimeout(() => {
            alert(`感谢您的消息，${name}！我会尽快回复您。`);
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    };

    // 技能标签点击效果
    skillTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // 添加点击动画效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // 可以在这里添加更多交互，比如显示技能详情
            console.log(`点击了技能：${this.textContent}`);
        });
    });

    // 项目链接点击统计（示例）
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const projectName = this.closest('.project-card').querySelector('h3').textContent;
            const linkType = this.textContent.includes('演示') ? '演示' : '代码';
            
            console.log(`点击了项目 "${projectName}" 的${linkType}链接`);
            
            // 这里可以添加实际的跳转逻辑
            alert(`即将跳转到 ${projectName} 的${linkType}页面`);
        });
    });

    // 社交链接点击效果
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const platform = this.textContent;
            console.log(`点击了${platform}链接`);
            alert(`即将跳转到${platform}页面`);
        });
    });

    // 页面加载动画
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    });

    // 添加CSS动画类
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .fade-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        .hero-title {
            animation: fadeInUp 0.8s ease 0.2s both;
        }
        
        .hero-subtitle {
            animation: fadeInUp 0.8s ease 0.4s both;
        }
        
        .cta-button {
            animation: fadeInUp 0.8s ease 0.6s both;
        }
    `;
    document.head.appendChild(style);

    console.log('个人作品集网站已加载完成！');
});

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 响应式字体大小调整
function adjustFontSize() {
    const width = window.innerWidth;
    const html = document.documentElement;
    
    if (width < 480) {
        html.style.fontSize = '14px';
    } else if (width < 768) {
        html.style.fontSize = '15px';
    } else {
        html.style.fontSize = '16px';
    }
}

// 监听窗口大小变化
window.addEventListener('resize', debounce(adjustFontSize, 250));

// 初始化字体大小
adjustFontSize();

// 错误处理
window.addEventListener('error', function(event) {
    console.error('发生错误：', event.error);
    console.error('错误文件：', event.filename);
    console.error('错误行号：', event.lineno);
    console.error('错误列号：', event.colno);
});

// 性能监控（简单的加载时间统计）
window.addEventListener('load', function() {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`页面加载时间：${loadTime}ms`);
});

// 导出一些函数供其他脚本使用（如果需要）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scrollToSection: window.scrollToSection,
        handleSubmit: window.handleSubmit,
        debounce,
        throttle
    };
}