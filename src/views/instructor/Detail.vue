<template>
  <div class="instructor-detail-page">
    <div class="container">
      <!-- 名师头部 -->
      <div class="instructor-hero card">
        <div class="hero-content">
          <el-avatar :size="100" :src="instructor.avatar" />
          <div class="hero-info">
            <h1>{{ instructor.name }}</h1>
            <p class="instructor-title">{{ instructor.title }}</p>
            <p class="instructor-specialty">{{ instructor.specialty }}</p>
            <div class="hero-stats">
              <span><strong>{{ (instructor.students / 1000).toFixed(1) }}k</strong> 学员</span>
              <span><strong>{{ instructor.courses }}</strong> 课程</span>
              <span><strong>{{ instructor.experience }}年</strong> 经验</span>
              <span><strong>{{ instructor.rating }}</strong> 评分</span>
            </div>
          </div>
          <div class="hero-actions">
            <el-button type="primary" round>关注</el-button>
            <el-button round>私信</el-button>
          </div>
        </div>
      </div>

      <!-- 名师详情 -->
      <div class="detail-body">
        <div class="detail-main">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="简介" name="intro">
              <div class="bio-section">
                <h3>个人简介</h3>
                <p>{{ instructor.bio }}</p>
              </div>
              <div class="bio-section">
                <h3>荣誉资质</h3>
                <div class="honor-list">
                  <div v-for="honor in instructor.honors" :key="honor" class="honor-item">
                    <el-icon color="var(--color-primary)"><Award /></el-icon>
                    <span>{{ honor }}</span>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="课程" name="courses">
              <div class="grid-2">
                <div v-for="course in instructorCourses" :key="course.id" class="course-mini card" @click="$router.push(`/course/${course.id}`)">
                  <img :src="course.cover" :alt="course.title" />
                  <div class="course-mini-info">
                    <h4>{{ course.title }}</h4>
                    <span class="course-students">{{ course.students }}人学习</span>
                  </div>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { instructors, recommendCourses } from '@/api/mock'

const route = useRoute()
const instructorId = route.params.id
const instructor = ref(instructors.find(i => i.id === Number(instructorId)) || instructors[0])

const activeTab = ref('intro')
const instructorCourses = ref(recommendCourses.slice(0, 4))
</script>

<style scoped>
.instructor-detail-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.instructor-hero {
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

.hero-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
}

.hero-info {
  flex: 1;

  h1 {
    font-size: var(--font-size-xxl);
    font-weight: 700;
    margin-bottom: 4px;
  }

  .instructor-title {
    color: var(--color-primary);
    font-size: var(--font-size-md);
    margin-bottom: 4px;
  }

  .instructor-specialty {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    margin-bottom: var(--spacing-md);
  }
}

.hero-stats {
  display: flex;
  gap: var(--spacing-xl);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);

  strong {
    color: var(--color-text);
    font-size: var(--font-size-lg);
  }
}

.bio-section {
  margin-bottom: var(--spacing-xl);

  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin-bottom: var(--spacing-md);
    padding-left: 12px;
    border-left: 3px solid var(--color-primary);
  }

  p {
    line-height: 1.8;
    color: var(--color-text-secondary);
  }
}

.honor-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.honor-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg-warm);
  border-radius: var(--radius-md);
}

.course-mini {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  cursor: pointer;

  img {
    width: 120px;
    height: 68px;
    object-fit: cover;
    border-radius: var(--radius-sm);
    flex-shrink: 0;
  }
}

.course-mini-info {
  h4 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 4px;
  }

  .course-students {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
  }

  .hero-stats {
    justify-content: center;
  }

  .hero-actions {
    justify-content: center;
  }
}
</style>
