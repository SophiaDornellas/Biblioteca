import { createUserWithEmailAndPassword,
         signInWithEmailAndPassword,
         updateProfile,
         sendPasswordResetEmail,
         GoogleAuthProvider,
         signInWithPopup, 
         onAuthStateChanged
 } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js"
import { auth } from "./Firebase-init.js"

// Se o usuário já estiver autenticado, redireciona direto para Biblioteca.html
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "Biblioteca.html";
  }
});

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt:   'login'  
});

const bot_aba_cadastro = document.querySelector("#button-cadastro-site")
const bot_aba_login = document.querySelector("#button-login-site")
const box_cadastro = document.querySelector(".box-cadastro")
const box_login = document.querySelector(".box-login")
const bot_voltar = document.querySelectorAll(".bot-voltar")
const bot_cadastrar = document.querySelector("#cadastrar")
const bot_logar = document.querySelector("#logar")
const bot_logar_google = document.querySelector("#logar_google")

let modal_esqueci_senha = document.querySelector("#modal_recuperar")

let botEsqueciSenha = document.querySelector("#esqueci_senha")

let botFecharModalSenha = document.querySelector("#fechar-modal-senha")

let botEnviarEmailRecSenha = document.querySelector("#btn-enviar-firebase")

let inputEmailRecuperarSenha = document.querySelector("#email-recuperacao")

let sucesso = document.querySelector("#toast_sucesso")


function cadastrarComGoogle(){
  signInWithPopup(auth, provider)
  .then((result)=>{
     console.log("Usuário logado com o google com sucesso")
     console.log("Usuário: " + result.user.displayName)

     window.location.href =   "Biblioteca.html"
  })
  .catch((erro)=>{
console.error("Erro no Google Login:", erro.code);
            if (erro.code !== 'auth/cancelled-popup-request' && erro.code !== 'auth/popup-closed-by-user') {
                alert("Erro ao entrar com Google: " + erro.message);
            }
  })
}
  

// Ao carregar a página, captura o retorno do login com Google:
// getRedirectResult(auth)
//   .then((result) => {
//     if (result?.user) {
//       window.location.href = "Biblioteca.html";
//     }
//   })
//   .catch((error) => {
//     console.error(error);
//   });

// // No clique do botão "Logar com o Google":
// function cadastrarComGoogle() {
//   //const provider = new GoogleAuthProvider();
//   signInWithRedirect(auth, provider);
// }


bot_logar_google.addEventListener("click", cadastrarComGoogle)
bot_aba_cadastro.addEventListener("click", ()=>{
  apear(box_cadastro)
})
bot_aba_login.addEventListener("click", ()=>{
  apear(box_login)
})
botEsqueciSenha.addEventListener("click", ()=>{
  apear(modal_esqueci_senha)
})
botFecharModalSenha.addEventListener("click", cancelar)
botEnviarEmailRecSenha.addEventListener("click", recSenha)

bot_cadastrar.addEventListener("click", ()=>{
    const e_mail_c = document.querySelector("#e-mail-c").value
    const senha_c = document.querySelector("#senha-c").value
    const nome_user = document.querySelector("#nome-c").value
    cadastrar(e_mail_c, senha_c, nome_user)
})

bot_logar.addEventListener("click", ()=>{
    const e_mail_l = document.querySelector("#e-mail-l").value
    const senha_l = document.querySelector("#senha-l").value 
    logar(e_mail_l, senha_l)
})


function cadastrar(e_mail_c, senha_c, nome_user){

    console.log(e_mail_c, senha_c, nome_user)

  createUserWithEmailAndPassword(auth, e_mail_c, senha_c)
  .then((userCredential)=>{
      const user = userCredential.user
      return updateProfile(user, {
        displayName: nome_user 
      })
  })

  .then(()=>{
    console.log("cadastro feito e nome atualizado")
      window.location.href = "Biblioteca.html"
  })

  .catch((erro)=>{
     console.log("erro no cadastro", erro.code, erro.message)
     if(erro.code == 'auth/email-already-in-use'){
      alert("Essa conta já está cadastrada! Tente cadastrar com outra conta")
     } else if( erro.code == 'auth/weak-password'){
      alert("Senha muito fraca! A senha deve conter pelo menos 6 caracteres")
     } else{
      alert("Ocorreu um erro inesperado: " + erro.message)
     }
  })
}



function logar(e_mail_l, senha_l){
   signInWithEmailAndPassword(auth, e_mail_l, senha_l)
   .then(()=>{
     window.location.href = "Biblioteca.html"
   })
   .catch(()=>{
     console.log("erro no login")
     alert("ERRO NO LOGIN! Verifique se a senha e a conta estão corretos ou entre com o Google")
   })
   
}



bot_voltar.forEach((element)=>{
    element.addEventListener("click", voltar)
})
function voltar(){
    bot_aba_cadastro.classList.remove("put-none")
    bot_aba_login.classList.remove("put-none")
    box_login.classList.add("put-none")
    box_cadastro.classList.add("put-none")
}

function cancelar(){
  modal_esqueci_senha.classList.add("put-none")
}

function apear(box){
    bot_aba_cadastro.classList.add("put-none")
    bot_aba_login.classList.add("put-none")
    box.classList.remove("put-none")
}

function recSenha(){
   let email = inputEmailRecuperarSenha.value
   if(email === ""){
    alert("Email inválido")
    return
   }
   console.log(email)
   sendPasswordResetEmail(auth, email)
   .then(()=>{
       aparecerSucesso()
       cancelar()
       console.log("email enviado")
   })
   .catch((error)=>{
      // 1. Mostra o objeto de erro inteiro no console para você investigar as propriedades
    console.error("Erro completo retornado pelo Firebase:", error);

    // 2. Extrai o código do erro (ex: auth/invalid-email)
    const errorCode = error.code;
    console.log("Código do erro identificado:", errorCode);

    // 3. Tratamento amigável para o usuário
    if (errorCode === "auth/invalid-email") {
        alert("O formato do e-mail digitado não é válido.");
    } else if (errorCode === "auth/user-not-found") {
        alert("Este e-mail não está cadastrado no nosso sistema.");
    } else if (errorCode === "auth/missing-email") {
        alert("Parece que o campo de e-mail ficou vazio antes de enviar.");
    } else if (errorCode === "auth/too-many-requests") {
        alert("Muitas tentativas em pouco tempo. Tente novamente mais tarde.");
    } else {
        // Se for um erro que não mapeamos, mostra a mensagem padrão do Firebase
        alert("Ocorreu um erro inesperado: " + error.message);
    }
   })
}

function aparecerSucesso(){
  sucesso.classList.remove("put-none")
}


const olhoAbertoSVG = `
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>`;

const olhoFechadoSVG = `
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>`;

document.querySelectorAll(".toggle-senha").forEach((botao) => {
  botao.addEventListener("click", () => {
    const input = document.getElementById(botao.dataset.target);
    const escondida = input.type === "password";
    input.type = escondida ? "text" : "password";
    botao.innerHTML = escondida ? olhoFechadoSVG : olhoAbertoSVG;
  });
});