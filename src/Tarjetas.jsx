import { useState } from "react";

function Tarjetas() {
  const [frase, setFrase] = useState("Paz, amor y alegría para toda tu familia. ");

  const mensaje1 = () => {
    setFrase("Que la magia de la Navidad ilumine tu hogar!");
  };

  const mensaje2 = () => {
    setFrase("Feliz Navidad y próspero Año Nuevo!");
  };

  const mensaje3 = () => {
    setFrase("Paz, amor y alegría para toda tu familia.");
  };

  return (
    <div>
      <h2>Mis Tarjetas Navideñas </h2>
      <div className="cajafrase" ><h2 className="frase" >{frase}</h2></div>
      <button className="botonTarjetas" onClick={mensaje1}>Mensaje 1</button><br />
      <button className="botonTarjetas" onClick={mensaje2}>Mensaje 2</button><br />
      <button className="botonTarjetas" onClick={mensaje3}>Mensaje 3</button>
    </div>
  );
}


export default Tarjetas;
