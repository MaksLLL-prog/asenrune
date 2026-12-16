import { useEffect, useState } from 'react'

/** Reveals `text` one character at a time, restarting whenever the text changes. */
export function useTypewriter(text: string, speed = 22) {
  const [out, setOut] = useState('')
  useEffect(() => {
    setOut('')
    let i = 0
    const id = setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return out
}
