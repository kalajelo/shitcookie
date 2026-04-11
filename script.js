// set cookies to 0
let cookies = 0
let cookieStrength = 1
let powerCost = 25
let cps = 1

// gets the count display element from html
let countDisplay = document.getElementById("count")
// ditto, but for the button
let cookieButton = document.getElementById("cookieButton")
// ditto but for power button
let powerButton = document.getElementById("powerButton")

// more displays
let costDisplay = document.getElementById("costDisplay")
let powerDisplay = document.getElementById("powerDisplay")

// holy SHITBALL!!! AUDIO!!! FUCCCCKKKK
// will be shoved into the playsound function later
let crunch = "crunchy-bite.mp3";

// oh my god theres arrays now holy shit
let particles = [];

// oh my GOD theres CLASSES
// shit is getting real now oh my god
class Particle {
    // constructor is like __init__
    constructor(x,y){
        // this is just familiar pythonlike stuff
        this.x = x;
        this.y = y;
        this.vx = (Math.random()-0.5)*20;
        this.vy = (Math.random())*-10;
        // now this is where the website part comes in
        this.element = document.createElement("div");
        this.element.textContent = "wow!";
        // gives it absolute position so it can move
        this.element.style.position = "absolute";
        this.element.style.left = this.x + "px";
        this.element.style.top = this.y + "px";
        // makes sure its behind the button
        this.element.style.zIndex = "-1";
        document.body.appendChild(this.element)
        // ^ gives it an element (a div) and shoves it in the body
    }

    update(){
        this.vy += 0.2;
        this.y += this.vy;
        this.x += this.vx;
        this.element.style.left = this.x + "px";
        this.element.style.top = this.y + "px";
    }
}

function createParticle(pos,vel){

}

// makes a new audio sound so it overlaps doesnt interrupt
function playSound(file){
    let sound = new Audio(file);
    sound.play();

}

function update(){
    countDisplay.textContent = cookies + " cookies"
    if (cookies == 1){
        countDisplay.textContent = cookies + " cookie"
    }

    costDisplay.textContent = powerCost
    powerDisplay.textContent = cookieStrength

}

// when the button is clicked
cookieButton.onclick = function() {
    
    // add a new particle
    // also you have to say new otherwise it tries to call it
    // and explodes
    particles.push(new Particle(window.innerWidth / 2, window.innerHeight / 2+30))
    // uses window stuff to find the cetner of the window
    
    playSound(crunch)
    // increment cookies
    cookies = cookies + cookieStrength; 
    // change the count display to be based off cookies
    

    // changes count display style to a higher scale
    countDisplay.style.transform = "scale(1.3)";
    countDisplay.style.transition = "0s";
    // after a timeout sets the scale back to 1 but with a transition
    setTimeout(function() {
        countDisplay.style.transform = "scale(1)";
        countDisplay.style.transition = "0.2s"
    }, 10);

    // ditto but for the button
    cookieButton.style.transform = "scale(0.9)";
    setTimeout(function() {
        cookieButton.style.transform = "";
        // transform is empty so css can touch it again
        // if i set the transform css cant touch it
        // its like js is too busy with it
    }, 50);

    update()
}

// when the power is clicked
powerButton.onclick = function() {
    if (cookies >= powerCost){
        cookies -= powerCost
        cookieStrength = cookieStrength * 2
        powerCost = Math.floor(powerCost*1.9)
    
    

        // changes count display style to a higher scale
        countDisplay.style.transform = "scale(0.7)";
        countDisplay.style.transition = "0s";
        setTimeout(function() {
            countDisplay.style.transform = "scale(1)";
            countDisplay.style.transition = "0.3s"
        }, 10);
        
        // i love reusing code fuckkk man fuckkk
        powerButton.style.transform = "scale(0.9)";
        setTimeout(function() {
            powerButton.style.transform = "";
        }, 50);
        
    }

    update()
}

// set internval makes a loop
// also the funciton thing is there because normally thered be one
// but if ur not running one u define one on the spot with those {}s
setInterval(function(){
    cookies += cps;
    update();
}, 1000)

// another loop, this time about 60 fps

setInterval(function(){

    // particles !
    // foreach function p makes it so p is each thing in particles
    // its like for p in particles
    // (also wow ive been doing particles[i] and len(particles)) in python this whole time what the fuck im a dumbass
    particles.forEach(function(p){
        // update every particle !
        p.update();
    })

},16)