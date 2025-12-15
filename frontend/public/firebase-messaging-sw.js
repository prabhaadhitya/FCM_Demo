/* eslint-disable no-undef */

importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDJqZhZdj9gm4po5nq8LJ58Mp_R9q1VAUU",
  authDomain: "fcm-demo-6b339.firebaseapp.com",
  projectId: "fcm-demo-6b339",
  messagingSenderId: "482409983538",
  appId: "1:482409983538:web:6972a9ddd787115ae2d62b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification.title,
    { body: payload.notification.body }
  );
});
