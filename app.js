//====================================
// AMYKIDS - Versión Corregida y Mejorada
//====================================

document.addEventListener("DOMContentLoaded", function() {
    // Arreglo del botón comenzar
    const boton = document.getElementById("comenzar");
    
    if (boton) {
        boton.addEventListener("click", iniciarAplicacion);
        console.log("✅ Botón 'COMENZAR' configurado correctamente");
    } else {
        console.error("❌ Botón 'comenzar' no encontrado en el HTML");
    }
});

function iniciarAplicacion(){
    document.body.style.transition = "0.8s";
    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.innerHTML = `
        <div id="pantallaCarga">
            <img src="img/amy.png" id="amy">
            <h1>¡Hola!</h1>
            <h2>Preparando la aventura...</h2>
            <div id="barra"><div id="progreso"></div></div>
        </div>`;

        iniciarCarga();
    }, 600);
}

function iniciarCarga(){
    let progreso = document.getElementById("progreso");
    let ancho = 0;
    let intervalo = setInterval(() => {
        ancho += 3;
        progreso.style.width = ancho + "%";
        
        if(ancho >= 100){
            clearInterval(intervalo);
            setTimeout(mostrarPerfil, 500);
        }
    }, 45);
}

// ==================== PERFIL ====================
function mostrarPerfil(){
    document.body.style.opacity = "1";
    document.body.innerHTML = `
    <div id="perfil">
        <h1>👋 ¡Bienvenido explorador!</h1>
        <p>¿Cómo te llamas?</p>
        <input type="text" id="nombre" placeholder="Tu nombre aquí">
        <h2>Elige tu avatar</h2>
        <div id="avatares">
            <img src="img/avatar1.png" class="avatar" onclick="seleccionarAvatar(this,'avatar1.png')">
            <img src="img/avatar2.png" class="avatar" onclick="seleccionarAvatar(this,'avatar2.png')">
            <img src="img/avatar3.png" class="avatar" onclick="seleccionarAvatar(this,'avatar3.png')">
        </div>
        <button onclick="guardarPerfil()">🚀 Comenzar Aventura</button>
    </div>`;
}

let avatarElegido = "";

let nivel = Number(localStorage.getItem("nivel")) || 1;

function seleccionarAvatar(img, nombre){
    document.querySelectorAll(".avatar").forEach(i => i.classList.remove("activo"));
    img.classList.add("activo");
    avatarElegido = nombre;
}

function guardarPerfil(){
    const nombre = document.getElementById("nombre").value.trim();
    
    if(nombre === "") {
        alert("¡Por favor escribe tu nombre! 😊");
        return;
    }
    if(avatarElegido === "") {
        alert("¡Elige un avatar! 😊");
        return;
    }

    localStorage.setItem("nombre", nombre);
    localStorage.setItem("avatar", avatarElegido);
    mostrarMenuPrincipal();
}

// ==================== MENÚ PRINCIPAL ====================
function mostrarMenuPrincipal(){
    const nombre = localStorage.getItem("nombre") || "Explorador";
    const avatar = localStorage.getItem("avatar") || "avatar1.png";

    document.body.innerHTML = `
    <div id="menuPrincipal">
        <div id="perfilSuperior">
            <img src="img/${avatar}" id="avatarMenu">
            <div>
                <h1>Hola ${nombre}!</h1>
                <h3>⭐ Estrellas: <span id="estrellas">0</span></h3>
            </div>
        </div>
        <h2>¿Qué quieres hacer hoy?</h2>

<div id="menuBotones">

<button onclick="abrirNivel1()">
🌱 Nivel 1
</button>

<button onclick="abrirNivel2()">
🧠 Nivel 2
</button>

<button onclick="abrirNivel3()">
❤️ Nivel 3
</button>

<button onclick="abrirNivel4()">
🎮 Nivel 4
</button>

<button onclick="abrirNivel5()">
🏆 Nivel Final
</button>

</div>

`;

}

// (El resto del código se mantiene igual como pediste)

console.log("✅ AmyKids cargado correctamente");

//====================================
// NIVEL 1 - LA AMÍGDALA
//====================================

function abrirNivel1(){
    abrirAmigdala();
}

function abrirAmigdala(){

document.body.innerHTML=`

<div id="pantallaAmigdala">

<h1>❤️ Conoce la Amígdala</h1>

<img src="img/amigdala.png" id="amigdalaGrande">

<div id="dialogo">

¡Hola! Soy la Amígdala 😊

</div>

<div id="emociones">

<button onclick="emocion('alegria')">
😀 Alegría
</button>

<button onclick="emocion('miedo')">
😨 Miedo
</button>

<button onclick="emocion('tristeza')">
😢 Tristeza
</button>

<button onclick="emocion('sorpresa')">
😲 Sorpresa
</button>

</div>

<br>

<button onclick="mostrarMenuPrincipal()">

🏠 Volver al menú

</button>

</div>

`;

}

