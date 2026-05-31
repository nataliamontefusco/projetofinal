const alunos = [];

function cadastrarAluno(event) {
    event.preventDefault();

    try {

    let nomeAluno = document.getElementById("nome").value;
    let nomeResponsavel = document.getElementById("responsavel").value;
    let emailResponsavel = document.getElementById("email").value;
    let telefoneResponsavel = document.getElementById("telefone").value;
    
    if (!nomeAluno || !nomeResponsavel) {
        throw new Error("Preencha os campos obrigatórios!");
    }

    if (nomeAluno.length < 3) {
        throw new Error("O nome do aluno deve conter pelo menos 3 caracteres.");
    }

    if (nomeResponsavel.length < 3) {
        throw new Error("O nome do responsável deve conter pelo menos 3 caracteres.");
    }

    alunos.push({
        nome: nomeAluno,
        responsavel: nomeResponsavel,
        email: emailResponsavel,
        telefone: telefoneResponsavel,
        mediaFinal: null,
        frequencia: null,
        status: null,
        conceito: null,
        notas: []
    });

    alert(`Aluno ${nomeAluno} cadastrado com sucesso!`)
    console.log("Alunos cadastrados:", alunos);

    renderizarAlunos();
    event.target.reset();
}
    catch (error) {
        alert(error.message);
    }

}

