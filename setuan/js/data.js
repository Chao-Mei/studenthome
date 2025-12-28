// 校园社团活动管理网 - 数据文件

// 模拟社团数据
const clubsData = [
  {
    id: 1,
    name: '科技创新协会',
    category: '学术科技',
    members: 158,
    description: '科技创新协会致力于培养学生的创新意识，定期举办科技讲座、编程比赛、机器人设计等活动，为对科技感兴趣的同学提供交流和学习的平台。',
    coverImage: 'https://picsum.photos/id/237/800/400',
    logo: 'https://picsum.photos/id/101/100/100',
    contact: 'techclub@example.com',
    features: ['编程培训', '科技创新', '竞赛指导', '项目实践'],
    president: {
      name: '张明',
      avatar: 'https://picsum.photos/id/1001/100/100',
      description: '计算机科学专业大三学生，擅长Python和Java编程，曾获校级编程竞赛一等奖。'
    },
    rules: [
      '热爱科技创新，积极参与社团活动',
      '遵守社团章程，服从组织安排',
      '按时完成任务，不得无故缺席',
      '积极分享知识，互相学习进步'
    ]
  },
  {
    id: 2,
    name: '文艺社团',
    category: '文化艺术',
    members: 210,
    description: '文艺社团汇集了校园内热爱文学、音乐、绘画等艺术形式的同学，定期举办诗歌朗诵、音乐会、画展等活动，丰富校园文化生活，培养学生的艺术素养。',
    coverImage: 'https://picsum.photos/id/239/800/400',
    logo: 'https://picsum.photos/id/102/100/100',
    contact: 'artclub@example.com',
    features: ['文学创作', '音乐表演', '绘画艺术', '摄影爱好'],
    president: {
      name: '李华',
      avatar: 'https://picsum.photos/id/1002/100/100',
      description: '汉语言文学专业大三学生，校园知名诗人，曾出版个人诗集《青春的诗行》。'
    },
    rules: [
      '热爱文艺创作，积极参与社团活动',
      '尊重不同艺术形式，相互学习',
      '按时完成创作任务，分享作品',
      '遵守社团纪律，维护社团形象'
    ]
  },
  {
    id: 3,
    name: '体育运动协会',
    category: '体育健身',
    members: 186,
    description: '体育运动协会致力于推广校园体育文化，开展各类体育活动，如篮球、足球、羽毛球、跑步等，提高学生身体素质，培养团队合作精神。',
    coverImage: 'https://picsum.photos/id/240/800/400',
    logo: 'https://picsum.photos/id/103/100/100',
    contact: 'sportsclub@example.com',
    features: ['篮球比赛', '足球训练', '羽毛球活动', '晨跑打卡'],
    president: {
      name: '王强',
      avatar: 'https://picsum.photos/id/1003/100/100',
      description: '体育教育专业大三学生，校篮球队队长，国家二级运动员。'
    },
    rules: [
      '热爱体育运动，积极参与训练',
      '尊重教练指导，认真完成训练任务',
      '遵守比赛规则，发扬体育精神',
      '维护团队荣誉，团结互助'
    ]
  },
  {
    id: 4,
    name: '志愿者协会',
    category: '公益服务',
    members: 235,
    description: '志愿者协会组织学生参与各类公益活动，如社区服务、环保宣传、支教活动等，培养学生的社会责任感和奉献精神，传递爱心和温暖。',
    coverImage: 'https://picsum.photos/id/241/800/400',
    logo: 'https://picsum.photos/id/104/100/100',
    contact: 'volunteer@example.com',
    features: ['社区服务', '环保活动', '支教助教', '公益宣传'],
    president: {
      name: '赵小红',
      avatar: 'https://picsum.photos/id/1004/100/100',
      description: '社会工作专业大三学生，曾获校级优秀志愿者称号，组织参与过20+次公益活动。'
    },
    rules: [
      '热心公益事业，乐于奉献',
      '认真对待每次志愿活动，服从安排',
      '尊重服务对象，热情礼貌',
      '保护个人和组织隐私'
    ]
  },
  {
    id: 5,
    name: '创业实践社',
    category: '创新创业',
    members: 142,
    description: '创业实践社为有创业想法的同学提供交流和实践的平台，邀请创业导师开展讲座，组织创业竞赛，帮助学生了解创业知识，培养创业思维和能力。',
    coverImage: 'https://picsum.photos/id/242/800/400',
    logo: 'https://picsum.photos/id/105/100/100',
    contact: 'startupclub@example.com',
    features: ['创业讲座', '项目孵化', '商业竞赛', '融资对接'],
    president: {
      name: '陈小明',
      avatar: 'https://picsum.photos/id/1005/100/100',
      description: '工商管理专业大三学生，已创办一家校园服务类小程序，获得校级创业大赛金奖。'
    },
    rules: [
      '热爱创新创业，有团队合作精神',
      '积极参与社团活动，按时完成任务',
      '保护知识产权，尊重他人创意',
      '遵守法律法规，诚信经营'
    ]
  },
  {
    id: 6,
    name: '外语角',
    category: '学术科技',
    members: 198,
    description: '外语角为学生提供练习口语的平台，定期举办英语角、日语角等活动，邀请外教参与交流，提高学生的外语应用能力和跨文化交际能力。',
    coverImage: 'https://picsum.photos/id/243/800/400',
    logo: 'https://picsum.photos/id/106/100/100',
    contact: 'language@example.com',
    features: ['英语角', '日语角', '口语练习', '文化交流'],
    president: {
      name: '刘芳',
      avatar: 'https://picsum.photos/id/1006/100/100',
      description: '英语专业大三学生，通过英语专八考试，曾作为交换生赴美国学习一年。'
    },
    rules: [
      '热爱外语学习，积极参与交流',
      '活动期间尽量使用外语交流',
      '尊重不同语言和文化背景',
      '按时参加活动，遵守活动规则'
    ]
  }
];

