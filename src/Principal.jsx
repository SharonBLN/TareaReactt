import "./estilos.css"
import { Route, Routes, Link } from "react-router-dom";
import CardNavidad from "./CardNavidad";
import Carrusel from "./Carrusel";

import Tarjetas from "./Tarjetas";
function Pag0() {
  return (
    <div>
      <h2 > Bienvenidos !!!</h2>
      <p >Tradiciones de esta hermosa época del año.</p>
<br />
      <CardNavidad titulo="El Árbol Navideño" foto="arb1.jpg"  desc="Símbolo de alegría decorado con luces cálidas, esferas doradas y la estrella en lo más alto."
      />

      <CardNavidad titulo="Paneton"  foto="pan.jpg" desc="Pan dulce y esponjoso en forma de cúpula, originario de Milán, Italia, y tradicional de las fiestas de Navidad y Año Nuevo"/>

      <CardNavidad titulo="Noche de Regalos"foto="re1.jpg" desc="Momentos de unión, abrazos y buenos deseos alrededor del árbol." />
    </div>
  );
}

function Pag1() {
  return (
    <div>
      <Carrusel />
    </div>
  );
}


function Pag2() {
  return (
    <div>
      <h2 > Galeria Navideña </h2>
      <div className="gridImg ">
        <div className="f1 ">
          <img src="re2.avif" alt="Navidad 1" />
        </div>

        <div className=" f2">
          <img src="arb1.jpg" alt="Navidad 2" />
        </div>
        <div className=" f3">
          <img src="re1.jpg"  alt="Navidad 3" />
        </div>
        <div className="f4 ">
          <img src="pan.jpg"  alt="Navidad 4" />
        </div>
        <div className=" f5">
          <img src="feliz1.jpg" alt="Navidad 5" />
        </div>
        <div className="f6 ">
          <img src="vill1.jpg"  alt="Navidad 6" />
        </div>
        <div className="f7 ">
          <img src="fondotable.jpg"  alt="Navidad 6" />
        </div>
        <div className="f8 ">
          <img src="img8.webp"   alt="Navidad 6" />
        </div>
        <div className="f9 ">
          <img src="img9.webp"  alt="Navidad 6" />
        </div>
      
      </div>
    </div>
  );
}

function Pag3() {
  return (
    <div className="tarjetas">
      <Tarjetas/>
    </div>
  );
}