function emocion(tipo){

const dialogo=document.getElementById("dialogo");

switch(tipo){

case "alegria":

dialogo.innerHTML=`
<h2>😀 Alegría</h2>
<p>
Sentimos alegría cuando jugamos,
reímos o estamos con las personas
que queremos.
</p>
`;

break;

case "miedo":

dialogo.innerHTML=`
<h2>😨 Miedo</h2>
<p>
El miedo nos ayuda a protegernos
cuando existe un peligro.
</p>
`;

break;

case "tristeza":

dialogo.innerHTML=`
<h2>😢 Tristeza</h2>
<p>
La tristeza aparece cuando
extrañamos o perdemos algo.
</p>
`;

break;

case "sorpresa":

dialogo.innerHTML=`
<h2>😲 Sorpresa</h2>
<p>
La sorpresa ocurre cuando
pasa algo inesperado.
</p>
`;

break;

}

}

//====================================
// NIVEL 2 - EXPLORA EL CEREBRO
//====================================

function abrirNivel2(){

    abrirCerebro();

}

function abrirCerebro(){

document.body.innerHTML=`

<div id="pantallaCerebro">

<h1>🧠 Explora el Cerebro</h1>

<p>

Toca una parte del cerebro para descubrir qué hace.

</p>

<div id="contenedorCerebro">

<img src="img/cerebro.png" id="cerebroGrande">

<div class="zona frontal" onclick="mostrarParte('frontal')"></div>

<div class="zona parietal" onclick="mostrarParte('parietal')"></div>

<div class="zona temporal" onclick="mostrarParte('temporal')"></div>

<div class="zona occipital" onclick="mostrarParte('occipital')"></div>

<div class="zona amigdala" onclick="mostrarParte('amigdala')"></div>

</div>

<div id="informacion">

👆 Pulsa una parte del cerebro.

</div>

<br>

<button onclick="mostrarMenuPrincipal()">

🏠 Volver al menú

</button>

</div>

`;

}

function mostrarParte(parte){

const informacion=document.getElementById("informacion");

switch(parte){

case "frontal":

informacion.innerHTML=`

<h2>🟣 Lóbulo Frontal</h2>

<p>

Nos ayuda a pensar,
resolver problemas,
hablar
y tomar decisiones.

</p>

`;

break;

case "parietal":

informacion.innerHTML=`

<h2>🔵 Lóbulo Parietal</h2>

<p>

Nos ayuda a sentir
el frío,
el calor,
el dolor
y el tacto.

</p>

`;

break;

case "temporal":

informacion.innerHTML=`

<h2>🟢 Lóbulo Temporal</h2>

<p>

Nos ayuda a escuchar,
recordar
y comprender las palabras.

</p>

`;

break;

case "occipital":

informacion.innerHTML=`

<h2>🟡 Lóbulo Occipital</h2>

<p>

Nos ayuda a ver
todo lo que nos rodea.

</p>

`;

break;

case "amigdala":

informacion.innerHTML=`

<h2>❤️ La Amígdala</h2>

<img src="img/amigdala.png" class="amigdalaImagen">

<p>

La amígdala es una pequeña parte del cerebro.

Ayuda a reconocer nuestras emociones.

😀 Alegría

😨 Miedo

😢 Tristeza

😲 Sorpresa

</p>

`;

break;

}

}

//====================================
// NIVEL 3 - VIAJE AL INTERIOR DEL CEREBRO
//====================================

function abrirNivel3(){

    document.body.innerHTML = `

    <div id="pantallaNivel3">

        <h1>❤️ Nivel 3</h1>

        <h2>Viaje al interior del cerebro</h2>

        <div id="escena">

            <img src="img/cerebro.png" id="cerebroNivel3">

            <img src="img/amigdala.png" id="amigdalaNivel3">

        </div>

        <div id="cajaTexto">

            ¡Hola! Soy la Amígdala.
            Hoy aprenderemos cómo funcionan las emociones.

        </div>

        <button onclick="siguienteExplicacion()">

            ➡️ Siguiente

        </button>

        <button onclick="mostrarMenuPrincipal()">

            🏠 Menú Principal

        </button>

    </div>

    `;

    pasoExplicacion = 0;

}

let pasoExplicacion = 0;

function siguienteExplicacion(){

const caja = document.getElementById("cajaTexto");

pasoExplicacion++;

switch(pasoExplicacion){

case 1:

caja.innerHTML = `
❤️ Vivo dentro del cerebro.
Soy muy pequeña pero muy importante.
`;

break;

case 2:

caja.innerHTML = `
😨 Yo detecto el miedo para ayudarte
a mantenerte seguro.
`;

break;

case 3:

caja.innerHTML = `
😀 También participo cuando sientes
alegría, sorpresa o tristeza.
`;

break;

case 4:

caja.innerHTML = `
🧠 Trabajo junto con otras partes
del cerebro para ayudarte a aprender.
`;

break;

case 5:

caja.innerHTML = `
🎉 ¡Muy bien!

Has terminado el Nivel 3.

`;

break;

}

}

