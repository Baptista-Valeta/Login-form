// Obtenha o modal
let modal = document.querySelector("#id01");

//Quando o usuário clicar em qualquer lugar fora do modal, feche-o
window.onclick = function(event) { //window.onclick- manipulador de evento para objectos
    if(event.target === modal) {
        modal.style.display = "none";
    }
}


//Texto da caixa password
let password = document.getElementsByName("psw")[0];

//Button de mostrar senha
let showPassword = document.getElementsByName("showPassword")[0];

//Function para mostrar a senha da caixa password
if(password && showPassword){
    showPassword.addEventListener('change', function() {
        if(showPassword.checked) {
            //Mostrar senha
            password.type = 'text';
        }else {
            //Ocultar senha
            password.type = 'password';
        }
    }) 
}else{
    console.error("Elemento(s) não encontrado(s): verifique os selectores!");
}
    