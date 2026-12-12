

const CHAVE_STORAGE = "Minhas_tarefas";

const formulario = document.getElementById("form-tarefas");
const input = document.getElementById("input-tarefa");
const lista = document.getElementById("lista-tarefas");


let tarefas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];


function salvarTarefas() {

    localStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify(tarefas)
    );

}


function renderizarTarefas() {

 
    lista.innerHTML = "";

    if (tarefas.length === 0) {

        const mensagem = document.createElement("li");

        mensagem.className = "vazio";
        mensagem.textContent = "Nenhuma tarefa cadastrada.";

        lista.appendChild(mensagem);

        return;
    }

    tarefas.forEach((tarefa) => {

        const li = document.createElement("li");

        const label = document.createElement("label");
        label.className = "tarefa-label";

        
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", () => {
            alterarTarefa(tarefa.id);
        });

       
        const span = document.createElement("span");

        span.textContent = tarefa.texto;

        if (tarefa.concluida) {
            span.classList.add("concluida");
        }

        
        label.appendChild(checkbox);
        label.appendChild(span);

      
        const btnRemover = document.createElement("button");

        btnRemover.type = "button";
        btnRemover.className = "btn-remover";
        btnRemover.textContent = "Excluir";

        btnRemover.addEventListener("click", () => {
            removerTarefa(tarefa.id);
        });

       
        li.appendChild(label);
        li.appendChild(btnRemover);

        
        lista.appendChild(li);

    });

}

function adicionarTarefa(texto) {

    const novaTarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    renderizarTarefas();

}


function alterarTarefa(id) {

    tarefas = tarefas.map((tarefa) => {

        return tarefa.id === id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa;

    });

    salvarTarefas();
    renderizarTarefas();

}


function removerTarefa(id) {

    tarefas = tarefas.filter((tarefa) => {
        return tarefa.id !== id;
    });

    salvarTarefas();
    renderizarTarefas();

}


formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const texto = input.value.trim();

    if (texto === "") {
        return;
    }

    adicionarTarefa(texto);

    input.value = "";
    input.focus();

});


renderizarTarefas();