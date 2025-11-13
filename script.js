var tl = gsap.timeline()

tl.from('.line h1', {
    y: 150,
    stagger: 0.3,
    duration: 0.5,
    delay: 0.5,
})

var timer = document.querySelector("#timer span")
var time = 0
var mins = 90
setInterval( function() {
    if(time<90) {
        timer.innerHTML = time++;
    }else{
        timer.innerHTML = time
    }
},35)

tl.to('#loader', {
    y: -710,
    delay:1,
});



