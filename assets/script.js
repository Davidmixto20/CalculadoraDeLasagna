const TiempoEnHorno = 40;

document.getElementById("CALCULAMOS!!!").onclick = function () {

    let capas = prompt("Dame todas las capas de la lasagna");
    let minutosEnHorno = prompt("Que tiempo va a durar en el horno la lasagna(solo dame los numeros)");

    if (capas === "" || minutosEnHorno === "" || capas < 0 || minutosEnHorno < 0) {
        alert("No me des numeros negativos o espacios en blanco");
        return;
    }

    capas = Number(capas);
    minutosEnHorno = Number(minutosEnHorno);

    let tiempoPreparacion = capas * 2;

    let tiempoRestante = TiempoEnHorno - minutosEnHorno;

    if (tiempoRestante < 0) {
        tiempoRestante = 0;
    }

    let totalTrabajo = tiempoPreparacion + minutosEnHorno;

    document.getElementById("restante").innerHTML =
        "Tiempo que falta en el horno: <b>" + tiempoRestante + " minutos</b>";

    document.getElementById("preparacion").innerHTML =
        "Tiempo para preparar: <b>" + tiempoPreparacion + " minutos</b>";

    document.getElementById("total").innerHTML =
        "Tiempo total de trabajo: <b>" + totalTrabajo + " minutos</b>";

    document.getElementById("resultados").classList.remove("escondido");
};
