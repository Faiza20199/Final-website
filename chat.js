let chatLanguage = "en";

// Change language
function changeChatLanguage() {
  chatLanguage = document.getElementById("chatLang").value;

  const inputBox = document.getElementById("msg");
  const sendBtn = document.getElementById("sendBtn");
  const chatTitle = document.getElementById("chatTitle");
  const servicesTitle = document.getElementById("servicesTitle");
  const searchInput = document.getElementById("searchInputChat");
  const searchBtn = document.getElementById("searchBtnChat");

  if(chatLanguage === "en") {
    inputBox.placeholder = "Type message";
    sendBtn.innerText = "Send";
    chatTitle.innerText = "Chat with Doctor";
    servicesTitle.innerText = "Our Services / ہماری خدمات";
    searchInput.placeholder = "Search Doctor...";
    searchBtn.innerText = "Search";
  } else {
    inputBox.placeholder = "پیغام لکھیں";
    sendBtn.innerText = "بھیجیں";
    chatTitle.innerText = "ڈاکٹر سے بات کریں";
    servicesTitle.innerText = "ہماری خدمات";
    searchInput.placeholder = "ڈاکٹر تلاش کریں";
    searchBtn.innerText = "تلاش کریں";
  }
}

// Send message
function sendMsg() {
  const input = document.getElementById("msg");
  const message = input.value.trim();
  if(!message) return;

  const chatBox = document.getElementById("chatBox");
  chatBox.innerHTML += `<div class='text-end text-primary mb-2'>${message}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    const response = chatLanguage === "en"
      ? "Doctor: Please describe your symptoms clearly."
      : "ڈاکٹر: براہ کرم اپنی علامات واضح کریں۔";
    chatBox.innerHTML += `<div class='text-start text-muted mb-2'>${response}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 700);

  input.value = "";
  input.focus();
}

// Send service message
function sendService(service) {
  const chatBox = document.getElementById("chatBox");
  const userMsg = chatLanguage === "en"
    ? `I want ${service}`
    : `میں ${service} چاہتا ہوں`;

  chatBox.innerHTML += `<div class='text-end text-primary mb-2'>${userMsg}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    const response = chatLanguage === "en"
      ? `Doctor: You selected ${service}. Please provide more details.`
      : `ڈاکٹر: آپ نے ${service} منتخب کیا۔ براہ کرم مزید تفصیلات فراہم کریں۔`;
    chatBox.innerHTML += `<div class='text-start text-muted mb-2'>${response}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 700);
}

// Search alert
function searchDoctorChat(event) {
  event.preventDefault();
  alert(chatLanguage === "en"
    ? "Please search doctors from Home page."
    : "براہ کرم ڈاکٹر ہوم پیج سے تلاش کریں۔");
}
