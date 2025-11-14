function ejercicio1() {
    let resultado = "";
    for (let i = 1; i <= 10; i++) {
        resultado += i + "\n ";
    }
    document.getElementById("resultado1").textContent = resultado;
}

function ejercicio2(){
    let resultado = "";
    let i = 10;
    while (i >=1)
    {
        resultado += i + "\n";
        i--;
    }
    document.getElementById("resultado2").textContent = resultado;
}

function ejercicio3() {
    let numero = parseFloat(document.getElementById("numeroInput").value);
    let resultado = "";
    if (numero > 0) {
        resultado = "El numero es positivo.";
    } else if (numero < 0){
        resultado = "El resultado es negativo.";
    } else {
        resultado = "El numero es cero.";
    }
    document.getElementById("resultado3").textContent = resultado;
}

function ejercicio4() {
    let parrafo = document.getElementById("parrafo");
    parrafo.textContent = "¡El texto ha sido cambiado!";
    parrafo.style.color = "red";
}

function ejercicio5() {
    let numero = parseFloat(document.getElementById("numeroInput2").value);
    let resultado = "";
    if (numero % 2 === 0) {
        resultado = "El nummero es par.";
    } else {
        resultado = "El numero es impar.";
    }
    document.getElementById("resultado5").textContent = resultado;
}

function ejercicio6() {
    let inputTexto = document.getElementById("inputTexto").value;
    alert(inputTexto);
}

function ejercicio7() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let suma = num1 + num2;
    document.getElementById("resultado7").textContent = "La suma es: " + suma;
}

function ejercicio8() {
    let colorDiv = document.getElementById("colorDiv");
    let colores = ["red", "blue", "green", "yellow", "purple", "tomato", "pink", "black"];
    let colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    colorDiv.style.backgroundColor = colorAleatorio;
}

function ejercicio9() {
    let edad = prompt("Por favor, ingresa tu edad: ");
    if (edad >= 18) {
        alert("Eres mayor de edad. ");
    } else {
        alert("Eres menor de edad. ");
    }
}

function ejercicio10() {
    let fecha = new Date().toLocaleDateString();
    document.getElementById("fecha").textContent = "Fecha actual: " + fecha;
}