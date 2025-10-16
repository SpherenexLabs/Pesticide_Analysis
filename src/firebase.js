import firebase from 'firebase/compat/app';
import 'firebase/compat/database';

const firebaseConfig = {
    apiKey: "AIzaSyAhLCi6JBT5ELkAFxTplKBBDdRdpATzQxI",
    authDomain: "smart-medicine-vending-machine.firebaseapp.com",
    databaseURL: "https://smart-medicine-vending-machine-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "smart-medicine-vending-machine",
    storageBucket: "smart-medicine-vending-machine.appspot.com",
    messagingSenderId: "705021997077",
    appId: "1:705021997077:web:5af9ec0b267e597e1d5e1c",
    measurementId: "G-PH0XLJSYVS"
};

const app = !firebase.apps.length ? firebase.initializeApp(firebaseConfig) : firebase.app();
const database = app.database();

export default database;
