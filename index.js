const selectEstados = document.getElementById("estados");
const selectCidades = document.getElementById("cidades");
const botaoEnviar = document.getElementById("botaoEnviar");
const campoTexto = document.getElementById("texto");
const areaTexto = document.getElementById("resultadoTexto");
const areaSelect = document.getElementById("resultadoSelect");

selectEstados.addEventListener("change", function () {

    selectCidades.innerHTML = "<option>Selecione uma cidade</option>";

    var cidades = [];

    if (selectEstados.value === "pe") {
        cidades = ["Recife", "Olinda", "Caruaru", "Jaboatão dos Guararapes"];
    }
    if (selectEstados.value === "al") {
        cidades = ["Maceió", "Arapiraca", "Palmeira dos Índios"];
    }
    if (selectEstados.value === "ba") {
        cidades = ["Salvador", "Feira de Santana", "Porto Seguro"];
    }

    for (var i = 0; i < cidades.length; i++) {
        var opcao = document.createElement("option");
        opcao.value = cidades[i];
        opcao.textContent = cidades[i];
        selectCidades.appendChild(opcao);
    }

});

botaoEnviar.addEventListener("click", function () {
    var textoDigitado = campoTexto.value;

    if (textoDigitado === "") {
        return;
    }

    areaTexto.innerHTML = "";

    var paragrafo = document.createElement("p");
    paragrafo.textContent = textoDigitado;
    paragrafo.className = "texto-gerado";

    var botaoEditar = document.createElement("button");
    botaoEditar.innerHTML = '<i class="bi bi-pencil-square"></i>';
    botaoEditar.className = "btn btn-editar btn-sm me-2";

    var botaoExcluir = document.createElement("button");
    botaoExcluir.innerHTML = '<i class="bi bi-x-lg"></i>';
    botaoExcluir.className = "btn btn-danger btn-sm";

    areaTexto.appendChild(paragrafo);
    areaTexto.appendChild(botaoEditar);
    areaTexto.appendChild(botaoExcluir);

    campoTexto.value = "";

    botaoExcluir.addEventListener("click", function () {
        areaTexto.innerHTML = "";
    });

    botaoEditar.addEventListener("click", function () {
        campoTexto.value = paragrafo.textContent;
        areaTexto.innerHTML = "";
    });
});

selectCidades.addEventListener("change", function () {
    var estadoSelecionado = selectEstados.options[selectEstados.selectedIndex].text;
    var cidadeSelecionada = selectCidades.options[selectCidades.selectedIndex].text;

    if (estadoSelecionado !== "Selecione um estado" && cidadeSelecionada !== "Selecione uma cidade") {

        areaSelect.innerHTML = "";

        var paragrafo = document.createElement("p");
        paragrafo.textContent = estadoSelecionado + " - " + cidadeSelecionada;
        paragrafo.className = "texto-gerado";

        var botaoEditarSelect = document.createElement("button");
        botaoEditarSelect.innerHTML = '<i class="bi bi-pencil-square"></i>';
        botaoEditarSelect.className = "btn btn-editar btn-sm me-2";

        var botaoExcluirSelect = document.createElement("button");
        botaoExcluirSelect.innerHTML = '<i class="bi bi-x-lg"></i>';
        botaoExcluirSelect.className = "btn btn-danger btn-sm";

        areaSelect.appendChild(paragrafo);
        areaSelect.appendChild(botaoEditarSelect);
        areaSelect.appendChild(botaoExcluirSelect);

        botaoEditarSelect.addEventListener('click', function () {
            
        })

        botaoExcluirSelect.addEventListener("click", function () {
            areaSelect.innerHTML = "";
            selectEstados.selectedIndex = 0;
            selectCidades.innerHTML = "<option>Selecione uma cidade</option>";
        });

    }
});

