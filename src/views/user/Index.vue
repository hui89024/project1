<template>
  <div class="user-page">
    <div class="container">
      <div class="user-layout">
        <!-- 侧边导航 -->
        <div class="user-sidebar card">
          <div class="user-profile">
            <el-avatar :size="64" :src="userStore.avatar || undefined">
              {{ userStore.username?.charAt(0) || '用' }}
            </el-avatar>
            <h3>{{ userStore.username }}</h3>
            <p>剪纸爱好者</p>
          </div>
          <el-menu :default-active="currentRoute" router>
            <el-menu-item index="/user">
              <el-icon><User /></el-icon>
              <span>个人资料</span>
            </el-menu-item>
            <el-menu-item index="/user/learning">
              <el-icon><Reading /></el-icon>
              <span>学习记录</span>
            </el-menu-item>
            <el-menu-item index="/user/works">
              <el-icon><Picture /></el-icon>
              <span>我的作品</span>
            </el-menu-item>
            <el-menu-item index="/user/favorites">
              <el-icon><Star /></el-icon>
              <span>我的收藏</span>
            </el-menu-item>
          </el-menu>
        </div>

        <!-- 内容区 -->
        <div class="user-content">
          <router-view v-slot="{ Component }">
            <transition name="page" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const userStore = useUserStore()
const currentRoute = computed(() => route.path)
</script>

<style scoped>
.user-page {
  padding: var(--spacing-xl) 0 var(--spacing-xxl);
}

.user-layout {
  display: flex;
  gap: var(--spacing-xl);
}

.user-sidebar {
  width: 240px;
  flex-shrink: 0;
  padding: var(--spacing-lg);
  align-self: flex-start;
  position: sticky;
  top: calc(var(--header-height) + 24px);
}

.user-profile {
  text-align: center;
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border-light);
  margin-bottom: var(--spacing-md);

  h3 {
    margin-top: var(--spacing-md);
    font-size: var(--font-size-lg);
  }

  p {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
  }
}

:deep(.el-menu) {
  border-right: none;
}

.user-content {
  flex: 1;
  min-width: 0;
}

@media (max-width: 768px) {
  .user-layout {
    flex-direction: column;
  }

  .user-sidebar {
    width: 100%;
    position: static;
  }
}
</style>
