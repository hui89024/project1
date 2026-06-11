// 剪纸主题图片资源
const IMG = {
  // 课程封面 - 使用Unsplash剪纸相关关键词
  course1: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400&h=225&fit=crop',
  course2: 'https://images.unsplash.com/photo-1618474240612-9c6a07c9b241?w=400&h=225&fit=crop',
  course3: 'https://images.unsplash.com/photo-1577720643272-265f0931424b?w=400&h=225&fit=crop',
  course4: 'https://images.unsplash.com/photo-1604076979241-7c01a1028f3e?w=400&h=225&fit=crop',
  course5: 'https://images.unsplash.com/photo-1605101100278-5d1deb2b6498?w=400&h=225&fit=crop',
  course6: 'https://images.unsplash.com/photo-1513530534585-b7f9a51b22bc?w=400&h=225&fit=crop',
  // 作品图片
  work1: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop',
  work2: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop',
  work3: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=600&fit=crop',
  work4: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&h=600&fit=crop',
  work5: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&h=600&fit=crop',
  work6: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&h=600&fit=crop',
  work7: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
  work8: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&h=600&fit=crop',
  // 头像
  avatar1: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
  avatar2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  avatar3: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  avatar4: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face',
  avatar5: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  avatar6: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
  user1: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
  user2: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
  user3: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face',
  user4: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
  user5: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  // 轮播图
  banner1: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=1200&h=400&fit=crop',
  banner2: 'https://images.unsplash.com/photo-1577720643272-265f0931424b?w=1200&h=400&fit=crop',
  banner3: 'https://images.unsplash.com/photo-1604076979241-7c01a1028f3e?w=1200&h=400&fit=crop',
  // 直播
  live1: 'https://images.unsplash.com/photo-1618474240612-9c6a07c9b241?w=400&h=225&fit=crop',
  live2: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400&h=225&fit=crop',
  live3: 'https://images.unsplash.com/photo-1513530534585-b7f9a51b22bc?w=400&h=225&fit=crop',
  // 社区话题配图
  topic1: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop'
}

// Mock数据 - 课程分类
export const courseCategories = [
  { id: 1, name: '入门基础', icon: 'BookOpen', color: '#C41A1A' },
  { id: 2, name: '折纸技法', icon: 'FoldVertical', color: '#D4A574' },
  { id: 3, name: '剪刻技法', icon: 'Scissors', color: '#E84545' },
  { id: 4, name: '染色工艺', icon: 'Palette', color: '#52C41A' },
  { id: 5, name: '创意设计', icon: 'Lightbulb', color: '#FAAD14' },
  { id: 6, name: '民俗剪纸', icon: 'Home', color: '#1890FF' },
  { id: 7, name: '现代剪纸', icon: 'Sparkles', color: '#722ED1' },
  { id: 8, name: '大师精品', icon: 'Award', color: '#C41A1A' }
]

// Mock数据 - 课程难度
export const courseLevels = [
  { value: 'beginner', label: '零基础入门' },
  { value: 'elementary', label: '初级' },
  { value: 'intermediate', label: '中级' },
  { value: 'advanced', label: '高级' },
  { value: 'master', label: '大师级' }
]

