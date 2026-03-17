'use client'

import dynamic from 'next/dynamic'

const MinecraftGame = dynamic(() => import('@/components/MinecraftGame'), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-sky-400">
      <p className="text-white text-xl">Loading Minecraft Clone...</p>
    </div>
  )
})

export default function Home() {
  return <MinecraftGame />
}
