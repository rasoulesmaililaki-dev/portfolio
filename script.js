const CONTACTS={primary:"989143212415",secondary:"989128771295"};
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu?.addEventListener("click",()=>links.classList.toggle("open"));
links?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));
document.querySelectorAll(".tabs button").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
 document.querySelectorAll(".card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&card.dataset.kind!==btn.dataset.filter);
}));
function sendWhatsApp(message){window.open("https://wa.me/"+CONTACTS.primary+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
document.querySelectorAll(".ask").forEach(btn=>btn.addEventListener("click",()=>sendWhatsApp("سلام، برای "+btn.dataset.product+" در سایزهای "+btn.dataset.sizes+" درخواست استعلام موجودی و قیمت دارم")));
document.getElementById("orderForm")?.addEventListener("submit",e=>{
 e.preventDefault();
 const qty=Number(document.getElementById("qty").value);
 if(qty<50){document.getElementById("message").textContent="حداقل تعداد سفارش ۵۰ عدد است";return;}
 const v=id=>document.getElementById(id).value.trim();
 const msg=["درخواست استعلام از وب‌سایت شرکت آذران لوله","نام خریدار: "+v("name"),"شماره تماس: "+v("phone"),"محصول: "+v("product"),"سایز: "+(v("size")||"اعلام نشده"),"تعداد: "+qty+" عدد","شهر مقصد: "+v("city"),"درخواست فاکتور رسمی: "+(document.getElementById("invoice").checked?"بله":"خیر"),"توضیحات: "+(v("notes")||"ندارد"),"لطفاً موجودی و قیمت روز را اعلام بفرمایید"].join("\n");
 sendWhatsApp(msg);
});

// تغییر حالت روز و شب و نگهداری انتخاب کاربر
const themeButton=document.getElementById("themeToggle");
const savedTheme=localStorage.getItem("azaran-theme");
if(savedTheme==="night")document.body.classList.add("night");
function updateThemeLabel(){
 const night=document.body.classList.contains("night");
 if(themeButton)themeButton.innerHTML=night?"☀ <span>حالت روز</span>":"☾ <span>حالت شب</span>";
 document.querySelectorAll("img.theme-logo[data-day][data-night]").forEach(img=>{
  const next=night?img.dataset.night:img.dataset.day;
  if(img.getAttribute("src")!==next)img.setAttribute("src",next);
 });
}
updateThemeLabel();
themeButton?.addEventListener("click",()=>{document.body.classList.toggle("night");localStorage.setItem("azaran-theme",document.body.classList.contains("night")?"night":"day");updateThemeLabel();});

// جرقه‌های ظریف طلایی پشت نشانگر ماوس
(()=>{
 const canvas=document.getElementById("sparkCanvas");if(!canvas||matchMedia("(hover: none)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const ctx=canvas.getContext("2d");let w=0,h=0,particles=[],last=0;
 function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);}
 resize();addEventListener("resize",resize);
 addEventListener("pointermove",e=>{
  const now=performance.now();if(now-last<24)return;last=now;
  for(let i=0;i<2;i++){const a=Math.random()*Math.PI*2,s=0.5+Math.random()*2;particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s-0.7,life:1,size:1+Math.random()*2});}
  if(particles.length>90)particles.splice(0,particles.length-90);
 },{passive:true});
 function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0.04);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.life*=.94;ctx.globalAlpha=p.life;ctx.fillStyle="#ffd84c";ctx.shadowColor="#f3bd27";ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;ctx.shadowBlur=0;requestAnimationFrame(draw);}
 draw();
})();

// صفحه خوش‌آمدگویی؛ ورود خودکار پس از یک‌ونیم ثانیه
(()=>{
 const screen=document.getElementById("welcomeScreen");
 if(!screen)return;
 const finish=()=>{screen.classList.add("is-leaving");setTimeout(()=>screen.remove(),650);};
 setTimeout(finish,2500);
})();
