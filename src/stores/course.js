import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCourseStore = defineStore('course', () => {
  const currentCourse = ref(null)
  const learningProgress = ref({})
  const searchKeyword = ref('')
  const filters = ref({
    category: '',
    level: '',
    sort: 'latest'
  })

  function setProgress(courseId, chapterId, percent) {
    if (!learningProgress.value[courseId]) {
      learningProgress.value[courseId] = {}
    }
    learningProgress.value[courseId][chapterId] = percent
    localStorage.setItem('learningProgress', JSON.stringify(learningProgress.value))
  }

  function getProgress(courseId, chapterId) {
    const saved = localStorage.getItem('learningProgress')
    if (saved) {
      learningProgress.value = JSON.parse(saved)
    }
    return learningProgress.value[courseId]?.[chapterId] || 0
  }

  return { currentCourse, learningProgress, searchKeyword, filters, setProgress, getProgress }
})
