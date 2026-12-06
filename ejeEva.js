const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ocupacion = [
    [1, 0, 1, 0],
    [0, 1, 1, 0],
    [1, 1, 0, 1]
];

function mostrarMenu() {

    console.log("\n===== CONTROL DE SALAS DE COMPUTO =====");
    console.log("1. Mostrar matriz y resumen de ocupacion");
    console.log("2. Actualizar ocupacion");
    console.log("3. Salir");

    rl.question("Seleccione una opcion: ", (respuesta) => {

        let opcion = Number(respuesta);

        switch (opcion) {

            case 1:
                mostrarOcupacion();
                break;

            case 2:
                actualizarOcupacion();
                break;

            case 3:
                console.log("Gracias por utilizar el sistema.");
                rl.close();
                break;

            default:
                console.log("Error: Opcion no valida.");
                mostrarMenu();
        }
    });
}

function mostrarOcupacion() {

    let totalGeneral = 0;

    console.log("\n===== RESUMEN DE OCUPACION =====");

    for (let fila = 0; fila < ocupacion.length; fila++) {

        let subtotalSala = 0;

        console.log("\nSala " + (fila + 1));

        for (let columna = 0; columna < ocupacion[fila].length; columna++) {

            if (ocupacion[fila][columna] === 1) {

                console.log("Franja " + (columna + 1) + ": Ocupada");

                subtotalSala++;
                totalGeneral++;

            } else {

                console.log("Franja " + (columna + 1) + ": Disponible");
            }
        }

        console.log("Total de franjas ocupadas: " + subtotalSala);
    }

    console.log("\n================================");
    console.log("Total general de franjas ocupadas: " + totalGeneral);
    console.log("================================");

    mostrarMenu();
}

function actualizarOcupacion() {

    console.log("\n===== ACTUALIZAR OCUPACION =====");

    rl.question("Ingrese el numero de sala (1-3): ", (respuesta) => {

        let sala = Number(respuesta);

        if (isNaN(sala) ||
            !Number.isInteger(sala) ||
            sala < 1 ||
            sala > 3) {

            console.log("Error: Numero de sala no valido.");
            mostrarMenu();

        } else {

            rl.question("Ingrese la franja horaria (1-4): ", (respuesta) => {

                let franja = Number(respuesta);

                if (isNaN(franja) ||
                    !Number.isInteger(franja) ||
                    franja < 1 ||
                    franja > 4) {

                    console.log("Error: Franja horaria no valida.");
                    mostrarMenu();

                } else {

                    rl.question("Ingrese el nuevo estado (1 = Ocupada, 0 = Disponible): ", (respuesta) => {

                        let estado = Number(respuesta);

                        if (respuesta.trim() === "" ||
                            isNaN(estado) ||
                            (estado !== 1 && estado !== 0)) {

                            console.log("Error: El estado debe ser 1 o 0.");

                        } else {

                            ocupacion[sala - 1][franja - 1] = estado;

                            console.log("Ocupacion actualizada correctamente.");

                            if (estado === 1) {

                                console.log("Nuevo estado: Ocupada");

                            } else {

                                console.log("Nuevo estado: Disponible");
                            }
                        }

                        mostrarMenu();
                    });
                }
            });
        }
    });
}

mostrarMenu();