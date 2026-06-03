function initializeSeats(rows: number, cols: number): number[][] {
  let seats: number[][] = [];
  for (let i = 0; i < rows; i++) {
    let row: number[] = [];
    for (let j = 0; j < cols; j++) {
      row.push(0);
    }
    seats.push(row);
  }
  return seats;
}

let cinemaSeats = initializeSeats(8, 10);

function displaySeats(seats: number[][]): void {
  for (let i = 0; i < seats.length; i++) {
    let rowDisplay = `Fila ${i + 1 < 10 ? " " : ""}${i + 1}: `;
    for (let j = 0; j < seats[i].length; j++) {
      rowDisplay += seats[i][j] === 1 ? "X  " : "L  ";
    }
    console.log(rowDisplay);
  }
}

function reserveSeat(seats: number[][], row: number, col: number): string {
  if (row < 0 || row >= seats.length || col < 0 || col >= seats[0].length) {
    return `Error: fila ${row + 1} o columna ${col + 1} no existe`;
  }
  if (seats[row][col] === 1) {
    return `Asiento fila ${row + 1}, columna ${col + 1} ya está ocupado`;
  }
  seats[row][col] = 1;
  return `Reserva confirmada: fila ${row + 1}, columna ${col + 1}`;
}
function countSeats(seats: number[][]): {
  occupied: number;
  available: number;
} {
  let occupied = 0;
  let available = 0;
  for (let i = 0; i < seats.length; i++) {
    for (let j = 0; j < seats[i].length; j++) {
      if (seats[i][j] === 1) {
        occupied++;
      } else {
        available++;
      }
    }
  }
  return { occupied, available };
}

function findContiguousSeats(seats: number[][]): string {
  for (let i = 0; i < seats.length; i++) {
    for (let j = 0; j < seats[i].length - 1; j++) {
      if (seats[i][j] === 0 && seats[i][j + 1] === 0) {
        return `Asientos contiguos encontrados en fila ${i + 1}, columnas ${j + 1} y ${j + 2}`;
      }
    }
  }
  return "No hay asientos contiguos disponibles";
}

console.log("\n Sala vacia");
let sala1 = initializeSeats(8, 10);
displaySeats(sala1);
console.log(countSeats(sala1));
console.log(findContiguousSeats(sala1));

console.log("\n Sala con algunos asientos ocupados");
let sala2 = initializeSeats(8, 10);
reserveSeat(sala2, 0, 0);
reserveSeat(sala2, 0, 1);
reserveSeat(sala2, 2, 5);
reserveSeat(sala2, 4, 3);
console.log(reserveSeat(sala2, 0, 0));
displaySeats(sala2);
console.log(countSeats(sala2));
console.log(findContiguousSeats(sala2));

console.log("\n Sala con asientos ocupados en filas alternas");
let sala3 = initializeSeats(8, 10);
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 10; j++) {
    if (j % 2 === 0) reserveSeat(sala3, i, j);
  }
}
displaySeats(sala3);
console.log(countSeats(sala3));
console.log(findContiguousSeats(sala3));

console.log("\n Sala completamente ocupada");
let sala4 = initializeSeats(8, 10);
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 10; j++) {
    reserveSeat(sala4, i, j);
  }
}
displaySeats(sala4);
console.log(countSeats(sala4));
console.log(findContiguousSeats(sala4));
console.log(reserveSeat(sala4, 0, 0));
