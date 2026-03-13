const terminal=document.getElementById("terminalIntro");

const lines=[
"Initializing system...",
"Loading developer profile...",
"Access granted...",
"Welcome Devendra Kumar Kushwaha",
"Launching portfolio..."
];

let i=0;

function showLine(){

if(i<lines.length){

terminal.innerHTML+=lines[i]+"<br>";
i++;

setTimeout(showLine,1000);

}else{

setTimeout(()=>{
terminal.style.display="none";
},1500);

}

}

showLine();