// Customize
const GIRLFRIEND_NAME = "ABIDEMI";
const BIRTHDAY_DATE = "2025-09-07T00:00:00"; 
const GALLERY_IMAGES = [
  "assets/images/photo1.jpg",
  "assets/images/photo2.jpg",
  "assets/images/photo3.jpg"
];

// Update name and date
document.querySelectorAll("#gf-name, #gf-name-letter, #gf-name-footer")
  .forEach(el => el.textContent = GIRLFRIEND_NAME);
document.getElementById("bday-date").textContent = 
  new Date(BIRTHDAY_DATE).toDateString();



// Gallery
const grid = document.getElementById("gallery-grid");
GALLERY_IMAGES.forEach(src=>{
  const img = new Image();
  img.src = src;
  grid.appendChild(img);
});

// Song
document.getElementById("playSong").addEventListener("click",()=>{
  document.getElementById("song").play();
});

// Confetti
const canvas=document.getElementById("confetti"),ctx=canvas.getContext("2d");
let W,H,parts=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
resize();window.addEventListener("resize",resize);
function part(){return{x:Math.random()*W,y:-10,vx:(Math.random()-.5)*2,vy:2+Math.random()*2,r:2+Math.random()*3,h:Math.random()*360}}
function animate(){
  ctx.clearRect(0,0,W,H);
  if(parts.length<200)parts.push(part());
  parts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    ctx.fillStyle=`hsl(${p.h},100%,60%)`;
    ctx.fillRect(p.x,p.y,p.r,p.r);
  });
  parts=parts.filter(p=>p.y<H+10);
  requestAnimationFrame(animate);
}
animate();
