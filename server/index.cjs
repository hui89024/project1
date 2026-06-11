const express = require('express');
const cors = require('cors');
const pool = require('./db.cjs');

const app = express();
app.use(cors());
app.use(express.json());

// 请求日志
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// 统一错误处理包装
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(err => {
      console.error(`Error ${req.method} ${req.url}:`, err.message);
      res.status(500).json({ code: 500, message: '服务器错误', error: err.message });
    });
  };
}

// ========== 首页 ==========
app.get('/api/home', asyncHandler(async (req, res) => {
  const [banners, courses, works, instructors, lives] = await Promise.all([
    pool.query(`SELECT id, title, subtitle, image, link FROM banners WHERE status = 1 ORDER BY sort_order LIMIT 5`),
    pool.query(`SELECT c.*, u.nickname as instructor_name, u.avatar as instructor_avatar, cat.name as category_name FROM courses c LEFT JOIN users u ON c.instructor_id = u.id LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.status = 1 ORDER BY c.students_count DESC LIMIT 6`),
    pool.query(`SELECT w.*, u.nickname as author_name, u.avatar as author_avatar FROM works w LEFT JOIN users u ON w.user_id = u.id WHERE w.status = 1 ORDER BY w.likes_count DESC LIMIT 8`),
    pool.query(`SELECT ip.*, u.nickname, u.avatar FROM instructor_profiles ip JOIN users u ON ip.user_id = u.id WHERE ip.status = 1 ORDER BY ip.students_count DESC LIMIT 4`),
    pool.query(`SELECT ls.*, u.nickname as instructor_name, u.avatar as instructor_avatar FROM live_sessions ls JOIN users u ON ls.instructor_id = u.id ORDER BY CASE WHEN ls.status = 'living' THEN 0 ELSE 1 END, ls.start_time LIMIT 3`)
  ]);
  res.json({ code: 200, data: { banners: banners.rows, courses: courses.rows, works: works.rows, instructors: instructors.rows, lives: lives.rows } });
}));

// ========== 分类 ==========
app.get('/api/categories', asyncHandler(async (req, res) => {
  const result = await pool.query('SELECT * FROM categories WHERE status = 1 ORDER BY sort_order');
  res.json({ code: 200, data: result.rows });
}));

// ========== 课程 ==========
app.get('/api/courses', asyncHandler(async (req, res) => {
  const { category, level, keyword, sort = 'latest', page = 1, size = 12 } = req.query;
  const offset = (page - 1) * size;
  let where = ['c.status = 1'];
  const params = [];
  let idx = 1;
  if (category) { where.push(`cat.name = $${idx++}`); params.push(category); }
  if (level) { where.push(`c.level = $${idx++}`); params.push(level); }
  if (keyword) { where.push(`(c.title ILIKE $${idx} OR c.description ILIKE $${idx})`); params.push(`%${keyword}%`); idx++; }

  const orderMap = { popular: 'c.students_count DESC', rating: 'c.rating DESC', 'price-low': 'c.price ASC', latest: 'c.created_at DESC' };
  const orderBy = orderMap[sort] || 'c.created_at DESC';
  const whereClause = where.join(' AND ');

  const [data, count] = await Promise.all([
    pool.query(`SELECT c.*, u.nickname as instructor_name, u.avatar as instructor_avatar, cat.name as category_name FROM courses c LEFT JOIN users u ON c.instructor_id = u.id LEFT JOIN categories cat ON c.category_id = cat.id WHERE ${whereClause} ORDER BY ${orderBy} LIMIT $${idx++} OFFSET $${idx++}`, [...params, size, offset]),
    pool.query(`SELECT COUNT(*) as total FROM courses c LEFT JOIN categories cat ON c.category_id = cat.id WHERE ${whereClause}`, params)
  ]);
  res.json({ code: 200, data: { list: data.rows, total: parseInt(count.rows[0].total), page: parseInt(page), size: parseInt(size) } });
}));

