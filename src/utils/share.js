const SHARE_PARAM_NAME = 'r'

export function encodeResult(result) {
  if (!result) return null
  
  try {
    const { type, percentages } = result
    // Format: TYPE-E-I-S-N-T-F-J-P (e.g., "INTJ-30-70-25-75-80-20-65-35")
    return `${type}-${percentages.E}-${percentages.I}-${percentages.S}-${percentages.N}-${percentages.T}-${percentages.F}-${percentages.J}-${percentages.P}`
  } catch (error) {
    console.error('Failed to encode result:', error)
    return null
  }
}

export function decodeResult(encodedString) {// Parse format: TYPE-E-I-S-N-T-F-J-P
  if (!encodedString) return null
  
  try {
    const parts = encodedString.split('-')
    if (parts.length !== 9) return null
    
    const type = parts[0]
    const [E, I, S, N, T, F, J, P] = parts.slice(1).map(Number)
    
    // Validate MBTI type format (4 letters)
    if (!/^[EI][NS][TF][JP]$/.test(type)) return null
    
    // Validate percentages are valid numbers
    if ([E, I, S, N, T, F, J, P].some(isNaN)) return null
    
    // Validate percentage range (0-100)
    if ([E, I, S, N, T, F, J, P].some(v => v < 0 || v > 100)) return null
    
    // Validate dimension balance (each pair should sum to ~100)
    const tolerance = 2 // Allow small rounding errors
    if (Math.abs(E + I - 100) > tolerance) return null
    if (Math.abs(S + N - 100) > tolerance) return null
    if (Math.abs(T + F - 100) > tolerance) return null
    if (Math.abs(J + P - 100) > tolerance) return null
    
    return {
      type,
      percentages: { E, I, S, N, T, F, J, P },
      scores: { E, I, S, N, T, F, J, P }
    }
  } catch (error) {
    console.error('Failed to decode result:', error)
    return null
  }
}

export function generateShareUrl(result) {
  const encoded = encodeResult(result)
  if (!encoded) return null
  
  const baseUrl = window.location.origin + window.location.pathname
  const shareUrl = `${baseUrl}?${SHARE_PARAM_NAME}=${encoded}`
  
  return shareUrl
}

export function getSharedResultFromUrl() {
  const urlParams = new URLSearchParams(window.location.search)
  const encoded = urlParams.get(SHARE_PARAM_NAME)
  
  if (!encoded) return null
  
  return decodeResult(encoded)
}

export function clearSharedResultFromUrl() {
  const url = new URL(window.location.href)
  url.searchParams.delete(SHARE_PARAM_NAME)
  window.history.replaceState({}, '', url.toString())
}

export function copyToClipboard(text) {
  return new Promise((resolve, reject) => {
    if (!navigator.clipboard) {
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      try {
        const successful = document.execCommand('copy')
        document.body.removeChild(textArea)
        if (successful) {
          resolve(true)
        } else {
          reject(new Error('Failed to copy'))
        }
      } catch (err) {
        document.body.removeChild(textArea)
        reject(err)
      }
    } else {
      navigator.clipboard.writeText(text)
        .then(() => resolve(true))
        .catch((err) => reject(err))
    }
  })
}

export async function shareResult(result) {
  const shareUrl = generateShareUrl(result)
  if (!shareUrl) return null
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'MBTI Test Result',
        text: `My MBTI personality type is ${result.type}! Take the test to discover yours.`,
        url: shareUrl
      })
      return { method: 'native', url: shareUrl }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err)
      }
    }
  }
  
  await copyToClipboard(shareUrl)
  return { method: 'clipboard', url: shareUrl }
}

export function shareToTwitter(result) {
  const shareUrl = generateShareUrl(result)
  if (!shareUrl) return
  
  const text = `My MBTI personality type is ${result.type}! 🧠 Take the test to discover yours:`
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`
  window.open(twitterUrl, '_blank', 'width=600,height=400')
}

export function shareToFacebook(result) {
  const shareUrl = generateShareUrl(result)
  if (!shareUrl) return
  
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
  window.open(facebookUrl, '_blank', 'width=600,height=400')
}

export function shareToLine(result) {
  const shareUrl = generateShareUrl(result)
  if (!shareUrl) return
  
  const text = `My MBTI personality type is ${result.type}! Take the test: ${shareUrl}`
  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareUrl)}`
  window.open(lineUrl, '_blank', 'width=600,height=400')
}

export function shareToWeChat(result) {
  // WeChat requires QR code for web sharing, return the URL for display
  return generateShareUrl(result)
}