document.getElementById("contactForm")?.addEventListener("submit", function(e){
e.preventDefault();
document.getElementById("success").innerText =
"تم إرسال طلبك بنجاح ✨ سنتواصل معك قريبًا.";
});
