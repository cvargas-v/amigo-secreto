// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []

function agregarAmigo()
{
     var obtAmigo = document.getElementById("amigo").value
     if (obtAmigo == "") 
     {
         //Mostramos alerta por campo vacío
         alert("Por favor, Inserte un nombre");
         console.log("Error: Usuario en blanco");
     }
     else
     {
         console.log("Amigo agregado correctamente..");
         //Agregamos el amigo ingresado por el usuario al array amigos
         amigos.push(obtAmigo);
         console.log(amigos);
         verAmigo(amigos);

     }
     //Restablecemos el valor del input html a vacio
     limpiarCaja()
     
}

function limpiarCaja()
{
   document.querySelector("#amigo").value="";
   
}


function verAmigo(amigo)
{
    //Limpiamos la lista para que no existan duplicados
    document.querySelector("#listaAmigos").innerHTML="";
    //obtenemos id de donde ira la lista
    const nuevalist = document.getElementById("listaAmigos");

    for (list of amigo)
    {
        //Creamos nuevo elemento <li> dentro de <ul>
        var newLi = document.createElement("li")
        //Agregamos a la lista el nombre del amigo secreto
        var newContent = document.createTextNode(list);
        newLi.appendChild(newContent);
        nuevalist.appendChild(newLi);
    
    }

}

function sortearAmigo()
{
    var contAmigos = amigos.length;
    
    if(contAmigos == 0)
    {
        alert("Error : No hay amigos creados, Ingrese al menos dos");
    }  
    else if (amigos.length == 1) 
    {
       alert("Error : Hay solo un amigo creado, se necesitan al menos dos");
    }
    else 
    {

        //creamos sorteo
        let indexAmigo = Math.floor(Math.random()*contAmigos);
        console.log(amigos[indexAmigo]);

        //mostramos el resultado en pantalla
        const listResultado = document.getElementById("resultado");
        listResultado.innerHTML = "Tu Amigo secreto es : " + amigos[indexAmigo];

        //limpiamos el array
        amigos = [];
        //limpiamos la lista de amigos
        document.querySelector("#listaAmigos").innerHTML = "";

    }

}