import { useState } from "react"

function Admin() {

    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")
    const [status, setStatus] = useState("")

    const sendNotification = async () => {
        if (!title || !body) {
            alert("Please enter title and message");
            return;
        }
        setStatus("Sending...")
        const res = await fetch("http://localhost:5000/send", {
            method: "POST",
            headers: { "Content-Type" : "application/json" },
            body: JSON.stringify({ title, body })
        });

        const data = await res.json();
        console.log(data)

        if (data.success) {
            setStatus(`Sent Notifications to users successfully`);
            setTitle("");
            setBody("");
        } else {
            setStatus("Failed to send")
        }
    };

  return (
    <div className="flex justify-center items-center p-6">
        <div className="p-3">
            <h2 className="font-mono text-xl font-bold text-white pb-5">Notification Panel</h2>
            <input 
                placeholder="Title" 
                onChange={(e) => setTitle(e.target.value)} 
                value={title}
                className="bg-white p-3 w-62.5 rounded-md mb-2"
            />
            <br />
            <textarea
                placeholder="Message" 
                onChange={(e) => setBody(e.target.value)} 
                value={body}
                rows={4}
                className="bg-white p-3 w-62.5 rounded-md mb-2"
            />
            <br />
            <button onClick={sendNotification} className="cursor-pointer bg-[#ade8f4] mb-2 p-2 rounded-xl">Send Notification</button>
            <p className="font-mono text-lg font-bold text-white ">{status}</p>
        </div>
    </div>    
  )
}

export default Admin
