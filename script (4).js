function openInvite(){

document.getElementById("open").style.display="none";

document.getElementById("music").play();

}

/* nama tamu */

const params = new URLSearchParams(window.location.search);

const nama = params.get("to");

if(nama){

document.getElementById("guest").innerHTML=nama;

}

/* countdown */

var target = new Date("Dec 20, 2026 10:00:00").getTime();

setInterval(function(){

var now = new Date().getTime();

var d = target-now;

document.getElementById("days").innerHTML=Math.floor(d/(1000*60*60*24));

document.getElementById("hours").innerHTML=Math.floor((d%(1000*60*60*24))/(1000*60*60));

document.getElementById("minutes").innerHTML=Math.floor((d%(1000*60*60))/(1000*60));

document.getElementById("seconds").innerHTML=Math.floor((d%(1000*60))/1000);

},1000);

/* copy rekening */

function copyRek(){

navigator.clipboard.writeText(document.getElementById("rek").innerText);

alert("Rekening disalin");

}

/* musik */

function toggleMusic(){

var m=document.getElementById("Music\ridjaal Ahmed annikahi (Casamento)Cantando auvivo no Hotel [FOD6Isr2r0g].mp3");

if(m.paused){

m.play();

}else{

m.pause();

}
.flowers{
position:absolute;
width:100%;
height:100%;
pointer-events:none;
overflow:hidden;
}

.flower{
position:absolute;
top:-50px;
font-size:24px;
animation:fall linear infinite;
}

@keyframes fall{

0%{
transform:translateY(-50px) rotate(0deg);
}

100%{
transform:translateY(110vh) rotate(360deg);
}

}
}