var PULSE = 0;
function doPulse(){
PULSE = PULSE + 1;
setTxt("cntVal", String(PULSE));
if(window.Android && typeof window.Android.vib === "function"){ window.Android.vib(25); }
showBat();
}
function doReset(){
PULSE = 0;
setTxt("cntVal", "0");
showBat();
}
document.getElementById("btnPulse").onclick = doPulse;
document.getElementById("btnReset").onclick = doReset;
showBat();
