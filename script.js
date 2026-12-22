const form=document.getElementById("support-form");
document.querySelectorAll("[data-topic]").forEach(link=>link.addEventListener("click",()=>{document.getElementById("topic").value=link.dataset.topic}));
form.addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.getElementById("name").value.trim();
  const email=document.getElementById("email").value.trim();
  const topic=document.getElementById("topic").value;
  const message=document.getElementById("message").value.trim();
  if(!name||!email||!message)return;
  const subject=encodeURIComponent(`[Karina Support] ${topic}`);
  const body=encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\nنوع الطلب: ${topic}\n\nالتفاصيل:\n${message}`);
  document.getElementById("status").textContent="راح يفتح تطبيق البريد حتى تراجع الرسالة وترسلها.";
  window.location.href=`mailto:karina.ai.support@gmail.com?subject=${subject}&body=${body}`;
});