export default function SimpleLineChart({ data = [] }){
  const max = Math.max(1, ...data)
  const width = 400
  const height = 160
  const points = data.map((v,i)=>{
    const x = (i/(data.length-1)) * (width-20) + 10
    const y = height - ((v/max) * (height-20)) - 10
    return `${x},${y}`
  }).join(' ')
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40">
      <polyline fill="none" stroke="#0ea5e9" strokeWidth="3" points={points} />
    </svg>
  )
}
