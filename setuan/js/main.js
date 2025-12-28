// 校园社团活动管理系统 - 前端JavaScript

// DOM元素加载完成后执行
function init() {
    // 检测当前页面并执行相应的初始化
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // 初始化导航栏
    initNavbar();
    
    // 为所有页面添加平滑滚动效果
    initSmoothScroll();
    
    // 为所有页面添加加载动画
    initPageLoader();
    
    // 添加卡片悬停动画
    initCardHoverEffects();
    
    // 根据页面类型初始化对应内容
    switch(currentPage) {
        case 'index.html':
            initIndexPage();
            break;
        case 'clubs.html':
            initClubsPage();
            break;
        case 'club-detail.html':
            initClubDetailPage();
            break;
        case 'activities.html':
            initActivitiesPage();
            break;
        case 'activity-detail.html':
            initActivityDetailPage();
            break;
        case 'login.html':
            initLoginPage();
            break;
        case 'register.html':
            initRegisterPage();
            break;
        case 'apply.html':
            initApplyPage();
            break;
    }
}

// 初始化导航栏
function initNavbar() {
    // 移动设备导航栏切换
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggle && navbarCollapse) {
        navbarToggle.addEventListener('click', () => {
            navbarCollapse.classList.toggle('show');
            // 动画效果
            navbarCollapse.style.transition = 'all 0.3s ease';
            
            // 切换图标
            const icon = navbarToggle.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }
    
    // 检测当前页面，高亮对应导航项
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        }
        
        // 为导航链接添加动画效果
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // 显示/隐藏用户信息
    const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;
    const navLogin = document.querySelector('.nav-login');
    const navUser = document.querySelector('.nav-user');
    const usernameDisplay = document.querySelector('.username-display');
    
    if (currentUser && navLogin && navUser && usernameDisplay) {
        navLogin.style.display = 'none';
        navUser.style.display = 'flex';
        usernameDisplay.textContent = currentUser.username || '用户';
    } else if (navLogin && navUser) {
        navLogin.style.display = 'flex';
        navUser.style.display = 'none';
    }
    
    // 注销功能
    const logoutBtn = document.querySelector('#logout-btn');
    if (logoutBtn && window.logout) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.logout();
            window.location.href = 'index.html';
        });
    }
}

// 初始化首页
function initIndexPage() {
    // 加载热门社团
    const popularClubsContainer = document.querySelector('.clubs-grid');
    if (popularClubsContainer && window.getPopularClubs) {
        const popularClubs = window.getPopularClubs(6);
        renderClubs(popularClubs, popularClubsContainer);
    }
    
    // 加载近期活动
    const recentActivitiesContainer = document.querySelector('.activities-grid');
    if (recentActivitiesContainer && window.getRecentActivities) {
        const recentActivities = window.getRecentActivities(6);
        renderActivitiesGrid(recentActivities, recentActivitiesContainer);
    }
    
    // 数字增长动画
    animateNumbers();
    
    // 添加视差滚动效果
    addParallaxEffect();
}

// 初始化社团列表页面
function initClubsPage() {
    // 加载所有社团
    const clubsContainer = document.querySelector('.clubs-grid');
    if (clubsContainer && window.getAllClubs) {
        const clubs = window.getAllClubs();
        renderClubs(clubs, clubsContainer);
    }
    
    // 初始化筛选功能
    initClubsFilters();
}

// 初始化社团筛选功能
function initClubsFilters() {
    const searchInput = document.querySelector('#club-search');
    const categoryFilter = document.querySelector('#club-category');
    
    // 搜索功能
    if (searchInput && window.searchClubs) {
        searchInput.addEventListener('input', function() {
            const keyword = this.value.trim();
            let results;
            
            if (keyword) {
                results = window.searchClubs(keyword);
            } else if (categoryFilter && categoryFilter.value && categoryFilter.value !== 'all') {
                // 如果有分类筛选，应用分类筛选
                results = window.getClubsByCategory(categoryFilter.value);
            } else {
                // 默认显示所有社团
                results = window.getAllClubs();
            }
            
            const clubsContainer = document.querySelector('.clubs-grid');
            if (clubsContainer) {
                renderClubs(results, clubsContainer);
            }
        });
    }
    
    // 分类筛选
    if (categoryFilter && window.getClubsByCategory) {
        categoryFilter.addEventListener('change', function() {
            const category = this.value;
            let results;
            
            if (category && category !== 'all') {
                results = window.getClubsByCategory(category);
            } else if (searchInput && searchInput.value.trim()) {
                // 如果有搜索关键词，应用搜索
                results = window.searchClubs(searchInput.value.trim());
            } else {
                // 默认显示所有社团
                results = window.getAllClubs();
            }
            
            const clubsContainer = document.querySelector('.clubs-grid');
            if (clubsContainer) {
                renderClubs(results, clubsContainer);
            }
        });
    }
}

