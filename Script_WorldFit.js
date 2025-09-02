// Pega todos os links
const links = document.querySelectorAll("#navBar a");

links.forEach(link => {
  link.addEventListener("click", () => {
    // Remove a classe de todos
    links.forEach(l => l.classList.remove("ativo"));
    // Adiciona no clicado
    link.classList.add("ativo");
  });
});
