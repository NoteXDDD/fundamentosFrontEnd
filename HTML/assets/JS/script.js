/*
O JavaScript é uma linguagem case sensitive 
metodos JavaScript
por Tag: getElementByTagName()
por Id: getElementById()
por Nome: getElementByName()
por Classe: getElementByClassName()
por Seletor: getSelector()
*/
let nome = window.document.getElementById('nome')
let email = document.querySelector('#email')
let assunto = document.querySelector('#assunto')
let nomeOk = false
let emailOk = false
let assuntoOk = false
let mapa = document.querySelector("#mapa")

nome.style.width='100%'
email.style.width='100%'
assunto.style.width='100%'

function validaNome(){
    let txtNome= document.querySelector("#txtNome")
    if(nome.value.length<3){
        txtNome.innerHTML = 'Nome Inválido'
        txtNome.style.color = 'red'
    }
    else{
        txtNome.innerHTML = 'Nome valido'
        txtNome.style.color="rgb(0,255,100)"
        nomeOk=true
    }
}

function validaEmail() {
    let txtEmail= document.querySelector('#txtEmail')
    if(email.value.indexOf('@') == -1 || email.value.indexOf('.')==1){
        txtEmail.innerHTML='Email inválido'
        txtEmail.style.color = 'red'
    } else {
        txtEmail.innerHTML = 'Email válido'
        txtEmail.style.color= 'rgb(0,255,100)'
        emailOk = true
    }
}
function validaAssunto(){
    let txtAssunto = document.querySelector('#txtAssunto')
    if(assunto.value.length>100){
        txtAssunto.innerHTML = 'Texto é muito grande, digite no maximo 100 caracteres'
        txtAssunto.style.color='red'
        txtAssunto.style.display = 'block'
    }
    else{
        txtAssunto.style.display='none'
        assuntoOk=true
    }
}
function enviar(){
    if(nomeOk==true && emailOk==true && assuntoOk==true){
        alert('Formulário enviado com Sucesso')
    }
    else{
        alert("Preencha o formulário corretamente antes de enviar....")
    }
}
function mapaZoom(){
    mapa.style.width='800px'
    mapa.style.height='600px'
}
function mapaNormal(){
    mapa.style.width='400px'
    mapa.style.height='250px'
}