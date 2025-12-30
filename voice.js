// ---------------- SPEECH RECOGNITION ---------------- 
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

// --------- TEXT TO SPEECH ----------
function speak(text) {
    const msg = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(msg);
}

// --------- OPEN/CLOSE CHATBOT ----------
const botBtn = document.getElementById("chatbotBtn");
const botWin = document.getElementById("chatWindow");
const botMsg = document.getElementById("chatMessages");

botBtn.onclick = () => {
    botWin.classList.toggle("open");
    speak("Hello! How can I help you?");
};

function addMsg(t, s="bot") {
    const d = document.createElement("div");
    d.className = s === "bot" ? "bot-msg" : "user-msg";
    d.textContent = t;
    botMsg.appendChild(d);
    botMsg.scrollTop = botMsg.scrollHeight;
}

// ---------------- PRODUCT LIST ----------------
const items = [
    {name:"paracetamol", price:50},
    {name:"dolo", price:30},
    {name:"azithromycin", price:90},
    {name:"cetirizine", price:25}
];

// ------------------- COMMAND HANDLER --------------------
recognition.onresult = (event) => {
    let cmd = event.results[0][0].transcript.toLowerCase();
    addMsg(cmd, "user");

    // ---------------- PAGE NAVIGATION ----------------
    if(cmd.includes("home")) { speak("Opening home"); location.href="home.html"; }
    if(cmd.includes("product")) { speak("Opening products"); location.href="products.html"; }
    if(cmd.includes("cart")) { speak("Opening cart"); location.href="cart.html"; }
    if(cmd.includes("contact")) { speak("Opening contact"); location.href="contact.html"; }

    // Load cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // ---------------- ADD ITEM ----------------
    items.forEach(item => {
        let itemLower = item.name.toLowerCase();
        let shortName = itemLower.split(" ")[0];

        if (cmd.includes("add " + itemLower) || cmd.includes("add " + shortName)||(cmd.includes("add " + item.name)) ){
            cart.push(item);
            localStorage.setItem("cart", JSON.stringify(cart));
            speak(item.name + " added to cart.");
        }
       
    });

    // ---------------- REMOVE ITEM (NEW FEATURE) ----------------
    items.forEach(item => {
        let name = item.name.toLowerCase();
        let short = name.split(" ")[0];

        if (
            cmd.includes("remove " + name) ||
            cmd.includes("remove " + short) ||
            cmd.includes("delete " + name) ||
            cmd.includes("delete " + short)
        ) {
            let before = cart.length;

            // remove only one instance
            cart = cart.filter((c, index) =>
                !(c.name.toLowerCase() === item.name.toLowerCase() && index === cart.findIndex(x => x.name === c.name))
            );

            if (cart.length < before) {
                localStorage.setItem("cart", JSON.stringify(cart));
                speak(item.name + " removed from cart.");
                addMsg(item.name + " removed from cart");
            } else {
                speak(item.name + " is not in your cart.");
                addMsg(item.name + " not found in cart");
            }
        }
    });

};

// Start listening
document.getElementById("voiceMic").onclick = () => {
    speak("Listening...");
    recognition.start();
};
