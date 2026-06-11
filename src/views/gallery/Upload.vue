<template>
  <div class="upload-page">
    <div class="container">
      <div class="page-header">
        <h1>上传作品</h1>
        <p>分享你的剪纸作品，让更多人欣赏</p>
      </div>

      <div class="upload-form card">
        <el-form :model="form" label-width="100px" size="large">
          <el-form-item label="作品标题" required>
            <el-input v-model="form.title" placeholder="请输入作品标题" maxlength="50" show-word-limit />
          </el-form-item>

          <el-form-item label="作品图片" required>
            <el-upload
              class="upload-area"
              drag
              action="#"
              :auto-upload="false"
              list-type="picture-card"
              accept="image/*"
              :limit="5"
            >
              <div class="upload-placeholder">
                <el-icon :size="40" color="var(--color-text-muted)"><Upload /></el-icon>
                <p>点击或拖拽上传图片</p>
                <p class="upload-tip">支持 JPG/PNG 格式，单张不超过 5MB</p>
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item label="作品分类" required>
            <el-select v-model="form.category" placeholder="请选择分类">
              <el-option label="传统窗花" value="传统窗花" />
              <el-option label="染色剪纸" value="染色剪纸" />
              <el-option label="现代剪纸" value="现代剪纸" />
              <el-option label="创意剪纸" value="创意剪纸" />
            </el-select>
          </el-form-item>

          <el-form-item label="作品描述">
            <el-input
              v-model="form.description"
              type="textarea"
              placeholder="介绍你的作品，包括创作灵感、技法、寓意等..."
              :rows="5"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>

          <el-form-item label="创作技法">
            <el-checkbox-group v-model="form.techniques">
              <el-checkbox label="对折剪" />
              <el-checkbox label="连续折" />
              <el-checkbox label="阴刻" />
              <el-checkbox label="阳刻" />
              <el-checkbox label="套色" />
              <el-checkbox label="染色" />
              <el-checkbox label="撕纸" />
              <el-checkbox label="刻纸" />
            </el-checkbox-group>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" size="large" @click="handleSubmit">发布作品</el-button>
            <el-button size="large" @click="$router.back()">取消</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const form = ref({
  title: '',
  category: '',
  description: '',
  techniques: []
})

function handleSubmit() {
  if (!form.value.title || !form.value.category) {
    ElMessage.warning('请填写作品标题和分类')
    return
  }
  ElMessage.success('作品发布成功！')
  router.push('/gallery')
}
</script>

<style scoped>
.upload-page {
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

.upload-form {
  max-width: 700px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

.upload-area {
  :deep(.el-upload-dragger) {
    width: 100%;
    padding: 40px;
  }
}

.upload-placeholder {
  text-align: center;

  p {
    margin-top: 8px;
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }

  .upload-tip {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
  }
}
</style>