function gerarBoletim(event) {
    event.preventDefault();
    alert("Gerando boletim... 📋")

    try {
        if (alunos.length === 0) {
            throw new Error("Nenhum aluno cadastrado! Por favor, cadastre um aluno antes de gerar o boletim.");
        }

    const n1 = Number(document.getElementById("nota1").value);
    const n2 = Number(document.getElementById("nota2").value);
    const n3 = Number(document.getElementById("nota3").value);
    const freq = Number(document.getElementById("frequencia").value);

    if (
    isNaN(n1) ||
    isNaN(n2) ||
    isNaN(n3) ||
    isNaN(freq)
) {
    throw new Error("Preencha todos os campos!");
}

    if (
        n1 < 0 || n1 > 10 ||
        n2 < 0 || n2 > 10 ||
        n3 < 0 || n3 > 10 ||
        freq < 0 || freq > 100
    ) {
        throw new Error("As notas devem estar entre 0 e 10, e a frequência entre 0% e 100%.");
    }


    const mediaFinal =
        ((n1 * 2) + (n2 * 3) + (n3 * 5)) / 10;

    let corNota = "black";

    let statusMap = new Map([
      ["aprovado","Aprovado 🤩"],
      ["recuperacao","Recuperação 🥴"],
      ["reprovadoNota","Reprovado por nota 🙁"],
      ["reprovadoFreq","Reprovado por frequência 😳"]
    ]);

    let status;
    if (mediaFinal >= 6 && freq >= 75)
        { status = "aprovado"; corNota = "green"; }
    else if (mediaFinal >= 6 && freq < 75) { status = "reprovadoFreq"; corNota = "red"; }
    else if (mediaFinal >= 4 && freq >= 75) { status = "recuperacao"; corNota = "orange"; }
    else { status = "reprovadoNota"; corNota = "red"; }

    let conceito;
    switch(true){
      case mediaFinal>=9: conceito="A"; break;
      case mediaFinal>=7: conceito="B"; break;
      case mediaFinal>=5: conceito="C"; break;
      default: conceito="D";
    }


    const alunoAtual = alunos[alunos.length - 1];

        alunoAtual.mediaFinal = mediaFinal;
        alunoAtual.frequencia = freq;
        alunoAtual.status = statusMap.get(status);
        alunoAtual.conceito = conceito;

document.getElementById("resultado").innerHTML = `
            <h3>Boletim de: ${alunoAtual.nome}</h3>

            <ul>
                <li>Prova 01 (Peso 2): ${n1.toFixed(1)}</li>
                <li>Prova 02 (Peso 3): ${n2.toFixed(1)}</li>
                <li>Prova 03 (Peso 5): ${n3.toFixed(1)}</li>
                <li>Frequência: ${freq.toFixed(1)}%</li>
                <li>Conceito: ${conceito}</li>
            </ul>

            <h2 style="color:${corNota}">
                Média Final: ${mediaFinal.toFixed(1)}
            </h2>

            <h3>Status: ${statusMap.get(status)}</h3>
        `;

        renderizarAlunos();

        event.target.reset();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

function renderizarAlunos(lista = alunos) {
    let tabela = document.getElementById("tabela-alunos");
    tabela.innerHTML = `
      <tr>
        <th>Aluno</th>
        <th>Responsável</th>
        <th>E-mail</th>
        <th>Telefone</th>
        <th>Média</th>
        <th>Frequência</th>
        <th>Status</th>
        <th>Conceito</th>
      </tr>
    `;

    for (const aluno of lista) {
        tabela.innerHTML += `
          <tr>
            <td>${aluno.nome}</td>
            <td>${aluno.responsavel}</td>
            <td>${aluno.email || "E-mail não informado"}</td>
            <td>${aluno.telefone || "-"}</td>
            <td>${aluno.mediaFinal?.toFixed?.(1) ?? "-"}</td>
            <td>${aluno.frequencia?.toFixed?.(1) ?? "-"}%</td>
            <td>${aluno.status ?? "-"}</td>
            <td>${aluno.conceito ?? "-"}</td>
          </tr>
        `;
    }
}

function filtrarAlunos(event) {
    event.preventDefault();
    alert("Filtrando alunos... 🔍")

    let termo = document.getElementById("busca")
    .value
    .trim()
    .toLowerCase();

        if (termo === "") {
        alert("Digite um termo para buscar!");
        renderizarAlunos();
        return;
        }

    console.log("Termo digitado:", termo);
    console.log("Alunos cadastrados:", alunos);

    let filtrados = alunos.filter(aluno =>
        aluno.nome.toLowerCase().includes(termo)
    );

console.log("Filtrados:", filtrados);

if (filtrados.length === 0) {
    alert("Nenhum aluno encontrado!");
    renderizarAlunos();
    return;
}

renderizarAlunos(filtrados);

}

window.onload = function() {
    renderizarAlunos();
};

function desafioMatematico() {

    if (alunos.length === 0) {
        alert("Cadastre um aluno primeiro!");
        return;
    }

    let aluno = alunos[alunos.length - 1];

    if (aluno.mediaFinal === null) {
        alert("Gere o boletim do aluno antes de iniciar o desafio!");
        return;
    }

    let numero1 = Math.floor(Math.random() * 10) + 1;
    let numero2 = Math.floor(Math.random() * 10) + 1;

    let respostaCorreta = numero1 * numero2;

    let respostaUsuario = prompt(
        `Quanto é ${numero1} x ${numero2}?`
    );

    if (Number(respostaUsuario) === respostaCorreta) {

        aluno.mediaFinal += 0.5;

        if (aluno.mediaFinal > 10) {
            aluno.mediaFinal = 10;
        }

        if (aluno.mediaFinal >= 6 && aluno.frequencia >= 75) {
            aluno.status = "Aprovado 🤩";
        } else if (aluno.mediaFinal >= 4 && aluno.frequencia >= 75) {
            aluno.status = "Recuperação 🥴";
        } else if (aluno.frequencia < 75) {
            aluno.status = "Reprovado por frequência 😳";
        } else {
            aluno.status = "Reprovado por nota 🙁";
        }

        if (aluno.mediaFinal >= 9) {
            aluno.conceito = "A";
        } else if (aluno.mediaFinal >= 7) {
            aluno.conceito = "B";
        } else if (aluno.mediaFinal >= 5) {
            aluno.conceito = "C";
        } else {
            aluno.conceito = "D";
        }

        document.getElementById("resultadoDesafio").innerHTML = `
            <h3>🎉 Acertou! 🎉</h3>
            <p>Bônus de 0.5 ponto aplicado.</p>
            <p>Nova média: ${aluno.mediaFinal.toFixed(1)}</p>
        `;

    } else {

        document.getElementById("resultadoDesafio").innerHTML = `
            <h3>❌ Errou! ❌ </h3>
            <p>A resposta correta era ${respostaCorreta}.</p>
            <p>Média mantida: ${aluno.mediaFinal.toFixed(1)}</p>
        `;
    }

    renderizarAlunos();

}
