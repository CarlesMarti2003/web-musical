const carrusel = document.querySelector(".carrusel");
const lista = carrusel.querySelector("#platos");
const platos = Array.from(lista.children);
const anterior = carrusel.querySelector(".anterior");
const siguiente = carrusel.querySelector(".siguiente");
const indicadores = carrusel.querySelector(".indicadores");

const puntos = platos.map((plato, indice) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.setAttribute("aria-label", "Mostrar " + plato.querySelector("h3").textContent);
    punto.addEventListener("click", () => mostrar(indice));
    indicadores.append(punto);
    return punto;
});

// La distancia entre platos incluye el espacio que deja el CSS.
function paso() {
    return platos.length > 1 ? platos[1].offsetLeft - platos[0].offsetLeft : 1;
}

function ultimoInicio() {
    return Math.round((lista.scrollWidth - lista.clientWidth) / paso());
}

let posicion = 0;

function actualizar() {
    posicion = Math.round(lista.scrollLeft / paso());
    anterior.setAttribute("aria-disabled", posicion <= 0);
    siguiente.setAttribute("aria-disabled", posicion >= ultimoInicio());
    puntos.forEach((punto, i) => punto.setAttribute("aria-current", i === posicion));
}

function mostrar(indice) {
    posicion = Math.max(0, Math.min(indice, ultimoInicio()));
    lista.scrollTo({ left: posicion * paso() });
}

anterior.hidden = siguiente.hidden = false;
anterior.addEventListener("click", () => mostrar(posicion - 1));
siguiente.addEventListener("click", () => mostrar(posicion + 1));
carrusel.addEventListener("keydown", (evento) => {
    if (evento.altKey || evento.ctrlKey || evento.metaKey) return;
    switch (evento.key) {
        case "ArrowLeft": mostrar(posicion - 1); break;
        case "ArrowRight": mostrar(posicion + 1); break;
        case "Home": mostrar(0); break;
        case "End": mostrar(ultimoInicio()); break;
        default: return;
    }
    evento.preventDefault();
});

// Mantén el destino durante la animación para admitir pulsaciones seguidas.
let finDeMovimiento;
lista.addEventListener("scroll", () => {
    clearTimeout(finDeMovimiento);
    finDeMovimiento = setTimeout(actualizar, 90);
});
new ResizeObserver(actualizar).observe(lista);
actualizar();
