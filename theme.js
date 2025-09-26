// 深色模式切换功能
(function() {
    'use strict';

    // 检查本地存储的主题偏好
    function getStoredTheme() {
        return localStorage.getItem('theme') || 'light';
    }

    // 保存主题偏好到本地存储
    function saveTheme(theme) {
        localStorage.setItem('theme', theme);
    }

    // 应用主题
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        updateThemeToggleButton(theme);
        
        // 添加过渡效果
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        // 延迟移除过渡效果，避免影响性能
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }

    // 更新主题切换按钮状态
    function updateThemeToggleButton(theme) {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
            // 使用多语言翻译
            const labelKey = theme === 'dark' ? 'theme_light' : 'theme_dark';
            const labelText = window.translations && window.translations[window.currentLang] 
                ? window.translations[window.currentLang][labelKey] 
                : (theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
            themeToggle.setAttribute('aria-label', labelText);
            themeToggle.setAttribute('data-i18n', 'theme_toggle');
        }
    }

    // 切换主题
    function toggleTheme() {
        const currentTheme = getStoredTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        applyTheme(newTheme);
        saveTheme(newTheme);
        
        // 添加切换动画效果
        document.body.style.transform = 'scale(0.99)';
        setTimeout(() => {
            document.body.style.transform = 'scale(1)';
        }, 150);
    }

    // 监听系统主题变化
    function watchSystemTheme() {
        if (window.matchMedia) {
            const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            darkModeQuery.addEventListener('change', (e) => {
                // 只有当用户没有手动设置主题时，才跟随系统
                if (!localStorage.getItem('theme')) {
                    const theme = e.matches ? 'dark' : 'light';
                    applyTheme(theme);
                }
            });
        }
    }

    // 初始化主题
    function initTheme() {
        // 检查是否有存储的主题偏好
        const storedTheme = localStorage.getItem('theme');
        
        // 如果没有存储的偏好，检查系统偏好
        if (!storedTheme && window.matchMedia) {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const theme = prefersDark ? 'dark' : 'light';
            applyTheme(theme);
        } else {
            // 使用存储的主题或默认浅色主题
            const theme = storedTheme || 'light';
            applyTheme(theme);
        }
        
        // 监听系统主题变化
        watchSystemTheme();
    }

    // 创建主题切换按钮
    function createThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.id = 'theme-toggle';
        themeToggle.className = 'theme-toggle';
        themeToggle.setAttribute('type', 'button');
        themeToggle.setAttribute('aria-label', '切换主题模式');
        themeToggle.addEventListener('click', toggleTheme);
        
        return themeToggle;
    }

    // 将主题切换按钮添加到导航栏
    function addThemeToggleToNavbar() {
        const navContainer = document.querySelector('.nav-container');
        const languageSelector = document.getElementById('language-selector');
        
        if (navContainer && languageSelector) {
            const themeToggle = createThemeToggle();
            // 将主题切换按钮添加到语言选择器后面
            languageSelector.parentNode.insertBefore(themeToggle, languageSelector.nextSibling);
        }
    }

    // 为旧版浏览器提供CSS变量支持
    function provideCSSVariablesSupport() {
        // 检测CSS变量支持
        if (!CSS.supports('color', 'var(--test)')) {
            // 如果不支持CSS变量，提供备用样式
            const style = document.createElement('style');
            style.textContent = `
                /* 为不支持CSS变量的浏览器提供基本深色模式支持 */
                [data-theme="dark"] body { background-color: #1a1a1a; color: #ffffff; }
                [data-theme="dark"] .header { background-color: #242424; }
                [data-theme="dark"] .project-card { background-color: #242424; }
                [data-theme="dark"] .contact-form-container { background-color: #242424; }
                [data-theme="dark"] .footer { background-color: #242424; }
            `;
            document.head.appendChild(style);
        }
    }

    // 页面加载完成后初始化
    function init() {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initTheme();
                addThemeToggleToNavbar();
                provideCSSVariablesSupport();
            });
        } else {
            // 如果DOM已经加载完成
            initTheme();
            addThemeToggleToNavbar();
            provideCSSVariablesSupport();
        }
    }

    // 公开API
    window.ThemeManager = {
        toggleTheme: toggleTheme,
        applyTheme: applyTheme,
        getCurrentTheme: getStoredTheme,
        setTheme: function(theme) {
            if (theme === 'light' || theme === 'dark') {
                applyTheme(theme);
                saveTheme(theme);
            }
        }
    };

    // 初始化
    init();
})();