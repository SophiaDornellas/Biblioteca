

import {auth} from "./Firebase-init.js"
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js"

document.addEventListener("DOMContentLoaded", ()=>{

onAuthStateChanged(auth, async (user)=>{
    window.token = await user.getIdToken()
    console.log(user)
   
    get()
    
    
  
})





let id
let titulo;
let autor;
let ano_de_publicacao;
let editora;
let genero_literario;
let leitura;
let analise;

let p_titulo;
let p_autor;
let p_ano_de_publicacao;
let p_editora;
let p_genero_literario;
let p_leitura;
let param;


    


let biblioteca = document.querySelector("#biblioteca_livros")

let form_cadastro  = document.querySelector("#cadastro")
let form_pesquisa = document.querySelector("#pesquisa")
let form_editar = document.querySelector("#modal_editar_livro")
let spanNumLivros = document.querySelector("#num_livros")


let botao_cadastrar = document.querySelector("#botao_cadastrar");
let botao_pesquisar = document.querySelector("#botao_pesquisar");
let botao_editar = document.querySelector("#btn_salvar_edicao")
let botao_biblioteca = document.querySelector(".botao_biblioteca");
// let botao_analise = document.querySelectorAll(".botao_analise");
let botao_form_cadastro = document.querySelector("#botao_form_cadastro")
let botao_voltar_editar = document.querySelector("#fechar_modal_editar")
let botao_cancelar_edicao = document.querySelector("#btn_cancelar_edicao")
let botao_voltar = document.querySelector(".botao_voltar")
let botao_form_pesquisa = document.querySelector("#botao_form_pesquisa")



form_cadastro.addEventListener("submit", (event)=>{
        event.preventDefault()
     })

botao_form_cadastro.addEventListener("click", ()=>{
     form_cadastro.classList.toggle("oculto")
    form_pesquisa.classList.add("oculto")
})
botao_voltar.addEventListener("click", ()=>{
    form_cadastro.classList.toggle("oculto")
    form_pesquisa.classList.add("oculto")
})
botao_voltar_editar.addEventListener("click", ()=>{
     form_editar.classList.add("oculto")
     limpar_campos()
})
botao_cancelar_edicao.addEventListener("click", ()=>{
     form_editar.classList.add("oculto")
     limpar_campos()
})
botao_form_pesquisa.addEventListener("click", ()=>{
     form_pesquisa.classList.toggle("oculto")
     form_cadastro.classList.add("oculto")
})

botao_biblioteca.addEventListener("click", ()=>{
    location.reload()
})

botao_cadastrar.addEventListener("click", chamarPost)
 function chamarPost(){
    titulo = document.querySelector("#titulo").value
    autor = document.querySelector("#autor").value
    ano_de_publicacao = Number(document.querySelector("#ano_de_publicacao").value)
    editora = document.querySelector("#editora").value
    genero_literario = document.querySelector("#genero_literario").value
    leitura = document.querySelector("input[name= 'leitura']:checked").value
    analise = document.querySelector("#analise").value

    if(titulo == "" || autor == "" || leitura == "" ){
       
    }
    else{
        //  console.log(titulo, autor, ano_de_publicacao, editora, genero_literario, leitura, analise)
       post(titulo, autor, ano_de_publicacao, editora, genero_literario, leitura, analise)
    }
   
 }


 botao_editar.addEventListener("click", chamarPut)
 function chamarPut(){
    titulo = document.querySelector("#e_titulo").value
    autor = document.querySelector("#e_autor").value
    ano_de_publicacao = Number(document.querySelector("#e_ano_de_publicacao").value)
    editora = document.querySelector("#e_editora").value
    genero_literario = document.querySelector("#e_genero_literario").value
    leitura = document.querySelector("input[name= 'e_leitura']:checked").value
    analise = document.querySelector("#e_analise").value
    id =  botao_editar.getAttribute("data-id")
    put(titulo, autor, ano_de_publicacao, editora, genero_literario, leitura, analise, id)

   
 }

let pesquisa_vasia = (dados)=>{
   if(dados.length === 0){
    let aviso_vasio = document.createElement("p")
    aviso_vasio.innerHTML = "Nenhum resultado encontrado ☹️"
    biblioteca.appendChild(aviso_vasio)
    console.log(aviso_vasio)
   }
 }
 botao_pesquisar.addEventListener("click", chamarPesquisa)
 function chamarPesquisa(){
     p_titulo = document.querySelector("#p_titulo").value;
     p_autor = document.querySelector("#p_autor").value;
     p_ano_de_publicacao = document.querySelector("#p_ano_de_publicacao").value;
     p_editora = document.querySelector("#p_editora").value;
     p_genero_literario = document.querySelector("#p_genero_literario").value;
     p_leitura = document.querySelector("input[name= 'p_leitura']:checked")?.value || null;

     let filtro = {
        titulo: p_titulo,
        autor: p_autor,
        ano_de_publicacao: p_ano_de_publicacao,
        editora: p_editora,
        genero_literario: p_genero_literario,
        leitura: p_leitura,
     }

    
      param = new URLSearchParams()
     for(let chave in filtro){
        let valor = filtro[chave]
        if(valor != null && valor != ""){
            param.set(chave, valor)
        }
     }
      
     get(param.toString(), pesquisa_vasia)
 }



 async function getNumberOfBook() {
    try{
         let response = await fetch("https://biblioteca-4lyr.onrender.com/livro/numeroLivros", {
            headers: {
                'Authorization': `Bearer ${window.token}`
            }
         })

         window.numeroLivros = await response.json()
         apearNumOfBook(numeroLivros)
         
    }catch(erro){
       console.log(erro)
       console.log("erro no totalllll")
    }
    
}

function apearNumOfBook(num) {
    spanNumLivros.innerText = "📚 " + num
}

async function get(a, func){
    //  if(a = undefined){
    //         a = ""
    //         console.log(a)
    //     }else{
    //         console.log(a)
    //     }
    try{

        let url = a 
            ? "https://biblioteca-4lyr.onrender.com/livro?" + a 
            : "https://biblioteca-4lyr.onrender.com/livro";

          let response = await fetch( url , {
            headers: {
                'Authorization': `Bearer ${window.token}`
            }
          })
          let dados  = await response.json()
          
          mostrar_na_tela(dados)
          func?.(dados)
          limpar_campos()
          getNumberOfBook()
          atualizarSugestoes(dados)
    }catch(erro){
        console.log(erro)
          mostrar_erro()
    }
}

async function deletar(b){
    try{
        await fetch("https://biblioteca-4lyr.onrender.com/livro/" + b, {
            method: "DELETE",
            headers: {
               'Authorization': `Bearer ${window.token}`
            }
            
        })
     get()
    }catch{
        alert("ERRO ao deletar o livro")
    }
    
}

async function post(titulo, autor, ano, editora, genero, leitura, analise){
    try{
        await fetch("https://biblioteca-4lyr.onrender.com/livro", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${window.token}`
            },
            body: JSON.stringify({
                "titulo": titulo,
                "autor": autor,
                "ano_de_publicacao": ano,
                "editora": editora,
                "genero_literario": genero,
                "leitura": leitura,
                "analise": analise,
            })
        })
        get()
    }catch(erro){
       console.log(erro)
    }
}

async function  put(titulo, autor, ano, editora, genero, leitura, analise, id) {
    try{
         await fetch("https://biblioteca-4lyr.onrender.com/livro/" + id, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${window.token}`
            },
            body: JSON.stringify({
                "titulo": titulo,
                "autor": autor,
                "ano_de_publicacao": ano,
                "editora": editora,
                "genero_literario": genero,
                "leitura": leitura,
                "analise": analise,
            })
         })

         form_editar.classList.add("oculto")
         limpar_campos()
         get()


    } catch{
    console.log(erro)
    }
}


