<template>
  <div class="profile-page">
    <h2 class="page-title">个人资料</h2>
    <div class="profile-card card">
      <el-form :model="form" label-width="100px" size="large">
        <el-form-item label="头像">
          <el-avatar :size="64" :src="form.avatar || undefined">
            {{ form.nickname?.charAt(0) || '用' }}
          </el-avatar>
          <el-button size="small" style="margin-left: 16px;">更换头像</el-button>
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="form.phone" placeholder="请输入手机号" disabled />
        </el-form-item>
        <el-form-item label="个人简介">
          <el-input v-model="form.bio" type="textarea" :rows="4" placeholder="介绍一下自己..." maxlength="200" show-word-limit />
        </el-form-item>
        <el-form-item label="擅长技法">
          <el-checkbox-group v-model="form.techniques">
            <el-checkbox label="对折剪" />
            <el-checkbox label="连续折" />
            <el-checkbox label="阴刻" />
            <el-checkbox label="阳刻" />
            <el-checkbox label="套色" />
            <el-checkbox label="染色" />
          </el-checkbox-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存修改</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

const form = ref({
  nickname: userStore.username,
  phone: '138****8888',
  avatar: userStore.avatar,
  bio: '热爱剪纸艺术，希望传承非遗文化。',
  techniques: ['对折剪', '连续折']
})

function handleSave() {
  userStore.updateProfile({ nickname: form.value.nickname, avatar: form.value.avatar })
  ElMessage.success('资料保存成功')
}
</script>

<style scoped>
.page-title {
  font-size: var(--font-size-xxl);
  font-weight: 700;
  margin-bottom: var(--spacing-lg);
}

.profile-card {
  padding: var(--spacing-xl);
  max-width: 600px;
}
</style>
