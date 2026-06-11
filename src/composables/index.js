import { ref, onMounted, onUnmounted } from 'vue'

export function useWindowSize() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)

  function update() {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  onMounted(() => window.addEventListener('resize', update))
  onUnmounted(() => window.removeEventListener('resize', update))

  return { width, height }
}

export function useScrollTop() {
  const scrollTop = ref(0)

  function update() {
    scrollTop.value = window.scrollY
  }

  onMounted(() => window.addEventListener('scroll', update, { passive: true }))
  onUnmounted(() => window.removeEventListener('scroll', update))

  return { scrollTop }
}

export function useCountUp(target, duration = 2000) {
  const count = ref(0)

  function start() {
    const startTime = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      count.value = Math.floor(target * progress)
      if (progress >= 1) clearInterval(timer)
    }, 16)
  }

  return { count, start }
}
