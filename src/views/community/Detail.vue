<template>
  <div class="topic-detail-page">
    <div class="container">
      <div class="detail-body">
        <div class="detail-main">
          <!-- 话题 -->
          <div class="topic-card card">
            <div class="topic-header">
              <el-avatar :size="44" :src="topic.authorAvatar" />
              <div class="topic-meta">
                <span class="topic-author">{{ topic.author }}</span>
                <span class="topic-time">{{ topic.createdAt }} · {{ topic.category }}</span>
              </div>
              <div class="topic-badges">
                <el-tag v-if="topic.isTop" type="danger" size="small">置顶</el-tag>
                <el-tag v-if="topic.isHot" type="warning" size="small">热门</el-tag>
              </div>
            </div>
            <h1 class="topic-title">{{ topic.title }}</h1>
            <div class="topic-content">
              <p>{{ topic.content }}</p>
            </div>
            <div class="topic-images" v-if="topic.images?.length">
              <img v-for="(img, i) in topic.images" :key="i" :src="img" alt="" />
            </div>
            <div class="topic-actions-bar">
              <el-button round @click="liked = !liked">
                <el-icon :color="liked ? 'var(--color-danger)' : ''"><Pointer /></el-icon>
                {{ topic.likes + (liked ? 1 : 0) }} 赞
              </el-button>
              <el-button round><el-icon><Star /></el-icon> 收藏</el-button>
              <el-button round><el-icon><Share /></el-icon> 分享</el-button>
            </div>
          </div>

          <!-- 回复 -->
          <div class="reply-section">
            <h3>回复 ({{ totalReplies }})</h3>
            <div class="reply-input card">
              <el-input v-model="replyText" placeholder="写下你的回复..." type="textarea" :rows="3" />
              <div class="reply-submit">
                <el-button type="primary" size="small" :disabled="!replyText" @click="submitReply">回复</el-button>
              </div>
            </div>
            <div class="reply-list">
              <div v-for="reply in replies" :key="reply.id" class="reply-item">
                <el-avatar :size="32" :src="reply.authorAvatar" />
                <div class="reply-body">
                  <div class="reply-header">
                    <span class="reply-author">{{ reply.author }}</span>
                    <span class="reply-time">{{ reply.createdAt }}</span>
                  </div>
                  <p class="reply-text">{{ reply.content }}</p>
                  <div class="reply-actions">
                    <span><el-icon><Pointer /></el-icon> {{ reply.likes }}</span>
                    <span>回复</span>
                  </div>
                </div>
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
import { useRoute } from 'vue-router'
import { communityTopics } from '@/api/mock'
import { ElMessage } from 'element-plus'

const route = useRoute()
const topicId = route.params.id
const topic = ref({ ...communityTopics.find(t => t.id === Number(topicId)) || communityTopics[0] })

const liked = ref(false)
const replyText = ref('')
const replies = ref(topic.value.replyList?.length ? topic.value.replyList : [
  { id: 1, author: '老剪刀手', authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', content: '写得很好，学习到了！', likes: 8, createdAt: '2025-12-20' },
  { id: 2, author: '剪纸小萌新', authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face', content: '同感，我也遇到了类似的问题。', likes: 3, createdAt: '2025-12-21' }
])

const totalReplies = computed(() => replies.value.length)

function submitReply() {
  if (!replyText.value.trim()) return
  replies.value.push({
    id: Date.now(),
    author: '我',
    authorAvatar: '',
    content: replyText.value,
    likes: 0,
    createdAt: new Date().toISOString().split('T')[0]
  })
  replyText.value = ''
  ElMessage.success('回复成功')
}
</script>

<style scoped>
.topic-detail-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.detail-body {
  max-width: 800px;
  margin: 0 auto;
}

.topic-card {
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
}

.topic-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.topic-meta {
  flex: 1;

  .topic-author {
    display: block;
    font-weight: 600;
    font-size: var(--font-size-md);
  }

  .topic-time {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

.topic-title {
  font-size: var(--font-size-xxl);
  font-weight: 700;
  margin-bottom: var(--spacing-md);
  line-height: 1.4;
}

.topic-content {
  p {
    line-height: 1.8;
    color: var(--color-text-secondary);
    font-size: var(--font-size-md);
  }
}

.topic-images {
  display: flex;
  gap: var(--spacing-sm);
  margin: var(--spacing-lg) 0;

  img {
    max-width: 300px;
    border-radius: var(--radius-md);
  }
}

.topic-actions-bar {
  display: flex;
  gap: var(--spacing-sm);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border-light);
}

.reply-section {
  h3 {
    font-size: var(--font-size-lg);
    font-weight: 600;
    margin-bottom: var(--spacing-md);
  }
}

.reply-input {
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.reply-submit {
  text-align: right;
  margin-top: var(--spacing-sm);
}

.reply-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border-light);
}

.reply-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;

  .reply-author {
    font-weight: 600;
    font-size: var(--font-size-sm);
  }

  .reply-time {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
  }
}

.reply-text {
  line-height: 1.6;
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.reply-actions {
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
</style>