function Pag4() {
  return (
    <div>
      <h2 className="text-success fw-bold mb-3">Recetas Tradicionales</h2>
      <div class="accordion accordion-flush ">

  <details class="accordion-item" name="accordionExample" open>
    <summary class="accordion-header fg-danger bg-subtle-warning">
      Paneton
      <svg class="accordion-icon " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div class="accordion-body">
       <h2>Ingredientes</h2>
  <ul>
    <li>500 g de harina de trigo</li>
    <li>10 g de levadura seca</li>
    <li>120 g de azúcar</li>
    <li>2 huevos y 1 yema</li>
    <li>150 ml de leche tibia</li>
    <li>100 g de mantequilla blanda</li>
    <li>1 cucharadita de esencia de panetón o vainilla</li>
    <li>Ralladura de 1 naranja</li>
    <li>½ cucharadita de sal</li>
    <li>150 g de fruta abrillantada y 80 g de pasas</li>
  </ul>

  <h2>Preparación</h2>
  <ol>
    <li>Mezcla la levadura con la leche tibia, 1 cucharada de azúcar y 2 de harina. Deja reposar 15 minutos.</li>
    <li>Une la harina, azúcar, sal, ralladura, huevos, esencia y el fermento. Amasa 10 minutos.</li>
    <li>Agrega la mantequilla blanda poco a poco y amasa 10 minutos más hasta que quede suave.</li>
    <li>Tapa la masa y déjala reposar en un lugar cálido hasta que duplique su tamaño (1 a 2 horas).</li>
    <li>Desgasifica la masa, integra las frutas y pasas, y colócala en un molde de papel para panetón.</li>
    <li>Deja reposar nuevamente hasta que suba cerca del borde (1 hora aprox.).</li>
    <li>Pinta con yema de huevo y hornea a 180 °C por 35 a 45 minutos.</li>
  </ol>
      <img src="pan.jpg" alt="" />
          </div>
  </details>
  <details class="accordion-item" name="accordionExample">
    <summary class="accordion-header fg-danger bg-subtle-warning">
      Chocolatada
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div class="accordion-body">
      <h2>Ingredientes</h2>
  <ul>
    <li>1 litro de leche entera</li>
    <li>200 g de chocolate en tableta para taza (o cacao amargo)</li>
    <li>2 ramas de canela</li>
    <li>3 clavos de olor</li>
    <li>1 cáscara de naranja (sin la parte blanca)</li>
    <li>Azúcar o leche condensada al gusto</li>
    <li>1 cucharadita de esencia de vainilla</li>
    <li>1 cucharada de maicena disuelta en un chorrito de leche fría (opcional, para espesar)</li>
  </ul>

  <h2>Preparación</h2>
  <ol>
    <li>Pon a calentar la leche en una olla junto con la canela, los clavos de olor y la cáscara de naranja a fuego medio.</li>
    <li>Cuando esté caliente (sin que llegue a hervir fuerte), agrega el chocolate troceado y remueve constantemente hasta que se disuelva por completo.</li>
    <li>Añade la esencia de vainilla y endulza a tu gusto con azúcar o leche condensada.</li>
    <li>Si la prefieres más espesa, incorpora la maicena disuelta y cocina 3 minutos más sin dejar de mover.</li>
    <li>Retira la canela, los clavos y la cáscara de naranja antes de servir caliente.</li>
  </ol>
  <img src="CHOC.jpg" alt="" /></div>

  </details>
  <details class="accordion-item" name="accordionExample">
    <summary class="accordion-header fg-danger bg-subtle-warning">
      Galletas
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div class="accordion-body">
     <h2>Ingredientes</h2>
  <ul>
    <li>250 g de harina de trigo</li>
    <li>125 g de mantequilla sin sal (a temperatura ambiente)</li>
    <li>100 g de azúcar</li>
    <li>1 huevo</li>
    <li>1 cucharadita de esencia de vainilla</li>
    <li>½ cucharadita de canela en polvo (opcional)</li>
    <li>1 pizca de sal</li>
  </ul>

  <h2>Preparación</h2>
  <ol>
    <li>Bate la mantequilla blanda con el azúcar hasta obtener una mezcla cremosa.</li>
    <li>Agrega el huevo y la esencia de vainilla, y mezcla bien hasta integrar.</li>
    <li>Incorpora la harina tamizada, la canela y la sal, uniendo sin amasar en exceso hasta formar una masa suave.</li>
    <li>Envuelve la masa en plástico y refrigera durante 30 minutos para que tome firmeza.</li>
    <li>Estira la masa con un rodillo sobre una superficie enharinada (de unos 5 mm de grosor) y corta con moldes navideños.</li>
    <li>Coloca las galletas en una bandeja con papel manteca y hornea a 180 °C durante 10 a 12 minutos, hasta que los bordes apenas se doren.</li>
    <li>Deja enfriar por completo sobre una rejilla antes de decorar o servir.</li>
  </ol>
  <img src="GA.jpg" alt="" />
</div>
  </details>
  <details class="accordion-item" name="accordionExample">
    <summary class="accordion-header fg-danger bg-subtle-warning">
    Picana
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div class="accordion-body">
      <h2>Ingredientes</h2>
  <ul>
    <li>500 g de carne de res (pecho o cadera)</li>
    <li>4 presas de pollo</li>
    <li>500 g de carne de cordero o cerdo (opcional)</li>
    <li>3 choclos cortados en rodajas</li>
    <li>6 papas blancas o imillas peladas</li>
    <li>2 zanahorias cortadas en bastones gruesos</li>
    <li>2 cebollas, 1 tomate y 1 pimentón</li>
    <li>2 hojas de laurel, 3 pimientas dulces y perejil</li>
    <li>1 taza de vino blanco o cerveza negra</li>
    <li>½ taza de pasas de uva</li>
    <li>Sal, pimienta y comino al gusto</li>
  </ul>

  <h2>Preparación</h2>
  <ol>
    <li>Sella las carnes sazonadas con sal, pimienta y comino en una olla grande con un poco de aceite hasta que doren.</li>
    <li>Agrega la cebolla, el tomate y el pimentón picados junto con el laurel, la pimienta dulce y suficiente agua caliente. Cocina a fuego medio hasta que las carnes estén tiernas (1 hora aprox.).</li>
    <li>Incorpora el choclo, las zanahorias y las pasas, y deja cocinar por 15 minutos.</li>
    <li>Añade las papas y vierte el vino blanco o cerveza negra; cocina hasta que las papas estén suaves.</li>
    <li>Rectifica la sal, espolvorea perejil picado y sirve bien caliente con abundante caldo en plato hondo.</li>
  </ol>
  <img src="pi.jpg" alt="" />
</div>
  </details>
</div>
    </div>
  );
}
function Principal() {
  return (
    <div className="padre ">
    
      <div className="ca1">
        <h1 className="fw-bold ">✨ FELIZ NAVIDAD 2026 ✨</h1>
        <p>Tradiciones, alegría y espíritu navideño</p>
      </div>

    
      <div className="ca2">
        <ul>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/pag1">Peliculas</Link></li>
          <li><Link to="/pag2">Galería</Link></li>
          <li><Link to="/pag3">Tarjetas</Link></li>
          <li><Link to="/pag4">Recetas</Link></li>
        </ul>
      </div>

      <div className="ca3">
        <Routes>
          <Route path="/" element={<Pag0 />} />
          <Route path="/pag1" element={<Pag1 />} />
          <Route path="/pag2" element={<Pag2 />} />
          <Route path="/pag3" element={<Pag3 />} />
          <Route path="/pag4" element={<Pag4 />} />
        </Routes>
      </div>

      <div className="ca4">
        <h4 className="fw-bold mb-3">Redes Sociales</h4>
        <hr />
        <div className="d-grid gap-2">
          <a href="https://facebook.com"  className="btn btn-primary">Facebook</a>
          <a href="https://instagram.com" className="btn btn-danger">Instagram</a>
          <a href="https://tiktok.com"   className="btn btn-dark">TikTok</a>
        </div>
      </div>

      
      <div className="ca5">
        Desarrollado por: Britny Sharon Laruta Nina, 2026
      </div>
    </div>
  );
}

export default Principal;
