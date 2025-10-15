function validar(evt) {
    let cod = (evt.which) ? evt.which : event.keyCode;
    console.log(cod);

    if (cod >= 48 && cod <= 57) {
        return true;
    }
    else {
        return false;
    }
}

function CedulaValidar() {
    let cedula = document.getElementById("Cedula").value;

    // Verificar longitud
    if (cedula.length !== 11) {
        alert("La cédula debe tener exactamente 11 dígitos.");
        return;
    }

    let caracteres = cedula.split("");
    let suma = 0;
    let multiplo;

    for (let i = 0; i < 10; i++) {
        multiplo = (i % 2 === 0) ? caracteres[i] * 1 : caracteres[i] * 2;
        if (multiplo > 9) multiplo -= 9;
        suma += multiplo;
    }

    let resto = (10 - (suma % 10)) % 10;

    if (parseInt(caracteres[10]) === resto) {
        alert("✅ Cédula válida");
    } else {
        alert("❌ Cédula inválida");
    }


    // Limpiar el input después de validar
    document.getElementById("Cedula").value = "";

}