<template>
  <div class="gallery-detail-page">
    <div class="container">
      <div class="detail-body">
        <!-- 作品展示 -->
        <div class="detail-main">
          <div class="work-image">
            <img :src="work.image" :alt="work.title" />
          </div>
          <div class="work-info-bar">
            <h1>{{ work.title }}</h1>
            <div class="work-actions">
              <el-button :type="work.isLiked ? 'danger' : 'default'" round @click="toggleLike">
                <el-icon><Pointer /></el-icon> {{ work.likes }}
              </el-button>
              <el-button round><el-icon><Share /></el-icon> 分享</el-button>
              <el-button round><el-icon><Star /></el-icon> 收藏</el-button>
            </div>
          </div>
          <div class="work-author-bar">
            <div class="author-info">
              <el-avatar :size="40" :src="work.authorAvatar" />
              <div>
                <span class="author-name">{{ work.author }}</span>
                <span class="work-date">{{ work.createdAt }}</span>
              </div>
            </div>
            <div class="work-stats">
              <span><el-icon><View /></el-icon> {{ work.views }} 浏览</span>
              <span><el-icon><ChatDotRound /></el-icon> {{ work.comments }} 评论</span>
            </div>
          </div>

          <!-- 作品描述 -->
          <div class="work-desc-section card">
            <h3>作品描述</h3>
            <p>{{ work.description }}</p>
            <div class="work-tags">
              <el-tag>{{ work.category }}</el-tag>
            </div>
          </div>

          <!-- 评论区 -->
          <div class="comment-section card">
            <h3>评论 ({{ work.comments }})</h3>
            <div class="comment-input">
              <el-avatar :size="36">我</el-avatar>
              <el-input
                v-model="commentText"
                placeholder="写下你的评论..."
                type="textarea"
                :rows="2"
              />
            </div>
            <div class="comment-submit">
              <el-button type="primary" size="small" :disabled="!commentText">发表评论</el-button>
            </div>
            <div class="comment-list">
              <div v-for="comment in comments" :key="comment.id" class="comment-item">
                <el-avatar :size="32" :src="comment.avatar" />
                <div class="comment-body">
                  <div class="comment-header">
                    <span class="comment-name">{{ comment.name }}</span>
                    <span class="comment-date">{{ comment.date }}</span>
                  </div>
                  <p class="comment-text">{{ comment.content }}</p>
                  <div class="comment-actions">
                    <span><el-icon><Pointer /></el-icon> {{ comment.likes }}</span>
                    <span>回复</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 侧边栏 -->
        <div class="detail-sidebar">
          <div class="sidebar-card card">
            <h3>作者其他作品</h3>
            <div v-for="w in relatedWorks" :key="w.id" class="related-item" @click="$router.push(`/gallery/${w.id}`)">
              <img :src="w.image" :alt="w.title" />
              <div class="related-info">
                <span class="related-title">{{ w.title }}</span>
                <span class="related-likes"><el-icon><Pointer /></el-icon> {{ w.likes }}</span>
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
import { galleryWorks } from '@/api/mock'

const route = useRoute()
const workId = route.params.id
const work = ref({ ...galleryWorks.find(w => w.id === Number(workId)) || galleryWorks[0] })

const commentText = ref('')

const comments = ref([
  { id: 1, name: '剪纸爱好者', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face', content: '太美了！构图和刀法都非常精湛。', likes: 12, date: '2025-12-18' },
  { id: 2, name: '小纸匠', avatar: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=100&h=100&fit=crop&crop=face', content: '请问这个是几折法剪的？想学习这种技法。', likes: 5, date: '2025-12-16' },
  { id: 3, name: '文化传承者', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face', content: '传统纹样保存得很好，应该多推广这样的作品。', likes: 8, date: '2025-12-14' }
])

const relatedWorks = ref(galleryWorks.filter(w => w.author === work.value.author && w.id !== work.value.id).slice(0, 3))

function toggleLike() {
  work.value.isLiked = !work.value.isLiked
  work.value.likes += work.value.isLiked ? 1 : -1
}
</script>

<style scoped>
.gallery-detail-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.detail-body {
  display: flex;
  gap: var(--spacing-xl);
}

.detail-main {
  flex: 1;
  min-width: 0;
}

.detail-sidebar {
  width: 300px;
  flex-shrink: 0;
}

.work-image {
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--spacing-lg);

  img {
    width: 100%;
    display: block;
  }
}

.work-info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);

  h1 {
    font-size: var(--font-size-xxl);
    font-weight: 700;
  }
}

.work-author-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border-light);
  margin-bottom: var(--spacing-lg);
}

.author-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);

  .author-name {
    display: block;
    font-weight: 600;
  }

  .work-date {
    display: block;
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

.work-stats {
  display: flex;
  gap: var(--spacing-lg);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.work-desc-section,
.comment-section {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);

  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin-bottom: var(--spacing-md);
  }
}

.work-desc-section p {
  line-height: 1.8;
  color: var(--color-text-secondary);
}

.work-tags {
  margin-top: var(--spacing-md);
}

.comment-input {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-sm);

  :deep(.el-textarea) {
    flex: 1;
  }
}

.comment-submit {
  text-align: right;
  margin-bottom: var(--spacing-lg);
}

.comment-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md) 0;
  border-top: 1px solid var(--color-border-light);
}

.comment-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;

  .comment-name {
    font-weight: 600;
    font-size: var(--font-size-sm);
  }

  .comment-date {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
  }
}

.comment-text {
  font-size: var(--font-size-md);
  line-height: 1.6;
  margin-bottom: 4px;
}

.comment-actions {
  display: flex;
  gap: var(--spacing-lg);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);

  span {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 2px;

    &:hover {
      color: var(--color-primary);
    }
  }
}

.sidebar-card {
  padding: var(--spacing-lg);

  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin-bottom: var(--spacing-md);
  }
}

.related-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-sm) 0;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }

  img {
    width: 60px;
    height: 60px;
    border-radius: var(--radius-sm);
    object-fit: cover;
  }
}

.related-info {
  display: flex;
  flex-direction: column;
  justify-content: center;

  .related-title {
    font-size: var(--font-size-sm);
    font-weight: 500;
    margin-bottom: 4px;
  }

  .related-likes {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
    display: flex;
    align-items: center;
    gap: 2px;
  }
}

@media (max-width: 768px) {
  .detail-body {
    flex-direction: column;
  }

  .detail-sidebar {
    width: 100%;
  }
}
</style>
