'use client'

import { useStore } from '@/hooks/useStore'
import Block from './Block'

export default function World() {
  const [blocks, addBlock, removeBlock] = useStore((state) => [
    state.blocks,
    state.addBlock,
    state.removeBlock
  ])

  return (
    <>
      {blocks.map((block) => (
        <Block
          key={`${block.x}-${block.y}-${block.z}`}
          position={[block.x, block.y, block.z]}
          type={block.type}
          onRemove={() => removeBlock(block.x, block.y, block.z)}
        />
      ))}
    </>
  )
}
