function simularBaseDeDatos() {
    console.log("creando promesa"); 
    
    return new Promise((resolve) => {
        console.log("registrando promesa"); 
        
        setTimeout(() => {
            const persona = {
                nombre: "Mario",
                apellido: "Bros",
                edad: 55,
                cuidad: "Mushroom kingdom"
            };
            resolve(persona);
        }, 2000); 
    });
}

function ejecutarEjercicio1() {
    simularBaseDeDatos().then(respuesta => {
        console.log("esperando respuesta"); 
        console.log("RESPUESTA:", respuesta);
    });
}

function verificarHora() {
    return new Promise((resolve, reject) => {
        const ahora = new Date();
        const segundos = ahora.getSeconds();
        const horaActual = ahora.toLocaleTimeString();

        if (segundos > 30) {
            (segundos % 2 === 0) ? resolve(horaActual) : reject("Error: Segundos impares (>30)");
        } else {
            (segundos % 2 !== 0) ? resolve(horaActual) : reject("Error: Segundos pares (<=30)");
        }
    });
}

function ejecutarEjercicio2() {
    verificarHora()
        .then(hora => console.log("Éxito, hora actual:", hora))
        .catch(err => console.error(err));
}

function procesoPesado() {
    return new Promise((resolve) => {
        console.log("creando promesa"); 
        console.log("registrando promesa");
        
        for (let i = 0; i < 1e9; i++) { 
        }
        
        resolve("Listo");
    });
}