// 模拟活动数据
const activitiesData = [
  {
    id: 1,
    title: '校园编程大赛',
    description: '本次编程大赛面向全校学生，分为算法设计和应用开发两个组别，参赛者需在规定时间内完成相应题目或项目开发。优胜者将获得奖金和证书，并有机会推荐到知名科技企业实习。',
    date: '2024-06-15',
    time: '09:00-17:00',
    location: '图书馆报告厅',
    organizer: '科技创新协会',
    clubId: 1,
    clubName: '科技创新协会',
    type: '竞赛类',
    contactEmail: 'techcompetition@example.com'
  },
  {
    id: 2,
    title: '校园诗歌朗诵会',
    description: '以"青春与梦想"为主题的诗歌朗诵会，欢迎全校师生参与。参赛者可以朗诵经典诗歌作品或原创诗歌，展示自己的语言艺术才华。优秀作品将收录到校园文学期刊。',
    date: '2024-06-10',
    time: '19:00-21:00',
    location: '学生活动中心',
    organizer: '文艺社团',
    clubId: 2,
    clubName: '文艺社团',
    type: '文化类',
    contactEmail: 'poetry@example.com'
  },
  {
    id: 3,
    title: '校园篮球联赛',
    description: '一年一度的校园篮球联赛，各学院组队参赛，采用循环赛制，最终决出冠亚季军。比赛不仅是体育竞技的舞台，更是增进各学院交流的平台。欢迎全校师生前来观赛助威。',
    date: '2024-06-05',
    time: '15:00-18:00',
    location: '体育馆篮球场',
    organizer: '体育运动协会',
    clubId: 3,
    clubName: '体育运动协会',
    type: '体育类',
    contactEmail: 'basketball@example.com'
  },
  {
    id: 4,
    title: '社区环保志愿服务',
    description: '组织学生志愿者前往周边社区开展环保宣传和清洁活动，倡导绿色生活方式，提高社区居民的环保意识。活动内容包括垃圾分类宣传、社区环境清洁、绿植养护等。',
    date: '2024-06-08',
    time: '08:30-11:30',
    location: '阳光社区',
    organizer: '志愿者协会',
    clubId: 4,
    clubName: '志愿者协会',
    type: '公益类',
    contactEmail: 'environment@example.com'
  },
  {
    id: 5,
    title: '创业经验分享会',
    description: '邀请成功创业的校友回校分享创业经验和心得体会，内容包括创业准备、团队建设、融资经验、市场开拓等方面。活动还将设置互动环节，为有创业想法的同学提供咨询和指导。',
    date: '2024-06-12',
    time: '19:00-21:30',
    location: '学术报告厅',
    organizer: '创业实践社',
    clubId: 5,
    clubName: '创业实践社',
    type: '学术类',
    contactEmail: 'startupshare@example.com'
  },
  {
    id: 6,
    title: '英语角主题活动',
    description: '以"跨文化交流"为主题的英语角活动，邀请外教和留学生参与，通过游戏、讨论、角色扮演等形式，提高学生的英语口语表达能力，增进对不同文化的了解。',
    date: '2024-06-07',
    time: '18:30-20:30',
    location: '图书馆咖啡厅',
    organizer: '外语角',
    clubId: 6,
    clubName: '外语角',
    type: '语言类',
    contactEmail: 'engcorner@example.com'
  },
  {
    id: 7,
    title: '科技创新作品展',
    description: '展示学生科技创新成果的展览活动，包括智能硬件、软件开发、创新创业项目等。参展作品将由专家评审，优秀作品将推荐参加省级和国家级比赛。',
    date: '2024-06-20',
    time: '10:00-16:00',
    location: '科技楼展厅',
    organizer: '科技创新协会',
    clubId: 1,
    clubName: '科技创新协会',
    type: '展示类',
    contactEmail: 'techshow@example.com'
  },
  {
    id: 8,
    title: '校园音乐会',
    description: '由文艺社团成员和校园音乐爱好者共同举办的音乐会，节目包括独唱、合唱、乐器演奏等多种形式。音乐会旨在丰富校园文化生活，展示学生的音乐才华。',
    date: '2024-06-22',
    time: '19:00-21:00',
    location: '音乐厅',
    organizer: '文艺社团',
    clubId: 2,
    clubName: '文艺社团',
    type: '文艺类',
    contactEmail: 'concert@example.com'
  }
];

