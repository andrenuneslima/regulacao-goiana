const dadosSaude = [
  // ESPECIALIDADES MÉDICAS COMPLETAS (Documento Oficial)
  {
    esp: "ANGIOLOGISTA / VASCULAR",
    local: "PNSV / TEJUCUPAPO",
    prof: "Miriam (Qua); Paloma (Sex)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "CLINICA MÉDICA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Jessica, Geyhsy, Paula, Ryan",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "CARDIOLOGISTA",
    local: "PNSV / TEJUCUPAPO / Ponta de Pedra",
    prof: "Nathalia, Jose Neto, Marcus, Lorena",
    fila: 89,
    tempo: 10,
  },
  {
    esp: "CARDIOLOGISTA PEDIATRICO",
    local: "CASA CRESCER",
    prof: "Thayane (Qui)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "CIRURGIA GERAL (PEQUENAS)",
    local: "UPINHA / Ponta de Pedra",
    prof: "Diana; Israel",
    fila: 142,
    tempo: 45,
  },
  {
    esp: "DERMATOLOGISTA",
    local: "PNSV / TEJUCUPAPO / CSM",
    prof: "Renata*; Maira; Katarine",
    fila: 54,
    tempo: 10,
  },
  {
    esp: "ENDOCRINOLOGISTA",
    local: "PNSV / TEJUCUPAPO / CSM",
    prof: "Amanda; Frederico; Ana Eduarda",
    fila: 116,
    tempo: 15,
  },
  {
    esp: "ENDOCRINOLOGISTA PEDIATRICO",
    local: "PNSV",
    prof: "Livia (Qua)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "GASTRO / HEPATOLOGISTA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Bruno**; Clarissa",
    fila: 28,
    tempo: 0,
  },
  {
    esp: "GERIATRIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Beatriz (Seg)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "GINECOLOGIA",
    local: "CSM",
    prof: "Maisa, Ana Luisa, Edinilza, Leticia",
    fila: 97,
    tempo: 15,
  },
  {
    esp: "INSERÇÃO DE DIU",
    local: "CSM",
    prof: "Ana Luisa (Qui)",
    fila: 15,
    tempo: 60,
  },
  { esp: "MASTOLOGIA", local: "CSM", prof: "Wiviane (Ter)", fila: 0, tempo: 0 },
  {
    esp: "NEONATOLOGIA",
    local: "CASA CRESCER",
    prof: "Marina (Qui)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "NEUROCIRURGIÃO",
    local: "PNSV",
    prof: "Thailane (Ter) - Lic. Maternidade",
    fila: 16,
    tempo: "---",
  },
  {
    esp: "NEUROLOGISTA",
    local: "PNSV",
    prof: "Lindair (Seg)",
    fila: 1024,
    tempo: 300,
  },
  {
    esp: "NEUROLOGISTA PEDIATRICO",
    local: "PNSV / CASA CRESCER",
    prof: "Waleska, Lievin, Lindair, Windsa",
    fila: 853,
    tempo: 120,
  },
  {
    esp: "NUTRICIONISTA",
    local: "PNSV / TEJUCUPAPO / CSM / CASA CRESCER",
    prof: "Simony, Elayne, Marcilia",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "ORTOPEDIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Ramon, Kauan, Clodoveu",
    fila: 557,
    tempo: 40,
  },
  {
    esp: "OTORRINOLARINGOLOGIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Leopoldo (Qui); Marcelo (Sex)",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "OFTALMOLOGIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Claudomiro, Natalia, Thaina, Camila",
    fila: 1409,
    tempo: 90,
  },
  {
    esp: "PEDIATRIA",
    local: "PNSV / TEJUCUPAPO / CASA CRESCER",
    prof: "Rosane, Sonia, Sara, Thalita",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "PNEUMOLOGISTA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Camila (Sex)",
    fila: 10,
    tempo: 5,
  },
  {
    esp: "PNEUMOLOGISTA PEDIATRICO",
    local: "CASA CRESCER",
    prof: "Amanda (Afastada)",
    fila: 0,
    tempo: "---",
  },
  {
    esp: "PROCTOLOGISTA",
    local: "PNSV",
    prof: "Patricia (Qua)",
    fila: 39,
    tempo: 15,
  },
  {
    esp: "PRÉ-NATAL DE ALTO RISCO",
    local: "CSM",
    prof: "Ana Maria, Mayara",
    fila: 5,
    tempo: 5,
  },
  {
    esp: "PSIQUIATRIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Aline, Gabrielle, Polyanna",
    fila: 1058,
    tempo: 75,
  },
  {
    esp: "PSIQUIATRIA PEDIATRICA",
    local: "PNSV / CASA CRESCER",
    prof: "Gabriela, Rodrigo, Jose Augusto",
    fila: 0,
    tempo: 0,
  },
  {
    esp: "REUMATOLOGIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Ana Valeska, Clara",
    fila: 99,
    tempo: 15,
  },
  {
    esp: "UROLOGIA",
    local: "PNSV / TEJUCUPAPO",
    prof: "Marfran (Qui)",
    fila: 309,
    tempo: 90,
  },
  {
    esp: "UROGINECOLOGISTA",
    local: "CSM",
    prof: "Ana Luisa (Qui)",
    fila: 0,
    tempo: 0,
  },

  // EXAMES (Documento Oficial)
  {
    esp: "COLONOSCOPIA",
    local: "UPINHA",
    prof: "Marcelo, Daniel",
    fila: 198,
    tempo: 90,
  },
  {
    esp: "ECOCARDIOGRAMA",
    local: "UPINHA",
    prof: "Jonathas (Ter)",
    fila: 838,
    tempo: 300,
  },
  {
    esp: "ENDOSCOPIA",
    local: "UPINHA / Ponta de Pedra",
    prof: "Ricardo, Henrique, Silvio",
    fila: 27,
    tempo: 10,
  },
  {
    esp: "EXAMES OFTALMOLÓGICOS*",
    local: "PNSV",
    prof: "Claudomiro (Qui)",
    fila: 755,
    tempo: 120,
  },
  {
    esp: "USG (Ultrassonografia)**",
    local: "Rede Municipal (Vários)",
    prof: "Equipe de Radiologia",
    fila: 7473,
    tempo: 150,
  },
];

