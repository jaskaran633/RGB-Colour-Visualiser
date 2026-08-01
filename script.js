let body = document.querySelector("body");
let inp = document.querySelector("input");
let btn = document.querySelector("button");
let box = document.querySelector("#rectangle");
let scrollbar = document.querySelector("#scrollbar");
let scrollbar2 = document.querySelector("#scrollbar2");
let scrollbar3 = document.querySelector("#scrollbar3");
let circle = document.querySelector("#circle");
let circle2 = document.querySelector("#circle2");
let circle3 = document.querySelector("#circle3");


// setting up initial color:
let mr;
let mg;
let mb;
// checkes if the color already exists in local storage or not
if(localStorage.getItem("colorValue")!==null){
    box.style.backgroundColor = localStorage.getItem("colorValue");
    moveKnob(); // sets up the rgb pointers on their positions according to the color
};
// if not then sets up the initial colour entered by user.
btn.addEventListener("click", function(){
    box.style.backgroundColor = inp.value;
    moveKnob();
    console.log(mr + " " + mg + " " + mb)
});

// user can click on whatever knob he wants to move 
let activecircle = null;
let isDragging = false;
body.addEventListener("pointerdown", function(evt){
    // assures the event only gets triggered when circle/knob is clicked not otherwise
    if(evt.target===circle || evt.target===circle2 || evt.target===circle3){ 
        evt.preventDefault();
        isDragging = true;
        activecircle = evt.target; 
    }else{
        isDragging = false;
    }
});


// moves the knob in the direction of mouse
body.addEventListener("pointermove", function(evt){
    evt.preventDefault();
    let position = scrollbar.getBoundingClientRect();
    let x = evt.clientX - position.left;
    x = Math.max(0, Math.min(x, position.width)); // ensures that knob never leaves scrollbar while moving 
    
    if(isDragging){
        if(activecircle===circle){
            circle.style.left = `${x}px`
             mr = (255/position.width)*x
        
        }else if(activecircle===circle2){
            circle2.style.left = `${x}px`
             mg = (255/position.width)*x
             
             
        }else{
             circle3.style.left = `${x}px`
              mb = (255/position.width)*x
        }
        box.style.backgroundColor = `rgb(${mr}, ${mg}, ${mb})`;
        localStorage.setItem("colorValue", `rgb(${mr}, ${mg}, ${mb})`);
        console.log(`rgb(${mr}, ${mg}, ${mb})`);
        
    };
    
    
    
});
body.addEventListener("pointerup", function(){
    isDragging = false;
})


 // gives the postion of the scrollbar.


// setting up knobs at their equivilant rgb positions 
function moveKnob(){
    let position = scrollbar.getBoundingClientRect();
    const rgb = getComputedStyle(box).backgroundColor;
    const [r, g, b] = rgb.match(/\d+/g).map(Number);
    circle.style.left = `${(position.width/255)*r}px`
    circle2.style.left = `${(position.width/255)*g}px`
    circle3.style.left = `${(position.width/255)*b}px`
    mr = (255/position.width)*((position.width/255)*r)
    mg = (255/position.width)*((position.width/255)*g)
    mb = (255/position.width)*((position.width/255)*b)
    localStorage.setItem("colorValue", `rgb(${mr}, ${mg}, ${mb})`);

}
moveKnob();