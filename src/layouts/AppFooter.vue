<template>
  <footer class="app-footer paper-cut-border">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="@/assets/logo.jpg" alt="剪纸学堂" class="footer-logo-img" />
            <span class="logo-text">剪纸学堂</span>
          </div>
          <p class="footer-desc">
            传承非遗文化，弘扬剪纸艺术。我们致力于打造最专业的剪纸在线学习平台，让每个人都能感受指尖上的中国之美。
          </p>
          <div class="footer-social">
            <a href="#" class="social-link" title="微信公众号">
              <el-icon :size="20"><ChatDotRound /></el-icon>
            </a>
            <a href="#" class="social-link" title="微博">
              <el-icon :size="20"><Promotion /></el-icon>
            </a>
            <a href="#" class="social-link" title="抖音">
              <el-icon :size="20"><VideoCamera /></el-icon>
            </a>
          </div>
        </div>

        <div class="footer-links">
          <h4>学习中心</h4>
          <router-link to="/course">全部课程</router-link>
          <router-link to="/course?level=beginner">入门课程</router-link>
          <router-link to="/course?level=advanced">进阶课程</router-link>
          <router-link to="/live">直播课堂</router-link>
        </div>

        <div class="footer-links">
          <h4>发现</h4>
          <router-link to="/gallery">作品展示</router-link>
          <router-link to="/community">社区交流</router-link>
          <router-link to="/instructor">名师风采</router-link>
          <router-link to="/gallery/upload">上传作品</router-link>
        </div>

        <div class="footer-links">
          <h4>关于我们</h4>
          <a href="#">平台介绍</a>
          <a href="#">联系我们</a>
          <a href="#">合作加盟</a>
          <a href="#">帮助中心</a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 剪纸在线学习平台 · 传承非遗，弘扬文化</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.app-footer {
  background: var(--color-text);
  color: rgba(255, 255, 255, 0.7);
  padding: var(--spacing-xxl) 0 var(--spacing-lg);
}

.app-footer::after {
  height: 2px !important;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary), var(--color-primary)) !important;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: var(--spacing-xl);
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: var(--spacing-md);
}

.footer-logo-img {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.logo-text {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 2px;
}

.footer-desc {
  font-size: var(--font-size-sm);
  line-height: 1.8;
  margin-bottom: var(--spacing-lg);
  max-width: 320px;
}

.footer-social {
  display: flex;
  gap: var(--spacing-md);
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-round);
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  transition: all 0.2s;
}

.social-link:hover {
  background: var(--color-primary);
  color: #fff;
}

.footer-links {
  h4 {
    color: #fff;
    font-size: var(--font-size-lg);
    margin-bottom: var(--spacing-md);
  }

  a {
    display: block;
    color: rgba(255, 255, 255, 0.6);
    font-size: var(--font-size-sm);
    padding: 4px 0;
    transition: color 0.2s;
    text-decoration: none;

    &:hover {
      color: var(--color-primary-light);
    }
  }
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-lg);
  font-size: var(--font-size-xs);
  color: rgba(255, 255, 255, 0.4);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
</style>
