<!-- 剪纸分类图标组件 -->
<template>
  <component :is="'svg'" :class="['cat-icon', size]" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <!-- 入门基础 -->
    <g v-if="name === '入门基础'">
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M20 44L28 24L36 34L44 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="16" y1="48" x2="48" y2="48" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="26" y="42" width="12" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="32" y="49" text-anchor="middle" font-size="5" fill="currentColor">ABC</text>
    </g>
    <!-- 折纸技法 -->
    <g v-else-if="name === '折纸技法'">
      <polygon points="32,6 56,22 56,46 32,62 8,46 8,22" fill="none" stroke="currentColor" stroke-width="2"/>
      <polyline points="32,6 32,38 56,22" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <polyline points="8,22 32,38 32,62" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="14" y1="25" x2="32" y2="35" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <line x1="50" y1="25" x2="32" y2="35" stroke="currentColor" stroke-width="1" opacity="0.3"/>
    </g>
    <!-- 剪刻技法 -->
    <g v-else-if="name === '剪刻技法'">
      <!-- 剪刀 -->
      <ellipse cx="20" cy="48" rx="7" ry="9" fill="none" stroke="currentColor" stroke-width="2.5" transform="rotate(-30 20 48)"/>
      <ellipse cx="44" cy="48" rx="7" ry="9" fill="none" stroke="currentColor" stroke-width="2.5" transform="rotate(30 44 48)"/>
      <line x1="24" y1="41" x2="40" y2="21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="40" y1="41" x2="24" y2="21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="31" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- 纸屑装饰 -->
      <path d="M52 10 L55 15 L50 13 L54 17 L49 15" fill="currentColor" opacity="0.4"/>
      <path d="M10 14 L13 19 L8 17 L12 21 L7 19" fill="currentColor" opacity="0.3"/>
    </g>
    <!-- 染色工艺 -->
    <g v-else-if="name === '染色工艺'">
      <path d="M12 50 Q12 18 32 12 Q52 18 52 50 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M20 45 Q20 25 32 20 Q44 25 44 45" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <path d="M26 40 Q26 27 32 24 Q38 27 38 40" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <circle cx="32" cy="33" r="3" fill="currentColor" opacity="0.3"/>
      <!-- 滴管 -->
      <rect x="47" y="8" width="3" height="12" rx="1" fill="currentColor" transform="rotate(-20 48.5 14)"/>
      <path d="M46 5 L51 3 L53 8 L48 10 Z" fill="currentColor"/>
      <circle cx="49" cy="18" r="2" fill="currentColor" opacity="0.5"/>
    </g>
    <!-- 创意设计 -->
    <g v-else-if="name === '创意设计'">
      <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M32 10 L35 24 L49 24 L38 33 L42 47 L32 38 L22 47 L26 33 L15 24 L29 24 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="2" fill="currentColor" opacity="0.3"/>
    </g>
    <!-- 民俗剪纸 -->
    <g v-else-if="name === '民俗剪纸'">
      <!-- 灯笼形状 -->
      <ellipse cx="32" cy="32" rx="18" ry="22" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="26" y1="10" x2="38" y2="10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="28" y1="54" x2="36" y2="54" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="32" y1="54" x2="32" y2="60" stroke="currentColor" stroke-width="1.5"/>
      <path d="M32 58 Q28 61 26 58" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M32 58 Q36 61 38 58" fill="none" stroke="currentColor" stroke-width="1"/>
      <!-- 内部花纹 -->
      <path d="M24 24 Q32 18 40 24 Q40 36 32 42 Q24 36 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <path d="M28 28 Q32 24 36 28 Q36 34 32 38 Q28 34 28 28Z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/>
    </g>
    <!-- 现代剪纸 -->
    <g v-else-if="name === '现代剪纸'">
      <polygon points="32,4 44,18 58,12 50,26 64,32 50,38 58,52 44,46 32,60 20,46 6,52 14,38 0,32 14,26 6,12 20,18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="32,16 39,26 50,22 44,32 50,42 39,38 32,48 25,38 14,42 20,32 14,22 25,26" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <circle cx="32" cy="32" r="4" fill="currentColor" opacity="0.3"/>
    </g>
    <!-- 大师精品 -->
    <g v-else-if="name === '大师精品'">
      <path d="M32 6 L38 22 L55 24 L42 36 L46 53 L32 44 L18 53 L22 36 L9 24 L26 22 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- 奖章飘带 -->
      <path d="M24 44 L18 58 L26 50 L28 58 L32 46 L36 58 L38 50 L46 58 L40 44" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- 中间印章感 -->
      <rect x="29" y="29" width="6" height="6" rx="1" fill="currentColor" opacity="0.2"/>
    </g>
    <!-- 默认剪刀图标 -->
    <g v-else>
      <ellipse cx="20" cy="46" rx="7" ry="9" fill="none" stroke="currentColor" stroke-width="2.5" transform="rotate(-25 20 46)"/>
      <ellipse cx="44" cy="46" rx="7" ry="9" fill="none" stroke="currentColor" stroke-width="2.5" transform="rotate(25 44 46)"/>
      <line x1="24" y1="39" x2="40" y2="20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="40" y1="39" x2="24" y2="20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="29.5" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
    </g>
  </component>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: String, default: 'md' }
})
</script>

<style scoped>
.cat-icon {
  display: inline-block;
}
.cat-icon.sm { width: 24px; height: 24px; }
.cat-icon.md { width: 40px; height: 40px; }
.cat-icon.lg { width: 56px; height: 56px; }
.cat-icon.xl { width: 72px; height: 72px; }
</style>
