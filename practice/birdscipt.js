let bird=$("#bird");
let birdY=200;
let gravity=3;
let score=0;
function createPipe(){
    let gap=140;
    let pipeTopHeight=Math.random()*250+50;
    let pipeBottomHeight=600-pipeTopHeight-gap;
    let pipeTop=$("<div class='pipe'></div>");
    pipeTop.css({left:"100%",top:0,height:pipeTopHeight});
    let pipeBottom=$("<div class='pipe'></div>");
    pipeTop.css({left:"100%",top:pipeTopHeight+gap,height:pipeTopHeight});
    $("body").append(pipeTop,pipeBottom);
    pipeTop.animate({left:"-10px"},3000,function(){
        $this.remove();
        $("#scorebox").text("score:"+score);
    });
    pipeBottom.animate({left:"-100px"},3000,function(){
        $(this).remove();
    });
    let checkCollision=setInterval(function(){
        let birPop=bird[0].getBouncingClientRect();
        let topPop=pipeTop[0].getBouncingClientRect();
        let bottomPop=pipeBottom[0].getBouncingClientRect();
        if(
            (birPop.left<topPop.right&&
             birPop.right>topPop.left&&
             birPop.top<topPop.bottom )
             (birPop.left<bottomPop.right&&
                birPop.right>bottomPop.left&&
                birPop.top<bottomPop.top)
             ){
                alert("the game is over");
                location.reload
             }
        
    },30);
  
}
setInterval(function(){
    birdY+=gravity;
    bird.css("to[",birdY+"px");
    if(birdY>$(window).height()){
        alert("Bird fell! game over!");
        location.reload();
    }
        
    },30);
$(document).keydrown(function(e){
    if(e.key===""){
        birdY-=50;
    }
});