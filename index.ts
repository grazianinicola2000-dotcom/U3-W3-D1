// 1)// - string
// - number
// - boolean
// - undefined
// - null
// - any

// 2)
let myName: string = "Nicola";
let myAge: number = 25;
let amIStudying: boolean = true;

// 3)
const greet = (name: string) => {
  return "Ciao " + name;
};

console.log(greet(myName));

// 4) Number

// 5)
const calcIVA = (num: number) => {
  return num - num * 0.22;
};

console.log(calcIVA(100));

// 6)
const concatenate = function (s1: string, s2: string) {
  return s1 + s2;
};

console.log(concatenate("cosa?", " PRRR"));

// 7) Serve per attribuire ad un variabile 2 tipi diversi, si scrive:
let mixed: string | number = "ciao";

// 8)
let ex8: number | null = 0;

// 9)
type WeekDay = "Lunedì" | "Martedì" | "Mercoledì" | "Giovedì" | "Venerdì" | "Sabato" | "Domenica";

// 10)

const numbers: number[] = [1, 2, 3];

const number2: Array<number> = [1, 2, 3];

// 11)

const ex11: [string, string, string, number, number] = ["topo", "gi", "gio", 3, 3];

// 12) interface serve per replicare la struttura di un oggetto per riutillarlo, mentre type serve per combinare tipi, creare union, type alis e alotre cose, a livello teorico è più versatile

// 13)

interface myID {
  firstname: string;
  lastname: string;
  age: number;
}

// 14)
interface user {
  email: string;
  tel?: number;
}

// 15)

type Students = { name: string; rate: number };

const students: Students[] = [
  { name: "Nicola", rate: 100 },
  { name: "Franco", rate: 99 },
];

// 16)

interface Veicolo {
  brand: string;
  wheels: number;
}

interface Auto extends Veicolo {
  seats: number;
}

// 17)

const punto: Auto = {
  brand: "Fiat",
  wheels: 4,
  seats: 5,
};

// 18) Sono un modo per creare tipi o funzioni che permettono di inserire dati di diverso tipo specificandolo dopo

// 19) Si

// 20)

interface GenericAddress<A> {
  civicNumber: A;
  street: string;
  city: string;
  zipCode: string;
}
