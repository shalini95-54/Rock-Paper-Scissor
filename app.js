let userscore=0;
let computerscore=0;
const choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
let userscorepara=document.querySelector("#your-score");
let computerscorepara=document.querySelector("#computer-score");
const showwinner=(userwin)=>{
    if(userwin){
        userscore++;
userscorepara.innerText=(userscore);
        msg.innerText="You Win!";
        msg.style.backgroundColor="green";

    }
    else{
        computerscore++;
computerscorepara.innerText=(computerscore);
        msg.innerText="You lose!";
        msg.style.backgroundColor="red";
    }
}

const drawgame=()=>{
    msg.innerText="It's a draw!";
    msg.style.backgroundColor="#081b31";
}

const gencomchoice=()=>{
    const options=["rock","paper","scissors"];
    const ranindx=Math.floor(Math.random()*3);
    return options[ranindx];
}

const playgame=(userchoice)=>{
    console.log("user choice=",userchoice);
   const comchoice= gencomchoice();
   console.log("computer choice=",comchoice);
   if(userchoice===comchoice){
    drawgame();
   }
   else{
    let userwin=true;
    if(userchoice==="rock"){
        userwin=(comchoice==="paper")?false:true;

    }
    else if(userchoice==="paper"){
        userwin=(comchoice==="scissors")?false:true;
    }
    else{
        userwin=(comchoice==="rock")? false:true;
    }
    showwinner(userwin);
   }


}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
       const userchoice=choice.getAttribute("id");
      playgame(userchoice);

}) ;
    });
    