function limpar_campos(){
    document.querySelector("#p_titulo").value = null
    document.querySelector("#p_autor").value = null
    document.querySelector("#p_ano_de_publicacao").value = null
    document.querySelector("#p_editora").value = null
    document.querySelector("#p_genero_literario").value = null
    let p_marcado = document.querySelector("input[name= 'p_leitura']:checked");
    if(p_marcado){ p_marcado.checked = false}

    document.querySelector("#titulo").value = null
    document.querySelector("#autor").value = null
    document.querySelector("#ano_de_publicacao").value = null
    document.querySelector("#editora").value = null
    document.querySelector("#genero_literario").value = null
    document.querySelector("#analise").value = null
    let marcado = document.querySelector("input[name= 'leitura']:checked");
    if(marcado){ marcado.checked = false}

     document.querySelector("#e_titulo").value = null
        document.querySelector("#e_autor").value = null
        document.querySelector("#e_ano_de_publicacao").value = null
        document.querySelector("#e_editora").value = null
        document.querySelector("#e_genero_literario").value = null
        document.querySelector("#e_analise").value = null

        let radio_leitura = document.querySelector(`input[name='e_leitura'][value='${null}']`);
         if(radio_leitura) {
             radio_leitura.checked = false;
         }

}

function mostrar_erro(){
    alert("ERRO no get")
}

