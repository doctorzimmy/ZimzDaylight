/* Local-only interface. The solar engine computes crossings; the dial maps
 * actual elapsed milliseconds within the local civil day onto 360 degrees.
 * This avoids ambiguous/repeated local clock hours on DST transition days.
 */
"use strict";
const $=id=>document.getElementById(id), NS="http://www.w3.org/2000/svg";
const KEY="zimzdaylight.location.v1";
let loc=null, data=null, yesterday=null, dayKey="", locating=false, message="";
const colors={night:"#091724",astronomical:"#28354f",nautical:"#52617e",civil:"#9d9c91",sun:"#edb742"};
const fmt=t=>t==null?"—":new Date(t).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
const duration=ms=>{let n=Math.max(0,Math.ceil(ms/60000));return Math.floor(n/60)+"h "+String(n%60).padStart(2,"0")+"m";};
function valid(o){return o&&Number.isFinite(o.lat)&&Math.abs(o.lat)<=90&&Number.isFinite(o.lon)&&Math.abs(o.lon)<=180;}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY));return valid(o)?o:null;}catch{return null;}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(loc));}catch{}}
function setLocation(o){loc=o;save();dayKey="";render();}
function locate(){
 if(locating)return;
 if(!navigator.geolocation){message="Location services unavailable. Enter coordinates.";render();return;}
 locating=true;message="Finding current location…";render();
 navigator.geolocation.getCurrentPosition(p=>{
  locating=false;message="";setLocation({lat:p.coords.latitude,lon:p.coords.longitude,at:Date.now(),manual:false});
 },e=>{locating=false;message="Location unavailable ("+e.code+"). "+(loc?"Using stored coordinates.":"Enter coordinates below.");render();if(!loc)$("manual").open=true;},{enableHighAccuracy:false,timeout:15000,maximumAge:60000});
}
function svg(tag,attrs,parent=$("dial")){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));parent.appendChild(e);return e;}
function text(x,y,s,fill,size,weight=400){const e=svg("text",{x,y,fill,"font-size":size,"font-weight":weight,"text-anchor":"middle","dominant-baseline":"central"});e.textContent=s;}
function draw(now){
 const root=$("dial");root.replaceChildren();
 const cx=150,cy=150,r=132;
 svg("circle",{cx,cy,r,fill:colors.night});
 if(!data)return;
 const length=data.end-data.start, angle=t=>2*Math.PI*(t-now)/length;
 function point(t,rad){let a=angle(t);return [cx+rad*Math.sin(a),cy-rad*Math.cos(a)];}
 function sector(a,b,color){
  if(b-a>=length-1){svg("circle",{cx,cy,r,fill:color});return;}
  let [x,y]=point(a,r),[u,v]=point(b,r);
  svg("path",{d:"M"+cx+" "+cy+" L"+x+" "+y+" A"+r+" "+r+" 0 "+(b-a>length/2?1:0)+" 1 "+u+" "+v+" Z",fill:color});
 }
 for(const k of ["astronomical","nautical","civil","sun"])for(const [a,b] of data[k].intervals)sector(a,b,colors[k]);
 for(let t=data.start;t<data.end;t+=15*60000){
  const major=new Date(t).getMinutes()===0;let [x,y]=point(t,r-(major?11:5)),[u,v]=point(t,r);
  svg("line",{x1:x,y1:y,x2:u,y2:v,stroke:"#fff","stroke-opacity":major?.9:.4,"stroke-width":major?1.4:.7});
  if(major){let [a,b]=point(t,r-28),h=new Date(t).getHours();
   const lit=data.sun.intervals.some(([s,e])=>t>=s&&t<e)||data.civil.intervals.some(([s,e])=>t>=s&&t<e);
   text(a,b,h===0?"12a":h===12?"12p":String(h%12),lit?"#142831":"white",12,600);}
 }
 svg("circle",{cx,cy,r,fill:"none",stroke:"#8399a7"});
 svg("line",{x1:cx,y1:cy,x2:cx,y2:cy-r+2,stroke:"white","stroke-width":3.5,"stroke-linecap":"round"});
 svg("circle",{cx,cy,r:5,fill:"white"});svg("path",{d:"M143 5 H157 L150 16 Z",fill:"white"});
}
function event(t,which){return t[which]!=null?fmt(t[which]):t.state==="always above"?"Above all day":t.state==="always below"?"Below all day":"No event";}
function countdown(t,now,passed){if(t.set!=null)return t.set>now?duration(t.set-now):passed;return t.state==="always above"?"No set today":t.state==="always below"?passed:"No set today";}
function render(){
 const n=new Date(),now=+n,zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 $("date").textContent=n.toLocaleDateString(undefined,{weekday:"short",month:"long",day:"numeric",year:"numeric"})+" · "+zone;
 $("now").textContent=fmt(now);
 $("location").textContent=(message?message+" ":"")+(loc?(loc.manual?"Manual":loc.at&&Date.now()-loc.at>3600000?"Last known":"Location")+": "+loc.lat.toFixed(3)+"°, "+loc.lon.toFixed(3)+"°":"");
 if(!loc){data=null;draw(now);return;}
 const key=n.toDateString()+"|"+zone+"|"+loc.lat+"|"+loc.lon;
 if(key!==dayKey){data=ZimzSolar.day(n,loc.lat,loc.lon);yesterday=ZimzSolar.day(new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),loc.lat,loc.lon);dayKey=key;}
 draw(now);
 for(const [prefix,k] of [["astro","astronomical"],["naut","nautical"],["civil","civil"],["sun","sun"]])for(const q of ["rise","set"])$(prefix+"-"+q).textContent=event(data[k],q);
 $("until-sunset").textContent=countdown(data.sun,now,"Sun has set");
 $("until-dark").textContent=countdown(data.nautical,now,"Can't see");
 $("total").textContent=duration(data.sun.duration);
 $("usable").textContent=duration(data.nautical.duration);
 const delta=Math.round((data.sun.duration-yesterday.sun.duration)/1000);
 $("change").textContent=(delta<0?"−":delta>0?"+":"")+(Math.abs(delta)>=60?Math.floor(Math.abs(delta)/60)+"m ":"")+Math.abs(delta)%60+"s";
}
$("locate").addEventListener("click",locate);
$("info").addEventListener("click",()=>{let b=$("about");b.hidden=!b.hidden;$("info").setAttribute("aria-expanded",String(!b.hidden));});
$("coordinates").addEventListener("submit",e=>{e.preventDefault();const o={lat:Number($("lat").value),lon:Number($("lon").value),manual:true,at:Date.now()};if(valid(o)){message="";setLocation(o);$("manual").open=false;}});
$("forget").addEventListener("click",()=>{try{localStorage.removeItem(KEY);}catch{}loc=null;data=null;dayKey="";message="Stored location removed. Refresh or enter coordinates.";for(const id of ["astro-rise","astro-set","naut-rise","naut-set","civil-rise","civil-set","sun-rise","sun-set","until-sunset","until-dark","total","usable","change"])$(id).textContent="—";render();});
loc=load();render();locate();setInterval(()=>{if(!document.hidden)render();},1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){render();locate();}});
if("serviceWorker" in navigator)navigator.serviceWorker.register("./service-worker.js").catch(console.warn);
