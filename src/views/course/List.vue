<template>
  <div class="course-list-page">
    <div class="container">
      <!-- 页面头部 -->
      <div class="page-header">
        <h1>课程中心</h1>
        <p>系统学习剪纸技艺，从零基础到大师级</p>
      </div>

      <!-- 筛选区 -->
      <div class="filter-bar card">
        <div class="filter-row">
          <span class="filter-label">课程分类：</span>
          <div class="filter-options">
            <span
              class="filter-tag"
              :class="{ active: filters.category === '' }"
              @click="filters.category = ''"
            >全部</span>
            <span
              v-for="cat in categories"
              :key="cat.id"
              class="filter-tag"
              :class="{ active: filters.category === cat.name }"
              @click="filters.category = cat.name"
            >{{ cat.name }}</span>
          </div>
        </div>
        <div class="filter-row">
          <span class="filter-label">课程难度：</span>
          <div class="filter-options">
            <span
              class="filter-tag"
              :class="{ active: filters.level === '' }"
              @click="filters.level = ''"
            >全部</span>
            <span
              v-for="lv in levels"
              :key="lv.value"
              class="filter-tag"
              :class="{ active: filters.level === lv.value }"
              @click="filters.level = lv.value"
            >{{ lv.label }}</span>
          </div>
        </div>
        <div class="filter-row">
          <span class="filter-label">排序：</span>
          <div class="filter-options">
            <span
              v-for="sort in sortOptions"
              :key="sort.value"
              class="filter-tag"
              :class="{ active: filters.sort === sort.value }"
              @click="filters.sort = sort.value"
            >{{ sort.label }}</span>
          </div>
        </div>
      </div>

      <!-- 课程列表 -->
      <div v-if="filteredCourses.length" class="grid-3 course-grid">
        <div
          v-for="course in filteredCourses"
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
            <p class="course-desc">{{ course.description }}</p>
            <div class="course-meta">
              <span class="instructor">
                <el-avatar :size="20" :src="course.instructorAvatar" />
                {{ course.instructor }}
              </span>
              <span class="level-tag">{{ course.levelLabel }}</span>
            </div>
            <div class="course-bottom">
              <div class="course-stats">
                <span><el-icon><User /></el-icon> {{ course.students }}</span>
                <span><el-icon><Star /></el-icon> {{ course.rating }}</span>
                <span><el-icon><Clock /></el-icon> {{ course.duration }}</span>
              </div>
              <div class="course-price">
                <span v-if="course.price === 0" class="price-free">免费</span>
                <span v-else class="price">¥{{ course.price }}</span>
              </div>
            </div>
            <div v-if="course.progress > 0" class="course-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
              </div>
              <span class="progress-text">已学{{ course.progress }}%</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <el-icon class="empty-icon" :size="64"><Search /></el-icon>
        <p class="empty-text">未找到符合条件的课程</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getCourseList, getCategories } from '@/api'
import { courseCategories, courseLevels, recommendCourses } from '@/api/mock'

const categories = ref(courseCategories)
const levels = ref(courseLevels)
const courses = ref(recommendCourses)

const filters = ref({
  category: '',
  level: '',
  sort: 'latest'
})

const sortOptions = [
  { value: 'latest', label: '最新' },
  { value: 'popular', label: '最热' },
  { value: 'rating', label: '评分最高' },
  { value: 'price-low', label: '价格最低' }
]

const filteredCourses = computed(() => {
  let list = [...courses.value]
  if (filters.value.category) {
    list = list.filter(c => (c.category_name || c.category) === filters.value.category)
  }
  if (filters.value.level) {
    list = list.filter(c => c.level === filters.value.level)
  }
  if (filters.value.sort === 'popular') {
    list.sort((a, b) => (b.students_count || b.students) - (a.students_count || a.students))
  } else if (filters.value.sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating)
  } else if (filters.value.sort === 'price-low') {
    list.sort((a, b) => (a.price || 0) - (b.price || 0))
  }
  return list
})

onMounted(async () => {
  try {
    const [catRes, courseRes] = await Promise.all([getCategories(), getCourseList()])
    if (catRes?.length) categories.value = catRes
    if (courseRes?.list?.length) courses.value = courseRes.list
  } catch (e) {
    console.log('使用本地 Mock 数据')
  }
})
</script>

<style scoped>
.course-list-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.page-header {
  text-align: center;
  padding: var(--spacing-xl) 0;

  h1 {
    font-size: var(--font-size-hero);
    font-weight: 800;
    color: var(--color-text);
    margin-bottom: var(--spacing-sm);
  }

  p {
    font-size: var(--font-size-lg);
    color: var(--color-text-muted);
  }
}

.filter-bar {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.filter-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: var(--spacing-md);

  &:last-child {
    margin-bottom: 0;
  }
}

.filter-label {
  flex-shrink: 0;
  width: 80px;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  padding-top: 4px;
  font-weight: 500;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tag {
  padding: 4px 14px;
  border-radius: 20px;
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-text-secondary);
  background: var(--color-bg);

  &:hover {
    color: var(--color-primary);
  }

  &.active {
    background: var(--color-primary);
    color: #fff;
  }
}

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

.course-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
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

  .level-tag {
    background: var(--color-primary-bg);
    color: var(--color-primary);
    padding: 2px 8px;
    border-radius: 4px;
    font-size: var(--font-size-xs);
  }
}

.course-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-stats {
  display: flex;
  gap: 12px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 2px;
  }
}

.course-price {
  font-weight: 600;

  .price-free {
    color: var(--color-success);
  }

  .price {
    color: var(--color-primary);
    font-size: var(--font-size-lg);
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
</style>