function mostrar_na_tela(dados){
   biblioteca.innerHTML = ""
   
   dados.forEach((item)=>{

     for(let chave in item){
        if(item[chave] == null || item[chave] == ""){
            item[chave] = "Sem registro"
        }
     }

     let div_livro = document.createElement("div")
     div_livro.classList.add("div_livro")



     let area_1 = document.createElement("div")
     area_1.classList.add("area", "area_1")
     
     let livro_titulo = document.createElement("p")
     livro_titulo.innerHTML = item.titulo
     livro_titulo.classList.add("livro_titulo")

     let andamento_leitura = document.createElement("p")
     andamento_leitura.classList.add("andamento_leitura")
     if(item.leitura == "Lido"){
        andamento_leitura.innerHTML = item.leitura + " ✅"
     }else if(item.leitura == "Não lido"){
        andamento_leitura.innerHTML = item.leitura + " ❌"
     }else if(item.leitura == "Em leitura"){
        andamento_leitura.innerHTML = item.leitura + " 🔄️"
     }

     let seta_expandir = document.createElement("p")
     seta_expandir.classList.add("seta_expandir")
     seta_expandir.setAttribute("data-id", item.id)
     seta_expandir.addEventListener("click",  ()=>{
        let id_areas = "a-" + seta_expandir.getAttribute("data-id")
        let areas = document.querySelectorAll(`[data-id = "${id_areas}"]`)
        areas.forEach((area)=>{
          area.classList.toggle("oculto")
        })
        
        seta_expandir.classList.toggle("seta_virada")
     })
     let icone = document.createElement("i")
     icone.classList.add("fa-solid", "fa-chevron-down")

     seta_expandir.appendChild(icone)
     

     area_1.appendChild(livro_titulo)
     area_1.appendChild(andamento_leitura)
     area_1.appendChild(seta_expandir)



     let area_2 = document.createElement("div")
     area_2.classList.add("area", "area_2", "oculto")
     area_2.setAttribute("data-id", "a-"+ item.id)
    
     let span_1 = document.createElement("span")
     span_1.innerHTML = "Autor: "
     let p_1 = document.createElement("p")
     p_1.innerHTML = item.autor
     let span_2 = document.createElement("span")
     span_2.innerHTML = "Ano de Publicação: "
     let p_2 = document.createElement("p")
     p_2.innerHTML = item.ano_de_publicacao
     let span_3 = document.createElement("span")
     span_3.innerHTML = "Editora: "
     let p_3 = document.createElement("p")
     p_3.innerHTML = item.editora
     let span_4 = document.createElement("span")
     span_4.innerHTML = "Gênero Literário: "
     let p_4 = document.createElement("p")
     p_4.innerHTML = item.genero_literario

     area_2.appendChild(span_1)
     area_2.appendChild(p_1)
     area_2.appendChild(span_2)
     area_2.appendChild(p_2)
     area_2.appendChild(span_3)
     area_2.appendChild(p_3)
     area_2.appendChild(span_4)
     area_2.appendChild(p_4)

      

     let area_3 = document.createElement("div")
     area_3.classList.add("area_3", "oculto") 
     area_3.setAttribute("data-id", "a-"+ item.id)

     let bot_analise = document.createElement("button")
     bot_analise.classList.add("botao_analise", "bot")
     bot_analise.setAttribute("data-id", item.id)
     bot_analise.innerHTML = "ANÁLISE"
     bot_analise.addEventListener("click", ()=>{
       let id_analise = "t-" + bot_analise.getAttribute("data-id")
       let texto_analise2 = document.querySelector(`[data-id = "${id_analise}"]`)
       texto_analise2.classList.toggle("oculto")
       
   })
  

    let bot_deletar = document.createElement("button")
     bot_deletar.classList.add("botao_deletar", "excluir", "bot")
     bot_deletar.setAttribute("data-id", item.id)
     bot_deletar.innerHTML = "EXCLUIR"
      bot_deletar.addEventListener("click", ()=>{
        let id_deletar = bot_deletar.getAttribute("data-id")
      deletar(id_deletar)
    })

    let bot_editar = document.createElement("button")
     bot_editar.classList.add("botao_editar", "bot" )
     bot_editar.setAttribute("data-id", item.id)
     bot_editar.innerHTML = "EDITAR" 

     bot_editar.addEventListener("click", ()=>{
        document.querySelector("#e_titulo").value = item.titulo
        document.querySelector("#e_autor").value = item.autor 
        document.querySelector("#e_ano_de_publicacao").value = item.ano_de_publicacao
        document.querySelector("#e_editora").value = item.editora
        document.querySelector("#e_genero_literario").value = item.genero_literario
        document.querySelector("#e_analise").value = item.analise

        let radio_leitura = document.querySelector(`input[name='e_leitura'][value='${item.leitura}']`);
         if(radio_leitura) {
             radio_leitura.checked = true;
         }

        document.querySelector("#btn_salvar_edicao").setAttribute("data-id", item.id)
        modal_editar_livro.classList.remove("oculto")

     })


    let texto_analise = document.createElement("div")
     texto_analise.classList.add("area", "texto_analise", "oculto")
     texto_analise.setAttribute("data-id", "t-"+item.id)
     texto_analise.innerHTML = item.analise

     area_3.appendChild(bot_analise)
     area_3.appendChild(bot_deletar)
     area_3.appendChild(bot_editar)




     div_livro.appendChild(area_1)
     div_livro.appendChild(area_2)
     div_livro.appendChild(area_3)
     div_livro.appendChild(texto_analise)

     biblioteca.appendChild(div_livro)
   })

}


})


