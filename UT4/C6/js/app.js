let boton = document.getElementById("botonDePrueba")
boton.addEventListener("click", () => {
    console.log("Se ha clickado en el botón")
})

let botonColor = document.getElementById("cambiarColorFondo")

let texto = document.getElementById("texto")

// :hover cambia los estilos mientras el ratón está encima y los cambia cuando el ratón no está encima.
// mouseover ejecuta una función de JavaScript al entrar, permitiendo realizar cambios
// como modificar texto o mostrar mensajes, pero si no se cambia la accion a realizar despues de que no esté
// encima se queda igual.
texto.addEventListener("mouseover", () => {
    texto.textContent = "estas sobre este texto"
})

function cambiarFondo() {
    document.body.classList.toggle("oscuro")
}

botonColor.addEventListener("click", cambiarFondo)

// C3
let botonMenu = document.querySelector(".btn-hamburguesa")
let menu = document.querySelector(".menu")

function alternarMenu() {
    menu.classList.toggle("abierto")
}

botonMenu.addEventListener("click", alternarMenu)

// C4
let preguntas = document.querySelectorAll(".faq details")

preguntas.forEach((pregunta) => {
    pregunta.addEventListener("toggle", () => {
        if (pregunta.open) {
            preguntas.forEach((otra) => {
                if (otra !== pregunta) {
                    otra.open = false
                }
            })
        }
    })
})

// C5: Pestañas
let botonesPestana = document.querySelectorAll(".pestana-btn")
let paneles = document.querySelectorAll(".pestana-panel")

botonesPestana.forEach((btn) => {
    btn.addEventListener("click", () => {
        botonesPestana.forEach((b) => b.classList.remove("activa"))
        paneles.forEach((p) => p.classList.remove("activo"))
        btn.classList.add("activa")
        document.getElementById(btn.dataset.panel).classList.add("activo")
    })
})

// C5: Carrusel
let imagenes = document.querySelectorAll(".carrusel-imagenes img")
let indice = 0

function mostrarImagen() {
    imagenes.forEach((img) => img.classList.remove("activa"))
    imagenes[indice].classList.add("activa")
}

document.getElementById("carrusel-siguiente").addEventListener("click", () => {
    indice = (indice + 1) % imagenes.length
    mostrarImagen()
})

document.getElementById("carrusel-anterior").addEventListener("click", () => {
    indice = (indice - 1 + imagenes.length) % imagenes.length
    mostrarImagen()
})

// C6: Formulario
let formulario = document.getElementById("formularioContacto")
let campoEmail = document.getElementById("emailFormulario")
let errorEmail = document.getElementById("errorEmail")

function mostrarErrorEmail() {
    errorEmail.textContent = "El email debe contener el símbolo @"
    campoEmail.classList.add("campo-invalido")
}

function limpiarErrorEmail() {
    errorEmail.textContent = ""
    campoEmail.classList.remove("campo-invalido")
}

campoEmail.addEventListener("invalid", (e) => {
    if (campoEmail.value !== "" && !campoEmail.value.includes("@")) {
        e.preventDefault()
        mostrarErrorEmail()
    }
})

campoEmail.addEventListener("input", () => {
    if (campoEmail.value.includes("@")) {
        limpiarErrorEmail()
    }
})

formulario.addEventListener("submit", (e) => {
    e.preventDefault()
    limpiarErrorEmail()

    if (!campoEmail.value.includes("@")) {
        mostrarErrorEmail()
        return
    }

    console.log("Formulario valido.")
    formulario.reset()
})