<template>
  <div class="community-page">
    <div class="container">
      <div class="page-header">
        <h1>社区交流</h1>
        <p>与万千剪纸爱好者交流技艺、分享心得</p>
      </div>

      <!-- 话题分类 -->
      <div class="category-bar">
        <span
          v-for="cat in topicCategories"
          :key="cat"
          class="category-tag"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</span>
        <div class="spacer"></div>
        <el-button type="primary" round @click="showPostDialog = true">
          <el-icon><Edit /></el-icon> 发起话题
        </el-button>
      </div>

      <!-- 话题列表 -->
      <div class="topic-list">
        <div
          v-for="topic in filteredTopics"
          :key="topic.id"
          class="topic-item card"
          @click="$router.push(`/community/${topic.id}`)"
        >
          <div class="topic-badges" v-if="topic.isTop || topic.isHot">
            <span v-if="topic.isTop" class="badge badge-top">置顶</span>
            <span v-if="topic.isHot" class="badge badge-hot">热门</span>
          </div>
          <div class="topic-content">
            <div class="topic-header">
              <el-avatar :size="36" :src="topic.authorAvatar" />
              <div class="topic-meta">
                <span class="topic-author">{{ topic.author }}</span>
                <span class="topic-category">{{ topic.category }}</span>
                <span class="topic-time">{{ topic.createdAt }}</span>
              </div>
            </div>
            <h3 class="topic-title">{{ topic.title }}</h3>
            <p class="topic-excerpt">{{ topic.content }}</p>
            <div v-if="topic.images?.length" class="topic-images">
              <img v-for="(img, i) in topic.images" :key="i" :src="img" alt="" />
            </div>
            <div class="topic-footer">
              <span><el-icon><Pointer /></el-icon> {{ topic.likes }}</span>
              <span><el-icon><ChatDotRound /></el-icon> {{ topic.replies }}</span>
              <span><el-icon><View /></el-icon> {{ topic.views }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 发帖对话框 -->
      <el-dialog v-model="showPostDialog" title="发起新话题" width="600px">
        <el-form :model="postForm" label-width="80px">
          <el-form-item label="标题">
            <el-input v-model="postForm.title" placeholder="请输入话题标题" maxlength="50" show-word-limit />
          </el-form-item>
          <el-form-item label="分类">
            <el-select v-model="postForm.category" placeholder="选择分类">
              <el-option v-for="cat in topicCategories.slice(1)" :key="cat" :label="cat" :value="cat" />
            </el-select>
          </el-form-item>
          <el-form-item label="内容">
            <el-input v-model="postForm.content" type="textarea" :rows="6" placeholder="写下你想分享的内容..." maxlength="1000" show-word-limit />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showPostDialog = false">取消</el-button>
          <el-button type="primary" @click="handlePost">发布</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { communityTopics } from '@/api/mock'
import { ElMessage } from 'element-plus'

const topicCategories = ['全部', '新手问答', '技法交流', '作品分享', '创意灵感', '文化研究']
const activeCategory = ref('全部')
const topics = ref(communityTopics)
const showPostDialog = ref(false)
const postForm = ref({ title: '', category: '', content: '' })

const filteredTopics = computed(() => {
  if (activeCategory.value === '全部') return topics.value
  return topics.value.filter(t => t.category === activeCategory.value)
})

function handlePost() {
  if (!postForm.value.title || !postForm.value.content) {
    ElMessage.warning('请填写标题和内容')
    return
  }
  topics.value.unshift({
    id: Date.now(),
    title: postForm.value.title,
    author: '我',
    authorAvatar: '',
    category: postForm.value.category || '新手问答',
    content: postForm.value.content,
    images: [],
    likes: 0,
    replies: 0,
    views: 0,
    isTop: false,
    isHot: false,
    createdAt: new Date().toISOString().split('T')[0],
    replyList: []
  })
  showPostDialog.value = false
  postForm.value = { title: '', category: '', content: '' }
  ElMessage.success('发布成功！')
}
</script>

<style scoped>
.community-page {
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

.category-bar {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
}

.spacer {
  flex: 1;
}

.category-tag {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: var(--font-size-sm);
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

.topic-item {
  padding: var(--spacing-lg);
  cursor: pointer;
  position: relative;
  margin-bottom: var(--spacing-md);
}

.topic-badges {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  display: flex;
  gap: 6px;
}

.badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.badge-top {
  background: var(--color-primary);
  color: #fff;
}

.badge-hot {
  background: var(--color-warning);
  color: #fff;
}

.topic-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.topic-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-sm);

  .topic-author {
    font-weight: 600;
    color: var(--color-text);
  }

  .topic-category {
    color: var(--color-primary);
    background: var(--color-primary-bg);
    padding: 1px 8px;
    border-radius: 4px;
    font-size: var(--font-size-xs);
  }

  .topic-time {
    color: var(--color-text-muted);
  }
}

.topic-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  margin-bottom: 8px;
}

.topic-excerpt {
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: var(--spacing-sm);
}

.topic-images {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);

  img {
    width: 120px;
    height: 90px;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }
}

.topic-footer {
  display: flex;
  gap: var(--spacing-lg);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);

  span {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;

    &:hover {
      color: var(--color-primary);
    }
  }
}
</style>