app.get('/api/courses/:id', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT c.*, u.nickname as instructor_name, u.avatar as instructor_avatar, u.bio as instructor_bio FROM courses c LEFT JOIN users u ON c.instructor_id = u.id WHERE c.id = $1`, [req.params.id]);
  if (!result.rows[0]) return res.json({ code: 404, message: '课程不存在' });
  const chapters = await pool.query(`SELECT ch.*, (SELECT json_agg(l ORDER BY l.sort_order) FROM lessons l WHERE l.chapter_id = ch.id) as lessons FROM chapters ch WHERE ch.course_id = $1 ORDER BY ch.sort_order`, [req.params.id]);
  res.json({ code: 200, data: { ...result.rows[0], chapters: chapters.rows } });
}));

// ========== 作品 ==========
app.get('/api/works', asyncHandler(async (req, res) => {
  const { category, sort = 'latest', page = 1, size = 12 } = req.query;
  const offset = (page - 1) * size;
  let where = ['w.status = 1'];
  const params = [];
  let idx = 1;
  if (category && category !== '全部') { where.push(`w.category = $${idx++}`); params.push(category); }

  const orderBy = sort === 'popular' ? 'w.likes_count DESC' : 'w.created_at DESC';
  const data = await pool.query(`SELECT w.*, u.nickname as author_name, u.avatar as author_avatar FROM works w LEFT JOIN users u ON w.user_id = u.id WHERE ${where.join(' AND ')} ORDER BY ${orderBy} LIMIT $${idx++} OFFSET $${idx++}`, [...params, size, offset]);
  res.json({ code: 200, data: data.rows });
}));

app.get('/api/works/:id', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT w.*, u.nickname as author_name, u.avatar as author_avatar FROM works w LEFT JOIN users u ON w.user_id = u.id WHERE w.id = $1`, [req.params.id]);
  if (!result.rows[0]) return res.json({ code: 404, message: '作品不存在' });
  await pool.query('UPDATE works SET views_count = views_count + 1 WHERE id = $1', [req.params.id]);
  res.json({ code: 200, data: result.rows[0] });
}));

app.post('/api/works/:id/like', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.body.userId || 8;
  const existing = await pool.query('SELECT id FROM work_likes WHERE work_id = $1 AND user_id = $2', [id, userId]);
  if (existing.rows[0]) {
    await pool.query('DELETE FROM work_likes WHERE work_id = $1 AND user_id = $2', [id, userId]);
    await pool.query('UPDATE works SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = $1', [id]);
    res.json({ code: 200, data: { liked: false } });
  } else {
    await pool.query('INSERT INTO work_likes (work_id, user_id) VALUES ($1, $2)', [id, userId]);
    await pool.query('UPDATE works SET likes_count = likes_count + 1 WHERE id = $1', [id]);
    res.json({ code: 200, data: { liked: true } });
  }
}));

// ========== 社区 ==========
app.get('/api/topics', asyncHandler(async (req, res) => {
  const { category, page = 1, size = 20 } = req.query;
  const offset = (page - 1) * size;
  let where = ['t.status = 1'];
  const params = [];
  let idx = 1;
  if (category && category !== '全部') { where.push(`t.category = $${idx++}`); params.push(category); }
  const data = await pool.query(`SELECT t.*, u.nickname as author_name, u.avatar as author_avatar FROM topics t LEFT JOIN users u ON t.user_id = u.id WHERE ${where.join(' AND ')} ORDER BY t.is_top DESC, t.is_hot DESC, t.created_at DESC LIMIT $${idx++} OFFSET $${idx++}`, [...params, size, offset]);
  res.json({ code: 200, data: data.rows });
}));

