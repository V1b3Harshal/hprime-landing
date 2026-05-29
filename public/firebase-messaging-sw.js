importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyAXBI5RRAySTiYihgBJFwTsMRjQvaTFhUU",
    authDomain: "hprime-1c1fe.firebaseapp.com",
    projectId: "hprime-1c1fe",
    storageBucket: "hprime-1c1fe.firebasestorage.app",
    messagingSenderId: "993525599936",
    appId: "1:993525599936:web:9990dfa03b5d80c640a725"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/logo.svg'
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});