// 初始化社团详情页面
function initClubDetailPage() {
    // 从URL获取社团ID
    const urlParams = new URLSearchParams(window.location.search);
    const clubId = urlParams.get('id');
    
    if (!clubId) {
        showError('未找到社团信息');
        return;
    }
    
    // 获取社团详情
    if (window.getClubById) {
        const club = window.getClubById(clubId);
        
        if (!club) {
            showError('社团不存在');
            return;
        }
        
        // 渲染社团详情
        renderClubDetail(club);
        
        // 渲染社团活动
        renderClubActivities(clubId);
    }
}

// 渲染社团活动
function renderClubActivities(clubId) {
    if (window.getActivitiesByClubId) {
        const activities = window.getActivitiesByClubId(clubId);
        const activitiesContainer = document.querySelector('.club-activities');
        
        if (activitiesContainer) {
            if (activities.length === 0) {
                activitiesContainer.innerHTML = '<div class="text-center p-5">该社团暂无活动</div>';
                return;
            }
            
            activitiesContainer.innerHTML = '';
            
            activities.forEach(activity => {
                const activityCard = document.createElement('div');
                activityCard.className = 'activity-card';
                activityCard.innerHTML = `
                    <div class="activity-date">${activity.date}</div>
                    <h4 class="activity-title"><a href="activity-detail.html?id=${activity.id}">${activity.title}</a></h4>
                    <p class="activity-time">时间：${activity.time}</p>
                    <p class="activity-location">地点：${activity.location}</p>
                `;
                activitiesContainer.appendChild(activityCard);
            });
        }
    }
}

// 初始化活动列表页面
function initActivitiesPage() {
    // 加载所有活动
    const activitiesContainer = document.querySelector('.activities-grid');
    if (activitiesContainer && window.getAllActivities) {
        const activities = window.getAllActivities();
        renderActivitiesGrid(activities, activitiesContainer);
    }
    
    // 初始化筛选功能
    initActivitiesFilters();
}

// 初始化活动筛选功能
function initActivitiesFilters() {
    const searchInput = document.querySelector('#activity-search');
    const typeFilter = document.querySelector('#activity-type');
    const dateFilter = document.querySelector('#activity-date');
    
    // 搜索功能
    if (searchInput && window.searchActivities) {
        searchInput.addEventListener('input', function() {
            const keyword = this.value.trim();
            let results;
            
            if (keyword) {
                results = window.searchActivities(keyword);
            } else if (typeFilter && typeFilter.value && typeFilter.value !== 'all') {
                // 如果有类型筛选，应用类型筛选
                results = window.getActivitiesByType(typeFilter.value);
            } else {
                // 默认显示所有活动
                results = window.getAllActivities();
            }
            
            const activitiesContainer = document.querySelector('.activities-grid');
            if (activitiesContainer) {
                renderActivitiesGrid(results, activitiesContainer);
            }
        });
    }
    
    // 类型筛选
    if (typeFilter && window.getActivitiesByType) {
        typeFilter.addEventListener('change', function() {
            const type = this.value;
            let results;
            
            if (type && type !== 'all') {
                results = window.getActivitiesByType(type);
            } else if (searchInput && searchInput.value.trim()) {
                // 如果有搜索关键词，应用搜索
                results = window.searchActivities(searchInput.value.trim());
            } else {
                // 默认显示所有活动
                results = window.getAllActivities();
            }
            
            const activitiesContainer = document.querySelector('.activities-grid');
            if (activitiesContainer) {
                renderActivitiesGrid(results, activitiesContainer);
            }
        });
    }
    
    // 日期筛选（简单实现）
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            const selectedDate = this.value;
            let results = window.getAllActivities();
            
            if (selectedDate) {
                // 简单筛选：只保留所选日期或之后的活动
                results = results.filter(activity => new Date(activity.date) >= new Date(selectedDate));
            }
            
            const activitiesContainer = document.querySelector('.activities-grid');
            if (activitiesContainer) {
                renderActivitiesGrid(results, activitiesContainer);
            }
        });
    }
}

