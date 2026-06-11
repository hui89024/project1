<template>
  <header class="app-header" :class="{ scrolled: scrollTop > 20 }">
    <div class="header-inner container">
      <router-link to="/" class="logo">
        <img src="@/assets/logo.jpg" alt="剪纸学堂" class="logo-img" />
        <span class="logo-text">剪纸学堂</span>
      </router-link>

      <nav class="nav-menu">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="header-actions">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索课程、作品..."
          class="search-input"
          :prefix-icon="Search"
          size="default"
          @keyup.enter="handleSearch"
        />
        <template v-if="userStore.isLoggedIn">
          <el-dropdown trigger="click">
            <div class="user-info">
              <el-avatar :size="32" :src="userStore.avatar || undefined">
                {{ userStore.username?.charAt(0) }}
              </el-avatar>
              <span class="username">{{ userStore.username }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/user')">
                  <el-icon><User /></el-icon>个人中心
                </el-dropdown-item>
                <el-dropdown-item @click="$router.push('/user/learning')">
                  <el-icon><Reading /></el-icon>学习记录
                </el-dropdown-item>
                <el-dropdown-item @click="$router.push('/user/works')">
                  <el-icon><Picture /></el-icon>我的作品
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <el-button type="primary" size="default" @click="showLogin = true">登录</el-button>
          <el-button size="default" @click="showRegister = true">注册</el-button>
        </template>
      </div>
    </div>

    <!-- 登录对话框 -->
    <el-dialog v-model="showLogin" title="登录" width="420px" :close-on-click-modal="false">
      <el-form :model="loginForm" label-width="0">
        <el-form-item>
          <el-input v-model="loginForm.username" placeholder="用户名/手机号" :prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="loginForm.password" type="password" placeholder="密码" :prefix-icon="Lock" size="large" show-password />
        </el-form-item>
        <el-form-item>
          <div class="form-actions">
            <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
            <a href="#" class="forgot-link">忘记密码？</a>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" style="width:100%" @click="handleLogin">登 录</el-button>
        </el-form-item>
        <div class="dialog-footer-text">
          还没有账号？<a href="#" @click.prevent="showLogin = false; showRegister = true">立即注册</a>
        </div>
      </el-form>
    </el-dialog>

    <!-- 注册对话框 -->
    <el-dialog v-model="showRegister" title="注册" width="420px" :close-on-click-modal="false">
      <el-form :model="registerForm" label-width="0">
        <el-form-item>
          <el-input v-model="registerForm.username" placeholder="用户名" :prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="registerForm.phone" placeholder="手机号" :prefix-icon="Phone" size="large" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="registerForm.password" type="password" placeholder="密码" :prefix-icon="Lock" size="large" show-password />
        </el-form-item>
        <el-form-item>
          <el-input v-model="registerForm.confirmPassword" type="password" placeholder="确认密码" :prefix-icon="Lock" size="large" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" style="width:100%" @click="handleRegister">注 册</el-button>
        </el-form-item>
        <div class="dialog-footer-text">
          已有账号？<a href="#" @click.prevent="showRegister = false; showLogin = true">立即登录</a>
        </div>
      </el-form>
    </el-dialog>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useScrollTop } from '@/composables'
import { ElMessage } from 'element-plus'
import { Search, User, Lock, Phone } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const { scrollTop } = useScrollTop()

const navItems = [
  { path: '/', label: '首页', icon: 'HomeFilled' },
  { path: '/course', label: '课程中心', icon: 'Reading' },
  { path: '/gallery', label: '作品展示', icon: 'Picture' },
  { path: '/community', label: '社区', icon: 'ChatDotRound' },
  { path: '/instructor', label: '名师风采', icon: 'UserFilled' },
  { path: '/live', label: '直播课堂', icon: 'VideoCamera' }
]

const searchKeyword = ref('')
const showLogin = ref(false)
const showRegister = ref(false)

const loginForm = ref({ username: '', password: '', remember: false })
const registerForm = ref({ username: '', phone: '', password: '', confirmPassword: '' })

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ path: '/course', query: { keyword: searchKeyword.value } })
  }
}

function handleLogin() {
  if (!loginForm.value.username || !loginForm.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  userStore.login({
    token: 'mock-token-123',
    user: {
      id: 1,
      username: loginForm.value.username,
      nickname: loginForm.value.username,
      avatar: '',
      phone: '138****8888'
    }
  })
  showLogin.value = false
  ElMessage.success('登录成功')
}

function handleRegister() {
  if (!registerForm.value.username || !registerForm.value.password) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    ElMessage.warning('两次密码不一致')
    return
  }
  userStore.login({
    token: 'mock-token-123',
    user: {
      id: 1,
      username: registerForm.value.username,
      nickname: registerForm.value.username,
      avatar: '',
      phone: registerForm.value.phone
    }
  })
  showRegister.value = false
  ElMessage.success('注册成功')
}

function handleLogout() {
  userStore.logout()
  router.push('/')
  ElMessage.success('已退出登录')
}
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
}

.app-header.scrolled {
  box-shadow: var(--shadow-sm);
  border-bottom-color: var(--color-border-light);
}

.header-inner {
  display: flex;
  align-items: center;
  height: 100%;
  gap: var(--spacing-xl);
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--color-primary);
  flex-shrink: 0;
}

.logo-img {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: var(--font-size-md);
  text-decoration: none;
  transition: all 0.2s;
  white-space: nowrap;
}

.nav-item:hover {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}

.nav-item.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
  font-weight: 600;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-shrink: 0;
}

.search-input {
  width: 200px;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-md);
  transition: background 0.2s;
}

.user-info:hover {
  background: var(--color-bg);
}

.username {
  font-size: var(--font-size-md);
  color: var(--color-text);
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.forgot-link {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
}

.dialog-footer-text {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);

  a {
    color: var(--color-primary);
  }
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }

  .search-input {
    width: 140px;
  }

  .username {
    display: none;
  }
}
</style>
