// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
    let result              = document.getElementById("resultado");

    if (!dadosPreenchidos()){
       
        return false
    }
    
    let resultadoAprovacao  = validacoesForm();

    result.innerHTML = resultadoAprovacao.mensagem;
    result.classList.add(resultadoAprovacao.passou ? "apto" : "inapto");
    result.classList.remove(resultadoAprovacao.passou ? "inapto" : "apto");
}

function dadosPreenchidos(){
    if (
        validarIdade() &&
        validarHorasVoo() &&
        validarNotaPsicologica()
    ){
        return true;
    } else {
        return false;
    }
}

function habilitaDesabilitaBotao(){
    let botaoAvaliar        = document.getElementById("botaoAvaliar");
    let idade               = document.getElementById("idade").value;
    let horasVoo            = document.getElementById("horasVoo").value;
    let notaPsicologica     = document.getElementById("notaPsicologica").value;

    if (validacaoNull(idade) || validacaoNull(horasVoo) || validacaoNull(notaPsicologica)){
        botaoAvaliar.classList.add("disable");
    } else {
        botaoAvaliar.classList.remove("disable");
    }
}

function validarIdade(){
    let idade               = document.getElementById("idade");
    let erroIdade           = document.getElementById("erroIdade");
    habilitaDesabilitaBotao();

    if (validacaoNull(idade.value)){
        idade.classList.add("invalid")
        erroIdade.innerHTML = "Idade é obrigatoria";
        return false;
    } else {
        idade.classList.remove("invalid")
        erroIdade.innerHTML = "";
        return true;
    }
}

function validarHorasVoo(){
    let horasVoo            = document.getElementById("horasVoo");
    let erroVoo             = document.getElementById("erroVoo");
    habilitaDesabilitaBotao();

    if (validacaoNull(horasVoo.value)){
        horasVoo.classList.add("invalid")
        erroVoo.innerHTML = "Horas de voo é obrigatoria";
        return false;
    } else {
        horasVoo.classList.remove("invalid")
        erroVoo.innerHTML = "";
        return true;
    }
}

function validarNotaPsicologica(){
    let notaPsicologica     = document.getElementById("notaPsicologica");
    let erroPsicologico     = document.getElementById("erroPsicologico");
    habilitaDesabilitaBotao();
    
    if (validacaoNull(notaPsicologica.value)){
        notaPsicologica.classList.add("invalid")
        erroPsicologico.innerHTML = "Nota psicologica é obrigatoria";
        return false;
    } 


    if (notaPsicologica.value > 10 || notaPsicologica.value < 0){
        notaPsicologica.classList.add("invalid")
        erroPsicologico.innerHTML = "Nota psicologica deve estar entre 0 e 10.";
        return false;
    } 


    notaPsicologica.classList.remove("invalid")
    erroPsicologico.innerHTML = "";
    return true;
}

function validacaoNull(dado){
    if (dado === null) return true;
    if (dado === undefined) return true;
    if (dado === '') return true;

    return false;
}

function validacoesForm(){
    let idade               = document.getElementById("idade").value;

    if (idade < 25 || idade > 45){
        return { "mensagem" : "Repovado: Idade não permitida", "passou" : false};
    }

    let horasVoo            = document.getElementById("horasVoo").value;
    
    if (horasVoo < 1000){
        return { "mensagem" : "Repovado: Horas de voo não permitidas", "passou" : false};
    } 

    let notaPsicologica     = document.getElementById("notaPsicologica").value;

    if (notaPsicologica < 8) {
        return { "mensagem" : "Repovado: Nota psicologica não permitida", "passou" : false};
    }

    return { "mensagem" : "Candidato Aprovado", "passou" : true};
}
