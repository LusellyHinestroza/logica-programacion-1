



function Procesar(){
    // Utilizamos la funcion leer numero
    let numero = Leer_Numero("Ingresa el primer numero: ");

    //Si ese numero es igual a salir el proseso de termina
    if(numero === "Salir") return;
    
    //Valor1 va hacer igual numero convertido en numero
    let varlo_1 = Number(numero)

    numero = Leer_Numero("Ingresa el segundo numero: ");

    if(numero === "Salir") return;

    let varlo_2 = Number(numero)

    numero = Leer_Numero("Ingresa el tercer numero: ");

    if(numero === "Salir") return;

    let varlo_3 = Number(numero)

    //Guarda el resultado
    let texto_salida = ""   
    
    
    
    //IGUAL
    // Si los tres numero son iguales
    if( varlo_1 === varlo_2 && varlo_1 === varlo_3){
        
        texto_salida  = `Los tres numero son iguales <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 

    //Si valor1 es igaul a valor2 y valor2 es mayor a valor3
    }else if(varlo_1 === varlo_2 && varlo_2 > varlo_3){

        texto_salida = `
        primer numero es igua al segundo numero <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        ` + varlo_3 + `,` + varlo_1 + `,` + varlo_2 + ` <br>
        Numero mayor ` + varlo_1 + `  <br>
        Numero medio ` + varlo_2 + `  <br>
        Numero menor ` + varlo_3 + `  <br>
        `
            
     //Si valor1 es igaul a valor2 y valor2 es menor a valor3
    }else if(varlo_1 === varlo_2 && varlo_2 < varlo_3){

        texto_salida = `primer numero es igua al segundo numero <br>
        ` + varlo_3 + `,` + varlo_1 + `,` + varlo_2 + ` <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        Numero mayor ` + varlo_3 + `  <br>
        Numero medio ` + varlo_1 + `  <br>
        Numero menor ` + varlo_2 + `  <br>
        `
    //Si valor1 es igaul a valor3 y valor1 es mayor a valor2      
    }else if(varlo_1 === varlo_3 && varlo_3 > varlo_2){

        texto_salida = `primer numero es igua al tercer numero <br>
        ` + varlo_1 + `,` + varlo_3 + `,` + varlo_2 + ` <br>
        ` + varlo_2 + `,` + varlo_1 + `,` + varlo_3  + ` <br>
        Numero mayor ` + varlo_1 + `  <br>
        Numero medio ` + varlo_3 + `  <br>
        Numero menor ` + varlo_2 + `  <br>
        `
    //Si valor1 es igaul a valor3 y valor1 es menor a valor2         
    }else if(varlo_1 === varlo_3 && varlo_3 < varlo_2){

        texto_salida = `primer numero es igua al tercer numero <br>
        ` + varlo_2 + `,` + varlo_1 + `,` + varlo_3 + ` <br>
        ` + varlo_1 + `,` + varlo_3 + `,` + varlo_2 + ` <br>
        Numero mayor ` + varlo_2 + `  <br>
        Numero medio ` + varlo_1 + `  <br>
        Numero menor ` + varlo_3 + `  <br>
        `
    //Si valor2 es igaul a valor3 y valor2 es mayor a valor1         
    }else if(varlo_2 === varlo_3 && varlo_3 > varlo_1){

        texto_salida = `segundo numero es igua al tercer numero <br>
        ` + varlo_2 + `,` + varlo_3 + `,` + varlo_1 + ` <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        Numero mayor ` + varlo_2 + `  <br>
        Numero medio ` + varlo_3 + `  <br>
        Numero menor ` + varlo_1 + `  <br>
        `
    //Si valor2 es igaul a valor3 y valor2 es menor a valor1         
    }else if(varlo_2 === varlo_3 && varlo_3 < varlo_1){

        texto_salida = `segundo numero es igua al tercer numero <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        ` + varlo_2 + `,` + varlo_3 + `,` + varlo_1 + ` <br>
        Numero mayor ` + varlo_1 + `  <br>
        Numero medio ` + varlo_2 + `  <br>
        Numero menor ` + varlo_3 + `  <br>
        `
    // FIN DE IGUAL


    // MAYOR
    //Si valor1 es mayor a valor2 y valor2 es mayor a valor3         
    }else if(varlo_1 > varlo_2 && varlo_2 > varlo_3){

        texto_salida = `Descendente y Ascendente <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        ` + varlo_3 + `,` + varlo_2 + `,` + varlo_1 + ` <br>
        Numero mayor ` + varlo_1 + `  <br>
        Numero medio ` + varlo_2 + `  <br>
        Numero menor ` + varlo_3 + `  <br>
        `
    //Si valor1 es mayor a valor2 y valor2 es menor a valor3 
    }else if(varlo_1 > varlo_3 && varlo_3 > varlo_2){
        
        texto_salida = `Descendente y Ascendente  <br>
        ` + varlo_1 + `,` + varlo_3 + `,` + varlo_2 + ` <br>
        ` + varlo_2 + `,` + varlo_3 + `,` + varlo_1 + ` <br>
        Numero mayor ` + varlo_1 + `  <br>
        Numero medio ` + varlo_3 + `  <br>
        Numero menor ` + varlo_2 + `  <br>
        `
    //Si valor2 es mayor a valor1 y valor1 es mayor a valor3
    }else if(varlo_2 > varlo_1 && varlo_1 > varlo_3){

        texto_salida = `Descendente y Ascendente  <br>
        ` + varlo_2 + `,` + varlo_1 + `,` + varlo_3 + ` <br>
        ` + varlo_3 + `,` + varlo_1 + `,` + varlo_2 + ` <br>
        Numero mayor ` + varlo_2 + `  \n
        Numero medio ` + varlo_1 + `  \n
        Numero menor ` + varlo_3 + `  \n
        `
    //Si valor2 es mayor a valor1 y valor1 es menoor a valor3
    }else if(varlo_2 > varlo_3 && varlo_3 > varlo_1){

        texto_salida = `Descendente y Ascendente  <br>
        ` + varlo_2 + `,` + varlo_3 + `,` + varlo_1 + ` <br>
        ` + varlo_1 + `,` + varlo_3 + `,` + varlo_2 + ` <br>
        Numero mayor ` + varlo_2 + `  \n
        Numero medio ` + varlo_3 + `  \n
        Numero menor ` + varlo_1 + `  \n
        `
    //Si valor3 es mayor a valor1 y valor1 es mayor a valor2
    }else if(varlo_3 > varlo_1 && varlo_1 > varlo_2){
           
        texto_salida = `Descendente y Ascendente  <br>
        ` + varlo_3 + `,` + varlo_1 + `,` + varlo_2 + ` <br>
        ` + varlo_2 + `,` + varlo_1 + `,` + varlo_3 + ` <br>
        Numero mayor ` + varlo_3 + `  <br>
        Numero medio ` + varlo_1 + `  <br>
        Numero menor ` + varlo_2 + `  <br>
        `
    //Si valor3 es mayor a valor1 y valor1 es menor a valor2
    }else if(varlo_3 > varlo_2 && varlo_2 > varlo_1){

        texto_salida = `Descendente y Ascendente  <br>
        ` + varlo_3 + `,` + varlo_2 + `,` + varlo_1 + ` <br>
        ` + varlo_1 + `,` + varlo_2 + `,` + varlo_3 + ` <br>
        Numero mayor ` + varlo_3 + `  <br>
        Numero medio ` + varlo_2 + `  <br>
        Numero menor ` + varlo_1 + `  <br>
        `
    }


    //Trae el id para insertar el texto de la respuest
    document.getElementById("descendente").innerHTML = texto_salida;
    //Elimina los saltos de linas del texto
    console.log(texto_salida.replaceAll("\n",""));
}

// se repetira est funcion asta que pongas un numero
function Leer_Numero(Titulo){
    // blucle
    do{

        let numero = prompt(Titulo);        
         
        if ( numero === null ) {

            // Funcion comfirmar si desea salir o segir el proseso
            let salir = confirm("Cancelo la lectura del numero. ¿Desaa finalizar el proceso?")
            if (salir) return  "Salir"

            //valida que sea solo numero nada de letras
        }else if (!isNaN(Number(numero))) return  numero;  

    }while(true);

}
    





   
   