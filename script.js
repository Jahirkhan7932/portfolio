const menuButton=document.getElementById("menuButton");
const mainNav=document.getElementById("mainNav");
const year=document.getElementById("year");

if(year) year.textContent=new Date().getFullYear();

if(menuButton&&mainNav){
  menuButton.addEventListener("click",()=>{
    const isOpen=mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(isOpen));
    menuButton.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");
    menuButton.textContent=isOpen?"×":"☰";
  });
  mainNav.querySelectorAll("a").forEach(link=>{
    link.addEventListener("click",()=>{
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open navigation");
      menuButton.textContent="☰";
    });
  });
}

const animatedItems=document.querySelectorAll(".skill-block,.mini-project,.journey article,.metric-row>div");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  animatedItems.forEach(item=>observer.observe(item));
}
