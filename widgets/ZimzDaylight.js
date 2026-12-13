// ZimzDaylight — standalone Scriptable widget 0.1.0
/* ZimzDaylight 0.1 — approximate solar coordinates, USNO J2000 method.
 * All angles in degrees unless passed to JS trig functions. UTC milliseconds.
 * Find threshold crossings over the device's local civil day, including DST.
 * No network, dependencies, or location storage in the calculation engine.
 */
(function(root){
"use strict";
const R=Math.PI/180, DAY=86400000, MIN=60000;
const sin=x=>Math.sin(x*R), cos=x=>Math.cos(x*R);
const norm=x=>((x%360)+360)%360;
function elevation(t,lat,lon){
  const d=t/DAY+2440587.5-2451545;
  const g=norm(357.529+0.98560028*d), q=norm(280.459+0.98564736*d);
  const L=norm(q+1.915*sin(g)+0.020*sin(2*g)), e=23.439-0.00000036*d;
  const ra=norm(Math.atan2(cos(e)*sin(L),cos(L))/R);
  const dec=Math.asin(sin(e)*sin(L))/R;
  const eq=((q-ra+540)%360-180)*4;
  const h=norm((t%DAY+DAY)%DAY/MIN/4+lon+eq/4-180);
  return Math.asin(Math.max(-1,Math.min(1,sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(h))))/R;
}
function day(date,lat,lon){
  if(!Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lon)||Math.abs(lon)>180)throw Error("Invalid coordinates");
  const start=+new Date(date.getFullYear(),date.getMonth(),date.getDate());
  const end=+new Date(date.getFullYear(),date.getMonth(),date.getDate()+1);
  const samples=[];
  for(let t=start;t<end;t+=MIN) samples.push([t,elevation(t,lat,lon)]);
  samples.push([end,elevation(end,lat,lon)]);
  function threshold(angle){
    const crossings=[], intervals=[];
    let above=samples[0][1]>=angle, from=above?start:null;
    for(let i=1;i<samples.length;i++){
      const next=samples[i][1]>=angle;
      if(next===above)continue;
      let lo=samples[i-1][0],hi=samples[i][0];
      while(hi-lo>1000){const m=(lo+hi)/2;if((elevation(m,lat,lon)>=angle)===above)lo=m;else hi=m;}
      const at=Math.round((lo+hi)/2);
      crossings.push({time:at,rising:next});
      if(next)from=at;else{intervals.push([from,at]);from=null;}
      above=next;
    }
    if(above)intervals.push([from,end]);
    return {rise:crossings.find(x=>x.rising)?.time??null,set:crossings.find(x=>!x.rising)?.time??null,intervals,
      duration:intervals.reduce((a,[s,e])=>a+e-s,0),
      state:crossings.length?"crossings":above?"always above":"always below"};
  }
  return {start,end,sun:threshold(-0.833),civil:threshold(-6),nautical:threshold(-12),astronomical:threshold(-18)};
}
root.ZimzSolar={day,elevation};
if(typeof module!=="undefined")module.exports=root.ZimzSolar;
})(globalThis);


/* Widget 0.1.0 — TightWad Software. No external requests.
 * Embedded solar.js blob 6c44ee91308f6c8aac5cc5abd1da8c73972f9f84; regenerate when engine changes.
 * Run in Scriptable once to grant location. Preview parameter: small or medium.
 */
const VISIBILITY = "nautical"; // Provisional; civil under field study.
const URL_APP = "https://doctorzimmy.github.io/ZimzDaylight/";
const CACHE_KEY = "zimzdaylight.widget.location.v1";
const C = {bg:"#142831", night:"#091724", astronomical:"#28354f",
 nautical:"#52617e", civil:"#9d9c91", sun:"#edb742",
 gold:"#ffce64", blue:"#c4d5ff", muted:"#b9cbd3"};
