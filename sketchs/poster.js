var x;
var y;
// vitesse de déplacement de la balle
var vitesseX;
var vitesseY;
var bbox;
var angle = 0;
var dia = 200;
var distan = 10;
var taille;

function setup() {
    // récupère le body 
    const target = select('body');
    size = target.size() // pour connaitre sa taille
    sketchCanvas = createCanvas(size.width, size.height);
    sketchCanvas.parent(target); // et mettre notre sketch dedans
    
    background("red");
    // position de départ
    x = width/2;
    y = height/2;
    angleMode(DEGREES)
    taille = min(width,height)
}

function draw() {
    x = width/2 + cos(angle) * distan;
    y = height-height/2 +  sin(angle) * distan;
   
    fill("white")
    stroke("red")
    triangle(x, y, x+20, y-40,x-20, y-40)

    angle = angle +1+ map(distan,0,taille/6,2,0) // ralentissement et demi-tours après 6 tours puis acceleration
    distan = map(frameCount,0,360*12,10,taille/2) // 12 tours pour arriver au bout
}