//====================================
// NIVEL 4 - ADIVINA LA EMOCIÓN
//====================================

let estrellas = 0;
let preguntaActual = 0;

const preguntasNivel4 = [

{
emocion:"😀",
pregunta:"¿Qué emoción representa esta cara?",
opciones:["Alegría","Miedo","Tristeza","Enojo"],
correcta:0
},

{
emocion:"😨",
pregunta:"¿Qué emoción representa esta cara?",
opciones:["Sorpresa","Miedo","Alegría","Calma"],
correcta:1
},

{
emocion:"😢",
pregunta:"¿Qué emoción representa esta cara?",
opciones:["Tristeza","Alegría","Miedo","Orgullo"],
correcta:0
},

{
emocion:"😲",
pregunta:"¿Qué emoción representa esta cara?",
opciones:["Sorpresa","Tristeza","Miedo","Enojo"],
correcta:0
},

{
emocion:"😡",
pregunta:"¿Qué emoción representa esta cara?",
opciones:["Alegría","Enojo","Tristeza","Sorpresa"],
correcta:1
}

];

function abrirNivel4(){

preguntaActual=0;
estrellas=0;

mostrarPreguntaNivel4();

}

function mostrarPreguntaNivel4(){

let p = preguntasNivel4[preguntaActual];

document.body.innerHTML=`

<div id="pantallaJuego">

<h1>🎮 Nivel 4</h1>

<h2>${p.pregunta}</h2>

<div id="emojiGrande">

${p.emocion}

</div>

<div id="opcionesJuego">

${p.opciones.map((op,i)=>`
<button onclick="responderNivel4(${i})">
${op}
</button>
`).join("")}

</div>

<p>

⭐ Estrellas: ${estrellas}

</p>

</div>

`;

}

function responderNivel4(opcion){

let pregunta = preguntasNivel4[preguntaActual];

if(opcion === pregunta.correcta){

    estrellas++;

}

preguntaActual++;

if(preguntaActual < preguntasNivel4.length){

    mostrarPreguntaNivel4();

}else{

    pantallaFinalNivel4();

}

}

function pantallaFinalNivel4(){

let mensaje="";

if(estrellas==5){

mensaje="🌟 ¡Eres un experto en emociones!";

}else if(estrellas>=3){

mensaje="😊 ¡Muy bien! Ya casi eres un experto.";

}else{

mensaje="💪 Sigue practicando y lo lograrás.";

}

document.body.innerHTML=`

<div id="pantallaFinal">

<h1>🏆 ¡Nivel Completado!</h1>

<h2>

⭐ ${estrellas} de ${preguntasNivel4.length} estrellas

</h2>

<p>

${mensaje}

</p>

<button onclick="abrirNivel4()">

🔄 Jugar otra vez

</button>

<button onclick="mostrarMenuPrincipal()">

🏠 Menú Principal

</button>

</div>

`;

}

//====================================
// NIVEL 5 - GRAN RETO FINAL
//====================================

function abrirNivel5(){

let nombre = localStorage.getItem("nombre") || "Explorador";

document.body.innerHTML = `

<div id="pantallaFinal">

<h1>🏆 Gran Reto Final</h1>

<p>

¡Hola <b>${nombre}</b>!
Has aprendido mucho sobre el cerebro y la amígdala.

Ahora responde este pequeño reto final.

</p>

<div id="preguntaFinal">

<h2>

¿Cuál es la función principal de la amígdala?

</h2>

<button onclick="respuestaFinal(1)">
❤️ Ayudar a reconocer las emociones
</button>

<button onclick="respuestaFinal(2)">
🦴 Formar los huesos
</button>

<button onclick="respuestaFinal(3)">
🍎 Digerir los alimentos
</button>

<button onclick="respuestaFinal(4)">
👂 Hacer crecer las orejas
</button>

</div>

</div>

`;

}

function respuestaFinal(opcion){

let nombre = localStorage.getItem("nombre") || "Explorador";

if(opcion===1){

document.body.innerHTML=`

<div id="pantallaFinal">

<h1>🎉 ¡FELICIDADES!</h1>

<h2>

🏅 Diploma de Explorador del Cerebro

</h2>

<p>

Este diploma reconoce que

<b>${nombre}</b>

ha aprendido sobre:

</p>

<p>

🧠 El cerebro

❤️ La amígdala

😊 Las emociones

🎮 Los juegos educativos

</p>

<h2>

⭐⭐⭐⭐⭐

</h2>

<p>

¡Sigue aprendiendo todos los días!

</p>

<button onclick="mostrarMenuPrincipal()">

🏠 Volver al menú

</button>

<button onclick="window.print()">

🖨️ Imprimir Diploma

</button>

</div>

`;

}else{

alert("❌ Esa respuesta no es correcta. Inténtalo otra vez.");

}

}