// JS
const circulo = document.getElementById("miCirculo");
circulo.addEventListener("click", abrirModal);

function abrirModal() {
  document.getElementById("contactoModal").style.display = "block";
}

function cerrarModal() {
  document.getElementById("contactoModal").style.display = "none";
}

