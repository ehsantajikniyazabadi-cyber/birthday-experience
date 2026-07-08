const btn=document.getElementById("start");
const music=document.getElementById("music");
const hero=document.querySelector(".hero");
const text=document.getElementById("text");

const message=`بعضی حضورها را نمی‌شود توضیح داد؛
فقط می‌شود حسشان کرد.

مهر، ماهی است که آرامش و زیبایی را کنار هم قرار می‌دهد.
امیدوارم تمام روزهای زندگی‌ات پر از لبخند، آرامش و اتفاق‌هایی باشد که قلبت را خوشحال می‌کنند.

تولدت مبارک...
امیدوارم هر سال، زیباترین فصل زندگی‌ات باشد.`;

btn.onclick=()=>{
 music.play();
 btn.style.display="none";
 hero.classList.remove("hidden");

 let i=0;
 let timer=setInterval(()=>{
   text.innerHTML += message[i]=="\n" ? "<br>" : message[i];
   i++;
   if(i>=message.length) clearInterval(timer);
 },45);
};
