/**
 * The homepage hero's time-of-day sky (2026-12-06). A plain module, rendered
 * inline in app/layout.tsx (with the brand-intro gate) so the right sky is in
 * place before the hero paints — no flash of a daytime sky at night.
 *
 * It computes where the sun really is over Lehi, Utah (the practice's base) at
 * this moment, from the visitor's clock, and picks one of six fixed looks. The
 * looks are fixed palettes rather than a continuous blend so that every one of
 * them is checked for text contrast (see SKY_CONTRAST below); a blend would
 * pass through mid-tones where neither dark nor light text reads.
 *
 *   altitude ≥ 8°        day
 *   −4° … 8°             sunrise (morning) / sunset (evening)   dark text
 *   −10° … −4°           dawn / dusk                            light text
 *   below −10°           night                                  light text
 *
 * The sun's height is measured against that day's noon altitude (27° in
 * December, 73° in June), so it tops its arc at midday in every season; its
 * place along the arc is the fraction of daylight gone, kept within 6–88% so
 * it stays in view.
 *
 * It runs on every page load, not only "/": the style only touches
 * .hero-meadow, and a visitor who lands elsewhere and then clicks through to
 * the homepage gets the right sky at once instead of a fade from daylight.
 *
 * It writes CSS custom properties into one <style id="bhrt-sky"> in <head>.
 * Never an attribute on <html> or the hero: React would see that as a
 * hydration mismatch. HeroSkyClock re-applies it every minute, and the
 * registered properties in globals.css ("Sky") fade between looks — that fade
 * is the night → day → night transition.
 *
 * Without JavaScript none of this runs and the @property initial values give
 * the day sky with the normal dark text: the safe state, identical to the
 * hero before the sky existed.
 *
 * Preview: `/?sky=night` (or dawn, sunrise, day, sunset, dusk) pins one look;
 * `/?sky=cycle` steps through all six (HeroSkyClock). Same content either way.
 *
 * Plain ES5, wrapped in try/catch, like the gate.
 */

/*
 * Contrast of the hero text over each look's sky, at the top stop / the 70%
 * stop (the copy sits between them), WCAG 2.x, computed 2026-12-06 with the
 * formula scripts/verify.mjs uses. Light looks keep the forest/ink text; dark
 * looks switch it to cream. Recompute if a colour changes.
 *
 *            headline       kicker         body
 *   night    14.33 / 11.77  13.50 / 11.09  13.10 / 10.76
 *   dawn      9.92 /  6.55   9.35 /  6.17   9.07 /  5.99
 *   dusk     11.02 /  7.85  10.39 /  7.39  10.08 /  7.18
 *   sunrise   6.16 /  6.50   6.16 /  6.50   9.72 / 10.26
 *   day       6.21 /  6.88   6.21 /  6.88   9.80 / 10.86
 *   sunset    5.75 /  5.90   5.75 /  5.90   9.09 /  9.31
 *
 * Checked against Lehi's real times: 2026-12-06 sunrise 7:37, sunset 5:01,
 * noon altitude 27°; 2026-06-21 sunrise 5:58, sunset 9:02, 73°.
 */

export const SKY_SCRIPT = `(function(){
var P={
night:{t:"#16213a",m:"#22304d",b:"#34405e",d:1,mb:.5,ms:.75,n:1},
dawn:{t:"#2e3b5c",m:"#4f5478",b:"#b9939a",d:1,mb:.72,ms:.85,n:.6},
sunrise:{t:"#dce3ee",m:"#f3e6dc",b:"#f7d9be",d:0,mb:.97,ms:1.05,n:0},
day:{t:"#d7e6ea",m:"#eaf0ec",b:"#f5f2ed",d:0,mb:1,ms:1,n:0},
sunset:{t:"#e2d8e6",m:"#f2d9cc",b:"#f4c29e",d:0,mb:.97,ms:1.05,n:0},
dusk:{t:"#283453",m:"#4a4769",b:"#a98088",d:1,mb:.68,ms:.85,n:.75}};
var FAKE={night:{a:-30,x:.5,y:1,m:0},dawn:{a:-7,x:0,y:1,m:1},sunrise:{a:3,x:.06,y:.88,m:1},day:{a:30,x:.5,y:0,m:1},sunset:{a:3,x:.88,y:.88,m:0},dusk:{a:-7,x:1,y:1,m:0}};
var R=Math.PI/180,LAT=40.39,LON=-111.85;
function sun(d){
var n=d.getTime()/864e5+2440587.5-2451545;
var g=(357.528+.9856003*n)%360*R,L=(280.46+.9856474*n)%360;
var lam=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,eps=(23.439-4e-7*n)*R;
var dec=Math.asin(Math.sin(eps)*Math.sin(lam)),ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam));
var H=((280.46061837+360.98564736629*n+LON)%360)*R-ra;
H=Math.atan2(Math.sin(H),Math.cos(H));
var la=LAT*R,a=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(H))/R;
var c=-Math.tan(la)*Math.tan(dec),H0=Math.acos(Math.max(-1,Math.min(1,c)));
var noon=90-Math.abs(LAT-dec/R);
return{a:a,x:Math.max(.06,Math.min(.88,(H+H0)/(2*H0))),y:a<=0?1:Math.max(0,1-a/noon),m:H<0?1:0};
}
function phase(s){return s.a>=8?"day":s.a>=-4?(s.m?"sunrise":"sunset"):s.a>=-10?(s.m?"dawn":"dusk"):"night"}
function css(k,s){var p=P[k],y=s.y;
var v="--sky-t:"+p.t+";--sky-m:"+p.m+";--sky-b:"+p.b+";--sky-night:"+p.n+";--sun-x:"+s.x.toFixed(2)+";--sun-y:"+y.toFixed(2)+";--sun-o:"+(s.a>-2?1:0);
if(p.mb<1)v+=";--meadow-filter:brightness("+p.mb+") saturate("+p.ms+")";
if(p.d)v+=";--hero-head:#f5f2ed;--hero-kicker:#e8ede9;--hero-body:#ece8e1;--hero-link:#f5f2ed;--hero-link-h:#ffffff;--hero-2nd:#f5f2ed;--hero-ring:#f5f2ed";
return".hero-meadow{"+v+"}";}
window.__bhrtSky=function(force,date){
var k,s;if(force&&P[force]){k=force;s=FAKE[force]}else{s=sun(date||new Date());k=phase(s)}
var e=document.getElementById("bhrt-sky");if(!e){e=document.createElement("style");e.id="bhrt-sky";document.head.appendChild(e)}
var c=css(k,s);if(e.textContent!==c)e.textContent=c;return k};
window.__bhrtSkyPhases=["night","dawn","sunrise","day","sunset","dusk"];
window.__bhrtSkySun=sun;
try{var q=location.pathname==="/"?(location.search.match(/[?&]sky=([a-z]+)/)||[])[1]:null;window.__bhrtSky(q)}catch(e){}
})();`;
