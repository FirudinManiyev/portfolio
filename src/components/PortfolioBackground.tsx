import ShapeGrid from './ShapeGrid'

const PortfolioBackground = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <ShapeGrid
        speed={0.7}
        squareSize={40}
        direction="diagonal"
        borderColor="#2F293A"
        hoverFillColor="#222"
        shape="square"
        hoverTrailAmount={4}
      />
      <div
        className="absolute -left-28 top-[18%] h-72 w-72 rounded-full bg-yellow-400/5 blur-[90px]"
      />
      <div
        className="absolute -right-28 bottom-[12%] h-80 w-80 rounded-full bg-amber-300/5 blur-[100px]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_0%,rgba(8,8,8,0.2)_48%,rgba(8,8,8,0.72)_100%)]" />
    </div>
  )
}

export default PortfolioBackground
