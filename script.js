import { db } from "./firebase.js";
import {
  collection,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ranking = document.getElementById("ranking");

const q = query(
  collection(db, "participantes"),
  orderBy("acertos", "desc")
);

onSnapshot(q, (snapshot) => {
  let html = "";

  snapshot.forEach((doc, index) => {
    const p = doc.data();

    html += `
      <p>
        <strong>${index + 1}º</strong> - ${p.nome} (${p.acertos} acertos)
      </p>
    `;
  });

  if (html === "") {
    html = "<p>Nenhum participante cadastrado.</p>";
  }

  ranking.innerHTML = html;
});
