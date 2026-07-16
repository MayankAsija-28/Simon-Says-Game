let gameseq=[];
let userseq=[];

let btns=["yellow","red","green","purple"];

let started = false;
let level =0;

let h2 =document.querySelector("h2");

document.addEventListener("keypress",function(){
    if (started==false){
        console.log("Game is started")
        started=true;
        levelUp();
    }
});

function flashBtn(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    userseq=[];
    level++;
    h2.innerText= `level ${level}`; 
    let RandomIndex=Math.floor(Math.random()*4);
    let RandomColor=btns[RandomIndex];
    let RandomButton= document.querySelector(`.${RandomColor}`);
    gameseq.push(RandomColor);
    console.log(gameseq);
    flashBtn(RandomButton);
}
function checkAns(idx){
    if(userseq[idx] == gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML=`Game Over!  Your Score Was <b>${level-1}</b>. <br>Press Any Key To Start Again `;
        document.querySelector("body").style.backgroundColor= "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor= "white";
        },250);
        reset();
    }
}

function btnPress(){
    let btn=this;
    flashBtn(this);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    checkAns(userseq.length-1);

}
let allbtns =document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}