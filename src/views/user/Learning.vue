<template>
  <div class="learning-page">
    <h2 class="page-title">学习记录</h2>

    <div class="learning-stats card">
      <div class="stat-item">
        <el-icon :size="28" color="var(--color-primary)"><Reading /></el-icon>
        <div>
          <span class="stat-value">5</span>
          <span class="stat-label">在学课程</span>
        </div>
      </div>
      <div class="stat-item">
        <el-icon :size="28" color="var(--color-success)"><CircleCheck /></el-icon>
        <div>
          <span class="stat-value">2</span>
          <span class="stat-label">已完成</span>
        </div>
      </div>
      <div class="stat-item">
        <el-icon :size="28" color="var(--color-warning)"><Clock /></el-icon>
        <div>
          <span class="stat-value">36h</span>
          <span class="stat-label">学习时长</span>
        </div>
      </div>
      <div class="stat-item">
        <el-icon :size="28" color="var(--color-info)"><Trophy /></el-icon>
        <div>
          <span class="stat-value">3</span>
          <span class="stat-label">获得证书</span>
        </div>
      </div>
    </div>

    <div class="learning-list">
      <div v-for="course in learningCourses" :key="course.id" class="learning-item card" @click="$router.push(`/course/${course.id}`)">
        <img :src="course.cover" :alt="course.title" class="course-cover" />
        <div class="course-info">
          <h3>{{ course.title }}</h3>
          <p class="instructor">{{ course.instructor }} · {{ course.category }}</p>
          <div class="progress-wrap">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
            </div>
            <span class="progress-text">{{ course.progress }}%</span>
          </div>
          <p class="last-learn">上次学习：2小时前</p>
        </div>
        <el-button type="primary" round>继续学习</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { recommendCourses } from '@/api/mock'

const learningCourses = ref(recommendCourses.filter(c => c.progress > 0))
</script>

<style scoped>
.page-title {
  font-size: var(--font-size-xxl);
  font-weight: 700;
  margin-bottom: var(--spacing-lg);
}

.learning-stats {
  display: flex;
  justify-content: space-around;
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);

  .stat-value {
    display: block;
    font-size: var(--font-size-xl);
    font-weight: 700;
  }

  .stat-label {
    display: block;
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

.learning-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  cursor: pointer;
}

.course-cover {
  width: 160px;
  height: 90px;
  object-fit: cover;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.course-info {
  flex: 1;
  min-width: 0;

  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin-bottom: 4px;
  }

  .instructor {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
    margin-bottom: 8px;
  }

  .last-learn {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
    margin-top: 4px;
  }
}

.progress-wrap {
  display: flex;
  align-items: center;
  gap: 8px;

  .progress-bar {
    flex: 1;
    max-width: 200px;
  }

  .progress-text {
    font-size: var(--font-size-sm);
    color: var(--color-primary);
    font-weight: 600;
  }
}

@media (max-width: 768px) {
  .learning-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .course-cover {
    width: 100%;
    height: auto;
    aspect-ratio: 16/9;
  }
}
</style>
