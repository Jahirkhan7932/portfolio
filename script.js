const body=document.body;
const themeToggle=document.getElementById("themeToggle");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");

if(localStorage.getItem("portfolio-theme")==="light"){
  body.classList.add("light");
  themeToggle.textContent="☀";
}
themeToggle.addEventListener("click",()=>{
  body.classList.toggle("light");
  const light=body.classList.contains("light");
  themeToggle.textContent=light?"☀":"☾";
  localStorage.setItem("portfolio-theme",light?"light":"dark");
});
menuToggle.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",open);
});
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add("visible");});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
