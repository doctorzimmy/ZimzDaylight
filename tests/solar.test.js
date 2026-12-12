// Run: TZ=America/Chicago node --test tests/solar.test.js
const test=require("node:test"),assert=require("node:assert/strict"),solar=require("../solar.js");
test("Hattiesburg December benchmark",()=>{const d=solar.day(new Date(2026,11,12,12),31.3271,-89.2903);
for(const [k,q,h,m] of [["nautical","rise",5,50],["civil","rise",6,20],["sun","rise",6,47],["sun","set",16,55],["civil","set",17,22],["nautical","set",17,52]])assert.ok(Math.abs(d[k][q]-+new Date(2026,11,12,h,m))<=120000,k+" "+q);
assert.ok(d.astronomical.rise<d.nautical.rise&&d.nautical.rise<d.civil.rise&&d.civil.rise<d.sun.rise);});
test("polar extremes",()=>{assert.equal(solar.day(new Date(2026,5,21,12),89,0).sun.state,"always above");assert.equal(solar.day(new Date(2026,11,21,12),89,0).sun.state,"always below");});
test("local DST length",()=>{assert.equal(solar.day(new Date(2026,2,8,12),31,-89).end-solar.day(new Date(2026,2,8,12),31,-89).start,23*3600000);assert.equal(solar.day(new Date(2026,10,1,12),31,-89).end-solar.day(new Date(2026,10,1,12),31,-89).start,25*3600000);});
test("reject invalid coordinates",()=>assert.throws(()=>solar.day(new Date(),91,0)));
