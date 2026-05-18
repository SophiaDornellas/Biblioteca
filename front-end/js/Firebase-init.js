  // // Import the functions you need from the SDKs you need
  // // Dessa forma que você importa as funções que você precisa do SDK, entre chaves você escreve o nome da função que quer importar
  // import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  // import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
  // import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
  // // TODO: Add SDKs for Firebase products that you want to use
  // // https://firebase.google.com/docs/web/setup#available-libraries

  // // Your web app's Firebase configuration
  // // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  // // abaixo é o endereço do meu projeto no firebase, pro js saber onde no firebase está o projeto que ele tem que usar
  // const firebaseConfig = {
  //   apiKey: "AIzaSyAXKOwwVLLmehqcrq_hyicmG3x5ioJllbw",
  //   authDomain: "biblioteca-8878d.firebaseapp.com",
  //   projectId: "biblioteca-8878d",
  //   storageBucket: "biblioteca-8878d.firebasestorage.app",
  //   messagingSenderId: "827416134566",
  //   appId: "1:827416134566:web:59caf3d654988da4bbc567",
  //   measurementId: "G-3PYJ07HQHL"
  // };

  // // Initialize Firebase
  // // ele pega o meu app (quer dizer o programa/aplicação em si, não necessariamente um app) e conecta ao projeto firebase correspondente ao endereço específicado no firebaseConfig;
  // // OBS: ele considera como esse UM app todas as págs que estão conectadas com esse js inits.
  // // Esse método além de conectar seu app ao projeto firebase ele retorna um objeto com todas as informações sobre esse app. Por isso está armazenado em uma variável.
  // const app = initializeApp(firebaseConfig);
  // // Ativa o analytics relacionado a esse app (programa), podem ter vários apps conectados ao mesmo projeto firebase, ele está pegando o analytics DESSE app aqui, por isso o passa como parâmetro.
  // const analytics = getAnalytics(app);
  // export const auth = getAuth(app)









  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
// [NOVO] Importação do serviço de armazenamento de arquivos (fotos)
import { getStorage } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyAXKOwwVLLmehqcrq_hyicmG3x5ioJllbw",
    authDomain: "biblioteca-8878d.firebaseapp.com",
    projectId: "biblioteca-8878d",
    storageBucket: "biblioteca-8878d.firebasestorage.app",
    messagingSenderId: "827416134566",
    appId: "1:827416134566:web:59caf3d654988da4bbc567",
    measurementId: "G-3PYJ07HQHL"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Exporta os serviços para serem usados em outros ficheiros
export const auth = getAuth(app);
// [NOVO] Exportação do storage para corrigir o erro de SyntaxError
export const storage = getStorage(app);