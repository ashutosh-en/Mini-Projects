

const btn=document.getElementById('btn');
const colorPicker=document.getElementById('colorPicker')

function changeBackground(color){
    document.body.style.backgroundColor=color;
}


btn.addEventListener('click',()=>changeBackground('red'))
colorPicker.addEventListener('input',(e)=>changeBackground(e.target.value))
