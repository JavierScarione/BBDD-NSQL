import mongoose from "mongoose";
import dotenv from "dotenv";
import Hero from "../models/Hero.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Hero.deleteMany();

const heroes = [

  // =========================
  // MARVEL
  // =========================

  {
    name: "Ant-Man",
    realName: "Scott Lang",
    year: 1979,
    house: "Marvel",
    bio: "Superhéroe capaz de reducir su tamaño utilizando partículas Pym mientras aumenta su fuerza.",
    equipment: "Traje Ant-Man y partículas Pym",
    images: [
      "/avatars/antman.png"
    ]
  },

  {
    name: "Human Torch",
    realName: "Johnny Storm",
    year: 1961,
    house: "Marvel",
    bio: "Miembro de los Cuatro Fantásticos con la capacidad de controlar el fuego y volar.",
    equipment: "Control de llamas",
    images: [
      "/avatars/antorchahumana.png"
    ]
  },

  {
    name: "Black Panther",
    realName: "T'Challa",
    year: 1966,
    house: "Marvel",
    bio: "Rey de Wakanda y protector del reino gracias al traje de vibranium.",
    equipment: "Traje de vibranium",
    images: [
      "/avatars/blackpanter.png"
    ]
  },

  {
    name: "Black Widow",
    realName: "Natasha Romanoff",
    year: 1964,
    house: "Marvel",
    bio: "Espía y asesina altamente entrenada perteneciente a los Avengers.",
    equipment: "Armas de espionaje",
    images: [
      "/avatars/blackwidow.png"
    ]
  },

  {
    name: "Captain America",
    realName: "Steve Rogers",
    year: 1941,
    house: "Marvel",
    bio: "Supersoldado estadounidense reconocido por su liderazgo y valentía.",
    equipment: "Escudo de vibranium",
    images: [
      "/avatars/capitanamerica.png"
    ]
  },

  {
    name: "Cyclops",
    realName: "Scott Summers",
    year: 1963,
    house: "Marvel",
    bio: "Mutante capaz de disparar poderosos rayos ópticos.",
    equipment: "Visor de control óptico",
    images: [
      "/avatars/ciclope.png"
    ]
  },

  {
    name: "Colossus",
    realName: "Piotr Rasputin",
    year: 1975,
    house: "Marvel",
    bio: "Mutante ruso que puede convertir su cuerpo en acero orgánico.",
    equipment: "Fuerza y armadura metálica",
    images: [
      "/avatars/colossus.png"
    ]
  },

  {
    name: "Deadpool",
    realName: "Wade Wilson",
    year: 1991,
    house: "Marvel",
    bio: "Mercenario bromista con capacidad de regeneración extrema.",
    equipment: "Katanas y armas de fuego",
    images: [
      "/avatars/deadpool.png"
    ]
  },

  {
    name: "Martian Manhunter",
    realName: "J'onn J'onzz",
    year: 1955,
    house: "DC",
    bio: "Último marciano verde con poderes telepáticos y metamorfosis.",
    equipment: "Poderes marcianos",
    images: [
      "/avatars/detectivemarciano.png"
    ]
  },

  {
    name: "Doctor Fate",
    realName: "Kent Nelson",
    year: 1940,
    house: "DC",
    bio: "Hechicero místico portador del casco de Nabu.",
    equipment: "Casco de Nabu",
    images: [
      "/avatars/drfate.png"
    ]
  },

  {
    name: "Ghost Rider",
    realName: "Johnny Blaze",
    year: 1972,
    house: "Marvel",
    bio: "Motociclista poseído por el espíritu de la venganza.",
    equipment: "Cadena infernal",
    images: [
      "/avatars/ghostrider.png"
    ]
  },

  {
    name: "Groot",
    realName: "Groot",
    year: 1960,
    house: "Marvel",
    bio: "Ser arbóreo miembro de los Guardianes de la Galaxia.",
    equipment: "Regeneración vegetal",
    images: [
      "/avatars/groot.png"
    ]
  },

  {
    name: "Guardian",
    realName: "James Hudson",
    year: 1979,
    house: "Marvel",
    bio: "Líder del equipo Alpha Flight con traje de combate especial.",
    equipment: "Traje electromagnético",
    images: [
      "/avatars/guardian.png"
    ]
  },

  {
    name: "Iron Man",
    realName: "Tony Stark",
    year: 1963,
    house: "Marvel",
    bio: "Genio multimillonario creador de armaduras tecnológicas avanzadas.",
    equipment: "Armadura Iron Man",
    images: [
      "/avatars/ironman.png"
    ]
  },

  {
    name: "Moon Knight",
    realName: "Marc Spector",
    year: 1975,
    house: "Marvel",
    bio: "Vigilante nocturno vinculado al dios egipcio Khonshu.",
    equipment: "Armas lunares",
    images: [
      "/avatars/moonknight.png"
    ]
  },

  {
    name: "Mr. Fantastico",
    realName: "Reed Richards",
    year: 1961,
    house: "Marvel",
    bio: "Científico brillante capaz de estirar su cuerpo.",
    equipment: "Intelecto científico",
    images: [
      "/avatars/mrfantastico.png"
    ]
  },

  {
    name: "Invisible Woman",
    realName: "Sue Storm",
    year: 1961,
    house: "Marvel",
    bio: "Heroína capaz de volverse invisible y generar campos de fuerza.",
    equipment: "Campos de fuerza",
    images: [
      "/avatars/mujerinvisible.png"
    ]
  },

  {
    name: "Nova",
    realName: "Richard Rider",
    year: 1976,
    house: "Marvel",
    bio: "Miembro de la fuerza Nova con habilidades cósmicas.",
    equipment: "Poder Nova",
    images: [
      "/avatars/nova.png"
    ]
  },

  {
    name: "Hawkeye",
    realName: "Clint Barton",
    year: 1964,
    house: "Marvel",
    bio: "Arquero experto integrante de los Avengers.",
    equipment: "Arco y flechas",
    images: [
      "/avatars/ojodehalcon.png"
    ]
  },

  {
    name: "Professor X",
    realName: "Charles Xavier",
    year: 1963,
    house: "Marvel",
    bio: "Mutante telepático fundador de los X-Men.",
    equipment: "Telepatía",
    images: [
      "/avatars/profesorx.png"
    ]
  },

  {
    name: "Rocket Raccoon",
    realName: "Rocket",
    year: 1976,
    house: "Marvel",
    bio: "Mapache genéticamente modificado experto en armas.",
    equipment: "Arsenal galáctico",
    images: [
      "/avatars/rocket.png"
    ]
  },

  {
    name: "She-Hulk",
    realName: "Jennifer Walters",
    year: 1980,
    house: "Marvel",
    bio: "Abogada con poderes similares a Hulk.",
    equipment: "Fuerza gamma",
    images: [
      "/avatars/shehulk.png"
    ]
  },

  {
    name: "Silver Surfer",
    realName: "Norrin Radd",
    year: 1966,
    house: "Marvel",
    bio: "Heraldo de Galactus con poder cósmico.",
    equipment: "Tabla cósmica",
    images: [
      "/avatars/silversurfer.png"
    ]
  },

  {
    name: "Spider-Man",
    realName: "Peter Parker",
    year: 1962,
    house: "Marvel",
    bio: "Superhéroe arácnido con fuerza, agilidad y sentido arácnido.",
    equipment: "Traje y lanzatelarañas",
    images: [
      "/avatars/spiderman.png"
    ]
  },

  {
    name: "Spider-Woman",
    realName: "Jessica Drew",
    year: 1977,
    house: "Marvel",
    bio: "Heroína con habilidades arácnidas y espionaje.",
    equipment: "Poderes arácnidos",
    images: [
      "/avatars/spiderwoman.png"
    ]
  },

  {
    name: "Storm",
    realName: "Ororo Munroe",
    year: 1975,
    house: "Marvel",
    bio: "Mutante capaz de controlar el clima.",
    equipment: "Control climático",
    images: [
      "/avatars/storm.png"
    ]
  },

  {
    name: "Thor",
    realName: "Thor Odinson",
    year: 1962,
    house: "Marvel",
    bio: "Dios del trueno y príncipe de Asgard.",
    equipment: "Mjolnir",
    images: [
      "/avatars/thor.png"
    ]
  },

  {
    name: "Vision",
    realName: "Vision",
    year: 1968,
    house: "Marvel",
    bio: "Androide con inteligencia artificial y densidad variable.",
    equipment: "Gema mental",
    images: [
      "/avatars/vision.png"
    ]
  },

  {
    name: "Wolverine",
    realName: "Logan",
    year: 1974,
    house: "Marvel",
    bio: "Mutante con garras de adamantium y regeneración.",
    equipment: "Garras de adamantium",
    images: [
      "/avatars/wolverine.png"
    ]
  },

  // =========================
  // DC
  // =========================

  {
    name: "Aquaman",
    realName: "Arthur Curry",
    year: 1941,
    house: "DC",
    bio: "Rey de Atlantis con dominio sobre los océanos.",
    equipment: "Tridente atlante",
    images: [
      "/avatars/aquaman.png"
    ]
  },

  {
    name: "Batman",
    realName: "Bruce Wayne",
    year: 1939,
    house: "DC",
    bio: "Vigilante de Gotham experto en combate y tecnología.",
    equipment: "Batitraje y gadgets",
    images: [
      "/avatars/batman.png"
    ]
  },

  {
    name: "Cyborg",
    realName: "Victor Stone",
    year: 1980,
    house: "DC",
    bio: "Héroe mitad humano mitad máquina.",
    equipment: "Tecnología cibernética",
    images: [
      "/avatars/cyborg.png"
    ]
  },

  {
    name: "Flash",
    realName: "Barry Allen",
    year: 1956,
    house: "DC",
    bio: "El hombre más rápido del mundo.",
    equipment: "Fuerza de velocidad",
    images: [
      "/avatars/flash.png"
    ]
  },

  {
    name: "Catwoman",
    realName: "Selina Kyle",
    year: 1940,
    house: "DC",
    bio: "Antihéroe experta en sigilo y robos.",
    equipment: "Látigo y traje táctico",
    images: [
      "/avatars/gatubela.png"
    ]
  },

  {
    name: "Green Lantern",
    realName: "Hal Jordan",
    year: 1959,
    house: "DC",
    bio: "Portador del anillo de poder de los Green Lantern Corps.",
    equipment: "Anillo de poder",
    images: [
      "/avatars/linternaverde.png"
    ]
  },

  {
    name: "War Machine",
    realName: "James Rhodes",
    year: 1979,
    house: "Marvel",
    bio: "Aliado de Iron Man con armamento pesado.",
    equipment: "Armadura militar",
    images: [
      "/avatars/maquinadeguerra.png"
    ]
  },

  {
    name: "Wonder Woman",
    realName: "Diana Prince",
    year: 1941,
    house: "DC",
    bio: "Princesa amazona y una de las mayores heroínas de DC.",
    equipment: "Lazo de la verdad",
    images: [
      "/avatars/mujermaravilla.png"
    ]
  },

  {
    name: "Plastic Man",
    realName: "Patrick O'Brian",
    year: 1941,
    house: "DC",
    bio: "Héroe capaz de estirar y transformar su cuerpo.",
    equipment: "Elasticidad total",
    images: [
      "/avatars/plasticman.png"
    ]
  },

  {
    name: "Red Tornado",
    realName: "John Smith",
    year: 1968,
    house: "DC",
    bio: "Androide con control sobre el viento.",
    equipment: "Manipulación de tornados",
    images: [
      "/avatars/redtornado.png"
    ]
  },

  {
    name: "Shazam",
    realName: "Billy Batson",
    year: 1940,
    house: "DC",
    bio: "Joven capaz de transformarse en un poderoso campeón mágico.",
    equipment: "Poderes mágicos",
    images: [
      "/avatars/shazam.png"
    ]
  },

  {
    name: "Space Ghost",
    realName: "Thaddeus Bach",
    year: 1966,
    house: "DC",
    bio: "Héroe espacial que combate el crimen intergaláctico.",
    equipment: "Brazaletes de poder",
    images: [
      "/avatars/spaceghost.png"
    ]
  },

  {
    name: "Superman",
    realName: "Clark Kent",
    year: 1938,
    house: "DC",
    bio: "Kriptoniano considerado el héroe más poderoso de la Tierra.",
    equipment: "Poderes kryptonianos",
    images: [
      "/avatars/superman.png"
    ]
  }

];

await Hero.insertMany(heroes);

console.log("Superhéroes cargados correctamente");

process.exit();