// Mock数据 - 推荐课程
export const recommendCourses = [
  {
    id: 1,
    title: '剪纸艺术入门：从零开始学剪纸',
    cover: IMG.course1,
    instructor: '王秀英',
    instructorAvatar: IMG.avatar1,
    category: '入门基础',
    level: 'beginner',
    levelLabel: '零基础入门',
    duration: '12小时',
    chapters: 24,
    students: 3680,
    rating: 4.9,
    price: 0,
    tags: ['免费', '入门必学'],
    description: '从最基础的折纸方法开始，带你走进剪纸艺术的奇妙世界。',
    progress: 65
  },
  {
    id: 2,
    title: '传统窗花剪纸技法详解',
    cover: IMG.course2,
    instructor: '李淑芳',
    instructorAvatar: IMG.avatar2,
    category: '剪刻技法',
    level: 'elementary',
    levelLabel: '初级',
    duration: '18小时',
    chapters: 36,
    students: 2150,
    rating: 4.8,
    price: 99,
    tags: ['畅销', '传统技法'],
    description: '系统学习传统窗花剪纸的各种技法，包括对折、连续折等经典方法。',
    progress: 30
  },
  {
    id: 3,
    title: '剪纸染色工艺：单色到多色',
    cover: IMG.course3,
    instructor: '张明华',
    instructorAvatar: IMG.avatar3,
    category: '染色工艺',
    level: 'intermediate',
    levelLabel: '中级',
    duration: '24小时',
    chapters: 48,
    students: 1580,
    rating: 4.7,
    price: 199,
    tags: ['进阶', '染色'],
    description: '从单色剪纸到套色剪纸，掌握各种染色工艺和色彩搭配技巧。',
    progress: 0
  },
  {
    id: 4,
    title: '创意剪纸设计思维',
    cover: IMG.course4,
    instructor: '陈雅琴',
    instructorAvatar: IMG.avatar4,
    category: '创意设计',
    level: 'advanced',
    levelLabel: '高级',
    duration: '20小时',
    chapters: 40,
    students: 890,
    rating: 4.9,
    price: 299,
    tags: ['创意', '设计思维'],
    description: '突破传统剪纸思维，探索当代剪纸设计的无限可能。',
    progress: 0
  },
  {
    id: 5,
    title: '中国民间剪纸艺术赏析',
    cover: IMG.course5,
    instructor: '刘德庆',
    instructorAvatar: IMG.avatar5,
    category: '民俗剪纸',
    level: 'beginner',
    levelLabel: '零基础入门',
    duration: '8小时',
    chapters: 16,
    students: 5200,
    rating: 4.8,
    price: 0,
    tags: ['免费', '文化'],
    description: '走进中国民间剪纸的璀璨世界，感受非遗文化的魅力。',
    progress: 0
  },
  {
    id: 6,
    title: '大师教你剪团花',
    cover: IMG.course6,
    instructor: '赵玉兰',
    instructorAvatar: IMG.avatar6,
    category: '大师精品',
    level: 'master',
    levelLabel: '大师级',
    duration: '30小时',
    chapters: 60,
    students: 680,
    rating: 5.0,
    price: 499,
    tags: ['大师课', '团花'],
    description: '国家级非遗传承人亲授团花剪纸技艺，从基础到精通。',
    progress: 0
  }
]

// Mock数据 - 优秀作品
export const galleryWorks = [
  {
    id: 1,
    title: '百鸟朝凤',
    image: IMG.work1,
    author: '王秀英',
    authorAvatar: IMG.avatar1,
    category: '传统窗花',
    likes: 1256,
    views: 3680,
    comments: 89,
    isLiked: false,
    createdAt: '2025-12-15',
    description: '百鸟朝凤是传统剪纸中最为经典的题材之一，此作品采用五折法剪制，层次丰富，寓意吉祥。'
  },
  {
    id: 2,
    title: '牡丹富贵',
    image: IMG.work2,
    author: '李淑芳',
    authorAvatar: IMG.avatar2,
    category: '染色剪纸',
    likes: 980,
    views: 2450,
    comments: 56,
    isLiked: true,
    createdAt: '2025-12-10',
    description: '套色染色牡丹剪纸，色彩层次分明，构图饱满大气。'
  },
  {
    id: 3,
    title: '十二生肖·龙',
    image: IMG.work3,
    author: '张明华',
    authorAvatar: IMG.avatar3,
    category: '现代剪纸',
    likes: 1560,
    views: 4200,
    comments: 128,
    isLiked: false,
    createdAt: '2025-11-28',
    description: '十二生肖系列之龙，融合传统剪纸技法与现代设计语言，线条流畅有力。'
  },
  {
    id: 4,
    title: '福字团花',
    image: IMG.work4,
    author: '赵玉兰',
    authorAvatar: IMG.avatar6,
    category: '传统窗花',
    likes: 2340,
    views: 5600,
    comments: 203,
    isLiked: false,
    createdAt: '2025-11-20',
    description: '经典福字团花剪纸，八折法制作，寓意福满堂。'
  },
  {
    id: 5,
    title: '江南水乡',
    image: IMG.work5,
    author: '陈雅琴',
    authorAvatar: IMG.avatar4,
    category: '创意剪纸',
    likes: 780,
    views: 1980,
    comments: 45,
    isLiked: false,
    createdAt: '2025-11-15',
    description: '用剪纸艺术表现江南水乡意境，创新性地将留白与剪纸的虚实关系结合。'
  },
  {
    id: 6,
    title: '喜鹊登梅',
    image: IMG.work6,
    author: '刘德庆',
    authorAvatar: IMG.avatar5,
    category: '染色剪纸',
    likes: 1890,
    views: 4500,
    comments: 156,
    isLiked: true,
    createdAt: '2025-11-08',
    description: '套色剪纸作品，喜鹊与梅花的组合寓意喜上眉梢，色彩典雅。'
  },
  {
    id: 7,
    title: '年年有余',
    image: IMG.work7,
    author: '王秀英',
    authorAvatar: IMG.avatar1,
    category: '传统窗花',
    likes: 1120,
    views: 3200,
    comments: 78,
    isLiked: false,
    createdAt: '2025-10-25',
    description: '传统年画风格剪纸，鱼与莲花的经典组合，寓意年年有余。'
  },
  {
    id: 8,
    title: '城市印象',
    image: IMG.work8,
    author: '陈雅琴',
    authorAvatar: IMG.avatar4,
    category: '现代剪纸',
    likes: 650,
    views: 1580,
    comments: 34,
    isLiked: false,
    createdAt: '2025-10-18',
    description: '用剪纸的语言诠释现代都市的韵律与节奏，传统与当代的碰撞。'
  }
]

