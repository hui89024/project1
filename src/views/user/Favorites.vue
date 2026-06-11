<template>
  <div class="favorites-page">
    <h2 class="page-title">我的收藏</h2>

    <el-tabs v-model="activeTab">
      <el-tab-pane label="收藏课程" name="courses">
        <div class="fav-list">
          <div v-for="course in favCourses" :key="course.id" class="fav-item card" @click="$router.push(`/course/${course.id}`)">
            <img :src="course.cover" :alt="course.title" />
            <div class="fav-info">
              <h3>{{ course.title }}</h3>
              <p>{{ course.instructor }} · {{ course.levelLabel }}</p>
            </div>
            <el-button text type="danger" @click.stop><el-icon><Delete /></el-icon> 取消收藏</el-button>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="收藏作品" name="works">
        <div class="fav-grid">
          <div v-for="work in favWorks" :key="work.id" class="fav-work card" @click="$router.push(`/gallery/${work.id}`)">
            <img :src="work.image" :alt="work.title" />
            <div class="fav-work-info">
              <h3>{{ work.title }}</h3>
              <span>{{ work.author }}</span>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { recommendCourses, galleryWorks } from '@/api/mock'

const activeTab = ref('courses')
const favCourses = ref(recommendCourses.slice(0, 3))
const favWorks = ref(galleryWorks.filter(w => w.isLiked))
</script>

<style scoped>
.page-title {
  font-size: var(--font-size-xxl);
  font-weight: 700;
  margin-bottom: var(--spacing-lg);
}

.fav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  cursor: pointer;
  margin-bottom: var(--spacing-sm);

  img {
    width: 120px;
    height: 68px;
    object-fit: cover;
    border-radius: var(--radius-sm);
    flex-shrink: 0;
  }
}

.fav-info {
  flex: 1;
  min-width: 0;

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 4px;
  }

  p {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

.fav-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
}

.fav-work {
  cursor: pointer;

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }
}

.fav-work-info {
  padding: var(--spacing-md);

  h3 {
    font-size: var(--font-size-md);
    font-weight: 600;
    margin-bottom: 4px;
  }

  span {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}
</style>
