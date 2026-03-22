// ১. টগল ফাংশন (চ্যাট বক্স খোলা/বন্ধ করা)
const chatBtn = document.getElementById('chat-toggle-btn');
const chatContainer = document.getElementById('quick-chat-container');
const closeBtn = document.getElementById('close-chat');

chatBtn.onclick = () => chatContainer.classList.toggle('hidden');
closeBtn.onclick = () => chatContainer.classList.add('hidden');

// ২. তোমার ফায়ারবেস কনফিগ (আগের স্ক্রিনশট থেকে)
const firebaseConfig = {
    apiKey: "AIzaSyDeaDydY55dorty8z0VDgkmaSBMjjDhYAE",
    authDomain: "connection-9a616.firebaseapp.com",
    databaseURL: "https://connection-9a616-default-rtdb.firebaseio.com/",
    projectId: "connection-9a616",
    storageBucket: "connection-9a616.firebasestorage.app",
    messagingSenderId: "182838505653",
    appId: "1:182838505653:web:4829945c1c2e6a2c1c8efc"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

let userName = prompt("Enter your name:") || "Visitor";

// ৩. মেসেজ পাঠানো এবং রিসিভ করা (আগের কোডটাই এখানে কাজ করবে)
document.getElementById('chat-form').onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('msg-input');
    database.ref("messages").push().set({ name: userName, text: input.value });
    input.value = "";
};

database.ref("messages").on("child_added", (snapshot) => {
    const data = snapshot.val();
    const msgDiv = document.createElement("div");
    msgDiv.innerHTML = `<strong>${data.name}:</strong> ${data.text}`;
    msgDiv.style.background = "#f1f1f1";
    msgDiv.style.padding = "8px";
    msgDiv.style.borderRadius = "5px";
    document.getElementById('chat-window').appendChild(msgDiv);
    document.getElementById('chat-window').scrollTop = document.getElementById('chat-window').scrollHeight;
});