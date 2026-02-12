
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const size = 8;
const tileSize = canvas.width / size;
let grid = [];
let selected = null;
let score = 0;

function startLevel(){
    grid = [];
    for(let r=0;r<size;r++){
        let row=[];
        for(let c=0;c<size;c++){
            row.push(Math.floor(Math.random()*5)+1);
        }
        grid.push(row);
    }
    score = 0;
    updateScore();
    draw();
}

function updateScore(){
    document.getElementById("score").innerText = "Pontuação: " + score;
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let r=0;r<size;r++){
        for(let c=0;c<size;c++){
            ctx.fillStyle = getColor(grid[r][c]);
            ctx.fillRect(c*tileSize,r*tileSize,tileSize,tileSize);
            ctx.strokeStyle="#000";
            ctx.strokeRect(c*tileSize,r*tileSize,tileSize,tileSize);
        }
    }
}

function getColor(value){
    const colors=["#ff0055","#00ccff","#ffaa00","#66ff66","#aa66ff"];
    return colors[value-1];
}

canvas.addEventListener("click",function(e){
    const rect=canvas.getBoundingClientRect();
    const x=Math.floor((e.clientX-rect.left)/tileSize);
    const y=Math.floor((e.clientY-rect.top)/tileSize);

    if(!selected){
        selected={x,y};
    }else{
        swap(selected,{x,y});
        selected=null;
        checkMatches();
        draw();
    }
});

function swap(a,b){
    let temp=grid[a.y][a.x];
    grid[a.y][a.x]=grid[b.y][b.x];
    grid[b.y][b.x]=temp;
}

function checkMatches(){
    for(let r=0;r<size;r++){
        for(let c=0;c<size-2;c++){
            if(grid[r][c]===grid[r][c+1] && grid[r][c]===grid[r][c+2]){
                score+=10;
                grid[r][c]=0;
                grid[r][c+1]=0;
                grid[r][c+2]=0;
            }
        }
    }
    dropTiles();
    updateScore();
}

function dropTiles(){
    for(let c=0;c<size;c++){
        for(let r=size-1;r>=0;r--){
            if(grid[r][c]===0){
                for(let k=r-1;k>=0;k--){
                    if(grid[k][c]!==0){
                        grid[r][c]=grid[k][c];
                        grid[k][c]=0;
                        break;
                    }
                }
                if(grid[r][c]===0){
                    grid[r][c]=Math.floor(Math.random()*5)+1;
                }
            }
        }
    }
}