// 初始化活动详情页面
function initActivityDetailPage() {
    // 从URL获取活动ID
    const urlParams = new URLSearchParams(window.location.search);
    const activityId = urlParams.get('id');
    
    if (!activityId) {
        showError('未找到活动信息');
        return;
    }
    
    // 获取活动详情
    if (window.getActivityById) {
        const activity = window.getActivityById(activityId);
        
        if (!activity) {
            showError('活动不存在');
            return;
        }
        
        // 渲染活动详情
        renderActivityDetail(activity);
    }
}

// 初始化登录页面
function initLoginPage() {
    const loginForm = document.querySelector('#login-form');
    
    if (loginForm && window.login) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.querySelector('#username').value.trim();
            const password = document.querySelector('#password').value.trim();
            
            // 简单验证
            if (!username || !password) {
                showError('请输入用户名和密码');
                return;
            }
            
            // 显示加载状态
            showLoading();
            
            // 模拟登录请求延迟
            setTimeout(() => {
                const result = window.login(username, password);
                
                hideLoading();
                
                if (result.success) {
                    showSuccess('登录成功');
                    // 延迟跳转，让用户看到成功消息
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1000);
                } else {
                    showError(result.message || '登录失败');
                }
            }, 500);
        });
    }
}

// 初始化注册页面
function initRegisterPage() {
    const registerForm = document.querySelector('#register-form');
    
    if (registerForm && window.register) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.querySelector('#username').value.trim();
            const email = document.querySelector('#email').value.trim();
            const password = document.querySelector('#password').value.trim();
            const confirmPassword = document.querySelector('#confirm-password').value.trim();
            const agreement = document.querySelector('#agreement').checked;
            
            // 简单验证
            if (!username || !email || !password || !confirmPassword) {
                showError('请填写所有必填字段');
                return;
            }
            
            if (password !== confirmPassword) {
                showError('两次输入的密码不一致');
                return;
            }
            
            if (!agreement) {
                showError('请阅读并同意用户协议');
                return;
            }
            
            // 显示加载状态
            showLoading();
            
            // 模拟注册请求延迟
            setTimeout(() => {
                const result = window.register(username, email, password);
                
                hideLoading();
                
                if (result.success) {
                    showSuccess(result.message || '注册成功');
                    // 延迟跳转，让用户看到成功消息
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 1000);
                } else {
                    showError(result.message || '注册失败');
                }
            }, 500);
        });
    }
}

// 初始化申请页面
function initApplyPage() {
    const applyForm = document.querySelector('#apply-form');
    
    if (applyForm) {
        applyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const clubName = document.querySelector('#club-name').value.trim();
            const clubCategory = document.querySelector('#club-category').value;
            const presidentName = document.querySelector('#president-name').value.trim();
            const presidentStudentId = document.querySelector('#president-student-id').value.trim();
            const presidentContact = document.querySelector('#president-contact').value.trim();
            const clubDescription = document.querySelector('#club-description').value.trim();
            const clubGoals = document.querySelector('#club-goals').value.trim();
            const agreement = document.querySelector('#agreement').checked;
            
            // 简单验证
            if (!clubName || !clubCategory || !presidentName || !presidentStudentId || !presidentContact || !clubDescription || !clubGoals) {
                showError('请填写所有必填字段');
                return;
            }
            
            if (!agreement) {
                showError('请阅读并同意申请协议');
                return;
            }
            
            // 显示加载状态
            showLoading();
            
            // 模拟提交延迟
            setTimeout(() => {
                hideLoading();
                showSuccess('申请提交成功，我们将尽快审核');
                
                // 清空表单
                applyForm.reset();
                
                // 延迟跳转
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }, 1000);
        });
    }
}

// 渲染社团列表
function renderClubs(clubs, container) {
    if (!container) return;
    
    if (clubs.length === 0) {
        container.innerHTML = '<div class="text-center p-5">未找到相关社团</div>';
        return;
    }
    
    container.innerHTML = '';
    
    clubs.forEach(club => {
        const clubCard = createClubCard(club);
        container.appendChild(clubCard);
    });
}

// 创建社团卡片
function createClubCard(club) {
    const card = document.createElement('div');
    card.className = 'club-card';
    card.innerHTML = `
        <div class="club-card-image">
            <img src="${club.coverImage}" alt="${club.name}">
        </div>
        <div class="club-card-content">
            <div class="club-card-header">
                <img src="${club.logo}" alt="${club.name} logo" class="club-card-logo">
                <h3 class="club-card-name">${club.name}</h3>
            </div>
            <p class="club-card-category">${club.category}</p>
            <p class="club-card-description">${truncateText(club.description, 100)}</p>
            <div class="club-card-footer">
                <span class="club-card-members"><i class="fas fa-users"></i> ${club.members} 成员</span>
                <a href="club-detail.html?id=${club.id}" class="club-card-link">查看详情</a>
            </div>
        </div>
    `;
    
    // 添加动画效果
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
    
    return card;
}

