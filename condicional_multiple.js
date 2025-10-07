let velocidad = prompt("Ingresa la velocidad del vehículo:");

if (velocidad < 30) {
  console.log("Muy lento");
} else if (velocidad >= 30 && velocidad <= 60) {
  console.log("Velocidad moderada");
} else if (velocidad >= 61 && velocidad <= 100) {
  console.log("Rápido");
} else {
  console.log("Muy rápido");
}