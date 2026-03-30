let countValue = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");



//initialize counter
let count=0;

//add event listener
decreaseBtn.addEventListener("click",function(){
    count--;
    countValue.textContent=count;
});

increaseBtn.addEventListener("click",function(){
    count++;
    countValue.textContent=count;
});

resetBtn.addEventListener("click",function(){
    count=0;
    countValue.textContent=count;
});

