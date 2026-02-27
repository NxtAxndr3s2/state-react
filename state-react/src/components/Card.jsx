function Card({ titulo, children , style }) {
  return (
    <div className="card" style={style}>
      <h2>{titulo}</h2>
      <div className="card-content">
        {children}
      </div>
      
    </div>
  )
}

export default Card