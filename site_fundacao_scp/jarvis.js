/* =====================================================
   BANCO DE DADOS DOS SCPs
===================================================== */

const scpDatabase = {


    "173": {

        name:
            "SCP-173",

        title:
            "A ESCULTURA",

        class:
            "EUCLID",

        threat:
            "███████░░░",

        image:
            "imagensScps/Scp 173.jfif",

        description:
            "Uma entidade anômala de aparência humanoide. Seu comportamento apresenta uma característica crítica: o movimento parece ocorrer quando a observação visual direta é interrompida.",

        protocol:
            "Mantenha observação direta sempre que possível. Coordene qualquer movimento ou piscada entre os membros da equipe."
    },


    "682": {

        name:
            "SCP-682",

        title:
            "RÉPTIL DIFÍCIL DE DESTRUIR",

        class:
            "KETER",

        threat:
            "██████████",

        image:
            "imagensScps/transferir.jfif",

        description:
            "Uma criatura reptiliana extremamente resistente, inteligente e hostil. Sua capacidade de adaptação torna a contenção uma tarefa de alto risco.",

        protocol:
            "Mantenha a entidade em contenção permanente. Não tente contato sem autorização de pessoal especializado."
    },


    "1000": {

        name:
            "SCP-1000",

        title:
            "PÉ-GRANDE",

        class:
            "KETER",

        threat:
            "████████░░",

        image:
            "imagensScps/macaco.jfif",

        description:
            "Espécie primata anômala associada a registros históricos e eventos relacionados à evolução humana.",

        protocol:
            "Não estabeleça contato sem autorização. Todas as manifestações devem ser comunicadas imediatamente."
    },


    "005": {

        name:
            "SCP-005-INT",

        title:
            "O SUBMARINO",

        class:
            "THAUMIEL",

        threat:
            "██████░░░░",

        image:
            "imagensScps/Submarino.jfif",

        description:
            "Uma estrutura submarina anômala de proporções extraordinárias cuja composição e origem permanecem parcialmente desconhecidas.",

        protocol:
            "Uso restrito ao pessoal autorizado pela Fundação."
    },


    "3000": {

        name:
            "SCP-3000",

        title:
            "ANANTASHESHA",

        class:
            "THAUMIEL",

        threat:
            "████████░░",

        image:
            "imagensScps/SCP-3000.jfif",

        description:
            "Uma entidade aquática colossal associada a alterações cognitivas, perda de memória e outros efeitos psicológicos.",

        protocol:
            "Não se aproxime da entidade. Qualquer exposição deve ser imediatamente comunicada."
    },


    "4005": {

        name:
            "SCP-4005",

        title:
            "A LANTERNA",

        class:
            "APOLLYON",

        threat:
            "██████████",

        image:
            "imagensScps/lanterna.jfif",

        description:
            "Um objeto aparentemente comum associado a fenômenos visuais e efeitos cognitivos anômalos.",

        protocol:
            "Evite observação prolongada e siga os protocolos de contenção estabelecidos."
    },


    "096": {

        name:
            "SCP-096",

        title:
            "O HOMEM TÍMIDO",

        class:
            "EUCLID",

        threat:
            "█████████░",

        image:
            "imagensScps/096.jfif",

        description:
            "Uma entidade humanoide extremamente sensível à observação de seu rosto.",

        protocol:
            "NÃO OBSERVE O ROSTO DA ENTIDADE. Evite imagens, gravações ou qualquer forma de exposição visual."
    },


    "106": {

        name:
            "SCP-106",

        title:
            "O HOMEM IDOSO",

        class:
            "KETER",

        threat:
            "█████████░",

        image:
            "imagensScps/106.jfif",

        description:
            "Uma entidade humanoide anômala capaz de atravessar superfícies e acessar um ambiente extradimensional.",

        protocol:
            "Não confie em portas ou paredes durante uma manifestação. Mantenha distância e aguarde as equipes de contenção."
    },


    "3008": {

        name:
            "SCP-3008",

        title:
            "IKEA INFINITA",

        class:
            "KETER",

        threat:
            "████████░░",

        image:
            "imagensScps/3008.jfif",

        description:
            "Uma estrutura comercial cujo interior apresenta dimensões incompatíveis com o espaço exterior.",

        protocol:
            "Procure abrigo, conserve recursos e evite entidades hostis durante períodos de baixa iluminação."
    },


    "6666": {

        name:
            "SCP-6666",

        title:
            "A ÁRVORE COLOSSAL",

        class:
            "THAUMIEL",

        threat:
            "██████████",

        image:
            "imagensScps/6666.png",

        description:
            "Uma estrutura colossal localizada em uma região remota. Sua escala ultrapassa qualquer estrutura biológica conhecida.",

        protocol:
            "Não entre na área de contenção sem equipamento apropriado e autorização."
    },


    "4971": {

        name:
            "SCP-4971 △",

        title:
            "O CERVO",

        class:
            "THAUMIEL",

        threat:
            "█████████░",

        image:
            "imagensScps/4971.png",

        description:
            "Uma entidade anômala associada a fenômenos rituais e manifestações em ambientes florestais.",

        protocol:
            "Não tente estabelecer contato. Informe imediatamente qualquer manifestação da entidade."
    },


    "2317": {

        name:
            "SCP-2317",

        title:
            "O PORTAL",

        class:
            "APOLLYON",

        threat:
            "██████████",

        image:
            "imagensScps/2317.jfif",

        description:
            "Uma passagem que conduz a um ambiente desconhecido e apresenta uma conexão com uma entidade de grande escala.",

        protocol:
            "Acesso extremamente restrito. Não atravesse a passagem sem autorização."
    }

};