function iniciarSistema() {
  const landing = document.getElementById("landingPage");
  const app = document.getElementById("app");

  if (landing && app) {
    landing.style.display = "none";
    app.classList.remove("hidden");
    renderizar(dadosSaude);

    // Correção do ID: removido o '#' que estava no HTML
    const target = document.getElementById("dados");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }
}

function renderizar(lista) {
  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = lista
    .map(
      (item) => `
        <tr>
            <td><strong>${item.esp}</strong></td>
            <td>${item.local}</td>
            <td>${item.prof}</td>
            <td style="font-weight: bold; color: ${item.fila > 500 ? "red" : "green"}">${item.fila}</td>
            <td>${item.tempo} dias</td>
        </tr>
    `,
    )
    .join("");
}

function filtrar() {
  // 1. Captura os valores dos inputs
  const termoEspecialidade = document
    .getElementById("inputBusca")
    .value.toLowerCase();
  const termoLocal = document.getElementById("filtroLocal").value.toLowerCase();

  // 2. Seleciona todas as linhas da tabela (exceto o cabeçalho)
  const linhas = document.querySelectorAll("#corpoTabela tr");

  // 3. Percorre cada linha decidindo se ela deve aparecer ou sumir
  linhas.forEach((linha) => {
    // Pega o texto da coluna Especialidade (1ª) e Local (2ª)
    const textoEspecialidade = linha.cells[0].textContent.toLowerCase();
    const textoLocal = linha.cells[1].textContent.toLowerCase();

    // Verifica se os termos digitados existem naquela linha específica
    const atendeEspecialidade = textoEspecialidade.includes(termoEspecialidade);
    const atendeLocal = textoLocal.includes(termoLocal);

    // Se atender aos dois filtros, mostra a linha. Se não, esconde.
    if (atendeEspecialidade && atendeLocal) {
      linha.style.display = "";
    } else {
      linha.style.display = "none";
    }
  });
}

function voltar() {
  window.location.reload();
}
