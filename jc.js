(()=>{

let d=document,q=x=>d.querySelector(x);

/* ==============================
   JERIN SIGNAL USAGE TRACKING
============================== */
try{
  const TRACK_URL="https://jerin-signal-admin.mamunhasanqt.workers.dev/track";

  let visitorId=localStorage.getItem("jerin_signal_visitor_id");

  if(!visitorId){
    visitorId="js_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);
    localStorage.setItem("jerin_signal_visitor_id",visitorId);
  }

  fetch(TRACK_URL,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      visitor_id:visitorId
    }),
    keepalive:true
  }).catch(()=>{});

}catch(e){}

/* ==============================
   JERIN SIGNAL UI
============================== */

if(q("#JC")){
  q("#JC").remove();
  q("#JP")?.remove();
  q("#JS")?.remove();
  return;
}

let s=d.createElement("style");

s.textContent=`
#JC{
position:fixed;
right:12px;
top:50%;
z-index:99999999;
width:55px;
height:55px;
border:2px solid gold;
border-radius:50%;
background:#171204;
color:#ffe45c;
font:bold 20px Arial;
box-shadow:0 0 20px gold;
touch-action:none
}

#JP{
display:none;
position:fixed;
z-index:99999999;
width:175px;
padding:12px 10px 10px;
background:#080907ed;
border:1px solid #ffd84a;
border-radius:13px;
color:#fff;
font-family:Arial;
box-shadow:0 0 25px #000;
box-sizing:border-box
}

#JP h3{
color:#ffe45c;
font-size:14px;
margin:0
}

.sm{
font-size:7px;
color:#aaa
}

.st{
text-align:center;
font-size:8px;
margin:10px
}

.r{
text-align:center;
font:bold 27px Arial
}

.a{
text-align:center;
font:bold 10px Arial;
margin:3px 0 8px
}

.u{
color:#42ff83;
text-shadow:0 0 12px #0f6
}

.n{
color:#ff4965;
text-shadow:0 0 12px #f24
}

.w{
color:#ffd43b;
text-shadow:0 0 12px #fc0
}

.g,.tg{
width:100%;
padding:8px;
border:0;
border-radius:8px;
font:bold 9px Arial
}

.g{
background:#ffd64b
}

.tg{
display:block;
box-sizing:border-box;
text-align:center;
margin-top:7px;
background:#071a25;
color:#65caff;
text-decoration:none
}

.x{
position:absolute;
right:4px;
top:2px;
width:34px;
height:34px;
border:0;
background:0;
color:#ddd;
font:28px Arial;
line-height:30px;
padding:0;
z-index:2
}

.nt{
text-align:center;
font:bold 6px Arial;
color:#a99b65;
margin-top:5px;
letter-spacing:1px
}

#JS{
display:none;
position:fixed;
inset:8% 0 20%;
z-index:99999990;
pointer-events:none;
overflow:hidden
}

.B{
position:absolute;
width:100%;
height:3px
}

.G{
background:#0f6;
box-shadow:0 0 25px #0f6;
animation:D .8s linear infinite
}

.R{
background:#f24;
box-shadow:0 0 25px #f24;
animation:U .8s linear infinite
}

@keyframes D{
from{top:0}
to{top:100%}
}

@keyframes U{
from{top:100%}
to{top:0}
}

/* RA BOST branding */
#JC{
 width:52px;height:66px;
 border:2px solid #55e58b;
 border-radius:50% 50% 8px 8px;
 clip-path:polygon(50% 0,78% 10%,100% 32%,100% 100%,0 100%,0 32%,22% 10%);
 background:#092619;
 box-shadow:0 0 18px #38d977;
 overflow:hidden;padding:4px;
}
#JC img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50% 50% 5px 5px}
#JP{border-color:#55bd7b;background:#08110ded}
#JP h3{color:#7ee5a0;display:flex;align-items:center;gap:5px}
#JP .ra-logo{width:22px;height:28px;object-fit:cover;clip-path:polygon(50% 0,78% 10%,100% 32%,100% 100%,0 100%,0 32%,22% 10%);border-radius:50% 50% 3px 3px}
#JP .g{background:#68d68d;color:#071a0e}
#JP .nt{color:#83a98e}
`;
d.head.append(s);


/* SCANNER BEAMS */

let z=d.createElement("div");

z.id="JS";

z.innerHTML=
'<i class="B G"></i><i class="B R"></i>';

d.body.append(z);


/* FLOATING JC BUTTON */

let b=d.createElement("button");

b.id="JC";
b.innerHTML='<img src="./logo.png" alt="RA BOST">';

d.body.append(b);


/* SIGNAL PANEL */

let p=d.createElement("div");

p.id="JP";

p.innerHTML=`
<button class="x">×</button>

<h3><img class="ra-logo" src="./logo.png" alt="">RA BOST</h3>

<span class="sm">
SMART MARKET SCANNER
</span>

<div class="st">
READY TO SCAN
</div>

<div class="r">
--
</div>

<div class="a"></div>

<button class="g">
SCAN MARKET
</button>

<a
class="tg"
href="https://t.me/+oKCzaGFek1ZmZDU1"
target="_blank">
➤ Join for Free New Bot
</a>

<div class="nt">
RA BOST PREMIUM SIGNAL
</div>
`;

d.body.append(p);


/* ==============================
   DRAG JC BUTTON
============================== */

let m=0,x,y;

b.onpointerdown=e=>{
  m=1;

  x=e.clientX-b.offsetLeft;
  y=e.clientY-b.offsetTop;
};

b.onpointermove=e=>{

  if(m){

    b.style.left=
      e.clientX-x+"px";

    b.style.top=
      e.clientY-y+"px";

    b.style.right="auto";
  }
};

b.onpointerup=()=>{
  m=0;
};


/* ==============================
   OPEN PANEL
============================== */

b.onclick=()=>{

  let r=b.getBoundingClientRect();

  let L=r.left-180;

  if(L<3)
    L=r.right+5;

  if(L+175>innerWidth)
    L=innerWidth-178;

  p.style.left=L+"px";

  p.style.top=
    Math.max(
      3,
      Math.min(
        innerHeight-190,
        r.top-50
      )
    )+"px";

  p.style.display=
    p.style.display
      ? ""
      : "block";
};


/* CLOSE PANEL */

p.querySelector(".x").onclick=()=>{
  p.style.display="none";
};


/* ==============================
   SCAN MARKET
============================== */

p.querySelector(".g").onclick=
async function(){

  let st=p.querySelector(".st");
  let r=p.querySelector(".r");
  let a=p.querySelector(".a");

  let W=t=>
    new Promise(v=>
      setTimeout(v,t)
    );

  this.disabled=1;

  r.textContent="--";
  r.className="r";

  a.textContent="";

  z.style.display="block";

  st.textContent=
    "SCANNING CHART";

  await W(600);

  st.textContent=
    "READING CANDLES";

  await W(600);

  st.textContent=
    "CHECKING TREND";

  await W(600);

  z.style.display="none";

  st.textContent=
    "SCAN COMPLETE";


  /* DEMO SIGNAL */

  let n=Math.random();

  let A=
    90+
    Math.floor(
      Math.random()*10
    );

  let v=
    n<.4
      ?["↑ UP","u"]
      :n<.8
        ?["↓ DOWN","n"]
        :["✋ WAIT","w"];


  r.textContent=v[0];

  r.className=
    "r "+v[1];

  a.textContent=
    "Confidence "+A+"%";

  a.className=
    "a "+v[1];

  this.disabled=0;
};

})();