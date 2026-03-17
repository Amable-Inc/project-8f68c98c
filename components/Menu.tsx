export default function Menu() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-8 tracking-wider"
            style={{ textShadow: '4px 4px 0 #000' }}>
          MINECRAFT CLONE
        </h1>
        <p className="text-white text-xl mb-4">Click anywhere to start</p>
        <div className="text-white/80 text-sm space-y-2 max-w-md mx-auto">
          <p>• WASD - Move</p>
          <p>• SPACE - Jump</p>
          <p>• Left Click - Break Block</p>
          <p>• Right Click - Place Block</p>
          <p>• 1-5 - Select Block Type</p>
          <p>• ESC - Release Mouse</p>
        </div>
      </div>
    </div>
  )
}
