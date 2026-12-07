//PARTE 7 CICLO FOR
// for(let i=1; i<=5; i++){
//     console.log(i); 
// } 
//EJERCICIO 7
// for(let i=1;i<=20;i++){
//     console.log(i);
// }
//EJERCICIO 8
// for(let i=1;i<=50;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }
//PARTE 8 WHILE
// let contador = 1; 
// while(contador <= 5){
// console.log(contador);
// contador++; 
// } 
//EJERCICIO 9
// let contador=20;
// while(contador>=1){
//     console.log(contador);
//     contador--
// }
//EJERCICIO 10
// let numeros=Number(prompt("Ingrese su contraseña:"));
// let contador=1;
// let correcta=1234;
// while (contador>=10){
//     if(numeros==correcta){
//         console.log("La contraseña es correcta" + numeros);
        
//     }

// }
//FUNCIONES SIN PARAMETROS
// function saludar(){
// console.log("Bienvenido al sistema");
// }
// saludar();
//EJERCICIO 11
// function mostrarUniversidad(){
//     console.log("UNIVERSIDAD MAYOR DE SAN ANDRÉS");
// }
// mostrarUniversidad();
//FUNCIONES CON PARAMETRO
// function saludar(nombre){
// console.log("Hola " + nombre);
// }
// saludar("Juan");
//EJERCICIO 12
// function mostrarNombre(nombre){
//     console.log("El nombre es: " + nombre);
// }
// mostrarNombre("Maria Angelica");
//EJERCICIO 13
function sumar(a,b){
    let suma=a+b;
    console.log("La suma es: " + suma);
}
sumar(5,8);
//EJERCICIO 14
function calcularArea(base, altura){
    let area=(base* altura)/2;
    console.log("El area del triangulo es: "+ area);
}
calcularArea(5,7);