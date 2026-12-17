// Aqui crearé un script que faci que quan cliqui al botó del mode, canviï el mode de la pàgina a fosc i viceversa
const botomode = document.getElementById("estil");
const estilprincipal = document.getElementById("estilprincipal");
const estilfosc = document.getElementById("estilfosc");

botomode.addEventListener("click", () => {
    if (estilfosc.disabled) {
        estilfosc.disabled = false;
        estilprincipal.disabled = true;
        botomode.textContent = "⋆.˚ ☀ .⭒˚";
    } else {
        estilfosc.disabled = true;
        estilprincipal.disabled = false;
        botomode.textContent = "⋆.˚ ☾ .⭒˚";
    }   
});

// Això servirà per agafar els meus repositoris i mostrar-los al portfoli

// Aquí guardarem tots els projectes un cop els haguem descarregat,
// així no els hem de tornar a demanar cada cop que filtrem
let projectesPortfoli = [];

fetch("https://api.github.com/users/juliarizo/repos")
    .then(resposta => resposta.json())
    .then(projectes => {

        // Ens quedem només amb els projectes que tinguin el topic "portfolio-project"
        projectesPortfoli = projectes.filter(projecte =>
            projecte.topics.includes("portfolio-project")
        );

        // Els mostrem tots la primera vegada (sense cap filtre)
        mostrarProjectes(projectesPortfoli);
    });

// Aquesta funció mostra a la pantalla la llista de projectes que li passem
function mostrarProjectes(llista) {

    const contenidor = document.getElementById("llista-projectes");

    // Buidem el contenidor abans de tornar a omplir-lo
    contenidor.innerHTML = "";

    llista.forEach(projecte => {
        const tarjeta = document.createElement("article");

        tarjeta.innerHTML = `
            <h3>${projecte.name}</h3>
            <p>${projecte.description || "Sense descripció"}</p>
            <p>${projecte.language || "No especificat"}</p>
            <a href="${projecte.html_url}" target="_blank">
                Veure a GitHub
            </a>
        `;

        // Comprovem si el projecte té una pàgina web associada
        if (projecte.homepage) {

            // Creem un botó per obrir la pàgina web
            tarjeta.innerHTML += `
                <a href="${projecte.homepage}" target="_blank" class="b_obrir">
                    Obrir
                </a>
            `;
        }

        contenidor.appendChild(tarjeta);
    });
}

// Botons de filtre

// Recorrem tots els projectes i guardem els que coincideixen amb el llenguatge.
function filtrarProjectes(llenguatge) {
    const filtrats = [];

    for (const projecte of projectesPortfoli) {

        // El botó HTML/CSS mostra els dos llenguatges.
        if (llenguatge === "HTML/CSS") {
            if (projecte.language === "HTML" || projecte.language === "CSS") {
                filtrats.push(projecte);
            }
        } else if (projecte.language === llenguatge) {
            filtrats.push(projecte);
        }
    }

    mostrarProjectes(filtrats);
}

// El botó Tots torna a mostrar la llista original.
document.getElementById("b_tots").addEventListener("click", function () {
    mostrarProjectes(projectesPortfoli);
});

document.getElementById("b_java").addEventListener("click", function () {
    filtrarProjectes("Java");
});

document.getElementById("b_javascript").addEventListener("click", function () {
    filtrarProjectes("JavaScript");
});

document.getElementById("b_html").addEventListener("click", function () {
    filtrarProjectes("HTML/CSS");
});

document.getElementById("b_php").addEventListener("click", function () {
    filtrarProjectes("PHP");
});

document.getElementById("b_c").addEventListener("click", function () {
    filtrarProjectes("C#");
});
