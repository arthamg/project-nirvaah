"use strict";
const photos=[
{id:"1etzbG80HbKSdADK4Y7xVRyiseX5bptd-",date:"June 16, 2025",label:"01"},
{id:"1Ef00p7DbTsROzKEV96o4QuxSLMzntGfL",date:"July 27, 2025",label:"02"},
{id:"167f6OLwzh34Im4qUnva1JQX2--3CGERQ",date:"July 27, 2025",label:"03"},
{id:"1WwP0_2rpyLbl22D5pGyGy_TDQcq9b-eI",date:"July 31, 2025",label:"04"},
{id:"1VAEuDy-Sn4FpqmojXhkXqas6Ak2dgJk4",date:"July 31, 2025",label:"05"},
{id:"1YzDTrR4d9T5hxVoQlRiKlL3TxS9gZR30",date:"August 23, 2025",label:"06"}
];
const thumb=(id,size=1200)=>"https://drive.google.com/thumbnail?id="+encodeURIComponent(id)+"&sz=w"+size;
const original=id=>"https://drive.google.com/file/d/"+encodeURIComponent(id)+"/view";
const hero=document.querySelector(".heroimage");
const heroPhoto=new Image();heroPhoto.onload=()=>{hero.style.backgroundImage="url("+thumb(photos[2].id,1920)+")";};heroPhoto.src=thumb(photos[2].id,1920);
const gallery=document.getElementById("gallery"),dialog=document.getElementById("lightbox"),large=document.getElementById("large"),caption=document.getElementById("photo-caption"),link=document.getElementById("original");
let active=null;
function showPhoto(p,trigger){active=trigger;large.src=thumb(p.id,1800);large.alt="Original Nirvaah project photograph, "+p.date;caption.textContent="Project archive / "+p.date;link.href=original(p.id);if(typeof dialog.showModal==="function")dialog.showModal();else window.location.href=original(p.id);}
for(const p of photos){const card=document.createElement("button");card.className="photocard";card.type="button";card.setAttribute("aria-label","View original project photograph "+p.label+", "+p.date);const frame=document.createElement("div");frame.className="photo";const img=document.createElement("img");img.alt="Original Nirvaah project photograph, "+p.date;img.loading="lazy";img.addEventListener("error",()=>frame.classList.add("failed"));img.src=thumb(p.id,900);frame.append(img);const info=document.createElement("div");info.className="caption";const date=document.createElement("span");date.textContent=p.date;const number=document.createElement("span");number.textContent=p.label+" ↗";info.append(date,number);card.append(frame,info);card.addEventListener("click",()=>showPhoto(p,card));gallery.append(card);}
document.getElementById("close").addEventListener("click",()=>dialog.close());dialog.addEventListener("close",()=>{large.removeAttribute("src");active?.focus();});dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});large.addEventListener("error",()=>{caption.textContent="Preview unavailable. Use the original Drive link below.";});
for(const video of document.querySelectorAll(".video[data-id]")){video.querySelector("button").addEventListener("click",()=>{const frame=document.createElement("iframe");frame.src="https://drive.google.com/file/d/"+video.dataset.id+"/preview";frame.title=video.id==="video"?"Project Nirvaah original summary film":"Community experience video, June 19, 2025";frame.allow="autoplay; fullscreen";frame.allowFullscreen=true;video.replaceChildren(frame);frame.focus();});}
const menu=document.getElementById("menu"),nav=document.getElementById("links");menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open);});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