// Mock数据 - 名师
export const instructors = [
  {
    id: 1,
    name: '赵玉兰',
    avatar: IMG.avatar6,
    title: '国家级非遗传承人',
    specialty: '团花剪纸 / 传统窗花',
    experience: 45,
    students: 12600,
    courses: 8,
    rating: 4.9,
    bio: '中国民间文艺家协会会员，国家级非物质文化遗产代表性传承人。从事剪纸艺术四十余年，作品多次获得国内外大奖。',
    honors: ['国家级非遗传承人', '中国民间工艺美术大师', '联合国教科文组织杰出手工艺徽章'],
    isLive: false
  },
  {
    id: 2,
    name: '王秀英',
    avatar: IMG.avatar1,
    title: '省级非遗传承人',
    specialty: '陕北剪纸 / 民俗剪纸',
    experience: 35,
    students: 8900,
    courses: 6,
    rating: 4.8,
    bio: '陕西省非物质文化遗产传承人，自幼随祖母学习剪纸，擅长陕北民俗剪纸，作品风格质朴大气。',
    honors: ['省级非遗传承人', '陕西省工艺美术大师', '中国民间文艺山花奖获得者'],
    isLive: true
  },
  {
    id: 3,
    name: '陈雅琴',
    avatar: IMG.avatar4,
    title: '青年剪纸艺术家',
    specialty: '创意剪纸 / 现代设计',
    experience: 15,
    students: 5200,
    courses: 5,
    rating: 4.7,
    bio: '中央美术学院毕业，将传统剪纸与现代设计结合，作品被多家美术馆收藏，多次受邀国际展览。',
    honors: ['青年剪纸艺术家', '国际剪纸艺术节金奖', '当代剪纸艺术新锐'],
    isLive: false
  },
  {
    id: 4,
    name: '刘德庆',
    avatar: IMG.avatar5,
    title: '剪纸文化研究者',
    specialty: '剪纸史论 / 民俗文化',
    experience: 30,
    students: 15000,
    courses: 4,
    rating: 4.8,
    bio: '中国民间文艺家协会理事，长期从事剪纸文化研究与传播，出版专著多部，致力于剪纸文化的保护与传承。',
    honors: ['中国民间文艺家协会理事', '文化部优秀文化传承人', '剪纸文化研究专家'],
    isLive: false
  }
]

