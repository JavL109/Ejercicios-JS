//Vars globales
const container = document.getElementById("no-button");

function reset(){
    document.getElementById("no-button").innerHTML=""
};

function ex1(){

    //Variables
    const nombre = "Javier Alfredo López Alvarado";
    const curso = "1ro de Bachiller";
    const modalidad = "Científico";
    const año = "2025";
    const estudios = "Informática";

    //Otras cosas
    container.innerHTML = "Mi nombre es:"+ nombre + " Mi curso es :"+curso+" Mi modalidad es: "+modalidad+"  Estamos en el año: "+año+"  Pienso estudiar: "+estudios+"";
};

function ex2(){
    ex1();
    console.log("Ya lo había hecho así");
};

function ex3(){
    const nombre = "Javier Alfredo";
    const apellidos = "López Alvarado";
    const edad = "15";
    const película = "Las flipantes aventuras en España";
    const año = "200 a.c.";

    container.innerHTML = "Hola, mi nombre es "+ nombre + " " + apellidos + ", tengo "+edad+" años y mi película favorita es "+película+", del año "+año+"";
}

function ex4(){
    const notas = "5, 6, 8, 2, 7";
    const suma = 5+6+8+2+7;
    const media_arit = suma / 5;

    container.innerHTML = "Las notas son: "+notas+"<br>Las cuales suman: "+suma+"<br>Su media aritmética es: "+media_arit;
}

function ex5(){
    let val1 = "2";
    let val2 = "4";
    const raíz = Math.sqrt(val2);
    const cuadrado = Math.pow(val1, 2);
    console.log("La raíz de " + val2 + " es: " + raíz );
    console.log("El cuadrado de " + val1 + " es: " + cuadrado);
}

function ex6(){
    let actor = prompt("Introduce tu actor favorito:");
    let nombre = prompt("Introduce tu nombre:");

    container.innerHTML = "Tu nombre es: " + nombre + " y tu actor favorito es: " + actor;
}

function ex7(){
    let val1 = parseFloat(prompt("Introduce el primer valor"));
    let val2 = parseFloat(prompt("Introduce el segundo valor"));
    let val3 = parseFloat(prompt("Introduce el tercer valor"));
    let val4 = parseFloat(prompt("Introduce el cuarto y último"));

    const suma = val1+val2+val3+val4;
    const media_arit = suma / 4;

    container.innerHTML = "Los valores proporcionados son: " + val1 + ", " + val2+ ", " + val3 + ", " + val4 + "<br> Su suma es de: " + suma + "<br> Su media es de: " + media_arit;

}

function ex8(){
    let A = parseFloat(prompt("Introduce la primera variable (A) "));
    let B = parseFloat(prompt("Introduce la segunda variable (B) "));
    let C = parseFloat(prompt("Introduce la tercer y última variable (C) "));

    function cuadrado(val){
        return Math.pow(val, 2);
    }

    function raíz(val){
        return Math.sqrt(val)
    }

    let cuadrado_A = cuadrado(A);
    let cuadrado_B = cuadrado(B);
    let cuadrado_C = cuadrado(C);

    let raiz_A = raíz(A);
    let raiz_B = raíz(B);
    let raiz_C = raíz(C);

    container.innerHTML="Los valores proporcionados son: " + A + ", " + B + ", " + C + "<br>Los cuadrados de: " + A + ", " + B + ", " + C + ", " + "son respectivamente: " + cuadrado_A + ", " + cuadrado_B + ", " + cuadrado_C + "<br>Las raíces de los mismos son respectivamente: " + raiz_A + ", " + raiz_B + ", " + raiz_C;

}

function ex9(){
    let nombre= "Javier";
    let apellido = "Alfredo"
    let num_1 = parseFloat(prompt("Introduce el primer número"));
    let num_2 = parseFloat(prompt("Introduce el segundo número"));

    if (num_1 >= num_2){
        container.innerHTML = "Hola, mi nombre es: " + nombre + " y el primer número es mayor o igual que el segundo";
    } else {
        container.innerHTML = "Hola, mi primer apellido es: " + apellido + " y el primer número es menor que el segundo";
    }


}

