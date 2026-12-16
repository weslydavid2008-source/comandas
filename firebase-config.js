// Configuración de Firebase - proyecto comandas-aurys
const firebaseConfig = {
  apiKey: "AIzaSyDLb0KGRs0tg444ND7MjNDdiSEPlyuBLso",
  authDomain: "comandas-aurys.firebaseapp.com",
  projectId: "comandas-aurys",
  storageBucket: "comandas-aurys.firebasestorage.app",
  messagingSenderId: "528272127119",
  appId: "1:528272127119:web:b61fc777c3324a7a526cfa"
};

// Inicializar Firebase (compat, para que funcione con los archivos que ya tienes)
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
