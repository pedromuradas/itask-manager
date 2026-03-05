class Tarefa {
    constructor(nome, descricao) {
        this.nome = nome;
        this.descricao = descricao;
        this.data = new Date();
    }
}
const nome = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const btn_adicionar = document.getElementById("btn_adicionar");
const lista_tarefas = document.getElementById("lista_tarefas");
btn_adicionar.addEventListener("click", function () {
    const t1 = new Tarefa(nome.value, descricao.value);
    const li = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = `${t1.nome} - ${t1.descricao} - ${t1.data.toLocaleString('pt-BR')}`;
    li.appendChild(texto);
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    li.appendChild(checkbox);
    lista_tarefas.appendChild(li);
    nome.value = "";
    descricao.value = '';
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            li.classList.add("concluida");
        }
        else
            li.classList.remove("concluida");
    });
});
export {};
