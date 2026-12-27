function setTxt(id, val){
var el = document.getElementById(id);
if(el){ el.textContent = val; }
}
function showBat(){
var b = (window.Android && typeof window.Android.bat === "function") ? window.Android.bat() : 100;
setTxt("batLbl", "PIL: %" + b);
}
