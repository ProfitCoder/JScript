const restaurantes =
{
    "restaurantes" : [
    {
        "nombre" : "Pizzas continuas",
        "direccion" : "Avenida Reyes catolicos",
        "web" : "https://developer.mozilla.org/es/",
        "imagenes" :
            {
                "url1" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOl_ca7L5DY7hSFAG4v2UWDyS-jNMw_N2mbr_VwJ6F&s",
                "url2" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHCciOS3k-k-E5JYuFnKcYa2iTJKyyd0vFr2lB7v5HBg&s=10",
                "url3" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMIxaDO3fWow1TK8LpHbx0Ld-3SHMXR1a437jcSEAEBQ&s=10"
            }
    },
    {
        "nombre" : "Hamburguesas tren",
        "direccion" : "Avenida Principe felipe",
        "web" : "https://es.wikipedia.org/wiki/Wikipedia:Portada",
        "imagenes" :
            {
                "url1" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfWdcsppoXnCovNCA-qV0NV-KD_FJTgKaQF-VLqZAxcg&s=10",
                "url2" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuKPQIBYt2QQGooZVgOreZe_FGtyMBAoH6dAjKs3PY0Q&s=10",
                "url3" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYOI9cxmFexNMUQvnwtig9bApkMq-J7_AODx3AQVUsQ&s"
            }
        },
    {
        "nombre" : "Mexicano mariano",
        "direccion" : "Don recuerdo Mexicano",
        "web" : "https://github.com/ProfitCoder/ExamenJSNoviembre",
        "imagenes" :
            {
                "url1" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3N9pMCAqTijhfXoGfV0MUrcH5JPTf_EkD3ir6f2DUnA&s=10",
                "url2" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJWN7rtU9NkAoktuNv4Lx1gQlD4OJ-wA2tFc0O2y36NQ&s=10",
                "url3" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPp69Npn28vOMA78wYuq5zU23Pdcx_qovYut9v0tvMTQ&s=10"
            }
        }
    ]
}

//Ejercicio1

const contenido1 = document.getElementById("tablaRestaurantes")
const btn1 = document.getElementById("probarejercicio1").addEventListener("click",ejercicio1);

function ejercicio1()
{
    for(const restaurante of restaurantes.restaurantes)
    {
        let tabla = document.createElement("table");
        let cabecera = document.createElement("th");
        let nombre = document.createElement("tr");
        let cuerpo = document.createElement("tbody");
        let direccion = document.createElement("tr");
        let web = document.createElement("a");
        web.href="imagenes.url2 "
        web.target="_blank"
        let imagenes = document.createElement("button");
        let img = document.createElement("p");

        nombre.textContent = restaurante.nombre;
        direccion.textContent = restaurante.direccion;
        web.textContent = restaurante.web;

        imagenes.textContent = "Pulsa para ver las imagenes"

        img.textContent = restaurante.imagenes.url1 + " " + restaurante.imagenes.url2 + " " + restaurante.imagenes.url3;

        cabecera.appendChild(nombre);
        cuerpo.appendChild(direccion);
        cuerpo.appendChild(web);
        cuerpo.appendChild(imagenes);

        tabla.appendChild(cabecera);
        tabla.appendChild(cuerpo);

        contenido1.appendChild(tabla);
    }
}

//Ejercicio2

function ejercicio2(nombre, direccion, web, idtabla)
{

    const tablaCreada = document.getElementById(idtabla);

    let tabla = document.createElement("table");
    let cabecera = document.createElement("th");
    let nombreN = document.createElement("tr");
    let cuerpo = document.createElement("tbody");
    let direccionN = document.createElement("tr");
    let webN = document.createElement("tr");
    let imgN = document.createElement("tr");

    nombreN.textContent = nombre;

    cabecera.appendChild(nombreN);

    direccionN.textContent = direccion;
    webN.textContent = web;
    imgN.textContent = "Sin imagenes";

    cuerpo.appendChild(direccionN);
    cuerpo.appendChild(webN);
    cuerpo.appendChild(imgN);

    tabla.appendChild(cabecera);
    tabla.appendChild(cuerpo);

    tablaCreada.appendChild(tabla);
}

//Ejercicio3

function ejercicio3(posicion, idTabla)
{
    let tablaCreadaEjercicio3 = document.getElementById(idTabla);

    if(posicion >= tablaCreadaEjercicio3.length)
    {
        tablaCreadaEjercicio3[posicion].textContent = "";
    }
}

//Ejercicio 4

const texto = document.getElementById("ejercicio4cont");
const btn4 = document.getElementById("btn4").addEventListener("click",ejercicio4);

function ejercicio4(texto)
{

    let cumpleTodosLosRequisitos = false;

    let regTexto = /^[a-zA-Z]{12,}[A-Z]+[\-\@\#\_]+$/;

    if(regTexto.test(texto))
    {
        cumpleTodosLosRequisitos = true;
    }

    return cumpleTodosLosRequisitos;
}




function ejercicio5(datos, idContenedor)
{  
    let idoriginal = document.getElementById("contenidoEjercicio5");

    let sinordenar = document.createElement("ol");
    let liinterior = document.createElement("li");

    idoriginal.className = idContenedor;

    for(const dato of datos)
    {
        if(dato[0] !== null)
        {
            let nuevo = liinterior.appendChild(sinordenar);

            liinterior.textContent = dato[0][0];

            nuevo.appendChild(liinterior);

            idoriginal.appendChild(nuevo);

        }
        else
        {
            liinterior.textContent = dato;

            sinordenar.appendChild(liinterior);

            idoriginal.appendChild(sinordenar);
        }
    }

}