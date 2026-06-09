let boxes=document.querySelectorAll(".box");
console.dir(boxes[0])
let playerX=document.querySelector("#scoreX");
let playerO=document.querySelector("#scoreO");
let turnO=false;
let scoreX=0;
let scoreO=0;
const patterns = [

    // Horizontal
    [0,1,2],[1,2,3],[2,3,4],[3,4,5],
    [6,7,8],[7,8,9],[8,9,10],[9,10,11],
    [12,13,14],[13,14,15],[14,15,16],[15,16,17],
    [18,19,20],[19,20,21],[20,21,22],[21,22,23],

    // Vertical
    [0,6,12],[6,12,18],
    [1,7,13],[7,13,19],
    [2,8,14],[8,14,20],
    [3,9,15],[9,15,21],
    [4,10,16],[10,16,22],
    [5,11,17],[11,17,23],

    // Diagonal 
    [0,7,14],[1,8,15],[2,9,16],[3,10,17],
    [6,13,20],[7,14,21],[8,15,22],[9,16,23],

    // Diagonal 
    [2,7,12],[3,8,13],[4,9,14],[5,10,15],
    [8,13,18],[9,14,19],[10,15,20],[11,16,21]
];
for(let box of boxes)
{
   
    box.addEventListener("click",(event)=>{
      if(box.innerText!="")
        return;
    else
    {
       
        if(turnO)
        {
            box.innerText="O";
            
            scoreO=scoreO+checkScore("O");
                playerO.innerText=scoreO;
             
                if(isBoardFull())
                 {showResult();}
            
            turnO=false;

          

        }
        else
        {
            box.innerText="X";
          scoreX=scoreX+checkScore("X");
            playerX.innerText=scoreX;
            
            if(isBoardFull())
                {showResult();}
            
            turnO=true;
           
        }
     } 

    })
}

let usedBoxes=new Set();

const checkScore=(player)=>{
    let points=0;

   for(let i=0;i<patterns.length;i++)
   {
     let [a,b,c]=patterns[i];

     if(boxes[a].innerText===player&&boxes[b].innerText===player&&boxes[c].innerText===player)
      {
        let reused=0;
        if(usedBoxes.has(a)) reused++;
        if(usedBoxes.has(b))reused++;
        if(usedBoxes.has(c))reused++;
        if(reused<=1){
         usedBoxes.add(a);
         usedBoxes.add(b);
         usedBoxes.add(c);   
        changeColor(player,patterns[i]);
        points++;
        }
      }
    


   }

return points;

}
changeColor=(player,[a,b,c])=>{

    if(player==="O")
    {
    boxes[a].style.backgroundColor="blue";
    boxes[b].style.backgroundColor="blue";
    boxes[c].style.backgroundColor="blue";
        
    }
    else{
        boxes[a].style.backgroundColor="green";
        boxes[b].style.backgroundColor="green";
        boxes[c].style.backgroundColor="green";
    }



}

//result part
function isBoardFull()
{
    for(let box of boxes)
    {
        if(box.innerText==="")
            return false;


    }
    return true;

}
function showResult()
{
     let popup = document.querySelector("#popup");
    let resultText = document.querySelector("#resultText");

    if(scoreX > scoreO)
    {
        resultText.innerText = "🏆 Player X Wins!";
    }
    else if(scoreO > scoreX)
    {
        resultText.innerText = "🏆 Player O Wins!";
    }
    else
    {
        resultText.innerText = "🤝 Draw!";
    }

    popup.classList.remove("hidden");

}

//reset part
let resetBtn=document.querySelector("#reset");
resetBtn.addEventListener("click",resetGame);
function resetGame()
{
    for(let box of boxes)
    {
        box.innerText = "";
        box.style.backgroundColor = "";
    }

    scoreX = 0;
    scoreO = 0;

    playerX.innerText = 0;
    playerO.innerText = 0;

    turnO = false;

    usedBoxes.clear();

    gameOver = false;

    let popup = document.querySelector("#popup");
    popup.classList.add("hidden");
}

