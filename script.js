
var h1 = document.querySelector('#counter')

var inc = document.querySelector('#inc')
var dec = document.querySelector('#dec')

var count = 0

inc.addEventListener('click', function(){
    count++
    h1.innerHTML = count
})

dec.addEventListener('click',function(){
    count--
    h1.innerHTML = count
})