/* =====================================================
   ELEMENTOS
===================================================== */

const searchInput =
    document.getElementById("scpSearch");

const searchButton =
    document.getElementById("searchButton");

const noResults =
    document.getElementById("noResults");

const databaseStatus =
    document.getElementById("databaseStatus");



/* =====================================================
   PESQUISA
===================================================== */

function normalizeSearch(value) {
    return String(value || "")
        .toLocaleLowerCase("pt-BR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function searchDatabase() {
    if (!searchInput) return;

    const search = normalizeSearch(searchInput.value);
    const cards = document.querySelectorAll(".scp-card");
    let found = 0;

    cards.forEach(card => {
        const searchableText = normalizeSearch(
            `${card.dataset.name || ""} ${card.dataset.scp || ""} ${card.textContent || ""}`
        );
        const matches = searchableText.includes(search);

        card.style.display = matches ? "" : "none";
        if (matches) found++;
    });

    if (noResults) noResults.style.display = found === 0 ? "block" : "none";
    if (databaseStatus) {
        databaseStatus.textContent = found === 0
            ? "PESQUISA NO BANCO DE DADOS FALHOU // 0 REGISTROS ENCONTRADOS"
            : `BANCO DE DADOS DISPONÍVEL // ${found} REGISTROS ENCONTRADOS`;
    }
}



/* =====================================================
    BOTÃO DE PESQUISA
===================================================== */

if (searchButton) searchButton.addEventListener("click", searchDatabase);



/* =====================================================
   ENTER PARA PESQUISAR
===================================================== */

if (searchInput) searchInput.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            searchDatabase();
        }

    }
);



/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("scpModal");


const closeModal =
    document.getElementById("closeModal");


const modalSCP =
    document.getElementById("modalSCP");


const modalImage =
    document.getElementById("modalImage");


const modalClass =
    document.getElementById("modalClass");


const modalThreat =
    document.getElementById("modalThreat");


const modalDescription =
    document.getElementById("modalDescription");


const modalProtocol =
    document.getElementById("modalProtocol");



