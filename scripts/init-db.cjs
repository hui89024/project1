const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://postgres:6v6wjdkh@kechengziyuanguanlipingtai-postgresql.ns-kdhdfihn.svc:5432'
});

async function init() {
  await client.connect();
  console.log('✅ 数据库连接成功');

  // 创建数据库（如果不存在）
  try {
    await client.query(`CREATE DATABASE jianzhi_platform`);
    console.log('✅ 数据库 jianzhi_platform 创建成功');
  } catch (e) {
    if (e.code === '42P04') {
      console.log('ℹ️  数据库已存在，跳过创建');
    } else {
      throw e;
    }
  }

  await client.end();

  // 连接到新数据库
  const db = new Client({
    connectionString: 'postgresql://postgres:6v6wjdkh@kechengziyuanguanlipingtai-postgresql.ns-kdhdfihn.svc:5432/jianzhi_platform'
  });
  await db.connect();
  console.log('✅ 连接到 jianzhi_platform 数据库');

  // ========== 用户模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      nickname VARCHAR(50),
      password_hash VARCHAR(255) NOT NULL,
      phone VARCHAR(20) UNIQUE,
      email VARCHAR(100),
      avatar VARCHAR(500),
      bio TEXT,
      role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
      status SMALLINT DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_techniques (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      technique VARCHAR(50) NOT NULL,
      UNIQUE(user_id, technique)
    );
  `);
  console.log('✅ 用户表创建完成');

  // ========== 课程模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL UNIQUE,
      icon VARCHAR(50),
      color VARCHAR(20),
      sort_order INTEGER DEFAULT 0,
      status SMALLINT DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS courses (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      cover VARCHAR(500),
      description TEXT,
      category_id INTEGER REFERENCES categories(id),
      level VARCHAR(20) DEFAULT 'beginner' CHECK (level IN ('beginner', 'elementary', 'intermediate', 'advanced', 'master')),
      instructor_id INTEGER REFERENCES users(id),
      duration VARCHAR(20),
      price DECIMAL(10,2) DEFAULT 0,
      original_price DECIMAL(10,2),
      rating DECIMAL(3,2) DEFAULT 0,
      students_count INTEGER DEFAULT 0,
      chapters_count INTEGER DEFAULT 0,
      status SMALLINT DEFAULT 0 CHECK (status IN (0,1,2)), -- 0:草稿 1:已发布 2:下架
      is_free BOOLEAN DEFAULT FALSE,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id SERIAL PRIMARY KEY,
      course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id SERIAL PRIMARY KEY,
      chapter_id INTEGER REFERENCES chapters(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      video_url VARCHAR(500),
      duration INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      is_free BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS course_tags (
      id SERIAL PRIMARY KEY,
      course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
      tag VARCHAR(50) NOT NULL,
      UNIQUE(course_id, tag)
    );

    CREATE TABLE IF NOT EXISTS course_reviews (
      id SERIAL PRIMARY KEY,
      course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      rating SMALLINT CHECK (rating BETWEEN 1 AND 5),
      content TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(course_id, user_id)
    );
  `);
  console.log('✅ 课程表创建完成');

  // ========== 学习记录模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS learning_progress (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
      lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
      progress INTEGER DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
      last_position INTEGER DEFAULT 0,
      completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS course_enrollments (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
      progress INTEGER DEFAULT 0,
      enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      completed_at TIMESTAMP,
      UNIQUE(user_id, course_id)
    );
  `);
  console.log('✅ 学习记录表创建完成');

  // ========== 作品展示模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS works (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      category VARCHAR(50),
      description TEXT,
      images TEXT[],
      techniques TEXT[],
      likes_count INTEGER DEFAULT 0,
      views_count INTEGER DEFAULT 0,
      comments_count INTEGER DEFAULT 0,
      status SMALLINT DEFAULT 1 CHECK (status IN (0,1,2)),
      watermark_visible BOOLEAN DEFAULT TRUE,
      watermark_invisible BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS work_likes (
      id SERIAL PRIMARY KEY,
      work_id INTEGER REFERENCES works(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(work_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS work_comments (
      id SERIAL PRIMARY KEY,
      work_id INTEGER REFERENCES works(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      parent_id INTEGER REFERENCES work_comments(id),
      likes_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS work_favorites (
      id SERIAL PRIMARY KEY,
      work_id INTEGER REFERENCES works(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(work_id, user_id)
    );
  `);
  console.log('✅ 作品表创建完成');

  // ========== 社区互动模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS topics (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      category VARCHAR(50),
      content TEXT,
      images TEXT[],
      likes_count INTEGER DEFAULT 0,
      replies_count INTEGER DEFAULT 0,
      views_count INTEGER DEFAULT 0,
      is_top BOOLEAN DEFAULT FALSE,
      is_hot BOOLEAN DEFAULT FALSE,
      status SMALLINT DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS topic_likes (
      id SERIAL PRIMARY KEY,
      topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(topic_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS topic_replies (
      id SERIAL PRIMARY KEY,
      topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      parent_id INTEGER REFERENCES topic_replies(id),
      likes_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reply_likes (
      id SERIAL PRIMARY KEY,
      reply_id INTEGER REFERENCES topic_replies(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(reply_id, user_id)
    );
  `);
  console.log('✅ 社区表创建完成');

  // ========== 名师模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS instructor_profiles (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE UNIQUE,
      title VARCHAR(100),
      specialty VARCHAR(200),
      experience_years INTEGER DEFAULT 0,
      bio TEXT,
      honors TEXT[],
      students_count INTEGER DEFAULT 0,
      courses_count INTEGER DEFAULT 0,
      rating DECIMAL(3,2) DEFAULT 0,
      status SMALLINT DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS live_sessions (
      id SERIAL PRIMARY KEY,
      instructor_id INTEGER REFERENCES users(id),
      title VARCHAR(200) NOT NULL,
      cover VARCHAR(500),
      description TEXT,
      status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'living', 'ended')),
      stream_url VARCHAR(500),
      viewers_count INTEGER DEFAULT 0,
      start_time TIMESTAMP,
      end_time TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS live_reminders (
      id SERIAL PRIMARY KEY,
      live_id INTEGER REFERENCES live_sessions(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(live_id, user_id)
    );
  `);
  console.log('✅ 名师/直播表创建完成');

  // ========== 收藏模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS favorites (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      target_type VARCHAR(20) NOT NULL CHECK (target_type IN ('course', 'work', 'topic')),
      target_id INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, target_type, target_id)
    );
  `);
  console.log('✅ 收藏表创建完成');

  // ========== 系统通知模块 ==========
  await db.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      type VARCHAR(30) NOT NULL,
      title VARCHAR(200),
      content TEXT,
      is_read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('✅ 通知表创建完成');

  // ========== 插入种子数据 ==========
  console.log('\n📦 开始插入种子数据...');

  // 分类
  await db.query(`
    INSERT INTO categories (name, icon, color, sort_order) VALUES
    ('入门基础', 'BookOpen', '#C41A1A', 1),
    ('折纸技法', 'FoldVertical', '#D4A574', 2),
    ('剪刻技法', 'Scissors', '#E84545', 3),
    ('染色工艺', 'Palette', '#52C41A', 4),
    ('创意设计', 'Lightbulb', '#FAAD14', 5),
    ('民俗剪纸', 'Home', '#1890FF', 6),
    ('现代剪纸', 'Sparkles', '#722ED1', 7),
    ('大师精品', 'Award', '#C41A1A', 8)
    ON CONFLICT (name) DO NOTHING;
  `);

  // 用户
  await db.query(`
    INSERT INTO users (username, nickname, password_hash, role, avatar, bio) VALUES
    ('admin', '平台管理员', '$2a$10$dummy_hash_admin', 'admin', 'https://picsum.photos/seed/admin/200/200', '平台管理员'),
    ('wangxiuying', '王秀英', '$2a$10$dummy_hash_wxy', 'instructor', 'https://picsum.photos/seed/avatar1/200/200', '陕西省非物质文化遗产传承人，自幼随祖母学习剪纸，擅长陕北民俗剪纸。'),
    ('lishufang', '李淑芳', '$2a$10$dummy_hash_lsf', 'instructor', 'https://picsum.photos/seed/avatar2/200/200', '民间剪纸艺术家，专注传统窗花剪纸三十年。'),
    ('zhangminghua', '张明华', '$2a$10$dummy_hash_zmh', 'instructor', 'https://picsum.photos/seed/avatar3/200/200', '剪纸染色工艺专家，出版多部染色技法专著。'),
    ('chenyaqin', '陈雅琴', '$2a$10$dummy_hash_cyq', 'instructor', 'https://picsum.photos/seed/avatar4/200/200', '中央美术学院毕业，将传统剪纸与现代设计结合。'),
    ('liudeqing', '刘德庆', '$2a$10$dummy_hash_ldq', 'instructor', 'https://picsum.photos/seed/avatar5/200/200', '中国民间文艺家协会理事，剪纸文化研究专家。'),
    ('zhaoyulan', '赵玉兰', '$2a$10$dummy_hash_zyx', 'instructor', 'https://picsum.photos/seed/avatar6/200/200', '国家级非物质文化遗产代表性传承人，从事剪纸艺术四十余年。'),
    ('student1', '剪纸小萌新', '$2a$10$dummy_hash_s1', 'student', 'https://picsum.photos/seed/user1/200/200', '刚开始学习剪纸的新手。'),
    ('student2', '小纸匠', '$2a$10$dummy_hash_s2', 'student', 'https://picsum.photos/seed/user2/200/200', '剪纸爱好者，学习中。'),
    ('student3', '刀尖舞者', '$2a$10$dummy_hash_s3', 'student', 'https://picsum.photos/seed/user3/200/200', '热爱剪纸艺术。')
    ON CONFLICT (username) DO NOTHING;
  `);

  // 名师档案
  await db.query(`
    INSERT INTO instructor_profiles (user_id, title, specialty, experience_years, bio, honors, students_count, courses_count, rating) VALUES
    (7, '国家级非遗传承人', '团花剪纸 / 传统窗花', 45, '中国民间文艺家协会会员，国家级非物质文化遗产代表性传承人。从事剪纸艺术四十余年，作品多次获得国内外大奖。', ARRAY['国家级非遗传承人','中国民间工艺美术大师','联合国教科文组织杰出手工艺徽章'], 12600, 8, 4.9),
    (2, '省级非遗传承人', '陕北剪纸 / 民俗剪纸', 35, '陕西省非物质文化遗产传承人，自幼随祖母学习剪纸，擅长陕北民俗剪纸，作品风格质朴大气。', ARRAY['省级非遗传承人','陕西省工艺美术大师','中国民间文艺山花奖获得者'], 8900, 6, 4.8),
    (5, '青年剪纸艺术家', '创意剪纸 / 现代设计', 15, '中央美术学院毕业，将传统剪纸与现代设计结合，作品被多家美术馆收藏，多次受邀国际展览。', ARRAY['青年剪纸艺术家','国际剪纸艺术节金奖','当代剪纸艺术新锐'], 5200, 5, 4.7),
    (6, '剪纸文化研究者', '剪纸史论 / 民俗文化', 30, '中国民间文艺家协会理事，长期从事剪纸文化研究与传播，出版专著多部。', ARRAY['中国民间文艺家协会理事','文化部优秀文化传承人','剪纸文化研究专家'], 15000, 4, 4.8)
    ON CONFLICT (user_id) DO NOTHING;
  `);

  // 课程
  await db.query(`
    INSERT INTO courses (title, cover, description, category_id, level, instructor_id, duration, price, rating, students_count, chapters_count, status, is_free) VALUES
    ('剪纸艺术入门：从零开始学剪纸', 'https://picsum.photos/seed/jz1/400/225', '从最基础的折纸方法开始，带你走进剪纸艺术的奇妙世界。', 1, 'beginner', 2, '12小时', 0, 4.9, 3680, 24, 1, TRUE),
    ('传统窗花剪纸技法详解', 'https://picsum.photos/seed/jz2/400/225', '系统学习传统窗花剪纸的各种技法，包括对折、连续折等经典方法。', 3, 'elementary', 3, '18小时', 99, 4.8, 2150, 36, 1, FALSE),
    ('剪纸染色工艺：单色到多色', 'https://picsum.photos/seed/jz3/400/225', '从单色剪纸到套色剪纸，掌握各种染色工艺和色彩搭配技巧。', 4, 'intermediate', 4, '24小时', 199, 4.7, 1580, 48, 1, FALSE),
    ('创意剪纸设计思维', 'https://picsum.photos/seed/jz4/400/225', '突破传统剪纸思维，探索当代剪纸设计的无限可能。', 5, 'advanced', 5, '20小时', 299, 4.9, 890, 40, 1, FALSE),
    ('中国民间剪纸艺术赏析', 'https://picsum.photos/seed/jz5/400/225', '走进中国民间剪纸的璀璨世界，感受非遗文化的魅力。', 6, 'beginner', 6, '8小时', 0, 4.8, 5200, 16, 1, TRUE),
    ('大师教你剪团花', 'https://picsum.photos/seed/jz6/400/225', '国家级非遗传承人亲授团花剪纸技艺，从基础到精通。', 8, 'master', 7, '30小时', 499, 5.0, 680, 60, 1, FALSE);
  `);

  // 作品
  await db.query(`
    INSERT INTO works (title, user_id, category, description, images, techniques, likes_count, views_count, comments_count) VALUES
    ('百鸟朝凤', 2, '传统窗花', '百鸟朝凤是传统剪纸中最为经典的题材之一，此作品采用五折法剪制，层次丰富，寓意吉祥。', ARRAY['https://picsum.photos/seed/work1/600/600'], ARRAY['对折剪','阳刻'], 1256, 3680, 89),
    ('牡丹富贵', 3, '染色剪纸', '套色染色牡丹剪纸，色彩层次分明，构图饱满大气。', ARRAY['https://picsum.photos/seed/work2/600/600'], ARRAY['套色','染色'], 980, 2450, 56),
    ('十二生肖·龙', 4, '现代剪纸', '十二生肖系列之龙，融合传统剪纸技法与现代设计语言，线条流畅有力。', ARRAY['https://picsum.photos/seed/work3/600/600'], ARRAY['阳刻','刻纸'], 1560, 4200, 128),
    ('福字团花', 7, '传统窗花', '经典福字团花剪纸，八折法制作，寓意福满堂。', ARRAY['https://picsum.photos/seed/work4/600/600'], ARRAY['对折剪','阳刻'], 2340, 5600, 203),
    ('江南水乡', 5, '创意剪纸', '用剪纸艺术表现江南水乡意境，创新性地将留白与剪纸的虚实关系结合。', ARRAY['https://picsum.photos/seed/work5/600/600'], ARRAY['阴刻','阳刻'], 780, 1980, 45),
    ('喜鹊登梅', 6, '染色剪纸', '套色剪纸作品，喜鹊与梅花的组合寓意喜上眉梢，色彩典雅。', ARRAY['https://picsum.photos/seed/work6/600/600'], ARRAY['套色','染色','阳刻'], 1890, 4500, 156),
    ('年年有余', 2, '传统窗花', '传统年画风格剪纸，鱼与莲花的经典组合，寓意年年有余。', ARRAY['https://picsum.photos/seed/work7/600/600'], ARRAY['对折剪','阳刻'], 1120, 3200, 78),
    ('城市印象', 5, '现代剪纸', '用剪纸的语言诠释现代都市的韵律与节奏，传统与当代的碰撞。', ARRAY['https://picsum.photos/seed/work8/600/600'], ARRAY['阴刻','刻纸'], 650, 1580, 34);
  `);

  // 社区话题
  await db.query(`
    INSERT INTO topics (title, user_id, category, content, likes_count, replies_count, views_count, is_top, is_hot) VALUES
    ('新手入门应该选择什么样的剪刀和纸张？', 8, '新手问答', '刚开始学剪纸，不知道应该买什么样的剪刀和纸张，有没有前辈可以推荐一下？', 56, 23, 890, TRUE, TRUE),
    ('分享我的第一幅团花剪纸作品', 9, '作品分享', '学了两个月终于剪出了第一幅完整的团花作品，虽然还有很多不足，但是很开心！分享给大家看看~', 128, 45, 1560, FALSE, TRUE),
    ('如何提高剪纸的细节处理能力？', 10, '技法交流', '剪了半年多了，大轮廓没问题，但是细小的地方总是处理不好，有没有什么好的练习方法？', 89, 34, 1200, FALSE, FALSE),
    ('剪纸与现代设计的结合思路', 5, '创意灵感', '最近在做毕设，想用剪纸元素做现代设计，大家有什么好的思路和参考案例吗？', 67, 28, 980, FALSE, FALSE),
    ('传统剪纸图案的文化寓意合集', 6, '文化研究', '整理了一些常见剪纸图案的文化寓意，希望对大家理解和创作有所帮助。持续更新中...', 256, 78, 3200, TRUE, TRUE);
  `);

  // 直播
  await db.query(`
    INSERT INTO live_sessions (instructor_id, title, cover, status, viewers_count, start_time) VALUES
    (2, '王秀英老师直播：陕北剪纸技法', 'https://picsum.photos/seed/live1/400/225', 'living', 1260, CURRENT_TIMESTAMP),
    (5, '陈雅琴：创意剪纸设计课', 'https://picsum.photos/seed/live2/400/225', 'upcoming', 0, CURRENT_TIMESTAMP + INTERVAL '3 days'),
    (7, '赵玉兰大师：团花剪纸精讲', 'https://picsum.photos/seed/live3/400/225', 'upcoming', 0, CURRENT_TIMESTAMP + INTERVAL '6 days');
  `);

  console.log('✅ 种子数据插入完成');
  console.log('\n🎉 数据库初始化完成！');

  // 查询统计
  const stats = await db.query(`
    SELECT
      (SELECT COUNT(*) FROM users) as users,
      (SELECT COUNT(*) FROM courses) as courses,
      (SELECT COUNT(*) FROM works) as works,
      (SELECT COUNT(*) FROM topics) as topics,
      (SELECT COUNT(*) FROM categories) as categories,
      (SELECT COUNT(*) FROM live_sessions) as lives
  `);
  console.log('\n📊 数据统计:', stats.rows[0]);

  await db.end();
}

init().catch(e => {
  console.error('❌ 初始化失败:', e.message);
  process.exit(1);
});
