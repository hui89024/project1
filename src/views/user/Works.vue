<template>
  <div class="my-works-page">
    <div class="page-header-row">
      <h2 class="page-title">我的作品</h2>
      <el-button type="primary" round @click="$router.push('/gallery/upload')">
        <el-icon><Plus /></el-icon> 上传作品
      </el-button>
    </div>

    <div v-if="myWorks.length" class="works-grid">
      <div v-for="work in myWorks" :key="work.id" class="work-item card" @click="$router.push(`/gallery/${work.id}`)">
        <img :src="work.image" :alt="work.title" />
        <div class="work-info">
          <h3>{{ work.title }}</h3>
          <div class="work-stats">
            <span><el-icon><Pointer /></el-icon> {{ work.likes }}</span>
            <span><el-icon><View /></el-icon> {{ work.views }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state card">
      <el-icon class="empty-icon" :size="64"><Picture /></el-icon>
      <p class="empty-text">还没有作品，快去上传吧！</p>
      <el-button type="primary" round @click="$router.push('/gallery/upload')">上传作品</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { galleryWorks } from '@/api/mock'

const myWorks = ref(galleryWorks.slice(0, 3))
</script>

<style scoped>
.page-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.page-title {
  font-size: var(--font-size-xxl);
  font-weight: 700;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
}

.work-item {
  cursor: pointer;

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }
}

.work-info {
  padding: var(--spacing-md);

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 8px;
  }
}

.work-stats {
  display: flex;
  gap: 16px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
}

.empty-icon {
  color: var(--color-border);
  margin-bottom: 16px;
}

.empty-text {
  color: var(--color-text-muted);
  margin-bottom: 16px;
}
</style>
