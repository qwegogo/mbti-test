import { watch } from 'vue'
import { useRoute } from 'vue-router'

const defaultMeta = {
  title: 'MBTI Personality Test',
  description: 'Discover your personality type with our free MBTI test. Understand your strengths, weaknesses, and how you interact with the world.',
  keywords: 'MBTI, personality test, Myers-Briggs, personality type, psychological test',
  ogType: 'website',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
}

export function useSeo() {
  const route = useRoute()

  const updateMeta = (meta = {}) => {
    const {
      title = defaultMeta.title,
      description = defaultMeta.description,
      keywords = defaultMeta.keywords,
      ogType = defaultMeta.ogType,
      ogImage = defaultMeta.ogImage,
    } = meta

    document.title = title.includes('|') ? title : `${title} | MBTI Test`

    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)
    updateMetaTag('og:title', title, 'property')
    updateMetaTag('og:description', description, 'property')
    updateMetaTag('og:type', ogType, 'property')
    updateMetaTag('og:image', ogImage, 'property')
    updateMetaTag('twitter:card', defaultMeta.twitterCard)
    updateMetaTag('twitter:title', title)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', ogImage)

    updateHreflangTags()
  }

  const updateMetaTag = (name, content, attr = 'name') => {
    let element = document.querySelector(`meta[${attr}="${name}"]`)
    if (element) {
      element.setAttribute('content', content)
    } else {
      element = document.createElement('meta')
      element.setAttribute(attr, name)
      element.setAttribute('content', content)
      document.head.appendChild(element)
    }
  }

  const updateHreflangTags = () => {
    const languages = ['en', 'zh-CN', 'zh-TW', 'ja']
    const baseUrl = window.location.origin
    
    languages.forEach(lang => {
      let element = document.querySelector(`link[hreflang="${lang}"]`)
      if (!element) {
        element = document.createElement('link')
        element.setAttribute('rel', 'alternate')
        element.setAttribute('hreflang', lang)
        document.head.appendChild(element)
      }
      element.setAttribute('href', `${baseUrl}?lang=${lang}`)
    })
  }

  watch(
    () => route.meta,
    (meta) => {
      if (meta) {
        updateMeta({
          title: meta.title || defaultMeta.title,
          description: meta.description || defaultMeta.description,
          keywords: meta.keywords || defaultMeta.keywords,
        })
      }
    },
    { immediate: true }
  )

  return {
    updateMeta,
  }
}