let carrito = [];

function agregarAlCarrito(nombreJuego) {
  carrito.push(nombreJuego);
  document.getElementById("contador").innerText = carrito.length;
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1); // Elimina el juego del arreglo
  document.getElementById("contador").innerText = carrito.length;
  actualizarCarrito(); // Actualiza la lista visual
}

function actualizarCarrito() {
  const items = document.getElementById("itemsCarrito");
  items.innerHTML = "";

  if (carrito.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Tu carrito está vacío 🛍️";
    items.appendChild(li);
    return;
  }

  carrito.forEach((juego, index) => {
    const li = document.createElement("li");
    li.textContent = juego;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑️ Eliminar";
    btnEliminar.classList.add("eliminar");
    btnEliminar.onclick = () => eliminarDelCarrito(index);

    li.appendChild(btnEliminar);
    items.appendChild(li);
  });
}

function mostrarCarrito() {
  const lista = document.getElementById("listaCarrito");
  actualizarCarrito(); // 🔄 Actualiza antes de mostrar
  lista.style.display = lista.style.display === "none" ? "block" : "none";
}

  function toggleCategorias() {
    let lista = document.getElementById("listaCategorias");
    lista.classList.toggle("open");
  }

function irCategoria(pagina) {
    window.location.href = pagina;
  }
  