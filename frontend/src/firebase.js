import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDJqZhZdj9gm4po5nq8LJ58Mp_R9q1VAUU",
  authDomain: "fcm-demo-6b339.firebaseapp.com",
  projectId: "fcm-demo-6b339",
  messagingSenderId: "482409983538",
  appId: "1:482409983538:web:6972a9ddd787115ae2d62b"
};

export const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const getFCMToken = async () => {
  return await getToken(messaging, {
    vapidKey: "BOGvR9nnMDhnkC30byGHgtSjdhFq7oHDiYRqbVHzIuX84JQAFlT396d13GRR-lKvc8Svv98iZgp5mpuWVCH6xZg"
  });
};

export const listenForMessages = () => {
  onMessage(messaging, (payload) => {
    console.log("Foreground message:", payload);

    new Notification(
      payload.notification.title,
      { body: payload.notification.body }
    );
  });
};
