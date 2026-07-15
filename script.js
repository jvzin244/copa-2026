const participantes = [
    {nome:"Julio", acertos:13},
    {nome:"Brenno", acertos:11},
    {nome:"Anderson", acertos:7},
    {nome:"Everton", acertos:6},
    {nome:"Levy", acertos:5},
    {nome:"Negueba", acertos:4},
    {nome:"Arthur", acertos:3},
    {nome:"Gordin", acertos:3}
];

let html = "";

participantes.forEach((p, i) => {
    html += `<p><b>${i+1}º</b> - ${p.nome} (${p.acertos} acertos)</p>`;
});

document.getElementById("ranking").innerHTML = html;