// 渲染活动网格
function renderActivitiesGrid(activities, container) {
    if (!container) return;
    
    if (activities.length === 0) {
        container.innerHTML = '<div class="text-center p-5">未找到相关活动</div>';
        return;
    }
    
    container.innerHTML = '';
    
    activities.forEach(activity => {
        const activityCard = createActivityCard(activity);
        container.appendChild(activityCard);
    });
}

// 创建活动卡片
function createActivityCard(activity) {
    const card = document.createElement('div');
    card.className = 'activity-card';
    
    // 生成活动类型的颜色类
    const typeColorClass = getActivityTypeColor(activity.type);
    
    card.innerHTML = `
        <div class="activity-card-header ${typeColorClass}">
            <span class="activity-type">${activity.type}</span>
        </div>
        <div class="activity-card-content">
            <h3 class="activity-card-title"><a href="activity-detail.html?id=${activity.id}">${activity.title}</a></h3>
            <div class="activity-card-info">
                <span class="activity-date"><i class="far fa-calendar-alt"></i> ${activity.date}</span>
                <span class="activity-time"><i class="far fa-clock"></i> ${activity.time}</span>
                <span class="activity-location"><i class="fas fa-map-marker-alt"></i> ${activity.location}</span>
            </div>
            <p class="activity-card-description">${truncateText(activity.description, 80)}</p>
            <div class="activity-card-footer">
                <span class="activity-organizer">${activity.organizer}</span>
            </div>
        </div>
    `;
    
    // 添加动画效果
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
    
    return card;
}

// 根据活动类型获取颜色类
function getActivityTypeColor(type) {
    const typeColors = {
        '竞赛类': 'type-competition',
        '文化类': 'type-cultural',
        '体育类': 'type-sports',
        '公益类': 'type-charity',
        '学术类': 'type-academic',
        '语言类': 'type-language',
        '展示类': 'type-exhibition',
        '文艺类': 'type-art'
    };
    
    return typeColors[type] || 'type-default';
}

// 渲染社团详情
function renderClubDetail(club) {
    const detailContainer = document.querySelector('.club-detail');
    const headerContainer = document.querySelector('.club-header');
    
    if (headerContainer) {
        headerContainer.innerHTML = `
            <div class="club-banner" style="background-image: url(${club.coverImage});">
                <div class="club-banner-content">
                    <img src="${club.logo}" alt="${club.name}" class="club-logo-large">
                    <h1 class="club-name-large">${club.name}</h1>
                    <p class="club-category-large">${club.category}</p>
                </div>
            </div>
        `;
    }
    
    if (detailContainer) {
        detailContainer.innerHTML = `
            <div class="club-info">
                <div class="club-stats">
                    <div class="stat-item">
                        <span class="stat-number">${club.members}</span>
                        <span class="stat-label">成员</span>
                    </div>
                </div>
                <div class="club-contact">
                    <p><i class="fas fa-envelope"></i> ${club.contact}</p>
                </div>
            </div>
            
            <div class="club-section">
                <h2>社团简介</h2>
                <p>${club.description}</p>
            </div>
            
            <div class="club-section">
                <h2>社团特色</h2>
                <ul class="club-features">
                    ${club.features.map(feature => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="club-section">
                <h2>社长信息</h2>
                <div class="president-info">
                    <img src="${club.president.avatar}" alt="${club.president.name}" class="president-avatar">
                    <div class="president-details">
                        <h3>${club.president.name}</h3>
                        <p>${club.president.description}</p>
                    </div>
                </div>
            </div>
            
            <div class="club-section">
                <h2>社团章程</h2>
                <ul class="club-rules">
                    ${club.rules.map(rule => `<li>${rule}</li>`).join('')}
                </ul>
            </div>
        `;
    }
}

