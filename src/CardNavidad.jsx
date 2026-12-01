import './estilos.css'

function CardNavidad(props) {
  return (
    <div className="cardN">
      <div className="card1">
        <h4>{props.titulo}</h4>
      </div>
      <div className="card2">
        <img src={props.foto} alt={props.titulo} />
      </div>
      <div className="card3">
        <p>{props.desc}</p>
      </div>
    </div>
  );
}

export default CardNavidad;
