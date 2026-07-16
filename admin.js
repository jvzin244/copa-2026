import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const nome = document.getElementById("nome");
const acertos = document.getElementById("acertos");
const adicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista");

async function carregar() {
    lista.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "participantes"));

    querySnapshot.forEach((doc) => {
        const p = doc.data();

        lista.innerHTML += `
            <p>${p.nome} - ${p.acertos} acertos</p>
        `;
    });
}

adicionar.addEventListener("click", async () => {

    if (nome.value == "" || acertos.value == "") {
        alert("Preencha todos os campos.");
        return;
    }

    await addDoc(collection(db, "participantes"), {
        nome: nome.value,
        acertos: Number(acertos.value)
    });

    nome.value = "";
    acertos.value = "";

    carregar();
});

carregar();