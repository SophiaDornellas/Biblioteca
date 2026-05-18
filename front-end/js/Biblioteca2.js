import{auth, storage} from "./Firebase-init.js"
import{signOut, updateProfile, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js"
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-storage.js";



let user;

// onAuthStateChanged(auth, ()=>{
//      user = auth.currentUser
//      atribuirNomeUsuario()
// })

onAuthStateChanged(auth, (usuarioLogado) => {
    if (usuarioLogado) {
        user = usuarioLogado;
        atribuirDadosUsuario(); // [ADAPTADO] Chamada para carregar nome e foto
    }
});

function atribuirDadosUsuario() {
    nomeUsuarioHeader.innerText = user.displayName || "Usuário";
    // [NOVO] Define a foto do usuário ou uma imagem padrão se ele não tiver fotoURL
    imgHeader.src = user.photoURL || "../img/default-avatar.png"; 
}


let nomeUsuarioHeader = document.querySelector("#nome_usuario_topo")
let modal_menu = document.querySelector("#modal_menu")
let modal_menu_nome = document.querySelector("#modal_editar_nome")
let modal_menu_foto = document.querySelector("#modal_editar_foto")
let sucesso = document.querySelector("#toast_sucesso")


let botHamburgerMenu = document.querySelector("#botao_menu_hamburger")
let botMenuFoto = document.querySelector("#btn_mudar_foto")
let botMenuNome = document.querySelector("#btn_mudar_nome")
let botLogout = document.querySelector("#btn_logout")
let botAlterarNome = document.querySelector("#btn_salvar_nome")
let setaExpandir = document.querySelectorAll(".seta_expandir")
// let cadastrarGoogle = document.querySelector("#logar_google")

let botFecharMenuPrincipal = document.querySelector("#fechar_menu")
let botFecharMenuNome = document.querySelector("#fechar_modal_nome")
let botFecharMenuFoto = document.querySelector("#fechar_modal_foto")
const inputNomeUsuario = document.querySelector("#input_novo_nome")

const imgHeader = document.querySelector("#img_perfil_topo"); // A foto no círculo do header
const inputFoto = document.querySelector("#input_arquivo_foto"); // O <input type="file">
const previewImg = document.querySelector("#preview_img"); // A imagem de visualização no modal
const previewContainer = document.querySelector("#preview_foto_container"); // Div que envolve o preview
const botConfirmarFoto = document.querySelector("#btn_confirmar_foto"); // Botão de salvar do modal de foto

setaExpandir.forEach((seta)=>{
    seta.addEventListener("click", aparecerInformações)
})
botHamburgerMenu.addEventListener("click", ()=>{
    mostrarMenu(modal_menu) 
})
botMenuNome.addEventListener("click", ()=>{
    mostrarMenu(modal_menu_nome) 
})
botMenuFoto.addEventListener("click", ()=>{
    mostrarMenu(modal_menu_foto) 
})
botFecharMenuPrincipal.addEventListener("click", ()=>{
    fecharMenu(modal_menu)
})
botFecharMenuNome.addEventListener("click", ()=>{
    fecharMenu(modal_menu_nome)
})
botFecharMenuFoto.addEventListener("click", ()=>{
    fecharMenu(modal_menu_foto)
})
botAlterarNome.addEventListener("click", alterarNome)




function atribuirNomeUsuario(){
    nomeUsuarioHeader.innerText = user.displayName
}
function mostrarMenu(menu){
    menu.classList.remove("oculto")
     inputNomeUsuario.value = user.displayName
}

function fecharMenu(menu){
    menu.classList.add("oculto")
}

botLogout.addEventListener("click", ()=>{
    signOut(auth)
    .then(()=>{
       window.location.href = "Cadastro-login.html"
    })
    .catch((erro)=>{
      alert("erro no logout")
      console.log(erro)
    })
})

function alterarNome(){
    let nomeUsuario = inputNomeUsuario.value
    updateProfile(user, {
        displayName: nomeUsuario
    })
    .then(()=>{
        inputNomeUsuario.value = ""
        atribuirNomeUsuario()
        aparecerSucesso()

        
    })
}

function aparecerSucesso(){
  sucesso.classList.remove("oculto")
}

function aparecerInformações(){

}


// 1. Evento para mostrar a foto no modal assim que o usuário seleciona um arquivo
inputFoto.addEventListener("change", () => {
    const arquivo = inputFoto.files[0];
    if (arquivo) {
        const leitor = new FileReader(); // Objeto para ler arquivos locais
        leitor.onload = (e) => {
            previewImg.src = e.target.result; // Define a imagem lida no preview
            previewContainer.classList.remove("oculto"); // Mostra a div de preview
        };
        leitor.readAsDataURL(arquivo);
    }
});

// 2. Evento para salvar a foto no Firebase Storage e atualizar o perfil
botConfirmarFoto.addEventListener("click", async () => {
    const arquivo = inputFoto.files[0];
    if (!arquivo) {
        alert("Por favor, selecione uma imagem antes de salvar!");
        return;
    }

    try {
        botConfirmarFoto.innerText = "CARREGANDO...";
        botConfirmarFoto.disabled = true;

        // Cria a referência: pasta 'perfil' / nome do arquivo é o UID do usuário
        const fotoRef = ref(storage, `perfil/${user.uid}`);

        // Faz o upload dos bytes da imagem
        await uploadBytes(fotoRef, arquivo);

        // Pega a URL pública da imagem após o upload
        const urlFinal = await getDownloadURL(fotoRef);

        // Atualiza a credencial photoURL do usuário no Firebase Auth
        await updateProfile(user, {
            photoURL: urlFinal
        });

        // Atualiza o Header e fecha o modal
        atribuirDadosUsuario();
        fecharMenu(modal_menu_foto);
        alert("Foto atualizada com sucesso!");

    } catch (erro) {
        console.error("Erro ao salvar foto:", erro);
        alert("Ocorreu um erro ao salvar sua foto.");
    } finally {
        botConfirmarFoto.innerText = "SALVAR FOTO";
        botConfirmarFoto.disabled = false;
    }
});
