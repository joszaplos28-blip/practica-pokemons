// Escribe aquí tu programa

//HTML, CSS, js, fotos,
//Arrays info pokemons >> Ataque1, ataque2, Vida, Tipo, Imagen,
// P1, P2 Pantalla indica juego. Cada player 3 cartas una de ellas en juego, boton atacar
//Turno, puedo cambiar antes de atacar.
// Pantalla elegir pokemon

const pokemonArray = [
    {nombre: 'Gengar',     tipo: 'Fantasma/Veneno',  ataque1: 60, ataque2: 90,  vida: 100, imagen: 'img/gengar.png'},
    {nombre: 'Nidoran',    tipo: 'Veneno',           ataque1: 45, ataque2: 70,  vida: 170, imagen: 'img/nidoran.png'},
    {nombre: 'Ponyta',     tipo: 'Fuego',            ataque1: 55, ataque2: 85,  vida: 120, imagen: 'img/ponyta.png'},
    {nombre: 'Vulpix',     tipo: 'Fuego',            ataque1: 45, ataque2: 75,  vida: 160, imagen: 'img/vulpix.png'},
    {nombre: 'Ninetales',  tipo: 'Fuego',            ataque1: 65, ataque2: 95,  vida: 80,  imagen: 'img/ninetales.png'},
    {nombre: 'Wooper',     tipo: 'Agua/Tierra',      ataque1: 40, ataque2: 60,  vida: 200, imagen: 'img/wooper.png'},
    {nombre: 'Espeon',     tipo: 'Psíquico',         ataque1: 70, ataque2: 90,  vida: 80,  imagen: 'img/espeon.png'},
    {nombre: 'Suicune',    tipo: 'Agua',             ataque1: 60, ataque2: 80,  vida: 140, imagen: 'img/suicune.png'},
    {nombre: 'Absol',      tipo: 'Siniestro',        ataque1: 70, ataque2: 100, vida: 60,  imagen: 'img/absol.png'},
    {nombre: 'Manaphy',    tipo: 'Agua',             ataque1: 55, ataque2: 75,  vida: 160, imagen: 'img/manaphy.png'},
    {nombre: 'Espurr',     tipo: 'Psíquico',         ataque1: 35, ataque2: 65,  vida: 200, imagen: 'img/espurr.png'},
    {nombre: 'Amaura',     tipo: 'Roca/Hielo',       ataque1: 40, ataque2: 70,  vida: 180, imagen: 'img/amaura.png'},
    {nombre: 'Marshadow',  tipo: 'Lucha/Fantasma',   ataque1: 70, ataque2: 95,  vida: 90,  imagen: 'img/marshadow.png'},
    {nombre: 'Snom',       tipo: 'Hielo/Bicho',      ataque1: 30, ataque2: 60,  vida: 220, imagen: 'img/snom.png'},
    {nombre: 'Finizen',    tipo: 'Agua',             ataque1: 45, ataque2: 70,  vida: 170, imagen: 'img/finizen.png'},
    {nombre: 'Umbreon',    tipo: 'Siniestro',        ataque1: 40, ataque2: 60,  vida: 200, imagen: 'img/umbreon.png'},
    {nombre: 'Mew',        tipo: 'Psíquico',         ataque1: 65, ataque2: 85,  vida: 120, imagen: 'img/mew.png'},
    {nombre: 'Drifloon',   tipo: 'Fantasma/Volador', ataque1: 50, ataque2: 85,  vida: 130, imagen: 'img/drifloon.png'},
    {nombre: 'Munna',      tipo: 'Psíquico',         ataque1: 35, ataque2: 65,  vida: 200, imagen: 'img/munna.png'},
    {nombre: 'Gothorita',  tipo: 'Psíquico',         ataque1: 50, ataque2: 80,  vida: 140, imagen: 'img/gothorita.png'}
];


    if (document.getElementById("btn-confirmar")) {
    let pokemonsArray = []
    let pokemonActual = null

    let turno = 1
    let equipoJugador1 = []
    let equipoJugador2 = []

    const juego = "combate.html"



    async function cargar_pokemons() {
        const url = "https://nskosgghsmwutjxqgcsl.supabase.co/rest/v1/pokemon?select=*";
        const options = {
            method: "GET",
            headers: {
                apikey: "sb_publishable_DvZZEktb9uhjaKMoiUadAg_cO5l0IUw",
                Authorization: "Bearer " + (sessionStorage.getItem("token") || "sb_publishable_DvZZEktb9uhjaKMoiUadAg_cO5l0IUw")
            }
        };

        const res = await fetch(url, options);
        const data = await res.json();

        if (res.status === 200) {
            pokemonsArray = data;
            pintar_pokemons()
            actualizar_pantalla_turno()
        }
        else {
            alert("No se han podido cargar los pokemons");
        }
    }


    function pintar_pokemons() {
        let tarjetas = document.getElementsByClassName("tarjeta-personaje")

        for (let i = 0; i < tarjetas.length; i++ ) {
            if (pokemonsArray[i]) {
                tarjetas[i].innerHTML = "<img src='" + pokemonsArray[i].img + "'>" + "<p>" + pokemonsArray[i].nombre + "</p>"

                tarjetas[i].onclick = function() {
                    seleccionar_pokemon(pokemonsArray[i], tarjetas[i])
                }
            }
        }
    }



    function seleccionar_pokemon(pokemon, tarjetaSeleccionada) {
        pokemonActual = pokemon
        const tarjetas = document.querySelectorAll(".tarjeta-personaje")
        for(let i = 0; i < tarjetas.length; i++) {
            tarjetas[i].classList.remove("seleccionado")
        }

        tarjetaSeleccionada.classList.add("seleccionado")

        document.getElementById("preview-imagen").innerHTML = "<img src='" + pokemon.img + "'>"
        document.getElementById("preview-nombre").textContent = pokemon.nombre

        document.getElementById("preview-vida").innerHTML = "<strong>Vida:</strong> " + pokemon.vida
        document.getElementById("preview-tipo").innerHTML = "<strong>Tipo:</strong> " + pokemon.tipo
        document.getElementById("preview-ataque1").innerHTML = "<strong>Ataque 1:</strong> " + pokemon.ataque1
        document.getElementById("preview-ataque2").innerHTML = "<strong>Ataque 2:</strong> " + pokemon.ataque2
    }


    function obtener_equipo_actual() {
        if (turno === 1)
            return equipoJugador1
        else
            return equipoJugador2
    }


    document.getElementById("btn-confirmar").onclick = function () {
        let equipo = obtener_equipo_actual()

        if(pokemonActual === null) {
            alert("Selecciona los Pokemons")
            return
        }
            
        if(equipo.length >= 3) {
            alert("Ya tienes 3 Pokemons elegidos")
            return
        }
        
        let repetido = false
        for(let i = 0; i < equipo.length; i++) {
            if(equipo[i].nombre === pokemonActual.nombre) {
                repetido = true
            }
        }

        if (repetido) {
            alert("Ya tienes este Pokémon en tu equipo")
            return
        }

        equipo.push(pokemonActual)
        pintar_equipo()
    }

    function pintar_equipo() {
        let equipo = obtener_equipo_actual()
        let lista = document.getElementById("lista-equipo")
        let contador = document.getElementById("contador-equipo")
        let botonListo = document.getElementById("btn-listo")

        lista.innerHTML = ""
        contador.textContent = equipo.length

        for(let i = 0; i < equipo.length; i++) {
            let divEquipo = document.createElement("div")
            divEquipo.className = "div-equipo"
            divEquipo.innerHTML = "<img src='" + equipo[i].img + "'> <span>" + equipo[i].nombre + "</span> <button type='button' class='btn-borrar'>X</button>"

            let botonBorrar = divEquipo.querySelector(".btn-borrar")
            botonBorrar.onclick = function() {
                borrar_pokemon_equipo(i)
            }
            lista.appendChild(divEquipo)
        }

        if (equipo.length === 3)
            botonListo.style.display ="block"
        else
            botonListo.style.display = "none"
    }

    function borrar_pokemon_equipo(indice) {
        let equipo = obtener_equipo_actual()
        equipo.splice(indice, 1)
        pintar_equipo()
    }

    document.getElementById("btn-listo").onclick = function() {
        let equipo = obtener_equipo_actual()

        if (equipo.length < 3) {
            alert("Debes elegir 3 pokemons")
            return
        }

        if (turno === 1) {
            turno= 2
            pokemonActual = null
            limpiar_seccion_visual()
            actualizar_pantalla_turno()
            pintar_equipo()
        }
        else {
            localStorage.setItem("equipoJugador1", JSON.stringify(equipoJugador1))
            localStorage.setItem("equipoJugador2", JSON.stringify(equipoJugador2))
            window.location.href = juego
        }
    }


    function limpiar_seccion_visual() {
        let tarjetas = document.getElementsByClassName("tarjeta-personaje")
        for(let i = 0; i < tarjetas.length; i++) {
            tarjetas[i].classList.remove("seleccionado")
        }
        document.getElementById("preview-imagen").innerHTML = "<span>Selecciona un Pokémon</span>"
        document.getElementById("preview-nombre").textContent = "Nombre del Pokémon"
        document.getElementById("preview-vida").innerHTML = "<strong>Vida:</strong> -"
        document.getElementById("preview-tipo").innerHTML = "<strong>Tipo:</strong> -"
        document.getElementById("preview-ataque1").innerHTML = "<strong>Ataque 1:</strong> -";
        document.getElementById("preview-ataque2").innerHTML = "<strong>Ataque 2:</strong> -";
    }

    function actualizar_pantalla_turno() {
        let textoTurno = document.getElementById("texto-turno")
        let botonListo = document.getElementById("btn-listo")

        if(turno === 1) {
            textoTurno.textContent = "Jugador 1: Elige tu 3 Luchadores"
            botonListo.textContent = "LISTO"
        }
        else {
            textoTurno.textContent = "Jugador 2: Elige a tus 3 Luchadores"
            botonListo.textContent = "LISTO"
        }

    }

    localStorage.removeItem("equipoJugador1")
    localStorage.removeItem("equipoJugador2")
    cargar_pokemons()
}


