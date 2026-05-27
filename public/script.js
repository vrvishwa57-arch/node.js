const socket = io();

function sendMessage() {

   const input = document.getElementById("messageInput");

   socket.emit("chat message", input.value);

   input.value = "";

}

socket.on("chat message", (msg) => {

   const messages = document.getElementById("messages");

   messages.innerHTML += `<p>${msg}</p>`;

});