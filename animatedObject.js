var animatedObject = {
  speedX: 0, // velocità orizzontale attuale
  speedY: 0, // velocità verticale attuale
  width: 30, // larghezza dell'oggetto
  height: 30, // altezza dell'oggetto
  x: 10, // posizione iniziale x
  y: 120, // posizione iniziale y
  imageList: [], // Vettore che conterrà tutte le immagini caricate
  contaFrame: 0, // Tiene conto di quanti frame sono passati
  actualFrame: 0, // Specifica quale frame disegnare
  isMoving: false, // indica se l'oggetto si sta muovendo

  update: function() { // aggiorna lo stato dell'animazione
    if (this.isMoving && this.imageList.length > 0) { // se si sta muovendo e ci sono immagini
      this.contaFrame++; // incrementa il contatore dei frame
      if (this.contaFrame == 5) { // Aggiorna il frame ogni 5 cicli
        this.contaFrame = 0; // resetta il contatore
        this.actualFrame = (this.actualFrame + 1) % this.imageList.length; // seleziona il frame successivo
        this.image = this.imageList[this.actualFrame]; // imposta l'immagine corrente
      }
    } else if (this.imageList.length > 0) { // se non si muove
      this.contaFrame = 0; // azzera il contatore
      this.actualFrame = 0; // usa il primo frame
      this.image = this.imageList[this.actualFrame]; // imposta l'immagine iniziale
    }
  },
  
  newPos: function() { // aggiorna la posizione dell'oggetto animato
    this.x += this.speedX; // sposta in orizzontale
    this.y += this.speedY; // sposta in verticale
  },
  
  crashWith: function(otherobj) { // controlla la collisione con un altro oggetto
    var myleft = this.x; // lato sinistro dell'oggetto
    var myright = this.x + (this.width); // lato destro dell'oggetto
    var mytop = this.y; // lato superiore dell'oggetto
    var mybottom = this.y + (this.height); // lato inferiore dell'oggetto
    var otherleft = otherobj.x; // lato sinistro dell'altro oggetto
    var otherright = otherobj.x + (otherobj.width); // lato destro dell'altro oggetto
    var othertop = otherobj.y; // lato superiore dell'altro oggetto
    var otherbottom = otherobj.y + (otherobj.height); // lato inferiore dell'altro oggetto
    var crash = true; // assume collisione
    if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
      crash = false; // nessuna collisione se le aree non si sovrappongono
    }
    return crash; // restituisce true se c'è collisione
  },
  
  loadImages: function() { // carica le immagini da usare per l'animazione
     for (imgPath of running) {  // cicla sui percorsi delle immagini
      var img = new Image(this.width, this.height); // crea un oggetto immagine
      img.src = imgPath; // imposta il percorso dell'immagine
      this.imageList.push(img); // aggiunge l'immagine alla lista
    }
    this.image = this.imageList[this.actualFrame]; // imposta l'immagine corrente iniziale
  }
};
