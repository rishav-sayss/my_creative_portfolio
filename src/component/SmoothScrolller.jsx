"use client"
import useLenis from '@/hooks/uselenis'
function SmoothScrolller({children}) {
    useLenis()
  return  <>
  {children}
  </>
}

export default SmoothScrolller
