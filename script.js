function ativar() {
  document.body.classList.toggle("jedi");

  let t = document.getElementById("texto");
  t.innerText = t.innerText === "Modo Normal"
    ? "Modo Jedi Ativado"
    : "Modo Normal";
}