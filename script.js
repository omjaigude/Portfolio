 
      (function () {
        emailjs.init("PFE-A9MnIjsAQSCnw");
      })();
 


 
    const sendBtn = document.querySelector("#contact button");

  sendBtn.addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    sendBtn.innerText = "Sending...";
    sendBtn.disabled = true;

    emailjs.send(
      "service_xxmoyfo",
      "template_6dk677k",
      {
        name: name,
        message: message,
        reply_to: email,
        time: new Date().toLocaleString()
      }
    )
    .then(function () {
      alert("Message sent successfully ✅");

      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";

      sendBtn.innerText = "Send Message";
      sendBtn.disabled = false;
    })
    .catch(function (error) {
      alert("Failed to send ❌");
      console.error("EmailJS Error:", error);

      sendBtn.innerText = "Send Message";
      sendBtn.disabled = false;
    });
  });
 