function ex10(){    //Se puede mejorar para q la primera letra sea mayúscula
    let valid_pais = true
    let continent;
    let pais = prompt("Introduce uno de los países de la lista: Francia, Estados Unidos, Japón, Egipto").toLowerCase();
    if (pais == "francia"){
        continent = "Europa" 
    } else if(pais == "estados unidos"){
        continent = "América"
    } else if(pais == "japón"){
        continent = "Asia"
    } else if(pais == "egipto"){
        continent = "África"
    } else {
        valid_pais = false
    }

    if (valid_pais){
        container.innerHTML = "El país: " + pais + " pertenece a: " + continent;
    } else {
        container.innerHTML = "País inválido."
    }
}

function ex11(){
    let nota = parseFloat(prompt("Introduce una nota del 1 al 10"));
    if (nota<0  || nota>10){
        container.innerHTML = "Número inválido"
    } else if(nota<5) {
        container.innerHTML = "Has suspendido"
    } else if (nota >= 5 && nota <= 6){
        container.innerHTML = "Has sacado buena nota"
    } else if (nota >= 7 && nota <= 8){
        container.innerHTML = "Has sacado una nota notable"
    } else {
        container.innerHTML = "¡¡¡FELICIDADES HAS SACADO UNA EXCELENTE NOTA!!!"
    }
}

function ex12(){
    let numero = parseFloat(prompt("Introduce un número"));
    if (numero == 100){
        container.innerHTML = "Tu número es igual a 100"
    } else if (numero>100){
        let es_div;
        if (numero%2 == 0){
            es_div = true;
        } else {
            es_div = false;
        }

        if (es_div){
            container.innerHTML = "El número: " + numero + " es divisible entre 2 y es mayor que 100"
        } else {
            container.innerHTML = ""
        }
    } else {
        let es_div;

        if (numero%3 == 0){
            es_div = true;
        } else {
            es_div = false;
        }

        if (es_div){
            container.innerHTML = "El número " + numero + " es divisible entre 3 y es menor que 100"
        } else {
            container.innerHTML = ""
        }
    }

}

function ex13(){    //grupo A

    const nombre = "Javier";
    let num1;
    let num2;
    let opt_valid = true;
    let resultado;
    let opt_modulo = false;
    let result2;

    let operacion = prompt("Elige una de las opciones seleccionando el correspondiente número: 1.suma, 2.resta, 3.multiplicación, 4.división, 5.módulo");

    if (operacion != "1" && operacion  !="2" && operacion  !="3" && operacion  !="4" && operacion  !="5"){
        container.innerHTML = "Opción inválida"
        opt_valid = false;
    } else {
        console.log("Valid option")
        num1 = parseFloat(prompt("Introduce el primer número"));
        num2 = parseFloat(prompt("Introduce el segundo número"));
    }
    if (opt_valid){
        if (operacion == "1"){
            resultado = num1 + num2;
        } else if(operacion=="2"){
            resultado = num1 - num2;
        } else if (operacion == "3"){
            resultado = num1 * num2;
        } else if (operacion == "4"){
            resultado = num1 / num2;
        } else if (operacion == "5"){
            resultado = num1 % num2;
            opt_modulo = true
        }

        if (!opt_modulo){
            result2 = Math.pow(resultado, 5)

            if (result2 >= 150){
                container.innerHTML = "<br>Tus números son: " + num1 + ", " + num2 + "<br>Soy " + nombre + " y tu resultado es: " + resultado + "<br>Valor mayor o igual a 150"
            } else {
                container.innerHTML = "<br>Tus números son: " + num1 + ", " + num2 + "<br>Soy " + nombre + " y tu resultado es: " + resultado + "<br>Valor menor a 150"

            }

        } else {
            container.innerHTML = "Soy " + nombre + " y tu resultado es: " + resultado
        }

    }

}

function ex14(){
    let num = -1;
    let lista = "";

    while (num < 50){
        num += 1
        if (num < 50){
            lista += num.toString() + ", ";
        } else {
            lista += num.toString() + "."
        }
    }

    container.innerHTML = lista
}

function ex15(){
    let num = 49 ;
    let lista = "";

    while (num < 100){
        num += 1
        if (num < 100){
            lista += num.toString() + ", ";
        } else {
            lista += num.toString() + "."
        }
    }

    container.innerHTML = lista

}
//Math ops

//Cuadrado:  Math.pow(2,3) -> 2^3
//Raíz:  Math.sqrt(4) -> 2