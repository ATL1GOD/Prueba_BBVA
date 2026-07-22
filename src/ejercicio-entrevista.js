import { LitElement, css, html } from "lit";

export class HarryPotter extends LitElement {
  static properties = {
    personajes: { type: Array },
    textoBusqueda: { type: String },
    casaSeleccionada: { type: String },
  };

  static styles = css`
    :host {
      display: block;
      width: 100%;
      padding: 20px;
      font-family: Arial, sans-serif;
      box-sizing: border-box;
    }

    .filtros {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }

    .cuadricula {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 15px;
    }

    .ficha {
      border: 1px solid #f1e63f;
      border-radius: 8px;
      padding: 10px;
      text-align: center;
    }

    h2 {
      text-align: center;
    }

    input,
    select {
      padding: 5px;
      font-size: 16px;
    }

    img {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 4px;
    }

    h3 {
      margin: 10px 0 5px;
    }

    p {
      margin: 5px 0;
      font-size: 14px;
    }
  `;

  constructor() {
    super();
    this.personajes = [];
    this.textoBusqueda = "";
    this.casaSeleccionada = "todas";
    this.imagenPorDefecto = "https://ik.imagekit.io/hpapi/harry.jpg";
  }

  async connectedCallback() {
    super.connectedCallback();
    await this.obtenerPersonajes();
  }

  async obtenerPersonajes() {
    try {
      const respuesta = await fetch(
        "https://hp-api.onrender.com/api/characters",
      );
      const datos = await respuesta.json();
      this.personajes = datos;
    } catch (error) {
      console.error("Error al consultar personajes:", error);
    }
  }

  manejadorBusqueda(evento) {
    this.textoBusqueda = evento.target.value;
  }

  manejadorCasa(evento) {
    this.casaSeleccionada = evento.target.value;
  }

  render() {
    const personajesFiltrados = this.personajes.filter((personaje) => {
      if (!personaje) return false;

      const coincideCasa =
        this.casaSeleccionada === "todas" ||
        personaje.house === this.casaSeleccionada;
      const terminoBusqueda = (this.textoBusqueda || "").toLowerCase().trim();
      const textoCompleto =
        `${personaje.name || ""} ${personaje.house || ""} ${personaje.species || ""} ${personaje.gender || ""}`.toLowerCase();
      const coincideTexto = textoCompleto.includes(terminoBusqueda);
      return coincideCasa && coincideTexto;
    });

    return html`
      <h2>Personajes de Harry Potter</h2>
      <div class="filtros">
        <input
          type="text"
          placeholder="Buscar"
          .value="${this.textoBusqueda}"
          @input="${this.manejadorBusqueda}"
        />
        <select @change="${this.manejadorCasa}">
          <option value="todas">Todas las casas</option>
          <option value="Gryffindor">Gryffindor</option>
          <option value="Hufflepuff">T Hufflepuff</option>
          <option value="Ravenclaw">Ravenclaw</option>
          <option value="Slytherin">Slytherin</option>
        </select>
      </div>
      <div class="cuadricula">
        ${personajesFiltrados.length > 0
          ? personajesFiltrados.map(
              (personaje) => html`
                <div class="ficha">
                  <img
                    src="${personaje.image || this.imagenPorDefecto}"
                    alt="${personaje.name || "personaje randoms"}"
                    @error="${(e) => (e.target.src = this.imagenPorDefecto)}"
                  />
                  <div>
                    <h3>${personaje.name}</h3>
                    <p><strong>Casa:</strong>${personaje.house}</p>
                    <p><strong>Especie:</strong>${personaje.species}</p>
                    <p><strong>Genero:</strong>${personaje.gender}</p>
                  </div>
                </div>
              `,
            )
          : html`<p>No se encontro ningun personaje</p>`}
      </div>
    `;
  }
}

customElements.define("harrypotter-api", HarryPotter);
