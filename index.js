document.addEventListener("DOMContentLoaded", () => {

    const logo = document.getElementById("chat-logo");
    const chatBox = document.getElementById("chat-box");

    chatBox.style.display = "none";  // important au départ

    logo.addEventListener("click", () => {

        if(chatBox.style.display === "flex"){
            chatBox.style.display = "none";
        } else {
            chatBox.style.display = "flex";
        }

    });

});