// 模拟用户数据
const usersData = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    email: 'admin@example.com',
    role: 'admin'
  },
  {
    id: 2,
    username: 'student1',
    password: 'student123',
    email: 'student1@example.com',
    role: 'student'
  }
];

// 将数据和函数挂载到window对象上，使其成为全局可访问的
window.clubsData = clubsData;
window.activitiesData = activitiesData;
window.usersData = usersData;

// 社团相关数据处理函数
window.getAllClubs = function() {
  return clubsData;
};

window.getClubById = function(id) {
  return clubsData.find(club => club.id === parseInt(id));
};

window.getClubsByCategory = function(category) {
  return clubsData.filter(club => club.category === category);
};

window.searchClubs = function(keyword) {
  const lowerKeyword = keyword.toLowerCase();
  return clubsData.filter(club => 
    club.name.toLowerCase().includes(lowerKeyword) ||
    club.description.toLowerCase().includes(lowerKeyword)
  );
};

// 活动相关数据处理函数
window.getAllActivities = function() {
  return activitiesData;
};

window.getActivityById = function(id) {
  return activitiesData.find(activity => activity.id === parseInt(id));
};

window.getActivitiesByClubId = function(clubId) {
  return activitiesData.filter(activity => activity.clubId === parseInt(clubId));
};

window.searchActivities = function(keyword) {
  const lowerKeyword = keyword.toLowerCase();
  return activitiesData.filter(activity => 
    activity.title.toLowerCase().includes(lowerKeyword) ||
    activity.description.toLowerCase().includes(lowerKeyword) ||
    activity.clubName.toLowerCase().includes(lowerKeyword)
  );
};

// 用户认证相关函数
window.login = function(username, password) {
  const user = usersData.find(u => u.username === username && u.password === password);
  
  if (user) {
    // 模拟登录成功，存储用户信息到本地存储
    localStorage.setItem('currentUser', JSON.stringify({
      id: user.id,
      username: user.username,
      role: user.role
    }));
    
    return {
      success: true,
      message: '登录成功',
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    };
  } else {
    return {
      success: false,
      message: '用户名或密码错误'
    };
  }
};

window.register = function(username, email, password) {
  // 检查用户名是否已存在
  const existingUser = usersData.find(u => u.username === username || u.email === email);
  
  if (existingUser) {
    return {
      success: false,
      message: '用户名或邮箱已被注册'
    };
  }
  
  // 创建新用户
  const newUser = {
    id: usersData.length + 1,
    username,
    email,
    password,
    role: 'student'
  };
  
  // 模拟注册成功
  usersData.push(newUser);
  
  return {
    success: true,
    message: '注册成功，请登录'
  };
};

window.logout = function() {
  localStorage.removeItem('currentUser');
  return { success: true, message: '登出成功' };
};

window.getCurrentUser = function() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
};

// 获取热门社团（按成员数量排序）
window.getPopularClubs = function(limit = 4) {
  return [...clubsData]
    .sort((a, b) => b.members - a.members)
    .slice(0, limit);
};

// 获取近期活动（按日期排序）
window.getRecentActivities = function(limit = 4) {
  return [...activitiesData]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, limit);
};

// 获取指定日期范围内的活动
window.getActivitiesByDateRange = function(startDate, endDate) {
  return activitiesData.filter(activity => {
    const activityDate = new Date(activity.date);
    return activityDate >= new Date(startDate) && activityDate <= new Date(endDate);
  });
};

// 获取指定类型的活动
window.getActivitiesByType = function(type) {
  return activitiesData.filter(activity => activity.type === type);
};