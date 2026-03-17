import { create } from 'zustand'

interface Block {
  x: number
  y: number
  z: number
  type: string
}

interface StoreState {
  blocks: Block[]
  activeBlock: string
  addBlock: (x: number, y: number, z: number, type: string) => void
  removeBlock: (x: number, y: number, z: number) => void
  setActiveBlock: (type: string) => void
}

// Generate initial terrain
const generateTerrain = (): Block[] => {
  const blocks: Block[] = []
  const size = 20
  const height = 5

  for (let x = -size; x < size; x++) {
    for (let z = -size; z < size; z++) {
      // Create layers
      for (let y = 0; y < height; y++) {
        let type = 'stone'
        if (y === height - 1) type = 'grass'
        else if (y === height - 2) type = 'dirt'
        
        blocks.push({ x, y, z, type })
      }
      
      // Random trees
      if (Math.random() > 0.98) {
        // Trunk
        for (let y = height; y < height + 4; y++) {
          blocks.push({ x, y, z, type: 'wood' })
        }
        // Leaves
        for (let dx = -1; dx <= 1; dx++) {
          for (let dz = -1; dz <= 1; dz++) {
            blocks.push({ x: x + dx, y: height + 4, z: z + dz, type: 'grass' })
            if (Math.abs(dx) + Math.abs(dz) <= 1) {
              blocks.push({ x: x + dx, y: height + 5, z: z + dz, type: 'grass' })
            }
          }
        }
      }
    }
  }

  return blocks
}

export const useStore = create<StoreState>((set) => ({
  blocks: generateTerrain(),
  activeBlock: 'grass',
  
  addBlock: (x, y, z, type) =>
    set((state) => ({
      blocks: [...state.blocks, { x, y, z, type }]
    })),
  
  removeBlock: (x, y, z) =>
    set((state) => ({
      blocks: state.blocks.filter(
        (block) => block.x !== x || block.y !== y || block.z !== z
      )
    })),
  
  setActiveBlock: (type) =>
    set({ activeBlock: type })
}))