// 渲染活动详情
function renderActivityDetail(activity) {
    const detailContainer = document.querySelector('.activity-detail');
    
    if (detailContainer) {
        detailContainer.innerHTML = `
            <div class="activity-header">
                <h1 class="activity-title">${activity.title}</h1>
                <div class="activity-meta">
                    <span class="activity-type">${activity.type}</span>
                    <span class="activity-organizer">${activity.organizer}</span>
                </div>
            </div>
            
            <div class="activity-info">
                <div class="info-item">
                    <i class="far fa-calendar-alt"></i>
                    <span class="info-label">日期</span>
                    <span class="info-value">${activity.date}</span>
                </div>
                <div class="info-item">
                    <i class="far fa-clock"></i>
                    <span class="info-label">时间</span>
                    <span class="info-value">${activity.time}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span class="info-label">地点</span>
                    <span class="info-value">${activity.location}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-envelope"></i>
                    <span class="info-label">联系方式</span>
                    <span class="info-value">${activity.contactEmail}</span>
                </div>
            </div>
            
            <div class="activity-description">
                <h2>活动详情</h2>
                <p>${activity.description}</p>
            </div>
            
            <div class="activity-actions">
                <a href="activities.html" class="btn btn-secondary">返回活动列表</a>
                <button class="btn btn-primary" id="join-activity">立即报名</button>
            </div>
        `;
    }
    
    // 报名按钮事件
    const joinButton = document.querySelector('#join-activity');
    if (joinButton) {
        joinButton.addEventListener('click', function() {
            // 检查用户是否登录
            const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;
            
            if (!currentUser) {
                showError('请先登录后再报名');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1000);
                return;
            }
            
            showSuccess('报名成功！我们会通过邮件通知您活动详情');
        });
    }
}

// 初始化平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 初始化页面加载动画
function initPageLoader() {
    // 页面加载完成后隐藏加载动画
    window.addEventListener('load', function() {
        const pageLoader = document.querySelector('.page-loader');
        if (pageLoader) {
            pageLoader.classList.add('fade-out');
            setTimeout(() => {
                pageLoader.style.display = 'none';
            }, 500);
        }
    });
}

// 初始化卡片悬停效果
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.club-card, .activity-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });
}

// 添加数字增长动画
function animateNumbers() {
    const numberElements = document.querySelectorAll('.stat-number');
    
    numberElements.forEach(element => {
        const targetNumber = parseInt(element.textContent.replace(/,/g, ''));
        const duration = 2000; // 动画持续时间（毫秒）
        const frameDuration = 1000 / 60; // 每帧持续时间（60fps）
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;
        
        // 创建动画函数
        const animate = () => {
            frame++;
            const progress = frame / totalFrames;
            const currentNumber = Math.round(progress * targetNumber);
            
            element.textContent = currentNumber.toLocaleString();
            
            if (frame < totalFrames) {
                requestAnimationFrame(animate);
            }
        };
        
        // 检查元素是否在视口中
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 开始动画
                    requestAnimationFrame(animate);
                    observer.unobserve(element);
                }
            });
        });
        
        observer.observe(element);
    });
}

// 添加视差滚动效果
function addParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', function() {
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.2;
            const yPos = -(window.scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// 工具函数：截断文本
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }
    return text.substring(0, maxLength) + '...';
}

// 工具函数：显示错误消息
function showError(message) {
    showMessage(message, 'error');
}

// 工具函数：显示成功消息
function showSuccess(message) {
    showMessage(message, 'success');
}

// 工具函数：显示消息
function showMessage(message, type = 'info') {
    // 检查是否已存在消息元素
    let messageContainer = document.querySelector('.message-container');
    
    if (!messageContainer) {
        // 创建消息容器
        messageContainer = document.createElement('div');
        messageContainer.className = 'message-container';
        document.body.appendChild(messageContainer);
    }
    
    // 创建消息元素
    const messageElement = document.createElement('div');
    messageElement.className = `message message-${type}`;
    messageElement.textContent = message;
    
    // 添加到容器
    messageContainer.appendChild(messageElement);
    
    // 动画效果
    setTimeout(() => {
        messageElement.classList.add('show');
    }, 10);
    
    // 自动移除
    setTimeout(() => {
        messageElement.classList.remove('show');
        setTimeout(() => {
            messageElement.remove();
        }, 300);
    }, 3000);
}

// 工具函数：显示加载状态
function showLoading() {
    // 检查是否已存在加载元素
    let loadingElement = document.querySelector('.loading-overlay');
    
    if (!loadingElement) {
        // 创建加载覆盖层
        loadingElement = document.createElement('div');
        loadingElement.className = 'loading-overlay';
        loadingElement.innerHTML = `
            <div class="loading-spinner"></div>
        `;
        document.body.appendChild(loadingElement);
    }
    
    // 显示加载状态
    loadingElement.style.display = 'flex';
}

// 工具函数：隐藏加载状态
function hideLoading() {
    const loadingElement = document.querySelector('.loading-overlay');
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
}

// 工具函数：格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 当DOM加载完成后执行初始化
document.addEventListener('DOMContentLoaded', init);
