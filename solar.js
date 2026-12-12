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
