/* TYPING EFFECT */

const text = ["Full Stack Developer","Programmer","Tech Enthusiast"];

let count=0;
let index=0;
let current="";
let letter="";

(function type(){

if(count===text.length){
count=0;
}

current=text[count];
letter=current.slice(0,++index);

document.getElementById("typing").textContent=letter;

if(letter.length===current.length){
count++;
index=0;
setTimeout(type,1000);
}else{
setTimeout(type,100);
}

})();

/* 3D BACKGROUND USING THREE.JS */

const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);

const renderer=new THREE.WebGLRenderer({canvas:document.getElementById("bg")});

renderer.setSize(window.innerWidth,window.innerHeight);

const geometry=new THREE.TorusKnotGeometry(10,3,100,16);
const material=new THREE.MeshBasicMaterial({color:0x00ffff,wireframe:true});

const torus=new THREE.Mesh(geometry,material);

scene.add(torus);

camera.position.z=30;

function animate(){

requestAnimationFrame(animate);

torus.rotation.x+=0.01;
torus.rotation.y+=0.01;

renderer.render(scene,camera);

}

animate();