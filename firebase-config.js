// Configuration Firebase
const firebaseConfig = {
    apiKey: "VOTRE_API_KEY",
    authDomain: "votre-projet.firebaseapp.com",
    projectId: "votre-projet",
    storageBucket: "votre-projet.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Initialisation de Firebase
try {
    // Vérifie si Firebase est déjà initialisé
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
        console.log("Firebase initialisé avec succès");
    }
} catch (error) {
    console.error("Erreur lors de l'initialisation de Firebase:", error);
}

// Exporte les services Firebase couramment utilisés
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Exporte les fonctions d'authentification
export const signInWithEmail = (email, password) => {
    return auth.signInWithEmailAndPassword(email, password);
};

export const signUpWithEmail = (email, password) => {
    return auth.createUserWithEmailAndPassword(email, password);
};

export const signOut = () => {
    return auth.signOut();
};

export const getCurrentUser = () => {
    return new Promise((resolve, reject) => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            unsubscribe();
            resolve(user);
        }, reject);
    });
};

// Exporte les fonctions Firestore
export const getProducts = async () => {
    try {
        const snapshot = await db.collection('products').get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error("Erreur lors de la récupération des produits:", error);
        throw error;
    }
};

export const getProductById = async (id) => {
    try {
        const doc = await db.collection('products').doc(id).get();
        if (doc.exists) {
            return { id: doc.id, ...doc.data() };
        }
        return null;
    } catch (error) {
        console.error("Erreur lors de la récupération du produit:", error);
        throw error;
    }
};

// Exporte les fonctions de stockage
export const uploadImage = async (file, path) => {
    try {
        const storageRef = storage.ref();
        const fileRef = storageRef.child(`${path}/${file.name}`);
        await fileRef.put(file);
        return await fileRef.getDownloadURL();
    } catch (error) {
        console.error("Erreur lors du téléchargement de l'image:", error);
        throw error;
    }
};

// Exporte les constantes
export const firebaseAuth = auth;
export const firestore = db;
export const firebaseStorage = storage;

export default {
    auth,
    db,
    storage,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    getCurrentUser,
    getProducts,
    getProductById,
    uploadImage
};
