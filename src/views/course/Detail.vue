<template>
  <div class="course-detail-page">
    <!-- 课程头部 -->
    <div class="course-hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-info">
            <div class="course-tags">
              <span v-for="tag in course.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <h1 class="course-title">{{ course.title }}</h1>
            <p class="course-desc">{{ course.description }}</p>
            <div class="course-meta">
              <div class="instructor-info">
                <el-avatar :size="40" :src="course.instructorAvatar" />
                <div>
                  <span class="instructor-name">{{ course.instructor }}</span>
                  <span class="instructor-label">主讲老师</span>
                </div>
              </div>
              <div class="meta-stats">
                <span><el-icon><User /></el-icon> {{ course.students }} 名学员</span>
                <span><el-icon><Star /></el-icon> {{ course.rating }} 分</span>
                <span><el-icon><Clock /></el-icon> {{ course.duration }}</span>
                <span><el-icon><Document /></el-icon> {{ course.chapters }} 章节</span>
              </div>
            </div>
            <div class="hero-actions">
              <el-button type="primary" size="large" round>
                {{ course.price === 0 ? '立即学习' : `¥${course.price} 购买课程` }}
              </el-button>
              <el-button size="large" round>
                <el-icon><Star /></el-icon> 收藏
              </el-button>
              <el-button size="large" round>
                <el-icon><Share /></el-icon> 分享
              </el-button>
            </div>
          </div>
          <div class="hero-cover">
            <img :src="course.cover" :alt="course.title" />
          </div>
        </div>
      </div>
    </div>

    <!-- 课程内容 -->
    <div class="container">
      <div class="course-body">
        <div class="course-main">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="课程目录" name="chapters">
              <div class="chapter-list">
                <div
                  v-for="(chapter, idx) in chapterList"
                  :key="chapter.id"
                  class="chapter-group"
                >
                  <div class="chapter-header" @click="chapter.expanded = !chapter.expanded">
                    <div class="chapter-left">
                      <el-icon><component :is="chapter.expanded ? 'ArrowDown' : 'ArrowRight'" /></el-icon>
                      <span class="chapter-title">第{{ idx + 1 }}章 {{ chapter.title }}</span>
                    </div>
                    <span class="chapter-count">{{ chapter.lessons.length }}节课</span>
                  </div>
                  <div v-show="chapter.expanded" class="lesson-list">
                    <div
                      v-for="lesson in chapter.lessons"
                      :key="lesson.id"
                      class="lesson-item"
                      :class="{ active: currentLesson?.id === lesson.id, locked: lesson.locked }"
                      @click="selectLesson(lesson)"
                    >
                      <div class="lesson-left">
                        <el-icon v-if="lesson.locked"><Lock /></el-icon>
                        <el-icon v-else-if="lesson.completed"><CircleCheck /></el-icon>
                        <el-icon v-else><VideoPlay /></el-icon>
                        <span class="lesson-title">{{ lesson.title }}</span>
                      </div>
                      <span class="lesson-duration">{{ lesson.duration }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="课程介绍" name="intro">
              <div class="course-intro">
                <h3>课程简介</h3>
                <p>{{ course.description }}</p>
                <p>本课程由{{ course.instructor }}老师精心打造，通过系统的教学体系，带你从零开始掌握{{ course.category }}的核心技艺。课程包含理论讲解、实操演示和作品点评三大环节，确保每位学员都能学有所获。</p>

                <h3>你将学到</h3>
                <ul class="learn-list">
                  <li><el-icon color="var(--color-success)"><CircleCheck /></el-icon> 掌握{{ course.category }}的基础理论和历史背景</li>
                  <li><el-icon color="var(--color-success)"><CircleCheck /></el-icon> 熟练运用各种剪纸工具和材料</li>
                  <li><el-icon color="var(--color-success)"><CircleCheck /></el-icon> 独立完成多幅不同风格的剪纸作品</li>
                  <li><el-icon color="var(--color-success)"><CircleCheck /></el-icon> 理解剪纸图案的文化寓意和设计原理</li>
                </ul>

                <h3>适合人群</h3>
                <ul class="learn-list">
                  <li><el-icon color="var(--color-primary)"><User /></el-icon> 对剪纸艺术感兴趣的零基础爱好者</li>
                  <li><el-icon color="var(--color-primary)"><User /></el-icon> 希望系统提升剪纸技能的手工艺人</li>
                  <li><el-icon color="var(--color-primary)"><User /></el-icon> 从事美术教育工作的教师群体</li>
                </ul>
              </div>
            </el-tab-pane>
            <el-tab-pane label="学员评价" name="reviews">
              <div class="review-list">
                <div v-for="review in reviews" :key="review.id" class="review-item">
                  <div class="review-header">
                    <el-avatar :size="36" :src="review.avatar" />
                    <div class="review-user">
                      <span class="review-name">{{ review.name }}</span>
                      <el-rate v-model="review.rating" disabled size="small" />
                    </div>
                    <span class="review-date">{{ review.date }}</span>
                  </div>
                  <p class="review-content">{{ review.content }}</p>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>

        <!-- 侧边栏 -->
        <div class="course-sidebar">
          <div class="sidebar-card card">
            <h3>课程进度</h3>
            <div class="progress-info">
              <el-progress type="circle" :percentage="course.progress" :width="100" :stroke-width="8" color="var(--color-primary)" />
              <p>已完成 {{ Math.round(course.chapters * course.progress / 100) }}/{{ course.chapters }} 章节</p>
            </div>
          </div>
          <div class="sidebar-card card">
            <h3>讲师简介</h3>
            <div class="sidebar-instructor">
              <el-avatar :size="48" :src="course.instructorAvatar" />
              <div>
                <p class="name">{{ course.instructor }}</p>
                <p class="title">{{ course.category }}专家</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { recommendCourses } from '@/api/mock'

const route = useRoute()
const courseId = route.params.id
const course = ref(recommendCourses.find(c => c.id === Number(courseId)) || recommendCourses[0])

const activeTab = ref('chapters')
const currentLesson = ref(null)

const chapterList = ref([
  {
    id: 1, title: '剪纸入门基础', expanded: true,
    lessons: [
      { id: 101, title: '剪纸的历史与文化', duration: '15:30', completed: true, locked: false },
      { id: 102, title: '工具与材料的选择', duration: '12:00', completed: true, locked: false },
      { id: 103, title: '基本折纸方法', duration: '18:45', completed: false, locked: false },
      { id: 104, title: '剪刀的基本握法与运剪', duration: '20:00', completed: false, locked: false }
    ]
  },
  {
    id: 2, title: '简单图案练习', expanded: false,
    lessons: [
      { id: 201, title: '对称图案剪法', duration: '22:00', completed: false, locked: false },
      { id: 202, title: '连续折剪法', duration: '25:30', completed: false, locked: false },
      { id: 203, title: '简单花鸟图案', duration: '28:00', completed: false, locked: false }
    ]
  },
  {
    id: 3, title: '进阶技法', expanded: false,
    lessons: [
      { id: 301, title: '阴刻与阳刻的区别', duration: '18:00', completed: false, locked: true },
      { id: 302, title: '复杂图案设计', duration: '30:00', completed: false, locked: true },
      { id: 303, title: '细节处理技巧', duration: '25:00', completed: false, locked: true }
    ]
  }
])

const reviews = ref([
  { id: 1, name: '剪纸爱好者', avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2025-12-18', content: '非常系统的课程，老师讲解清晰，示范到位，零基础也能跟上！' },
  { id: 2, name: '小纸匠', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2025-12-15', content: '跟着课程学了两个月，已经能剪出完整的团花了，非常开心！' },
  { id: 3, name: '文化传承者', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', rating: 4, date: '2025-12-10', content: '课程内容丰富，文化背景讲得很好，希望能多加一些实操部分。' }
])

function selectLesson(lesson) {
  if (lesson.locked) return
  currentLesson.value = lesson
}
</script>

<style scoped>
.course-detail-page {
  padding-bottom: var(--spacing-xxl);
}

.course-hero {
  background: linear-gradient(135deg, #2C2C2C 0%, #4a1a1a 100%);
  color: #fff;
  padding: var(--spacing-xxl) 0;
}

.hero-content {
  display: flex;
  gap: var(--spacing-xl);
  align-items: center;
}

.hero-info {
  flex: 1;
}

.hero-cover {
  width: 400px;
  flex-shrink: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);

  img {
    width: 100%;
    display: block;
  }
}

.course-title {
  font-size: 28px;
  font-weight: 700;
  margin: var(--spacing-md) 0;
}

.course-desc {
  font-size: var(--font-size-lg);
  opacity: 0.8;
  margin-bottom: var(--spacing-lg);
  line-height: 1.6;
}

.course-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
}

.instructor-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);

  .instructor-name {
    display: block;
    font-weight: 600;
  }

  .instructor-label {
    display: block;
    font-size: var(--font-size-sm);
    opacity: 0.7;
  }
}

.meta-stats {
  display: flex;
  gap: var(--spacing-lg);
  font-size: var(--font-size-sm);
  opacity: 0.8;

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.hero-actions {
  display: flex;
  gap: var(--spacing-md);
}

.course-body {
  display: flex;
  gap: var(--spacing-xl);
  padding-top: var(--spacing-xl);
}

.course-main {
  flex: 1;
  min-width: 0;
}

.course-sidebar {
  width: 300px;
  flex-shrink: 0;
}

.sidebar-card {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);

  h3 {
    font-size: var(--font-size-lg);
    margin-bottom: var(--spacing-md);
    font-weight: 600;
  }
}

.progress-info {
  text-align: center;

  p {
    margin-top: var(--spacing-md);
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

.sidebar-instructor {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);

  .name {
    font-weight: 600;
    font-size: var(--font-size-md);
  }

  .title {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

/* 章节列表 */
.chapter-group {
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  overflow: hidden;
}

.chapter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-bg-warm);
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--color-bg);
  }
}

.chapter-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-weight: 600;
}

.chapter-count {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.lesson-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
  border-top: 1px solid var(--color-border-light);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--color-primary-bg);
  }

  &.active {
    background: var(--color-primary-bg);
    color: var(--color-primary);
  }

  &.locked {
    color: var(--color-text-muted);
    cursor: not-allowed;
  }
}

.lesson-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.lesson-duration {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

/* 课程介绍 */
.course-intro {
  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin: var(--spacing-xl) 0 var(--spacing-md);
  }

  p {
    line-height: 1.8;
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-md);
  }
}

.learn-list {
  li {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) 0;
    color: var(--color-text-secondary);
  }
}

/* 学员评价 */
.review-item {
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--color-border-light);

  &:last-child {
    border-bottom: none;
  }
}

.review-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}

.review-user {
  flex: 1;

  .review-name {
    display: block;
    font-weight: 600;
    margin-bottom: 2px;
  }
}

.review-date {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.review-content {
  line-height: 1.8;
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
  }

  .hero-cover {
    width: 100%;
  }

  .course-body {
    flex-direction: column;
  }

  .course-sidebar {
    width: 100%;
  }
}
</style>
