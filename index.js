const btns=document.querySelectorAll('.btn-number');
const number=document.querySelector('.number');
const submitBtn=document.querySelector('.submit-btn');
const ratingCont=document.querySelector('.rating-cont')
const thanksCont=document.querySelector('.thanks-cont')
let defaultNumber=0

btns.forEach((btn)=>{
    btn.addEventListener('click',()=>{
     defaultNumber=btn.innerHTML
    })
})

submitBtn.addEventListener('click',()=>{
    number.innerHTML=defaultNumber
    ratingCont.classList.add('hidden')
    thanksCont.classList.remove('hidden')
})