let click=document.querySelector('.buttons')
let input=document.querySelector('.input')
let buttons=document.querySelectorAll('.btn')
let btn=document.querySelector('.btn')

buttons.forEach((button)=>{

button.addEventListener('click',()=>{
    
    
    let value = button.value;
    console.log(value)

    if (value === '=') {
      try {
        input.value = eval(input.value);
      } catch (e) {
        input.value = "Error";
      }
    } else if (value === 'C') {
      input.value = ""; 
    } else {
      input.value += value; 
    }

})



})
