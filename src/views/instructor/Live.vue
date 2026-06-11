<template>
  <div class="live-page">
    <div class="container">
      <div class="page-header">
        <h1>直播课堂</h1>
        <p>与名师面对面，实时互动学习剪纸技艺</p>
      </div>

      <!-- 直播中 -->
      <div v-if="livingList.length" class="section">
        <h2 class="section-title">正在直播</h2>
        <div class="grid-3">
          <div v-for="live in livingList" :key="live.id" class="live-card card live-active">
            <div class="live-cover">
              <img :src="live.cover" :alt="live.title" />
              <div class="live-status-badge">
                <span class="live-dot-anim"></span>
                直播中
              </div>
              <div class="live-viewers">
                <el-icon><View /></el-icon> {{ live.viewers }}人观看
              </div>
            </div>
            <div class="live-info">
              <h3>{{ live.title }}</h3>
              <div class="live-instructor">
                <el-avatar :size="24" :src="live.instructorAvatar" />
                <span>{{ live.instructor }}</span>
              </div>
              <el-button type="primary" round class="enter-btn">进入直播间</el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 即将开播 -->
      <div class="section">
        <h2 class="section-title">即将开播</h2>
        <div class="grid-3">
          <div v-for="live in upcomingList" :key="live.id" class="live-card card">
            <div class="live-cover">
              <img :src="live.cover" :alt="live.title" />
              <div class="upcoming-badge">预告</div>
            </div>
            <div class="live-info">
              <h3>{{ live.title }}</h3>
              <div class="live-instructor">
                <el-avatar :size="24" :src="live.instructorAvatar" />
                <span>{{ live.instructor }}</span>
              </div>
              <p class="live-time">
                <el-icon><Clock /></el-icon>
                {{ live.startTime }}
              </p>
              <el-button round class="remind-btn" @click="setReminder(live)">
                <el-icon><Bell /></el-icon> 预约提醒
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { liveList } from '@/api/mock'
import { ElMessage } from 'element-plus'

const livingList = computed(() => liveList.filter(l => l.status === 'living'))
const upcomingList = computed(() => liveList.filter(l => l.status === 'upcoming'))

function setReminder(live) {
  ElMessage.success(`已预约「${live.title}」开播提醒`)
}
</script>

<style scoped>
.live-page {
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

.section {
  margin-bottom: var(--spacing-xxl);
}

.live-card {
  overflow: hidden;
  cursor: pointer;
}

.live-cover {
  aspect-ratio: 16/9;
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.live-status-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--color-danger);
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: var(--font-size-sm);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.live-dot-anim {
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.live-viewers {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: var(--font-size-xs);
  display: flex;
  align-items: center;
  gap: 4px;
}

.upcoming-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--color-info);
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.live-info {
  padding: var(--spacing-md);

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 8px;
  }
}

.live-instructor {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.live-time {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-sm);
  display: flex;
  align-items: center;
  gap: 4px;
}

.enter-btn,
.remind-btn {
  width: 100%;
}
</style>
