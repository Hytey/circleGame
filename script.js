const mainCanvas = document.getElementById('mainCanvas');
const ctx = mainCanvas.getContext('2d');
const scoreBoard = document.getElementById('score')

// Set canvas size to match window size
function resizeCanvas() {
    mainCanvas.width = window.innerWidth;
    mainCanvas.height = window.innerHeight;
}

let deviationList = [1]


// Initial setup
resizeCanvas();
mainCanvas.style.background = 'black';
let prevX = 0;
let prevY= 0;
let isMouseDown = false;
let circleRadius = 0;

// Resize canvas when window is resized
window.addEventListener('resize', resizeCanvas);
mainCanvas.addEventListener('mousedown',function anyRandomFuckingFunction(e){
    isMouseDown = true;
    prevX = e.clientX
    prevY = e.clientY
          circleRadius = Math.sqrt(Math.pow((e.clientX - (window.innerWidth)/2),2) + Math.pow((e.clientY - (window.innerHeight)/2),2))
console.log(circleRadius)
})
mainCanvas.addEventListener('mouseup',function anyRandomFuckingFunction(){
    isMouseDown = false;
})

mainCanvas.addEventListener('mousemove',function drawThings(e){
     if (isMouseDown){
         ctx.beginPath()
         ctx.moveTo(prevX,prevY)
         ctx.lineTo(e.clientX,e.clientY)
         ctx.lineWidth = 3;
         ctx.stroke()
         
         //defining distance
         let distance = Math.sqrt(Math.pow((e.clientX - (window.innerWidth)/2),2) + Math.pow((e.clientY - (window.innerHeight)/2),2))

     //what exactly is a perfect circle, jo apne distance ki deviation kam se kam rkhe haina :), rule 1
     //rule 2: 
         prevX = e.clientX
         prevY = e.clientY

    
     deviationList.push(Math.sqrt((distance - circleRadius)*(distance - circleRadius)))
     let totalDeviation = 0;
     deviationList.forEach((e)=>{
        totalDeviation += e*e
     })
     standardDeviation = Math.sqrt((totalDeviation) / (deviationList.length - 1))
     scoreBoard.innerText = `your score is :  ${(100 - standardDeviation).toFixed(2)}`
    //  console.log(e.clientX,e.clientY)
     }


})



// NOW FOR MOBILE AND TAB 
mainCanvas.addEventListener('touchstart',function anyRandomFuckingFunction(e){
    console.log('hi')
    isMouseDown = true;
    prevX = e.touches[0].clientX
    prevY = e.touches[0].clientY
    console.log(e.touches[0].clientX)
          circleRadius = Math.sqrt(Math.pow((e.touches[0].clientX - (window.innerWidth)/2),2) + Math.pow((e.touches[0].clientY - (window.innerHeight)/2),2))
console.log(circleRadius)
})
mainCanvas.addEventListener('touchend',function anyRandomFuckingFunction(){
    console.log('hi')

    isMouseDown = false;
})

mainCanvas.addEventListener('touchmove',function drawThings(e){
    console.log('HI')
     if (isMouseDown){
         ctx.beginPath()
         ctx.moveTo(prevX,prevY)
         ctx.lineTo(e.touches[0].clientX,e.touches[0].clientY)
         ctx.lineWidth = 3;
         ctx.stroke()
         
         //defining distance
         let distance = Math.sqrt(Math.pow((e.touches[0].clientX - (window.innerWidth)/2),2) + Math.pow((e.touches[0].clientY - (window.innerHeight)/2),2))

     //what exactly is a perfect circle, jo apne distance ki deviation kam se kam rkhe haina :), rule 1
     //rule 2: 
         prevX = e.touches[0].clientX
         prevY = e.touches[0].clientY

    
     deviationList.push(Math.sqrt((distance - circleRadius)*(distance - circleRadius)))
     let totalDeviation = 0;
     deviationList.forEach((e)=>{
        totalDeviation += e*e
     })
     standardDeviation = Math.sqrt((totalDeviation) / (deviationList.length - 1))
     scoreBoard.innerText = `your score is :  ${(100 - standardDeviation).toFixed(2)}`
    //  console.log(e.clientX,e.clientY)
     }


})


ctx.beginPath();
ctx.arc((window.innerWidth)/2, (window.innerHeight)/2, 60, 0, 2 * Math.PI);
ctx.shadowColor = "aqua";
ctx.shadowOffsetX = 1;
ctx.shadowOffsetY = 1;
ctx.shadowBlur = 4;
ctx.stroke();
