var myObstacles = [];
 var myScore;

function startGame() {
    myScore = new component("30px", "Consolas", "black", 280, 40, "text");
    myGameArea.start();
    animatedObject.loadImages();
    window.addEventListener('mouseup', stopAllMoves);
    window.addEventListener('touchend', stopAllMoves);
}

var myGameArea = {
    canvas : document.createElement("canvas"),
    frameNo: 0,
    start : function() {
        this.canvas.width = 1000;
        this.canvas.height = 400;
        this.context = this.canvas.getContext("2d");
        var gameContainer = document.getElementById("gameContainer");
        gameContainer.insertBefore(this.canvas, gameContainer.firstChild);
        this.frameNo = 0;
        // Chiama la funzione updateGameArea ogni 20 millisecondi
        this.interval = setInterval(updateGameArea, 20);
    },
    draw: function(component) {
        this.context.fillStyle = component.color;
        this.context.fillRect(component.x, component.y, component.width, component.height);
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
    drawGameObject: function(gameObject) {
        this.context.drawImage(
          gameObject.image,
          gameObject.x,
          gameObject.y,
          gameObject.width,
          gameObject.height
        );
    },
    stop : function() {
        clearInterval(this.interval);
    }
};

// Funzioni di movimento (vengono chiamate dai tuoi pulsanti HTML)
var inputState = {
  up: false,
  down: false,
  left: false,
  right: false
};

function startMove(direction) {
  inputState[direction] = true;
  updateMovement();
}

function stopMove(direction) {
  inputState[direction] = false;
  updateMovement();
}

function stopAllMoves() {
  inputState.up = false;
  inputState.down = false;
  inputState.left = false;
  inputState.right = false;
  updateMovement();
}

function component(width, height, color, x, y, type) {
    this.type = type;
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;    
    this.x = x;
    this.y = y;    
    this.update = function() {
        ctx = myGameArea.context;
        if (this.type == "text") {
            ctx.font = this.width + " " + this.height;
            ctx.fillStyle = color;
            ctx.fillText(this.text, this.x, this.y);
        } else {
            ctx.fillStyle = color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
    this.newPos = function() {
        this.x += this.speedX;
        this.y += this.speedY;        
    }
    this.crashWith = function(otherobj) {
        var myleft = this.x;
        var myright = this.x + (this.width);
        var mytop = this.y;
        var mybottom = this.y + (this.height);
        var otherleft = otherobj.x;
        var otherright = otherobj.x + (otherobj.width);
        var othertop = otherobj.y;
        var otherbottom = otherobj.y + (otherobj.height);
        var crash = true;
        if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
            crash = false;
        }
        return crash;
    }
}

function updateMovement() {
  var vx = 0;
  var vy = 0;

  if (inputState.left) vx = -2;
  if (inputState.right) vx = 2;
  if (inputState.up) vy = -2;
  if (inputState.down) vy = 2;

  animatedObject.speedX = vx;
  animatedObject.speedY = vy;
  animatedObject.isMoving = vx !== 0 || vy !== 0;

  if (!animatedObject.isMoving) {
    animatedObject.contaFrame = 0;
    animatedObject.actualFrame = 0;
    animatedObject.image = animatedObject.imageList[0];
  }
}

// Questa è la funzione che gira in loop
function updateGameArea() {
    var x, height, gap, minHeight, maxHeight, minGap, maxGap;
    for (i = 0; i < myObstacles.length; i += 1) {
        if (animatedObject.crashWith(myObstacles[i])) {
            myGameArea.stop();
            return;
        } 
    }
    myGameArea.clear();
    myGameArea.frameNo += 1;
    if (myGameArea.frameNo == 1 || everyinterval(100)) {
        x = myGameArea.canvas.width;
        minHeight = 20;
        maxHeight = 200;
        height = Math.floor(Math.random()*(maxHeight-minHeight+1)+minHeight);
        width = 50;
        minGap = 50;
        maxGap = 200;
        gap = Math.floor(Math.random()*(maxGap-minGap+1)+minGap);
        myObstacles.push(new component(10, height, "green", x, 0));
        myObstacles.push(new component(10, x - height - gap, "green", x, height + gap));
        
    }
    for (i = 0; i < myObstacles.length; i += 1) {
        myObstacles[i].speedX = -1;
        myObstacles[i].newPos();
        myObstacles[i].update();
    }
    myScore.text="SCORE: " + myGameArea.frameNo;
    myScore.update();
    myGameArea.drawGameObject(animatedObject);
    animatedObject.newPos();
    animatedObject.update();
}
var animatedObject = {
  speedX: 0,
  speedY: 0,
  width: 30,
  height: 30,
  x: 10,
  y: 120,
  imageList: [], //Vettore che conterrà tutte le immagini caricate
  contaFrame: 0, //Tiene conto di quanti frame sono passati
  actualFrame: 0, //Specifica quale frame disegnare
  isMoving: false,

  update: function() {
    if (this.isMoving && this.imageList.length > 0) {
      this.contaFrame++;
      if (this.contaFrame == 5) { //Aggiorna il frame ogni 10 cicli  
        this.contaFrame = 0;
        this.actualFrame = (this.actualFrame + 1) % this.imageList.length;
        this.image = this.imageList[this.actualFrame];
      }
    } else if (this.imageList.length > 0) {
      this.contaFrame = 0;
      this.actualFrame = 0;
      this.image = this.imageList[this.actualFrame];
    }
  },
  
  newPos: function() {
    this.x += this.speedX;
    this.y += this.speedY;
  },
  
  crashWith: function(otherobj) {
    var myleft = this.x;
    var myright = this.x + (this.width);
    var mytop = this.y;
    var mybottom = this.y + (this.height);
    var otherleft = otherobj.x;
    var otherright = otherobj.x + (otherobj.width);
    var othertop = otherobj.y;
    var otherbottom = otherobj.y + (otherobj.height);
    var crash = true;
    if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
      crash = false;
    }
    return crash;
  },
  
  loadImages: function() {
     for (imgPath of running) { 
      var img = new Image(this.width, this.height);
      img.src = imgPath;
      this.imageList.push(img);
    }
    this.image = this.imageList[this.actualFrame];
  }
};

function everyinterval(n) {
    if ((myGameArea.frameNo / n) % 1 == 0) {return true;}
    return false;
}

function moveup() {
    animatedObject.speedY = -1; 
}

function movedown() {
    animatedObject.speedY = 1; 
}

function moveleft() {
    animatedObject.speedX = -1; 
}

function moveright() {
    animatedObject.speedX = 1; 
}

function clearmove() {
    animatedObject.speedX = 0; 
    animatedObject.speedY = 0; 
}


  
  



    