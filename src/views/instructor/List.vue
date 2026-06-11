<template>
  <div class="instructor-page">
    <div class="container">
      <div class="page-header">
        <h1>名师风采</h1>
        <p>国家级非遗传承人亲授，感受真正的剪纸艺术</p>
      </div>

      <div class="instructor-grid">
        <div
          v-for="inst in instructorList"
          :key="inst.id"
          class="instructor-card card"
          @click="$router.push(`/instructor/${inst.id}`)"
        >
          <div class="card-top">
            <div class="instructor-avatar-wrap">
              <el-avatar :size="80" :src="inst.avatar" />
              <div v-if="inst.isLive" class="live-badge">直播中</div>
            </div>
            <h3 class="instructor-name">{{ inst.name }}</h3>
            <p class="instructor-title">{{ inst.title }}</p>
            <p class="instructor-specialty">{{ inst.specialty }}</p>
          </div>
          <div class="card-stats">
            <div class="stat-item">
              <span class="stat-value">{{ (inst.students / 1000).toFixed(1) }}k</span>
              <span class="stat-label">学员</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ inst.courses }}</span>
              <span class="stat-label">课程</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ inst.experience }}年</span>
              <span class="stat-label">经验</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ inst.rating }}</span>
              <span class="stat-label">评分</span>
            </div>
          </div>
          <div class="card-honors">
            <el-tag v-for="honor in inst.honors.slice(0, 2)" :key="honor" size="small" type="warning">{{ honor }}</el-tag>
          </div>
          <el-button type="primary" round class="card-btn" @click.stop="$router.push(`/instructor/${inst.id}`)">
            查看主页
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { instructors } from '@/api/mock'

const instructorList = ref(instructors)
</script>

<style scoped>
.instructor-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.page-header {
  text-align: center;
  padding: var(--spacing-xl) 0;

  h1 {
    font-size: var(--font-size-hero);
    font-weight: 800;
    margin-bottom: var(--spacing-sm);
  }

  p {
    font-size: var(--font-size-lg);
    color: var(--color-text-muted);
  }
}

.instructor-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-xl);
}

.instructor-card {
  padding: var(--spacing-xl);
  text-align: center;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-top {
  margin-bottom: var(--spacing-lg);
}

.instructor-avatar-wrap {
  position: relative;
  display: inline-block;
  margin-bottom: var(--spacing-md);
}

.live-badge {
  position: absolute;
  bottom: 2px;
  right: -4px;
  background: var(--color-danger);
  color: #fff;
  font-size: 11px;
  padding: 1px 8px;
  border-radius: 8px;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.instructor-name {
  font-size: var(--font-size-xl);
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
}

.card-stats {
  display: flex;
  gap: var(--spacing-xl);
  width: 100%;
  justify-content: center;
  padding: var(--spacing-lg) 0;
  border-top: 1px solid var(--color-border-light);
  border-bottom: 1px solid var(--color-border-light);
  margin-bottom: var(--spacing-md);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;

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

.card-honors {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: var(--spacing-md);
}

.card-btn {
  width: 100%;
}

@media (max-width: 768px) {
  .instructor-grid {
    grid-template-columns: 1fr;
  }
}
</style>
