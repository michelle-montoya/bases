// Parte 1: Definición de estructuras base

// 1. Enum con tipos de combustible
enum FuelType {
Gasolina = "Gasolina",
Diesel = "Diésel",
Electrico = "Eléctrico",
}

// 2. Interfaz con información básica del vehículo
interface VehicleInfo {
marca: string;
modelo: string;
año: number;
tipoCombustible: FuelType;
}

// 3. Clase abstracta Vehicle
abstract class Vehicle {
protected info: VehicleInfo;
protected kilometers: number = 0;

constructor(info: VehicleInfo) {
    this.info = info;
}

  // Métodos abstractos
abstract start(): void;
abstract stop(): void;

  // Método para conducir
drive(distance: number): void {
    this.kilometers += distance;
    console.log(
    ` El vehículo ${this.info.marca} ${this.info.modelo} ha recorrido ${distance} km. Total: ${this.kilometers} km`
    );
}

  // Método para obtener la información
getInfo(): string {
    return `Marca: ${this.info.marca}, Modelo: ${this.info.modelo}, Año: ${this.info.año}, Combustible: ${this.info.tipoCombustible}`;
}
}

// Parte 2: Herencia y especialización

// Clase Car
class Car extends Vehicle {
start(): void {
    console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido.`);
}

stop(): void {
    console.log(` El carro ${this.info.marca} ${this.info.modelo} ha sido detenido.`);
}
}

// Clase Truck
class Truck extends Vehicle {
start(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido.`);
}

stop(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido detenido.`);
}

loadCargo(weight: number): void {
    console.log(` El camión ha cargado ${weight} kg de mercancía.`);
}
}

// Parte 3: Simulación asíncrona de viaje

async function simulateTrip(vehicle: Vehicle, distance: number, time: number) {
console.log(`\n Iniciando recorrido con el ${vehicle.getInfo()}`);

vehicle.start();

  // Simular el tiempo del viaje usando Promise + setTimeout
await new Promise<void>((resolve) => {
    setTimeout(() => {
    vehicle.drive(distance);
    resolve();
    }, time);
});

vehicle.stop();
console.log(
    ` El viaje con el ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.\n`
);
}

// Parte 4: Pruebas

const carro = new Car({
marca: "Toyota",
modelo: "Corolla",
año: 2022,
tipoCombustible: FuelType.Gasolina,
});

const camion = new Truck({
marca: "Volvo",
modelo: "FH16",
año: 2021,
tipoCombustible: FuelType.Diesel,
});

// Prueba del método adicional del camión
camion.loadCargo(5000);

// Ejecutar simulaciones en paralelo
Promise.all([
simulateTrip(carro, 100, 2000),
simulateTrip(camion, 200, 4000),
]).then(() => {
console.log(" Todos los viajes han sido completados.");
});

// Parte 5 (Opcional – Reto avanzado)

// Interfaz de características eléctricas
interface ElectricFeatures {
chargeBattery(): void;
}

// Clase ElectricCar
class ElectricCar extends Car implements ElectricFeatures {
  private batteryLevel: number = 50; // Porcentaje inicial

chargeBattery(): void {
    if (this.batteryLevel < 100) {
    this.batteryLevel += 20;
    if (this.batteryLevel > 100) this.batteryLevel = 100;
    console.log(
        ` Batería cargada. Nivel actual: ${this.batteryLevel}%`
    );
    } else {
    console.log(" La batería ya está completamente cargada.");
    }
}

  // Sobrescribimos start() y stop() para dar mensajes eléctricos
start(): void {
    console.log(` El carro eléctrico ${this.info.marca} ${this.info.modelo} ha sido encendido.`);
}

stop(): void {
    console.log(` El carro eléctrico ${this.info.marca} ${this.info.modelo} se ha detenido.`);
}
}

// Ejemplo de uso de ElectricCar
const tesla = new ElectricCar({
marca: "Tesla",
modelo: "Model 3",
año: 2023,
tipoCombustible: FuelType.Electrico,
});

tesla.chargeBattery();
simulateTrip(tesla, 150, 3000);
