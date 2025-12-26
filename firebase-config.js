// Firebase 설정 파일

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

// Firebase 설정
const firebaseConfig = {
  apiKey: "AIzaSyAE3T6tFAKLNmQDjvBNgDef09N0Hhk36Cs",
  authDomain: "login-e779b.firebaseapp.com",
  projectId: "login-e779b",
  storageBucket: "login-e779b.firebasestorage.app",
  messagingSenderId: "1091322708686",
  appId: "1:1091322708686:web:12f9a6d57fa341c05d069f",
  measurementId: "G-Q9X3WHSQF3"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 전역으로 export
window.firebaseApp = app;
window.firebaseAuth = auth;

console.log('Firebase initialized successfully!');
