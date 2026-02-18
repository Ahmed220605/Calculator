let inputBar = document.querySelector("input");
let button = document.querySelectorAll("button");

let string = "";

button.forEach((button) => {
    button.addEventListener("click",() => {
        if(button.innerText == '='){
            string = eval(string);
            inputBar.value = string;
        }else if(button.innerText == 'AC'){
            string = "";
            inputBar.value = string;
        }else if(button.innerText == 'DEL'){
            string = string.substring(0,string.length-1);
            inputBar.value = string;
        }else{
        string += button.innerText;
        inputBar.value = string;
        }
    })
})