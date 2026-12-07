import { useEffect } from 'react'
import { useStore } from '../store'

/** 화면 아래에 잠깐 떴다 사라지는 안내 (누르면 바로 닫힘) */
export function Notice() {
  const notice = useStore((s) => s.notice)
  useEffect(() => {
    if (!notice) return
    const t = window.setTimeout(() => useStore.getState().setNotice(null), 4200)
    return () => window.clearTimeout(t)
  }, [notice])
  if (!notice) return null
  return (
    <div className="notice" role="status" onClick={() => useStore.getState().setNotice(null)}>
      {notice}
    </div>
  )
}