/* =====================================================
   ABRIR ARQUIVO
===================================================== */

document.querySelectorAll(
    ".access-button"
).forEach(button => {


    button.addEventListener(
        "click",
        () => {


            const id =
                button.dataset.scp;


            const data =
                scpDatabase[id];


            if (!data)
                return;


            modalSCP.textContent =
                data.name +
                " // " +
                data.title;


            modalImage.src =
                data.image;


            modalImage.alt =
                data.name;


            modalClass.textContent =
                data.class;


            modalThreat.textContent =
                data.threat;


            modalDescription.textContent =
                data.description;


            modalProtocol.textContent =
                data.protocol;


            modal.classList.add(
                "active"
            );


            document.body.style.overflow =
                "hidden";

        }
    );

});



/* =====================================================
   FECHAR MODAL
===================================================== */

function closeDatabase() {

    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";
}


if (closeModal) closeModal.addEventListener("click", closeDatabase);



/* =====================================================
   CLICAR FORA
===================================================== */

if (modal) modal.addEventListener(
    "click",
    event => {

        if (
            event.target === modal
        ) {

            closeDatabase();
        }

    }
);



/* =====================================================
   ESC
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape" && modal && modal.classList.contains("active")) {
            closeDatabase();
        }

    }
);



/* =====================================================
   TELA DE ACESSO
===================================================== */

const accessScreen =
    document.getElementById(
        "accessScreen"
    );


const enterDatabase =
    document.getElementById(
        "enterDatabase"
    );


if (enterDatabase && accessScreen) enterDatabase.addEventListener(
    "click",
    () => {


        enterDatabase.textContent =
            "[ TEM CERTEZA? ]";


        enterDatabase.classList.add(
            "warning-state"
        );


        setTimeout(() => {

            enterDatabase.textContent =
                "[ TARDE DEMAIS ]";

        }, 1200);


        setTimeout(() => {

            document.body.classList.add(
                "system-error"
            );

        }, 1700);


        setTimeout(() => {

            accessScreen.classList.add(
                "hidden"
            );


            document.body.classList.remove(
                "system-error"
            );


            document.body.style.overflow =
                "";

        }, 2600);

    }
);



/* =====================================================
    MENSAGENS ALEATÓRIAS DO SISTEMA
===================================================== */

const systemMessage =
    document.getElementById(
        "systemMessage"
    );


const systemMessages = [

    "STATUS DO SISTEMA: NORMAL",

    "SISTEMA DE CONTENÇÃO: OPERACIONAL",

    "TODOS OS SETORES: SEGUROS",

    "SINAL: ESTÁVEL",

    "VIGILÂNCIA: ATIVA",

    "NENHUMA ATIVIDADE ANÔMALA DETECTADA",

    "INTEGRIDADE DOS REGISTROS: 98%",

    "ACESSOS NÃO AUTORIZADOS: NENHUM",

    "........",

    "POR QUE VOCÊ AINDA ESTÁ AQUI?",

    "ORIGEM DO SINAL: DESCONHECIDA",

    "SETOR 04: SEM RESPOSTA",

    "NÃO CONFIE NO BANCO DE DADOS",

    "ALGO ESTÁ ERRADO",

    "STATUS DA CONTENÇÃO: DESCONHECIDO"

];


setInterval(() => {


    const random =
        systemMessages[
            Math.floor(
                Math.random() *
                systemMessages.length
            )
        ];


    if (!systemMessage) return;

    systemMessage.textContent =
        random;


    if (

        random.includes(
            "DESCONHECIDA"
        )

        ||

        random.includes(
            "ERRADO"
        )

        ||

        random.includes(
            "NÃO CONFIE"
        )

        ||

        random.includes(
            "POR QUE"
        )

    ) {

        systemMessage.classList.add(
            "warning"
        );

    }

    else {

        systemMessage.classList.remove(
            "warning"
        );
    }


}, 6000);