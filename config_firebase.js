// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyA0rckpBOD7pRkxRZMfgVaKfXmFrJ9Pg3I",
  authDomain: "avikism-50a6a.firebaseapp.com",
  projectId: "avikism-50a6a",
  storageBucket: "avikism-50a6a.appspot.com",
  messagingSenderId: "189257930723",
  appId: "1:189257930723:web:df32fff8ca3975312532d6"
};

// Cloudinary Configuration
const cloudinaryConfig = {
  cloudName: "dvhyjrc1q",
  uploadPreset: "Author-admin"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Get Firebase services and expose globally
window.auth = firebase.auth();
window.db = firebase.firestore();
window.storage = firebase.storage();

console.log('Firebase initialized successfully!');

