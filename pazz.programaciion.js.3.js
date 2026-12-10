//1. ¿Qué es una estructura repetitiva? 
//Una estructura repetitiva de programación que permite repetir una o varias instrucciones varias veces

//2. ¿Cuál es la diferencia entre for, while y do while? 
// For: Sabes cuantas veces repetir
//while: No sabes cuando termina
//Do while: Necesitas ejecutar al menos una vez de verificar

//3. ¿Qué sucede si la condición de un ciclo nunca se vuelve falsa?   
//se vuelve un bucle infinito

//4. ¿Para qué sirven un contador y un acumulador?

//5. ¿Qué es un arreglo?
//Son estructuras de datos que permiten almacenar varios valores dentro de una misma variable

//6. ¿Desde qué número comienzan las posiciones de un arreglo?

//7. ¿Qué diferencia existe entre push() y pop()?
//push():
//pop():

//8. ¿Para qué sirven length, includes() e indexOf()?
//Length:
//Includes():
//IndexOf():

//9. ¿Qué es un objeto en JavaScript?
//10. ¿Qué son las propiedades y los valores de un objeto?
//11. ¿Cómo se accede a una propiedad de un objeto?

function ejerc1() {
    let numeros = [];

    for (let i = 1; i <= 100; i++) {
        numeros.push(i);
    }
    console.log(numeros);
}

function ejerc2() {
    let numeros = [];
    let multiplicacion = 0
    for (let i = 1; i <= 100; i++) {
        numeros.push(i);
    }
    console.log()
}

function ejerc3() {

    let numeros;
    let suma = 0;
    let promedio = 0;
    let mayores = 0;

    for (let i = 0; i <= 10; i++) {
        let numeros = prompt("Ingrese un número: ");
        suma = suma + numeros;

        if (numeros > 10) {
            mayores++
        }
    }

    promedio = suma / 10
    console.log("La suma es: " + suma);
    console.log("El promedio es: " + promedio);
    console.log("La cantidad de números mayores a 10 es: " + mayores);

}// ejerc3()

function ejerc4() {
    let numeros;
    let mayor = 0;
    let menor = 0;
    let random = Math.floor(Math.random() * 100) + 1
    let intentos = 0

    while (num !== random) {
        let num = parseint(prompt("ingrese el numero"))
        if (num > random) {
            alert("El número ingresado es mayor al número aleatorio");
        }
        intentos++
        alert("El número aleatorio es: " + random);
    }
    alert("El número aleatorio es: " + random);
}

function ejerc5() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let mayor = 0;
    let menor = 0;
    suma = 0;
    for (let i = 0; i < 10; i++) {
        if (numeros[i] > mayor) {
            mayor = numeros[i];
        }
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }
    suma = menor + mayor;
    alert("El número mayor es: " + mayor);
    alert("El número menor es: " + menor);
    alert("La suma del número mayor y menor es: " + suma);
}//ejerc5()

function ejerc6() {
    let nombres = ["Carlos", "Ana", "Pedro", "Lucia", "Martin"];
    let buscar = prompt("ingresa un nombre")

    if (nombres.includes(buscar)) {
        alert("el nombre si existe")
    } else {
        alert("el nombre no existe")
    }
}

function ejerc7() {
    let prductos = []
    let total = 0
    for (let i = 0; i < 2; i++) {
        let numeros = prompt("ingrese el numero");
        productos.push(productos)
        productos.pop()
    }
    productos.pop()
    console.log();
}

function ejerc8() {
    let alumno = []
    let
}

function ejerc92() {
    let notas = [8, 5, 9, 4, 7, 10, 6, 3, 7, 9]
    let suma = 0
    let mayor = 0
    let aprobado = 0
    let promedio = 0
    let posicion = 0
    for (let i = 0; i < notas.length; i++) {
        suma = suma + notas[i]

        if (notas[i] >= 6) {
            aprobado++;
        }
        if (notas[i] > mayor) {
            mayor = notas[i]
            posicion = i
        }

    }
    promedio = suma / notas.length

    console.log("suma:", suma);
    console.log("nota mas alta:", mayor);
    console.log("Posicion", posicion)
    console.log("promedio:", promedio);
}

function ejerc91() {
    let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    let ventas = [42000, 58500, 37000, 61200, 75800, 49900, 33400];
    let total = 0
    let menor = 0
    let diaMenor
    let contador50 = 0
    for (let i = 0; i < ventas.length; i++) {
        total = total + ventas[i]
        if (i === 0) {
            menor = ventas[i]
        }
        if (ventas[i] > 50000) {
            contador50++;
        }


        if (ventas[i] < menor) {
            menor = ventas[i]
            diaMenor = dias[i]
        }
    }
    console.log("total de ventas:", total);
    console.log("dias con mas de 50000:", contador50);
    console.log("el dia con la venta mas baja fue:", diaMenor)
}

function ejerc93() {
    let codigos = [105, 230, 318, 422, 507, 691, 750];

}

function ejerc94() {
    let numeros = [12, 7, 25, 40, 3, 18, 9, 66, 31, 14];
    let paresAr = []
    let imparesAr = []

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            
            paresAr.push(numeros[i])
        }
        if (numeros[i] % 2 === 1) {
            
            imparesAr.push(numeros[i])
        }
    }
    console.log("mostrar numeros pares:", paresAr);
    console.log("mostrar numeros impares:", imparesAr);
}

function ejerc95(){
    let celular = {
        marca :'samsung',
        modelo : "A03",
        precio : 200000,
        stock : 4
    }
    console.log(celular.modelo, celular.marca);



}