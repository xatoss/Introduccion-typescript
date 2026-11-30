/*
Lee de localStorage la clave tema. Si no existe, usa 'claro' por defecto. Después busca el elemento
#cambiar-tema y asóciale un evento click sin usar el operador.
*/
const tema = localStorage.getItem("tema") ?? "claro";

const boton = document.querySelector("#cambiar-tema");

boton?.addEventListener("click", () => {
  console.log(tema);
});