const visibilityColor = VISIBILITY === "civil" ? "#deddd2" : C.blue;
const w = new ListWidget();
w.backgroundColor = new Color(C.bg);
w.setPadding(10,10,10,10);
w.url = URL_APP;
w.refreshAfterDate = new Date(Date.now()+15*60000);
const family = config.widgetFamily || (args.widgetParameter === "small" ? "small" : "medium");
function valid(o) {
 return o && Number.isFinite(o.lat) && Math.abs(o.lat)<=90 &&
 Number.isFinite(o.lon) && Math.abs(o.lon)<=180 && Number.isFinite(o.at);
}
async function location() {
 let saved=null;
 try { if(Keychain.contains(CACHE_KEY)) saved=JSON.parse(Keychain.get(CACHE_KEY)); } catch(e){}
 try {
  Location.setAccuracyToHundredMeters();
  const p=await Location.current();
  const o={lat:p.latitude,lon:p.longitude,at:Date.now()};
  if(!valid(o)) throw Error("Invalid coordinates");
  try { Keychain.set(CACHE_KEY,JSON.stringify(o)); } catch(e){}
  return {...o,cached:false};
 } catch(e) { return valid(saved)?{...saved,cached:true}:null; }
}
function txt(parent,s,size,color,bold=false) {
 const t=parent.addText(s);
 t.font=bold?Font.boldSystemFont(size):Font.systemFont(size);
 t.textColor=new Color(color);t.lineLimit=1;t.minimumScaleFactor=0.65;
 return t;
}
function time(t) {
 if(t==null)return "—";
 const f=new DateFormatter(); f.dateFormat="h:mm a";return f.string(new Date(t));
}
function event(t,k) {
 if(t[k]!=null)return time(t[k]);
 return t.state==="always above"?"Always above":t.state==="always below"?"Always below":"No event";
}
function remaining(t,now,passed) {
 if(t.set==null)return t.state==="always below"?passed:"No set today";
 if(t.set<=now)return passed;
 const m=Math.ceil((t.set-now)/60000);
 return Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m";
}
function dial(data,now) {
 const d=new DrawContext();d.size=new Size(300,300);d.opaque=false;d.respectScreenScale=true;
 const cx=150,cy=150,r=132,L=data.end-data.start;
 function point(t,rad) { const a=2*Math.PI*(t-now)/L;return new Point(cx+rad*Math.sin(a),cy-rad*Math.cos(a)); }
 function circle(rad,col){d.setFillColor(new Color(col));d.fillEllipse(new Rect(cx-rad,cy-rad,rad*2,rad*2));}
 function line(a,b,col,width){const p=new Path();p.move(a);p.addLine(b);d.addPath(p);d.setStrokeColor(new Color(col));d.setLineWidth(width);d.strokePath();}
 function sector(a,b,col) {
  if(b-a>=L-1){circle(r,col);return;}
  const p=new Path();p.move(new Point(cx,cy));p.addLine(point(a,r));
  const n=Math.max(1,Math.ceil(360*(b-a)/L));
  for(let i=1;i<=n;i++)p.addLine(point(a+(b-a)*i/n,r));
  p.closeSubpath();d.addPath(p);d.setFillColor(new Color(col));d.fillPath();
 }
 circle(r,C.night);
 for(const k of ["astronomical","nautical","civil","sun"])for(const [a,b] of data[k].intervals)sector(a,b,C[k]);
 for(let t=data.start;t<data.end;t+=15*60000){
  const date=new Date(t),major=date.getMinutes()===0;
  line(point(t,r-(major?11:5)),point(t,r),major?"#ffffff":"#8399a7",major?1.5:0.7);
  if(major){
   const p=point(t,r-28),h=date.getHours(),lit=data.civil.intervals.some(([a,b])=>t>=a&&t<b);
   d.setFont(Font.boldSystemFont(12));d.setTextAlignedCenter();d.setTextColor(new Color(lit?C.bg:"#ffffff"));
   d.drawTextInRect(h===0?"12a":h===12?"12p":String(h%12),new Rect(p.x-16,p.y-8,32,17));
  }
 }
 d.setStrokeColor(new Color("#8399a7"));d.setLineWidth(1);d.strokeEllipse(new Rect(cx-r,cy-r,r*2,r*2));
 line(new Point(cx,cy),new Point(cx,cy-r+2),"#ffffff",3.5);circle(5,"#ffffff");
 const p=new Path();p.move(new Point(143,5));p.addLine(new Point(157,5));p.addLine(new Point(150,16));p.closeSubpath();d.addPath(p);d.setFillColor(Color.white());d.fillPath();
 return d.getImage();
}
function pair(parent,a,b,size=13) {
 const row=parent.addStack();row.layoutHorizontally();
 function cell(item){const col=row.addStack();col.layoutVertically();txt(col,item[0],9,item[2]);txt(col,item[1],size,item[2],true);}
 cell(a);row.addSpacer();cell(b);
}
const loc=await location();
const now=new Date();
if(!loc){
 txt(w,"ZimzDaylight",15,C.gold,true);w.addSpacer(8);
 const msg=w.addText("Location unavailable. Open Scriptable and run this script to grant access.");
 msg.font=Font.systemFont(12);msg.textColor=new Color(C.muted);
 w.url="scriptable:///run?scriptName=ZimzDaylight";
}else{
 const data=ZimzSolar.day(now,loc.lat,loc.lon),v=data[VISIBILITY];
 const medium=family==="medium"||family==="large"||family==="extraLarge";
 let panel=w;
 if(medium){
  const row=w.addStack();row.layoutHorizontally();row.centerAlignContent();
  const image=row.addImage(dial(data,+now));image.imageSize=new Size(126,126);
  row.addSpacer(9);panel=row.addStack();panel.layoutVertically();
 }
 txt(panel,"ZimzDaylight",13,"#ffffff",true);panel.addSpacer(4);
 pair(panel,["Sunrise",event(data.sun,"rise"),C.gold],["Sunset",event(data.sun,"set"),C.gold]);
 panel.addSpacer(3);
 pair(panel,["Can see",event(v,"rise"),visibilityColor],["Can't see",event(v,"set"),visibilityColor]);
 panel.addSpacer(5);
 pair(panel,["Until sunset",remaining(data.sun,+now,"Sun has set"),C.gold],["Until dark",remaining(v,+now,"Can't see"),visibilityColor],14);
 w.addSpacer(4);
 txt(w,(loc.cached?"Last location · ":"Updated ")+time(+now),9,C.muted);
 if(loc.cached)txt(w,"Fix: "+new Date(loc.at).toLocaleDateString()+" "+time(loc.at),8,C.muted);
}
Script.setWidget(w);
if(!config.runsInWidget){if(family==="small")await w.presentSmall();else await w.presentMedium();}
Script.complete();
