<template>
  <div class="home-page">
    <!-- 轮播图 Hero -->
    <section class="hero-section">
      <el-carousel height="400px" :interval="5000" arrow="hover">
        <el-carousel-item v-for="banner in banners" :key="banner.id">
          <div class="banner-item" :style="{ backgroundImage: `url(${banner.image})` }">
            <div class="banner-overlay"></div>
            <div class="banner-content container">
              <h1 class="banner-title">{{ banner.title }}</h1>
              <p class="banner-subtitle">{{ banner.subtitle }}</p>
              <el-button type="primary" size="large" round @click="$router.push(banner.link)">
                立即了解
                <el-icon class="el-icon--right"><ArrowRight /></el-icon>
              </el-button>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <!-- 分类导航 -->
    <section class="category-section section">
      <div class="container">
        <div class="category-grid">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="category-item"
            @click="$router.push({ path: '/course', query: { category: cat.name } })"
          >
            <div class="category-icon" :style="{ background: cat.color + '15', color: cat.color }">
              <CategoryIcons :name="cat.name" size="md" />
            </div>
            <span class="category-name">{{ cat.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 推荐课程 -->
    <section class="course-section section rice-paper-bg">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">精选课程</h2>
          <p class="section-subtitle">名师倾授，由浅入深，系统学习剪纸技艺</p>
        </div>
        <div class="grid-4 course-grid">
          <div
            v-for="course in courses.slice(0, 4)"
            :key="course.id"
            class="course-card card"
            @click="$router.push(`/course/${course.id}`)"
          >
            <div class="course-cover">
              <img :src="course.cover" :alt="course.title" />
              <div class="course-tags">
                <span v-for="tag in course.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
              <div v-if="course.price === 0" class="free-badge">免费</div>
            </div>
            <div class="course-info">
              <h3 class="course-title">{{ course.title }}</h3>
              <div class="course-meta">
                <span class="instructor">
                  <el-avatar :size="20" :src="course.instructorAvatar" />
                  {{ course.instructor }}
                </span>
                <span class="level">{{ course.levelLabel }}</span>
              </div>
              <div class="course-stats">
                <span><el-icon><User /></el-icon> {{ course.students }}人</span>
                <span><el-icon><Star /></el-icon> {{ course.rating }}</span>
              </div>
              <div v-if="course.progress > 0" class="course-progress">
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
                </div>
                <span class="progress-text">已学{{ course.progress }}%</span>
              </div>
              <div class="course-price">
                <span v-if="course.price === 0" class="price-free">免费</span>
                <span v-else class="price">¥{{ course.price }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="section-more">
          <el-button type="primary" plain round @click="$router.push('/course')">
            查看全部课程 <el-icon class="el-icon--right"><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>

    <!-- 作品展示 -->
    <section class="gallery-section section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">优秀作品</h2>
          <p class="section-subtitle">匠心独运，指尖生花，欣赏剪纸艺术的无限魅力</p>
        </div>
        <div class="gallery-waterfall">
          <div
            v-for="(work, index) in galleryData.slice(0, 6)"
            :key="work.id"
            class="gallery-item card"
            :class="{ 'gallery-item-tall': index % 3 === 0 }"
            @click="$router.push(`/gallery/${work.id}`)"
          >
            <div class="gallery-image">
              <img :src="work.image" :alt="work.title" />
            </div>
            <div class="gallery-info">
              <h3>{{ work.title }}</h3>
              <div class="gallery-author">
                <el-avatar :size="20" :src="work.authorAvatar" />
                <span>{{ work.author }}</span>
              </div>
              <div class="gallery-stats">
                <span><el-icon><Pointer /></el-icon> {{ work.likes }}</span>
                <span><el-icon><View /></el-icon> {{ work.views }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="section-more">
          <el-button type="primary" plain round @click="$router.push('/gallery')">
            查看更多作品 <el-icon class="el-icon--right"><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>

    <!-- 名师风采 -->
    <section class="instructor-section section rice-paper-bg">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">名师风采</h2>
          <p class="section-subtitle">国家级传承人亲授，感受真正的剪纸艺术</p>
        </div>
        <div class="grid-4">
          <div
            v-for="inst in instructorData"
            :key="inst.id"
            class="instructor-card card"
            @click="$router.push(`/instructor/${inst.id}`)"
          >
            <div class="instructor-avatar-wrap">
              <el-avatar :size="80" :src="inst.avatar" />
              <div v-if="inst.isLive" class="live-dot"></div>
            </div>
            <h3 class="instructor-name">{{ inst.name }}</h3>
            <p class="instructor-title">{{ inst.title }}</p>
            <p class="instructor-specialty">{{ inst.specialty }}</p>
            <div class="instructor-stats">
              <div class="stat-item">
                <span class="stat-value">{{ (inst.students / 1000).toFixed(1) }}k</span>
                <span class="stat-label">学员</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ inst.courses }}</span>
                <span class="stat-label">课程</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ inst.rating }}</span>
                <span class="stat-label">评分</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 平台数据 -->
    <section class="stats-section section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--color-primary);">
              <el-icon :size="40"><Reading /></el-icon>
            </div>
            <div class="stat-number">120+</div>
            <div class="stat-desc">精品课程</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--color-secondary);">
              <el-icon :size="40"><User /></el-icon>
            </div>
            <div class="stat-number">50,000+</div>
            <div class="stat-desc">注册学员</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--color-success);">
              <el-icon :size="40"><Picture /></el-icon>
            </div>
            <div class="stat-number">8,000+</div>
            <div class="stat-desc">优秀作品</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--color-info);">
              <el-icon :size="40"><UserFilled /></el-icon>
            </div>
            <div class="stat-number">30+</div>
            <div class="stat-desc">名师入驻</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'
