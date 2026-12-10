/**
 * The homepage hero's time of day (2026-12-06; the room light since
 * 2026-12-10). A plain module, rendered inline in app/layout.tsx (with the
 * brand-intro gate) so the right look is in place before the hero paints — no
 * flash of daylight at night.
 *
 * It computes where the sun really is over Lehi, Utah (the practice's base) at
 * this moment, from the visitor's clock, and picks one of six fixed looks. The
 * looks are fixed palettes rather than a continuous blend so that every one of
 * them is checked for text contrast (see below); a blend would pass through
 * mid-tones where neither dark nor light text reads.
 *
 *   altitude ≥ 8°        day
 *   −4° … 8°             sunrise (morning) / sunset (evening)   dark text
 *   −10° … −4°           dawn / dusk                            light text
 *   below −10°           night                                  light text
 *
 * Each look is the light in the room of the hero photo (HomeHero.tsx): the
 * background, a tint multiplied over the photo (white = untouched), and in
 * the dark looks cream text and a cream button.
 *
 * It runs on every page load, not only "/": the style only touches
 * .hero-room, and a visitor who lands elsewhere and then clicks through to
 * the homepage gets the right look at once instead of a fade from daylight.
 *
 * It writes CSS custom properties into one <style id="bhrt-sky"> in <head>.
 * Never an attribute on <html> or the hero: React would see that as a
 * hydration mismatch. HeroSkyClock re-applies it every minute, and the
 * registered properties in globals.css ("Hero") fade between looks — that
 * fade is the night → day → night transition.
 *
 * Without JavaScript none of this runs and the @property initial values give
 * the day look with the normal dark text.
 *
 * Preview: `/?sky=night` (or dawn, sunrise, day, sunset, dusk) pins one look;
 * `/?sky=cycle` steps through all six (HeroSkyClock). Same content either way.
 *
 * Plain ES5, wrapped in try/catch, like the gate.
 */

/*
 * Contrast of the hero text over each look's background, at the top stop /
 * the bottom stop, WCAG 2.x, computed 2026-12-10 with the formula
 * scripts/verify.mjs uses. Light looks: forest-deep headline, forest kicker,
 * ink body. Dark looks switch all three to cream. Recompute if a colour
 * changes.
 *
 *            headline       kicker         body           button label
 *   night    15.50 / 13.40  14.61 / 12.63  14.17 / 12.25  11.11 (forest-deep on cream)
 *   dawn     10.96 /  7.32  10.33 /  6.90  10.02 /  6.69  11.11
 *   dusk     11.55 /  8.25  10.88 /  7.78  10.56 /  7.54  11.11
 *   sunrise  10.74 /  9.33   6.88 /  5.98  10.87 /  9.44   7.12 (cream on forest)
 *   day      10.76 /  9.60   6.90 /  6.15  10.89 /  9.72   7.12
 *   sunset   10.25 /  8.45   6.57 /  5.42  10.37 /  8.55   7.12
 *
 * Checked against Lehi's real times: 2026-12-06 sunrise 7:37, sunset 5:01,
 * noon altitude 27°; 2026-06-21 sunrise 5:58, sunset 9:02, 73°.
 */

export const SKY_SCRIPT = `(function(){
var P={
night:{t:"#131a2d",b:"#1d2640",w:"#56679a",d:1},
dawn:{t:"#2b3452",b:"#4a4d6c",w:"#a9a8c2",d:1},
sunrise:{t:"#f7ede3",b:"#f0dcc9",w:"#fff0e0",d:0},
day:{t:"#f4eee6",b:"#ebe1d4",w:"#ffffff",d:0},
sunset:{t:"#f5e7dc",b:"#ecd0bb",w:"#ffe2c9",d:0},
dusk:{t:"#283050",b:"#3f4666",w:"#98a2c2",d:1}};
var R=Math.PI/180,LAT=40.39,LON=-111.85;
function sun(d){
var n=d.getTime()/864e5+2440587.5-2451545;
var g=(357.528+.9856003*n)%360*R,L=(280.46+.9856474*n)%360;
var lam=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,eps=(23.439-4e-7*n)*R;
var dec=Math.asin(Math.sin(eps)*Math.sin(lam)),ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam));
var H=((280.46061837+360.98564736629*n+LON)%360)*R-ra;
H=Math.atan2(Math.sin(H),Math.cos(H));
var la=LAT*R,a=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(H))/R;
return{a:a,m:H<0?1:0};
}
function phase(s){return s.a>=8?"day":s.a>=-4?(s.m?"sunrise":"sunset"):s.a>=-10?(s.m?"dawn":"dusk"):"night"}
function css(k){var p=P[k];
var v="--sky-t:"+p.t+";--sky-b:"+p.b+";--scene-tint:"+p.w;
if(p.d)v+=";--hero-head:#f5f2ed;--hero-kicker:#e8ede9;--hero-body:#ece8e1;--hero-link:#f5f2ed;--hero-link-h:#ffffff;--hero-btn-bg:#f5f2ed;--hero-btn-bg-h:#ffffff;--hero-btn-fg:#1e3a29;--hero-ring:#f5f2ed";
return".hero-room{"+v+"}";}
window.__bhrtSky=function(force,date){
var k=force&&P[force]?force:phase(sun(date||new Date()));
var e=document.getElementById("bhrt-sky");if(!e){e=document.createElement("style");e.id="bhrt-sky";document.head.appendChild(e)}
var c=css(k);if(e.textContent!==c)e.textContent=c;return k};
window.__bhrtSkyPhases=["night","dawn","sunrise","day","sunset","dusk"];
window.__bhrtSkySun=sun;
try{var q=location.pathname==="/"?(location.search.match(/[?&]sky=([a-z]+)/)||[])[1]:null;window.__bhrtSky(q)}catch(e){}
})();`;