// Mock数据 - 社区话题
export const communityTopics = [
  {
    id: 1,
    title: '新手入门应该选择什么样的剪刀和纸张？',
    author: '剪纸小萌新',
    authorAvatar: IMG.user1,
    category: '新手问答',
    content: '刚开始学剪纸，不知道应该买什么样的剪刀和纸张，有没有前辈可以推荐一下？',
    likes: 56,
    replies: 23,
    views: 890,
    isTop: true,
    isHot: true,
    createdAt: '2025-12-20',
    replyList: [
      { id: 1, author: '老剪刀手', content: '推荐张小泉的剪纸剪刀，纸张的话初学者用大红纸就可以，不需要太贵。', likes: 12, createdAt: '2025-12-20' },
      { id: 2, author: '剪纸爱好者', content: '建议从宣纸开始练习，比较好剪，等熟练了再换蜡光纸。', likes: 8, createdAt: '2025-12-21' }
    ]
  },
  {
    id: 2,
    title: '分享我的第一幅团花剪纸作品',
    author: '小纸匠',
    authorAvatar: IMG.user2,
    category: '作品分享',
    content: '学了两个月终于剪出了第一幅完整的团花作品，虽然还有很多不足，但是很开心！分享给大家看看~',
    images: [IMG.topic1],
    likes: 128,
    replies: 45,
    views: 1560,
    isTop: false,
    isHot: true,
    createdAt: '2025-12-18',
    replyList: []
  },
  {
    id: 3,
    title: '如何提高剪纸的细节处理能力？',
    author: '刀尖舞者',
    authorAvatar: IMG.user3,
    category: '技法交流',
    content: '剪了半年多了，大轮廓没问题，但是细小的地方总是处理不好，有没有什么好的练习方法？',
    likes: 89,
    replies: 34,
    views: 1200,
    isTop: false,
    isHot: false,
    createdAt: '2025-12-15',
    replyList: []
  },
  {
    id: 4,
    title: '剪纸与现代设计的结合思路',
    author: '设计师小陈',
    authorAvatar: IMG.user4,
    category: '创意灵感',
    content: '最近在做毕设，想用剪纸元素做现代设计，大家有什么好的思路和参考案例吗？',
    likes: 67,
    replies: 28,
    views: 980,
    isTop: false,
    isHot: false,
    createdAt: '2025-12-12',
    replyList: []
  },
  {
    id: 5,
    title: '传统剪纸图案的文化寓意合集',
    author: '文化传承者',
    authorAvatar: IMG.user5,
    category: '文化研究',
    content: '整理了一些常见剪纸图案的文化寓意，希望对大家理解和创作有所帮助。持续更新中...',
    likes: 256,
    replies: 78,
    views: 3200,
    isTop: true,
    isHot: true,
    createdAt: '2025-12-08',
    replyList: []
  }
]

// Mock数据 - 轮播图
export const banners = [
  {
    id: 1,
    image: IMG.banner1,
    title: '剪纸艺术，指尖传承',
    subtitle: '国家级非遗传承人亲授，从零基础到精通',
    link: '/course/1'
  },
  {
    id: 2,
    image: IMG.banner2,
    title: '新春剪纸特训营',
    subtitle: '学剪纸，剪窗花，过个文化年',
    link: '/course/2'
  },
  {
    id: 3,
    image: IMG.banner3,
    title: '全国剪纸作品大赛',
    subtitle: '展示你的才华，赢取万元大奖',
    link: '/gallery'
  }
]

// Mock数据 - 直播
export const liveList = [
  {
    id: 1,
    title: '王秀英老师直播：陕北剪纸技法',
    instructor: '王秀英',
    instructorAvatar: IMG.avatar1,
    cover: IMG.live1,
    status: 'living',
    viewers: 1260,
    startTime: '2025-12-22 19:00'
  },
  {
    id: 2,
    title: '陈雅琴：创意剪纸设计课',
    instructor: '陈雅琴',
    instructorAvatar: IMG.avatar4,
    cover: IMG.live2,
    status: 'upcoming',
    viewers: 0,
    startTime: '2025-12-25 14:00'
  },
  {
    id: 3,
    title: '赵玉兰大师：团花剪纸精讲',
    instructor: '赵玉兰',
    instructorAvatar: IMG.avatar6,
    cover: IMG.live3,
    status: 'upcoming',
    viewers: 0,
    startTime: '2025-12-28 10:00'
  }
]
