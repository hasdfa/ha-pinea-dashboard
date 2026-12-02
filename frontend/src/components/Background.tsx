import { memo, useEffect, useState } from 'react'
import { cachedBackground, getBackground } from '@/ha/background'
import { notify } from '@/lib/notifications'

export const Background = memo(function Background({ version }: { version?: number }) {
  const [image, setImage] = useState(() => ({ version, src: cachedBackground(version) }))
  useEffect(() => {
    let active = true
    void getBackground(version).then(src => { if (active) setImage({ version, src }) }).catch((reason: unknown) => {
      if (active) notify(reason instanceof Error ? reason.message : 'Could not load the background photo.')
    })
    return () => { active = false }
  }, [version])
  const src = image.version === version ? image.src : cachedBackground(version)
  return src ? <div className="background-photo" aria-hidden><img src={src} alt="" /><div className="background-scrim" /></div> : null
})
