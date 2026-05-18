import { auth } from "./Firebase-init.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

onAuthStateChanged(auth, (user)=>{
   if(user){
    console.log("usuário já está logado", user.email)
    window.location.href = "Biblioteca.html"
   }else{
    console.log("nenhum usuário logado")
    window.location.href = "Cadastro-login.html"
   }
}) 