app.get('/api/topics/:id', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT t.*, u.nickname as author_name, u.avatar as author_avatar FROM topics t LEFT JOIN users u ON t.user_id = u.id WHERE t.id = $1`, [req.params.id]);
  if (!result.rows[0]) return res.json({ code: 404, message: '话题不存在' });
  await pool.query('UPDATE topics SET views_count = views_count + 1 WHERE id = $1', [req.params.id]);
  const replies = await pool.query(`SELECT tr.*, u.nickname as author_name, u.avatar as author_avatar FROM topic_replies tr LEFT JOIN users u ON tr.user_id = u.id WHERE tr.topic_id = $1 ORDER BY tr.created_at`, [req.params.id]);
  res.json({ code: 200, data: { ...result.rows[0], replies: replies.rows } });
}));

// ========== 名师 ==========
app.get('/api/instructors', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ip.*, u.nickname, u.avatar FROM instructor_profiles ip JOIN users u ON ip.user_id = u.id WHERE ip.status = 1 ORDER BY ip.students_count DESC`);
  res.json({ code: 200, data: result.rows });
}));

app.get('/api/instructors/:id', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ip.*, u.nickname, u.avatar FROM instructor_profiles ip JOIN users u ON ip.user_id = u.id WHERE ip.id = $1`, [req.params.id]);
  if (!result.rows[0]) return res.json({ code: 404, message: '名师不存在' });
  const courses = await pool.query(`SELECT * FROM courses WHERE instructor_id = $1 AND status = 1`, [result.rows[0].user_id]);
  res.json({ code: 200, data: { ...result.rows[0], courses: courses.rows } });
}));

// ========== 直播 ==========
app.get('/api/lives', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ls.*, u.nickname as instructor_name, u.avatar as instructor_avatar FROM live_sessions ls JOIN users u ON ls.instructor_id = u.id ORDER BY CASE WHEN ls.status = 'living' THEN 0 WHEN ls.status = 'upcoming' THEN 1 ELSE 2 END, ls.start_time`);
  res.json({ code: 200, data: result.rows });
}));

// ========== 用户 ==========
app.post('/api/auth/login', asyncHandler(async (req, res) => {
  const { username } = req.body;
  const result = await pool.query('SELECT id, username, nickname, avatar, role FROM users WHERE username = $1', [username]);
  if (!result.rows[0]) return res.json({ code: 401, message: '用户不存在' });
  res.json({ code: 200, data: { token: 'jwt-token-' + result.rows[0].id, user: result.rows[0] } });
}));

app.get('/api/user/profile', asyncHandler(async (req, res) => {
  const result = await pool.query('SELECT id, username, nickname, avatar, bio, role FROM users WHERE id = 8');
  res.json({ code: 200, data: result.rows[0] });
}));

app.put('/api/user/profile', asyncHandler(async (req, res) => {
  const { nickname, bio } = req.body;
  await pool.query('UPDATE users SET nickname = $1, bio = $2, updated_at = CURRENT_TIMESTAMP WHERE id = 8', [nickname, bio]);
  res.json({ code: 200, data: { message: '更新成功' } });
}));

app.get('/api/user/learning', asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ce.*, c.title, c.cover, c.duration FROM course_enrollments ce JOIN courses c ON ce.course_id = c.id WHERE ce.user_id = 8 ORDER BY ce.enrolled_at DESC`);
  res.json({ code: 200, data: result.rows });
}));

app.get('/api/user/works', asyncHandler(async (req, res) => {
  const result = await pool.query('SELECT * FROM works WHERE user_id = 8 ORDER BY created_at DESC');
  res.json({ code: 200, data: result.rows });
}));

app.get('/api/user/favorites', asyncHandler(async (req, res) => {
  const result = await pool.query('SELECT * FROM favorites WHERE user_id = 8 ORDER BY created_at DESC');
  res.json({ code: 200, data: result.rows });
}));

// ========== 健康检查 ==========
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API 服务已启动: http://localhost:${PORT}`);
  console.log(`📊 健康检查: http://localhost:${PORT}/api/health`);
});