if (document.getElementById("btn-atacar")) {
    let equipo1 = []
    let equipo2 = []
    let luchador1 = null
    let luchador2 = null
    let turnoCombate = 1
    let ataqueElegido = 1

    function escribir_registro(texto) {
        let registro = document.getElementById("pantalla-registro")
        let linea = document.createElement("p")
        linea.textContent = "• " + texto
        registro.appendChild(linea)
        registro.scrollTop = registro.scrollHeight
    }

    function cargar_equipos_combate() {
        equipo1 = JSON.parse(localStorage.getItem("equipoJugador1"))
        equipo2 = JSON.parse(localStorage.getItem("equipoJugador2"))


        if (!equipo1 || equipo1.length < 3 || !equipo2 || equipo2.length < 3) {
            alert("Tienes que escojer primero los Pokémons")
            window.location.href = "indexPersonajes.html"
            return
        }

        for(let i = 0; i < equipo1.length; i++) {
            equipo1[i].vida = Number(equipo1[i].vida) || 100
            equipo1[i].vidaMax = equipo1[i].vida
        }

        for (let i = 0; i < equipo2.length; i++) {
            equipo2[i].vida = Number(equipo2[i].vida) || 100;
            equipo2[i].vidaMax = equipo2[i].vida;
        }

        luchador1 = null
        luchador2 = null

        actualizar_pantalla()
        escribir_registro("¡COMIENZA EL COMBATE! Elegid Pokémon")
    }


    function pintar_equipos() {
        let cajas1 = document.querySelectorAll("#equipo-j1 .escoger-personaje")
        let cajas2 = document.querySelectorAll("#equipo-j2 .escoger-personaje")

        for(let i = 0; i < cajas1.length; i++) {
            if(equipo1[i]) {
                cajas1[i].innerHTML = "<img src='" + equipo1[i].img + "'> <span>" + equipo1[i].nombre + " (" + equipo1[i].vida + ")</span>"

                if (equipo1[i] === luchador1) 
                    cajas1[i].classList.add("activo-luchador")
                else 
                    cajas1[i].classList.remove("activo-luchador")


                if (equipo1[i].vida <= 0) 
                    cajas1[i].classList.add("muerto")
                else
                    cajas1[i].classList.remove("muerto")

                cajas1[i].onclick = function() {
                    if (equipo1[i].vida <= 0) {
                        alert("Ese pokemon esta muerto")
                        return
                    }
                    luchador1 = equipo1[i]
                    actualizar_pantalla()
                    escribir_registro("Jugador 1 saca a " + luchador1.nombre)
                }
            }
        }
    

        for (let i = 0; i < cajas2.length; i++) {
            if(equipo2[i]) {
                cajas2[i].innerHTML = "<img src='" + equipo2[i].img + "'> <span>" + equipo2[i].nombre + " (" + equipo2[i].vida + ")</span>"

                if (equipo2[i] === luchador2) 
                    cajas2[i].classList.add("activo-luchador")
                else
                    cajas2[i].classList.remove("activo-luchador")
                

                if (equipo2[i].vida <= 0) 
                    cajas2[i].classList.add("muerto")
                else
                    cajas2[i].classList.remove("muerto")
                
                cajas2[i].onclick = function() {
                    if(equipo2[i].vida <= 0) {
                        alert("Ese Pokémon esta muerto")
                        return
                    }
                    luchador2 = equipo2[i]
                    actualizar_pantalla()
                    escribir_registro("Jugador 2 saca a " + luchador2.nombre)
                }
            }
        }
    }


    function actualizar_pantalla() {

        if(luchador1) {
            document.getElementById("activo-j1").innerHTML = "<img src='" + luchador1.img + "'>"
            document.getElementById("vida-jugador1").textContent = luchador1.vida + "/" + luchador1.vidaMax
            let porcentajeVida1 = (luchador1.vida / luchador1.vidaMax) * 100
            if (porcentajeVida1 < 0) 
                porcentajeVida1 = 0
            document.getElementById("relleno-j1").style.height = porcentajeVida1 + "%"
        }
        else {
            document.getElementById("activo-j1").innerHTML = "<span>Elige un Pokémon</span>"
            document.getElementById("vida-jugador1").textContent = "-"
            document.getElementById("relleno-j1").style.height = "0%"
        }

        if (luchador2) {
            document.getElementById("activo-j2").innerHTML = "<img src='" + luchador2.img + "'>"
            document.getElementById("vida-jugador2").textContent = luchador2.vida + "/" + luchador2.vidaMax
            let porcentajeVida2 = (luchador2.vida / luchador2.vidaMax) * 100
            if (porcentajeVida2 < 0) 
                porcentajeVida2 = 0
            document.getElementById("relleno-j2").style.height = porcentajeVida2 + "%"
        }
        else {
            document.getElementById("activo-j2").innerHTML = "<span>Elige un Pokémon</span>"
            document.getElementById("vida-jugador2").textContent = "-"
            document.getElementById("relleno-j2").style.height = "0%"
        }


        let atacante = null
        if (turnoCombate === 1) {
            atacante = luchador1
            document.getElementById("titulo-j1").textContent = "Turno Jugador 1"
            document.getElementById("titulo-j2").textContent = "Jugador 2"
        }
        else {
            atacante = luchador2
            document.getElementById("titulo-j1").textContent = "Jugador 1"
            document.getElementById("titulo-j2").textContent = "Turno Jugador 2"
        }

        document.getElementById("btn-ataque1").textContent = atacante ? atacante.ataque1 : "Ataque 1"
        document.getElementById("btn-ataque2").textContent = atacante ? atacante.ataque2 : "Ataque 2"

        if (ataqueElegido === 1) {
            document.getElementById("btn-ataque1").classList.add("elegido")
            document.getElementById("btn-ataque2").classList.remove("elegido")
        }
        else {
            document.getElementById("btn-ataque1").classList.remove("elegido")
            document.getElementById("btn-ataque2").classList.add("elegido")
        }

        pintar_equipos()
    }

    document.getElementById("btn-ataque1").onclick = function() {
        ataqueElegido = 1
        actualizar_pantalla()
    }

    document.getElementById("btn-ataque2").onclick = function() {
        ataqueElegido = 2
        actualizar_pantalla()
    }

    function equipo_muerto(equipo) {
        for(let i = 0; i < equipo.length; i++) {
            if(equipo[i].vida > 0) {
                return false
            }
        }
        return true
    }

    /*Agua hace más daño a Fuego y Roca.
    Fuego hace más daño a Hielo y Bicho.
    Psíquico hace más daño a Lucha y Veneno.
    Siniestro hace más daño a Psíquico y Fantasma.*/

    function calcular_multiplicador(tipoAtacante, tipoDefensor) {
        let tipoAtq = (tipoAtacante || "").toLowerCase()
        let tipoDef = (tipoDefensor || "").toLowerCase()

        if(tipoAtq.includes("agua") && (tipoDef.includes("fuego") || tipoDef.includes("roca"))) {
            return 1.5
        }
        if (tipoAtq.includes("fuego") && (tipoDef.includes("hielo") || tipoDef.includes("bicho"))) {
            return 1.5
        }
        if(tipoAtq.includes("psíquico") && (tipoDef.includes("lucha") || tipoDef.includes("fantasma"))) {
            return 1.5
        }

        if (tipoAtq.includes("fuego") && tipoDef.includes("agua")) {
            return 0.5;
        }
        if (tipoAtq.includes("agua") && tipoDef.includes("agua")) {
            return 0.5;
        }

        return 1
        
    }



    document.getElementById("btn-atacar").onclick = function() {

        if (!luchador1 || !luchador2) {
            alert("Los dos jugadores deben elegir un pokémon antes de atacar")
            return
        }


        let atacante = null
        let defensor = null

        if (turnoCombate === 1) {
            atacante = luchador1
            defensor = luchador2
        }
        else {
            atacante = luchador2
            defensor = luchador1
        }

        if (atacante.vida <= 0){
            alert("Tu pokémon activo ha muerto. Elige otro")
            return
        }

        let nombreAtaque = ""
        let dano = 0

        if (ataqueElegido === 1) {
            nombreAtaque = "Ataque 1"
            dano = Number(atacante.ataque1) || 20
        }
        else {
            nombreAtaque = "Ataque 2"
            let probabilidadFallo = Math.random()

            if(probabilidadFallo < 0.25) {
                escribir_registro("¡El " + nombreAtaque + " de " + atacante.nombre + " ha fallado!")
                dano = 0
            }
            else {
                dano = Number(atacante.ataque2) || 30
            }
        }

        let multi = 1
        if (dano > 0) {
            multi = calcular_multiplicador(atacante.tipo, defensor.tipo)
            dano = Math.round(dano * multi)
        }


        defensor.vida = defensor.vida - dano
        if(defensor.vida < 0)
            defensor.vida = 0

        if (dano > 0 && ataqueElegido === 2) {
            escribir_registro(atacante.nombre + " usa " + nombreAtaque + " y hace " + dano + " de daño a " + defensor.nombre)
            if (multi > 1) {
                escribir_registro("Ha hecho mas daño (x" + multi + ")")
            } else if (multi < 1) {
                escribir_registro("No es muy eficaz...")
            }
        }

        if (defensor.vida === 0) {
            escribir_registro("¡" + defensor.nombre + " se ha muerto!")
        }


        actualizar_pantalla()

        if(equipo_muerto(equipo2)) {
            localStorage.removeItem("equipoJugador1")
            localStorage.removeItem("equipoJugador2")

            alert("Gano el Jugador 1")
            escribir_registro("Victoria del Jugador 1")
            return
        }

        
        if(equipo_muerto(equipo1)) {
            localStorage.removeItem("equipoJugador1")
            localStorage.removeItem("equipoJugador2")

            alert("Gano el Jugador 2")
            escribir_registro("Victoria del Jugador 2")
            return
        }

        if (turnoCombate === 1 ) 
            turnoCombate = 2
        else
            turnoCombate = 1

        ataqueElegido = 1
        actualizar_pantalla()
        

    }   

    cargar_equipos_combate()
}