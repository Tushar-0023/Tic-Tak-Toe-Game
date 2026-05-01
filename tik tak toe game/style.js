// let value=document.createElement("button");
// console.log(value);
// let ele=document.querySelector("h2");
// console.log(ele.after(value));

// let val=document.createElement("h1");
// val.innerText="This is a new Tag";
// let el=document.querySelector("body");
// el.prepend(val);

// let btn=document.createElement("button");
// btn.innerText="Click me!";
// btn.style.backgroundColor="red";
// btn.style.color="white";
// console.log(document.querySelector("body").prepend(btn));


// let btn=document.querySelector("button");
// let start="light"
// btn.addEventListener("click",()=>{
//     if(start==="light"){
//         start="dark"
//         let body=document.querySelector("body");
//         body.classList.add("dark");
//         body.classList.remove("light")
//         console.log(start)
//     }else{
//         start="light"
//         let body=document.querySelector("body");
//         body.classList.add("light")
//          body.classList.remove("dark");
//         console.log(start)
//     }
// });


let btn=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let start=document.querySelector(".start");
let msgcont=document.querySelector(".msgcont");
let msg=document.querySelector("#msg");
let playagain=document.querySelector("#playagain")

let turn0=true;

btn.forEach((box)=>{
  box.addEventListener("click",()=>{
    if(turn0){
      box.innerText="O";
      box.style.color="white"
      turn0=false;
    }else{
      box.innerText="X";
      box.style.color="black"
      turn0=true;
    }
    box.disabled= true;

    checkwinner();
  });
});
let winPatterns=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];
let checkwinner=()=>{
  for(let pattern of winPatterns){
    let pos1val=btn[pattern[0]].innerText;
    let pos2val=btn[pattern[1]].innerText;
    let pos3val=btn[pattern[2]].innerText;
  
    if(pos1val !="" && pos2val !="" && pos3val !=""){
      if(pos1val===pos2val && pos2val===pos3val){
                showWinner(pos1val);
                again();
      }
    }
  }
};
const showWinner=(winner)=>{
msg.innerText=`Congratulation! Winner is: ${winner}`;
msgcont.classList.remove("hide");
disableBoxes();

}
const disableBoxes=()=>{
  for(let box of btn){
    box.disabled=true;
  }
};
const enableBoxes=()=>{
  for(let box of btn){
    box.disabled=false;
    box.innerText="";
  }
};
const resetGame=()=>{
  enableBoxes();
  msgcont.classList.add("hide");
}
const again=()=>{
  playagain.innerText="Play Again";
  playagain.classList.remove("hide");

}
start.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
playagain.addEventListener("click",resetGame);

