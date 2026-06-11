<template>
  <div class="gallery-list-page">
    <div class="container">
      <div class="page-header">
        <h1>作品展示</h1>
        <p>匠心独运，指尖生花，发现剪纸艺术之美</p>
      </div>

      <!-- 筛选 -->
      <div class="gallery-toolbar">
        <div class="filter-tabs">
          <span
            v-for="cat in galleryCategories"
            :key="cat"
            class="filter-tab"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >{{ cat }}</span>
        </div>
        <el-button type="primary" round @click="$router.push('/gallery/upload')">
          <el-icon><Upload /></el-icon> 上传作品
        </el-button>
      </div>

      <!-- 作品瀑布流 -->
      <div class="gallery-grid">
        <div
          v-for="work in filteredWorks"
          :key="work.id"
          class="gallery-card card"
          @click="$router.push(`/gallery/${work.id}`)"
        >
          <div class="gallery-image">
            <img :src="work.image" :alt="work.title" />
            <div class="image-overlay">
              <el-icon :size="24" color="#fff"><View /></el-icon>
            </div>
          </div>
          <div class="gallery-info">
            <h3>{{ work.title }}</h3>
            <div class="gallery-meta">
              <div class="gallery-author">
                <el-avatar :size="22" :src="work.authorAvatar" />
                <span>{{ work.author }}</span>
              </div>
              <div class="gallery-actions">
                <span @click.stop="toggleLike(work)">
                  <el-icon :color="work.isLiked ? 'var(--color-danger)' : ''"><Pointer /></el-icon>
                  {{ work.likes }}
                </span>
                <span>
                  <el-icon><ChatDotRound /></el-icon>
                  {{ work.comments }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { galleryWorks } from '@/api/mock'

const galleryCategories = ['全部', '传统窗花', '染色剪纸', '现代剪纸', '创意剪纸']
const activeCategory = ref('全部')
const works = ref(galleryWorks)

const filteredWorks = computed(() => {
  if (activeCategory.value === '全部') return works.value
  return works.value.filter(w => w.category === activeCategory.value)
})

function toggleLike(work) {
  work.isLiked = !work.isLiked
  work.likes += work.isLiked ? 1 : -1
}
</script>

<style scoped>
.gallery-list-page {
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

.gallery-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
}

.filter-tabs {
  display: flex;
  gap: var(--spacing-sm);
}

.filter-tab {
  padding: 6px 20px;
  border-radius: 20px;
  font-size: var(--font-size-md);
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-text-secondary);

  &:hover {
    color: var(--color-primary);
  }

  &.active {
    background: var(--color-primary);
    color: #fff;
  }
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-lg);
}

.gallery-card {
  cursor: pointer;
}

.gallery-image {
  aspect-ratio: 1;
  overflow: hidden;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
}

.gallery-card:hover .gallery-image img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.gallery-card:hover .image-overlay {
  opacity: 1;
}

.gallery-info {
  padding: var(--spacing-md);

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: var(--spacing-sm);
  }
}

.gallery-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.gallery-author {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.gallery-actions {
  display: flex;
  gap: 12px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 2px;
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
      color: var(--color-primary);
    }
  }
}

@media (max-width: 1024px) {
  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
