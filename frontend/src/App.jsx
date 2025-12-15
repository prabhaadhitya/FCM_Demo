import Admin from "./Admin";
import { getFCMToken } from "./firebase";
import { listenForMessages } from "./firebase";
import { useEffect } from "react";

function App() {
  const enableNotifications = async () => {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      alert("Permission denied");
      return;
    }

    const token = await getFCMToken();
    console.log("FCM Token:", token);

    await fetch("http://localhost:5000/save-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token })
    });

    alert("Token generated and sent to backend");
  };

  useEffect(() => {
    listenForMessages();
  }, []);

  return (
    <div className="bg-linear-to-r from-cyan-500 to-blue-500 h-screen"> 
      <div className="flex justify-center items-center pt-30">
        <div className="text-center p-5">
          <h2 className="font-mono text-3xl font-bold text-white">FCM Demo</h2>
          <button className="cursor-pointer bg-[#ade8f4] p-2 rounded-xl m-4" onClick={enableNotifications}>
            Enable Notifications
          </button>
          
          <Admin />
        </div>
      </div>            
    </div>
  );
}

export default App;
