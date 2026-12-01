  function Carrusel() {
  return (
    <div id="carouselStackedIndicators" className="carousel slide">
      <h2>Peliculas de Navidaf</h2>
      <div class="carousel-inner rounded-5">
        <div class="carousel-item active">
          <img src="p1.avif" className="d-block w-100" alt="..." />
        </div>
        <div class="carousel-item">
          <img src="p2.avif" className="d-block w-100" alt="..." />
        </div>
        <div class="carousel-item">
          <img src="p3.jpg" className="d-block w-100" alt="..." />
        </div>
        <div class="carousel-item">
          <img src="p4.jpg" className="d-block w-100" alt="..." />
        </div>
        <div class="carousel-item">
          <img src="p6.jpg" className="d-block w-100" alt="..." />
        </div>
        <div class="carousel-item">
          <img src="p4.avif" className="d-block w-100" alt="..." />
        </div>
      </div>
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <button class="btn-icon btn-sm" type="button" data-bs-target="#carouselStackedIndicators" data-bs-slide="prev">
            <span class="carousel-icon-prev" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="btn-icon btn-sm" type="button" data-bs-target="#carouselStackedIndicators" data-bs-slide="next">
            <span class="carousel-icon-next" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselStackedIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselStackedIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselStackedIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
      </div>
    </div>
  );
}

export default Carrusel;