function atualizarSugestoes(dados) {
    // 1. Criamos "filtros mágicos" (Sets) para guardar dados sem repetição
    let titulos = new Set();
    let autores = new Set();
    let anos = new Set(); // NOVO: Para guardar os anos
    let editoras = new Set();
    let generos = new Set();

    const padronizarTexto = (texto) => {
        if (!texto || texto === "Sem registro") return null; // Se estiver vazio, ignora
        
        let textoLimpo = texto.trim().toLowerCase();
        // Retorna a 1ª letra maiúscula juntando com o resto da palavra
        return textoLimpo.charAt(0).toUpperCase() + textoLimpo.slice(1);
    };

    // 2. Lemos todos os livros que vieram do banco de dados e guardamos as informações
    dados.forEach((livro) => {
        let tituloLimpo = padronizarTexto(livro.titulo);
        if (tituloLimpo) titulos.add(tituloLimpo); // Se for válido, adiciona ao Set!

        let autorLimpo = padronizarTexto(livro.autor);
        if (autorLimpo) autores.add(autorLimpo);

        let editoraLimpa = padronizarTexto(livro.editora);
        if (editoraLimpa) editoras.add(editoraLimpa);

        let generoLimpo = padronizarTexto(livro.genero_literario);
        if (generoLimpo) generos.add(generoLimpo);

        if (livro.ano_de_publicacao && livro.ano_de_publicacao !== "Sem registro") {
            anos.add(livro.ano_de_publicacao);
        }
    });

    // 3. Função ajudante para colocar os itens dentro da tag <datalist> no HTML
    const preencherDatalist = (idDatalist, conjuntoDeDados) => {
        let datalist = document.querySelector(idDatalist);
        if (!datalist) return; // Segurança caso o HTML não exista
        
        datalist.innerHTML = ""; // Limpa a lista antiga
        
        conjuntoDeDados.forEach((item) => {
            let option = document.createElement("option");
            option.value = item;
            datalist.appendChild(option);
        });
    };

    // 4. Preenchemos cada lista do HTML com os dados filtrados
    preencherDatalist("#lista_titulos", titulos);
    preencherDatalist("#lista_autores", autores);
    preencherDatalist("#lista_anos", anos); // NOVO: Injetar os anos na lista HTML
    preencherDatalist("#lista_editoras", editoras);
    preencherDatalist("#lista_generos", generos);
}

