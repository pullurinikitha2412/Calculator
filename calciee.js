console.log("JS execution starts")
let nums = Array.from(document.querySelector(".numplt").children);
let ops = Array.from(document.getElementsByClassName("ops"));
let disp = document.querySelector(".displaypure")
let dispans=document.querySelector(".ans")
let AC=document.getElementById("AC")
let equ=document.getElementById("equal")
let operand1=0
let ans=0;
let isnum=false;
console.log(nums)
console.log(ops)
nums.forEach(e => {
    e.addEventListener("click", () => {
       disp.innerHTML = disp.innerHTML + e.innerHTML
       isnum=true;
    })
});
function func() {
    operand1=disp.textContent;
}
    ops.forEach(e => {
    e.addEventListener("click", () => {
        func();
        console.log(operand1);
        if(isnum) {
            disp.innerHTML = disp.innerHTML + e.innerHTML
            isnum=false;
        }
    })
});


AC.addEventListener("click",() =>{
    disp.innerHTML=""
    dispans.innerHTML=""
    isnum=false;
});

equ.addEventListener("click",()=>{
    func();
    ans=eval(operand1);
    console.log(ans);
    dispans.innerHTML=ans;
    disp.innerHTML=ans;
});

