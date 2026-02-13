const revisarNotas = (nota: number) => {
    if (nota >= 4.5) {
        console.log("Excelente");
    } else if (nota >= 3 && nota < 4.5) {
        console.log("Aprobado");
    } else{
        console.log("Reprobado");
    }
}