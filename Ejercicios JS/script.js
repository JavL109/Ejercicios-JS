//Vars globales
const container = document.getElementById("no-button");

function reset(){
    document.getElementById("no-button").innerHTML=""
};

function ex1(){

    //Variables
    const nombre = "Javier";
    const curso = "1ro de Bachiller";
    const modalidad = "Científico";
    const año = "2025";
    const estudios = "Informática";

    //Otras cosas
    container.innerHTML = "Mi nombre es:"+ nombre + " Mi curso es :"+curso+" Mi modalidad es: "+modalidad+"  Estamos en el año: "+año+"  Pienso estudiar: "+estudios+"";
};

function ex2(){
    ex1();
    console.log>("Ya lo había hecho así");
};

function ex3(){
    const nombre = "Javier";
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