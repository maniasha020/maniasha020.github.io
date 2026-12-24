importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyAJ67EfNDNQcIUE13J7lPrQUc3O-wOLGPs",
    authDomain: "test-nov-6347a.firebaseapp.com",
    projectId: "test-nov-6347a",
    storageBucket: "test-nov-6347a.firebasestorage.app",
    messagingSenderId: "210320564676",
    appId: "1:210320564676:web:9eca0846cbdba83054c491",
    databaseURL: "https://test-nov-6347a-default-rtdb.firebaseio.com"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const title = payload.notification?.title || payload.data?.title || "Новое уведомление";
    const options = {
        body: payload.notification?.body || payload.data?.body || "",
        icon: payload.notification?.icon || payload.data?.icon
    };
    self.registration.showNotification(title, options);
});
