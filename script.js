const projetos = [
  "Sistema de Coleta Seletiva",
  "Site Educacional",
  "Aplicativo de Meio Ambiente"
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const item = document.createElement("li");
  item.textContent = projeto;
  lista.appendChild(item);
});