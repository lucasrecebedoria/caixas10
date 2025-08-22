import { app } from "./firebase-config.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);

onAuthStateChanged(auth, (u)=>{ if(u){ location.href="home.html"; }});

document.getElementById("loginForm").addEventListener("submit", async (e)=>{
  e.preventDefault();
  const matricula = String(document.getElementById("matricula").value.trim());
  const senha = String(document.getElementById("senha").value.trim());
  const email = `${matricula}@movebuss.com`;
  try{
    await signInWithEmailAndPassword(auth, email, senha);
    location.href="home.html";
  }catch(err){ alert("Erro ao entrar: " + err.message); }
});