import { getHomeData, getCategories } from '@/api'
import CategoryIcons from '@/components/CategoryIcons.vue'
import { banners as mockBanners, courseCategories, recommendCourses, galleryWorks, instructors as mockInstructors } from '@/api/mock'

const banners = ref(mockBanners)
const categories = ref(courseCategories)
const courses = ref(recommendCourses)
const galleryData = ref(galleryWorks)
const instructorData = ref(mockInstructors)

onMounted(async () => {
  try {
    // 获取分类
    const catRes = await getCategories()
    if (catRes?.length) categories.value = catRes

    // 获取首页数据
    const data = await getHomeData()
    if (data) {
      if (data.courses?.length) courses.value = data.courses
      if (data.works?.length) galleryData.value = data.works
      if (data.instructors?.length) instructorData.value = data.instructors
      if (data.banners?.length) banners.value = data.banners
    }
  } catch (e) {
    console.log('使用本地 Mock 数据')
  }
})
</script>

<style scoped>
.hero-section {
  :deep(.el-carousel__item) {
    border-radius: 0;
  }
}

.banner-item {
  height: 400px;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(44, 44, 44, 0.7) 0%, rgba(196, 26, 26, 0.3) 100%);
}

.banner-content {
  position: relative;
  z-index: 1;
  color: #fff;
}

.banner-title {
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 12px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.banner-subtitle {
  font-size: 18px;
  margin-bottom: 24px;
  opacity: 0.9;
}

/* 分类导航 */
.category-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: var(--spacing-md);
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: var(--spacing-lg) var(--spacing-sm);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s;
}

.category-item:hover {
  background: var(--color-bg);
  transform: translateY(-4px);
}

.category-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s;
}

.category-item:hover .category-icon {
  transform: scale(1.1);
}

.category-name {
  font-size: var(--font-size-sm);
  color: var(--color-text);
  font-weight: 500;
}

/* 课程卡片 */
.course-card {
  cursor: pointer;
}

.course-cover {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
}

.course-card:hover .course-cover img {
  transform: scale(1.05);
}

.course-tags {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  gap: 4px;
}

.free-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: var(--color-success);
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.course-info {
  padding: var(--spacing-md);
}

.course-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.course-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);

  .instructor {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.course-stats {
  display: flex;
  gap: 16px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 2px;
  }
}

.course-progress {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;

  .progress-bar {
    flex: 1;
  }

  .progress-text {
    font-size: var(--font-size-xs);
    color: var(--color-primary);
    white-space: nowrap;
  }
}

.course-price {
  margin-top: 8px;
  font-weight: 600;

  .price-free {
    color: var(--color-success);
  }

  .price {
    color: var(--color-primary);
    font-size: var(--font-size-lg);
  }
}

.section-more {
  text-align: center;
  margin-top: var(--spacing-xl);

  .el-button {
    color: #409EFF;
  }

  .el-button span {
    display: inline-block;
    width: 103px;
    height: 14px;
    padding-top: 0;
    padding-bottom: 0;
    font-size: 14px;
    line-height: 14px;
    color: #FFFFFF;
  }
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-xl);

  .section-title {
    justify-content: center;
  }
}

/* 作品展示 */
.gallery-section .container {
  max-width: 1200px;
  padding: 0 24px;
  color: #2C2C2C;
  font-size: 16px;
  line-height: 26px;
  letter-spacing: normal;
  text-align: center;
  border-radius: 0;
}

.gallery-waterfall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
}

.gallery-item {
  cursor: pointer;
  border-radius: 0;
}

.gallery-item-tall {
  grid-row: span 2;

  .gallery-image {
    height: 100%;
  }
}

.gallery-image {
  aspect-ratio: 1;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
    border-radius: 0;
  }
}

.gallery-item-tall .gallery-image img {
  aspect-ratio: auto;
}

.gallery-item:hover .gallery-image img {
  transform: scale(1.05);
}

.gallery-info {
  padding: var(--spacing-md);
  text-align: center;

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 8px;
    color: #2C2C2C;
  }
}

.gallery-author {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.gallery-stats {
  display: flex;
  gap: 16px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 2px;
  }
}

/* 名师卡片 */
.instructor-card {
  text-align: center;
  padding: var(--spacing-xl) var(--spacing-lg);
  cursor: pointer;
}

.instructor-avatar-wrap {
  position: relative;
  display: inline-block;
  margin-bottom: var(--spacing-md);
}

.live-dot {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 14px;
  height: 14px;
  background: var(--color-danger);
  border-radius: 50%;
  border: 2px solid #fff;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.instructor-name {
  font-size: var(--font-size-lg);
  font-weight: 700;
  margin-bottom: 4px;
}

.instructor-title {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  margin-bottom: 4px;
}

.instructor-specialty {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-md);
}

.instructor-stats {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xl);
}

.stat-item {
  display: flex;
  flex-direction: column;

  .stat-value {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--color-text);
  }

  .stat-label {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
  }
}

/* 平台数据 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-xl);
}

.stat-card {
  text-align: center;
  padding: var(--spacing-xl);
}

.stat-number {
  font-size: 36px;
  font-weight: 800;
  color: var(--color-text);
  margin: var(--spacing-sm) 0;
}

.stat-desc {
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
}

@media (max-width: 1024px) {
  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .gallery-waterfall {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .banner-title {
    font-size: 24px;
  }

  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .gallery-waterfall {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
