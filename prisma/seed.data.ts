// ======================================================
// 📦 ESTRUCTURA ORGANIZACIONAL GPTW 2026 OFICIAL
// Soporta:
// 1. Árbol por DEPARTAMENTOS (1..36 + ESQUEMA) -> Puramente Departamentos
// 2. Árbol por PUESTOS (100..610 + ESQUEMA) -> Puramente Puestos (sin departamentos colgando hacia abajo)
// 3. 42 Usuarios oficiales:
//    - Cuando inicia sesión un usuario con excepción o jefatura:
//      * Ve en la barra principal (al mismo nivel horizontal) su Puesto y a un lado sus Departamentos permitidos:
//        Ej. Supervisor de Preliminares: [ Supervisor de Preliminares | BORDADO | LASER | PRELIMINARES ]
//        Ej. Jefatura de Producción Botas Planta I: [ Jefatura de Producción Botas Planta I | CORTE | BORDADO | LASER | PRELIMINARES | PESPUNTE ] y hacia abajo solo los puestos: [ Supervisor de Corte | Supervisor de Preliminares | Supervisor de Pespunte ]
// ======================================================

export interface NodeDefinition {
  codigo: string;
  vista: "DEPTO" | "PUESTO";
  nombre: string;
  orden: number;
  image?: string;
  tipoEspecial?: "mbc" | "esquema";
  children?: Omit<NodeDefinition, "vista">[];
}

// ======================================================
// 🏢 VISTA 1: ESTRUCTURA POR DEPARTAMENTOS (Imágenes 1.png a 36.png)
// ======================================================
export const ESTRUCTURA_DEPTOS_2026: NodeDefinition[] = [
  {
    codigo: "D_1",
    vista: "DEPTO",
    nombre: "MBC",
    orden: 1,
    image: "1.png",
    tipoEspecial: "mbc",
  },
  {
    codigo: "D_2",
    vista: "DEPTO",
    nombre: "DIRECCION",
    orden: 2,
    image: "2.png",
    children: [
      { codigo: "D_3", nombre: "CALIDAD", orden: 1, image: "4.png" },
      { codigo: "D_4", nombre: "COMPRAS", orden: 2, image: "3.png" },
      {
        codigo: "D_5",
        nombre: "PRODUCTO TERMINADO",
        orden: 3,
        image: "5.png",
        children: [
          { codigo: "D_6", nombre: "ALMACEN DE PRODUCTO TERMINADO", orden: 1, image: "6.png" },
          { codigo: "D_7", nombre: "AREA COMERCIAL", orden: 2, image: "7.png" },
          { codigo: "D_8", nombre: "CENTRO DE ANALISIS", orden: 3, image: "8.png" },
        ],
      },
    ],
  },
  {
    codigo: "D_9",
    vista: "DEPTO",
    nombre: "ADMINISTRACION",
    orden: 9,
    image: "9.png",
  },
  {
    codigo: "D_10",
    vista: "DEPTO",
    nombre: "OPERACIONES",
    orden: 10,
    image: "10.png",
    children: [
      {
        codigo: "D_11",
        nombre: "BOTAS",
        orden: 1,
        image: "11.png",
        children: [
          {
            codigo: "D_12",
            nombre: "BOTAS I",
            orden: 1,
            image: "12.png",
          },
          { codigo: "D_13", nombre: "CORTE", orden: 2, image: "13.png" },
          { codigo: "D_14", nombre: "BORDADO", orden: 3, image: "14.png" },
          { codigo: "D_15", nombre: "LASER", orden: 4, image: "15.png" },
          { codigo: "D_16", nombre: "PRELIMINARES", orden: 5, image: "16.png" },
          { codigo: "D_17", nombre: "PESPUNTE", orden: 6, image: "17.png" },
          {
            codigo: "D_18",
            nombre: "BOTAS II",
            orden: 7,
            image: "18.png",
          },
          { codigo: "D_19", nombre: "AVIOS", orden: 8, image: "19.png" },
          { codigo: "D_20", nombre: "MONTADO", orden: 9, image: "20.png" },
          { codigo: "D_21", nombre: "ACABADO", orden: 10, image: "21.png" },
          { codigo: "D_22", nombre: "ADORNO", orden: 11, image: "22.png" },
        ],
      },
      {
        codigo: "D_23",
        nombre: "ACCESORIOS",
        orden: 2,
        image: "23.png",
        children: [
          { codigo: "D_24", nombre: "CINTOS", orden: 1, image: "24.png" },
          { codigo: "D_25", nombre: "BILLETERAS", orden: 2, image: "25.png" },
          { codigo: "D_26", nombre: "CHAMARRAS", orden: 3, image: "26.png" },
          { codigo: "D_27", nombre: "BOLSAS", orden: 4, image: "27.png" },
        ],
      },
      { codigo: "D_28", nombre: "MAQUILAS", orden: 3, image: "28.png" },
      { codigo: "D_29", nombre: "DESARROLLO", orden: 4, image: "29.png" },
      { codigo: "D_30", nombre: "INGENIERIAS", orden: 5, image: "30.png" },
      { codigo: "D_31", nombre: "MANTENIMIENTO", orden: 6, image: "31.png" },
    ],
  },
  {
    codigo: "D_32",
    vista: "DEPTO",
    nombre: "RECURSOS HUMANOS",
    orden: 32,
    image: "32.png",
    children: [
      { codigo: "D_33", nombre: "CAPITAL HUMANO", orden: 1, image: "33.png" },
      { codigo: "D_34", nombre: "SEGURIDAD E HIGIENE", orden: 2, image: "34.png" },
    ],
  },
  {
    codigo: "D_35",
    vista: "DEPTO",
    nombre: "DISEÑO",
    orden: 35,
    image: "35.png",
  },
  {
    codigo: "D_36",
    vista: "DEPTO",
    nombre: "IMAGEN",
    orden: 36,
    image: "36.png",
  },
  {
    codigo: "D_ESQ",
    vista: "DEPTO",
    nombre: "ESQUEMA",
    orden: 99,
    image: "esquema.jpg",
    tipoEspecial: "esquema",
  },
];

// ======================================================
// 👔 VISTA 2: ESTRUCTURA POR PUESTOS (Imágenes 100.png a 610.png)
// Puramente puestos: NO despliega departamentos hacia abajo en la vista de Puestos
// ======================================================
export const ESTRUCTURA_PUESTOS_2026: NodeDefinition[] = [
  {
    codigo: "P_1",
    vista: "PUESTO",
    nombre: "MBC",
    orden: 1,
    image: "1.png",
    tipoEspecial: "mbc",
  },
  {
    codigo: "P_100",
    vista: "PUESTO",
    nombre: "Director General",
    orden: 100,
    image: "100.png",
    children: [
      {
        codigo: "P_110",
        nombre: "Jefatura de Compras",
        orden: 1,
        image: "110.png",
        children: [
          {
            codigo: "P_111",
            nombre: "Jefatura de Compras MP",
            orden: 1,
            image: "111.png",
          },
          {
            codigo: "P_112",
            nombre: "Coordinación del Almacen de Pieles Exóticas",
            orden: 2,
            image: "112.png",
          },
        ],
      },
      {
        codigo: "P_120",
        nombre: "Jefatura de Calidad",
        orden: 2,
        image: "120.png",
        children: [
          {
            codigo: "P_121",
            nombre: "Coordinación de Calidad Botas",
            orden: 1,
            image: "121.png",
          },
        ],
      },
      {
        codigo: "P_140",
        nombre: "Jefatura de Distribución y Logística",
        orden: 3,
        image: "140.png",
        children: [
          {
            codigo: "P_141",
            nombre: "Jefatura del Almacen de Producto Terminado",
            orden: 1,
            image: "141.png",
          },
          {
            codigo: "P_142",
            nombre: "Coordinación del Almacen de Producto Terminado",
            orden: 2,
            image: "142.png",
          },
          {
            codigo: "P_143",
            nombre: "Coordinación del Centro de Análisis",
            orden: 3,
            image: "143.png",
          },
        ],
      },
    ],
  },
  {
    codigo: "P_200",
    vista: "PUESTO",
    nombre: "Gerencia Administrativa",
    orden: 200,
    image: "200.png",
    children: [
      {
        codigo: "P_210",
        nombre: "Jefatura de Contabilidad y Tesorería",
        orden: 1,
        image: "210.png",
      },
    ],
  },
  {
    codigo: "P_300",
    vista: "PUESTO",
    nombre: "Gerencia Operativa",
    orden: 300,
    image: "300.png",
    children: [
      {
        codigo: "P_310",
        nombre: "Jefatura de Producción Botas Planta I",
        orden: 1,
        image: "310.png",
        children: [
          {
            codigo: "P_311",
            nombre: "Supervisor de Corte",
            orden: 1,
            image: "311.png",
          },
          {
            codigo: "P_312",
            nombre: "Supervisor de Preliminares",
            orden: 2,
            image: "312.png",
          },
          {
            codigo: "P_313",
            nombre: "Supervisor de Pespunte",
            orden: 3,
            image: "313.png",
          },
        ],
      },
      {
        codigo: "P_320",
        nombre: "Jefatura de Producción Botas Planta II",
        orden: 2,
        image: "320.png",
        children: [
          {
            codigo: "P_321",
            nombre: "Supervisor de Avíos",
            orden: 1,
            image: "321.png",
          },
          {
            codigo: "P_322",
            nombre: "Supervisor de Acabado",
            orden: 2,
            image: "322.png",
          },
          {
            codigo: "P_323",
            nombre: "Team Leader de Acabado",
            orden: 3,
            image: "323.png",
          },
          {
            codigo: "P_324",
            nombre: "Team Leader de Adorno Linea 1",
            orden: 4,
            image: "324.png",
          },
          {
            codigo: "P_325",
            nombre: "Team Leader de Adorno Linea 2",
            orden: 5,
            image: "325.png",
          },
          {
            codigo: "P_326",
            nombre: "Team Leader de Adorno Linea 3",
            orden: 6,
            image: "326.png",
          },
        ],
      },
      {
        codigo: "P_330",
        nombre: "Jefatura de Producción Accesorios",
        orden: 3,
        image: "330.png",
        children: [
          {
            codigo: "P_331",
            nombre: "Supervisor de Cintos",
            orden: 1,
            image: "331.png",
          },
          {
            codigo: "P_332",
            nombre: "Supervisor de Billeteras",
            orden: 2,
            image: "332.png",
          },
          {
            codigo: "P_333",
            nombre: "Supervisor de Chamarras",
            orden: 3,
            image: "333.png",
          },
          {
            codigo: "P_334",
            nombre: "Supervisor de Bolsas",
            orden: 4,
            image: "334.png",
          },
        ],
      },
      {
        codigo: "P_340",
        nombre: "Jefatura de Desarrollo Botas",
        orden: 4,
        image: "340.png",
      },
      {
        codigo: "P_350",
        nombre: "Jefatura de Desarrollo Accesorios",
        orden: 5,
        image: "350.png",
      },
      {
        codigo: "P_370",
        nombre: "Jefatura de Ingeniería",
        orden: 6,
        image: "370.png",
      },
      {
        codigo: "P_380",
        nombre: "Jefatura de Mantenimiento",
        orden: 7,
        image: "380.png",
      },
      {
        codigo: "P_390",
        nombre: "Jefatura de Maquilas",
        orden: 8,
        image: "390.png",
      },
    ],
  },
  {
    codigo: "P_400",
    vista: "PUESTO",
    nombre: "Gerencia de Capital Humano",
    orden: 400,
    image: "400.png",
    children: [
      {
        codigo: "P_410",
        nombre: "Jefatura de Capital Humano",
        orden: 1,
        image: "410.png",
      },
      {
        codigo: "P_420",
        nombre: "Coordinador de Seguridad Industrial",
        orden: 2,
        image: "420.png",
      },
      {
        codigo: "P_430",
        nombre: "Coordinador de Seguridad Patrimonial",
        orden: 3,
        image: "430.png",
      },
    ],
  },
  {
    codigo: "P_500",
    vista: "PUESTO",
    nombre: "Gerencia de Diseño",
    orden: 500,
    image: "500.png",
    children: [
      {
        codigo: "P_510",
        nombre: "Jefatura de Diseño",
        orden: 1,
        image: "510.png",
      },
    ],
  },
  {
    codigo: "P_600",
    vista: "PUESTO",
    nombre: "Gerencia de Imagen y Publicidad",
    orden: 600,
    image: "600.png",
    children: [
      {
        codigo: "P_610",
        nombre: "Jefe de Marketing Digital",
        orden: 1,
        image: "610.png",
      },
    ],
  },
  {
    codigo: "P_ESQ",
    vista: "PUESTO",
    nombre: "ESQUEMA",
    orden: 999,
    image: "diagrama_puesto.jpeg",
    tipoEspecial: "esquema",
  },
];

// ======================================================
// 👤 USUARIOS COMPLETOS (42 Colaboradores del Excel)
// ======================================================
// En "permisos" se listan primero su Puesto ("P_...") y a continuación los Departamentos ("D_...")
// que verán a un lado en su barra superior horizontal.
// ======================================================

export interface UserDefinition {
  username: string;
  password: string;
  nombre: string;
  puesto: string;
  role: "NIVEL 1" | "GERENCIA" | "JEFATURA" | "PUESTO";
  permisos: string[];
}

export const USUARIOS: UserDefinition[] = [
  // ==================================================
  // 1. DIRECTOR GENERAL Y GERENCIAS (Al inicio de la lista en el Login)
  // ==================================================
  {
    username: "EDGAR",
    password: "Antillon",
    nombre: "Edgar Carrillo",
    puesto: "Director General",
    role: "NIVEL 1",
    permisos: [],
  },
  {
    username: "Lucia",
    password: "Luciafranco123",
    nombre: "Lucia Franco",
    puesto: "Gerencia Administrativa",
    role: "NIVEL 1",
    permisos: [],
  },
  {
    username: "Paz_Luna",
    password: "Paz*9012",
    nombre: "Paz Luna",
    puesto: "Gerencia Operativa",
    role: "GERENCIA",
    permisos: ["P_300", "D_10"],
  },
  {
    username: "Oscar_Pardo",
    password: "Pardo123",
    nombre: "Oscar Pardo",
    puesto: "Gerencia de Capital Humano",
    role: "NIVEL 1",
    permisos: [],
  },
  {
    username: "Norma_Lopez",
    password: "Norma*5410",
    nombre: "Norma Lopez",
    puesto: "Gerencia de Diseño",
    role: "GERENCIA",
    permisos: ["P_500", "P_510"],
  },
  {
    username: "Daniela_Arrieta",
    password: "Daniela*4387",
    nombre: "Daniela Arrieta",
    puesto: "Gerencia de Imagen y Publicidad",
    role: "GERENCIA",
    permisos: ["P_600", "P_610", "D_36"],
  },

  // ==================================================
  // 2. JEFATURAS Y COORDINACIONES DE DIRECCIÓN GENERAL
  // ==================================================
  {
    username: "Ricardo",
    password: "Ricardo*8144",
    nombre: "Ricardo Murillo",
    puesto: "Jefatura de Compras",
    role: "JEFATURA",
    permisos: ["D_4", "P_110", "P_111", "P_112"], // COMPRAS | JEFATURA DE COMPRAS | Jefatura de Compras MP | Coordinación del Almacen de Pieles Exóticas en una sola línea
  },
  {
    username: "Valeria",
    password: "Valeria*1908",
    nombre: "Valeria Cisneros",
    puesto: "Jefatura de Compras MP",
    role: "PUESTO",
    permisos: ["P_111"],
  },
  {
    username: "Pedro_Rangel",
    password: "Pedro*1100",
    nombre: "Pedro Rangel",
    puesto: "Coordinación del Almacen de Pieles Exóticas",
    role: "PUESTO",
    permisos: ["P_112"],
  },
  {
    username: "Raul",
    password: "Raul*5393",
    nombre: "Raúl Hernandez",
    puesto: "Jefatura de Calidad",
    role: "JEFATURA",
    permisos: ["P_120", "P_121"], // Jefatura de Calidad + Coordinación de Calidad Botas
  },
  {
    username: "Victor",
    password: "Victor*5857",
    nombre: "Victor de Haro",
    puesto: "Coordinación de Calidad Botas",
    role: "PUESTO",
    permisos: ["P_121"],
  },
  {
    username: "Luis_Hernandez",
    password: "Luis*3927",
    nombre: "Luis Hernandez",
    puesto: "Jefatura de Distribución y Logística",
    role: "JEFATURA",
    permisos: ["P_140", "P_141", "P_142", "P_143"], // 140 ve 141, 142 y 143 en una sola línea
  },
  {
    username: "Armando",
    password: "Armando*6647",
    nombre: "Armando Ramirez",
    puesto: "Jefatura del Almacen de Producto Terminado",
    role: "PUESTO",
    permisos: ["P_141"], // Solo ve el suyo
  },
  {
    username: "Miguel_Guerrero",
    password: "Miguel*7770",
    nombre: "Miguel Guerrero",
    puesto: "Coordinación del Almacen de Producto Terminado",
    role: "PUESTO",
    permisos: ["D_6", "P_142"], // ALMACEN DE PRODUCTO TERMINADO primero y Coordinación al final
  },
  {
    username: "Adrian",
    password: "Adrian*9814",
    nombre: "Adrian Zambrano",
    puesto: "Coordinación del Centro de Análisis",
    role: "PUESTO",
    permisos: ["P_143"], // Solo ve el suyo
  },

  // ==================================================
  // 3. JEFATURAS DE ADMINISTRACIÓN
  // ==================================================
  {
    username: "Emma_Tapia",
    password: "Emma*1593",
    nombre: "Emma Tapia",
    puesto: "Jefatura de Contabilidad y Tesorería",
    role: "PUESTO",
    permisos: ["P_210"], // Emma Tapia solo ve JEFATURA DE CONTABILIDAD Y TESORERÍA
  },

  // ==================================================
  // 4. JEFATURAS, SUPERVISORES Y TEAM LEADERS DE OPERACIONES
  // ==================================================
  {
    username: "Jorge_Espinosa",
    password: "Jorge*4076",
    nombre: "Jorge Espinosa",
    puesto: "Jefatura de Producción Botas Planta I",
    role: "JEFATURA",
    permisos: ["D_13", "D_14", "D_15", "D_16", "D_17", "P_310"],
  },
  {
    username: "Isaac_Arriaga",
    password: "Isaac*4997",
    nombre: "Isaac Arriaga",
    puesto: "Supervisor de Corte",
    role: "PUESTO",
    permisos: ["P_311"],
  },
  {
    username: "Carmen_Godinez",
    password: "Carmen*6916",
    nombre: "Carmen Godinez",
    puesto: "Supervisor de Preliminares",
    role: "PUESTO",
    permisos: ["D_14", "D_15", "D_16", "P_312"],
  },
  {
    username: "Jose_Alcala",
    password: "Jose*3673",
    nombre: "Jose Alcala",
    puesto: "Supervisor de Pespunte",
    role: "PUESTO",
    permisos: ["P_313"],
  },
  {
    username: "Fernando_Ramos",
    password: "Fernando*6318",
    nombre: "Fernando Ramos",
    puesto: "Jefatura de Producción Botas Planta II",
    role: "JEFATURA",
    permisos: ["D_18", "D_19", "D_20", "D_21", "D_22", "P_320"], // Departamentos primero y el puesto de Jefatura al final
  },
  {
    username: "Ricardo_Ramirez",
    password: "Ricardo*4580",
    nombre: "Ricardo Ramírez",
    puesto: "Supervisor de Avíos",
    role: "PUESTO",
    permisos: ["P_321"],
  },
  {
    username: "Mario_Ramirez",
    password: "Mario*7362",
    nombre: "Mario Ramirez",
    puesto: "Supervisor de Acabado",
    role: "PUESTO",
    permisos: ["P_322"],
  },
  {
    username: "Nayir_Aldana",
    password: "Nayir*9702",
    nombre: "Nayir Aldana",
    puesto: "Team Leader de Acabado",
    role: "PUESTO",
    permisos: ["P_323"],
  },
  {
    username: "Cecilia_Alcantar",
    password: "Cecilia*4491",
    nombre: "Cecilia Alcantar",
    puesto: "Team Leader de Adorno",
    role: "PUESTO",
    permisos: ["D_22", "P_324"], // ADORNO primero y su puesto al final
  },
  {
    username: "Susana_Ortiz",
    password: "Susana*7537",
    nombre: "Susuana Ortiz",
    puesto: "Team Leader de Adorno",
    role: "PUESTO",
    permisos: ["D_22", "P_325"], // ADORNO primero y su puesto al final
  },
  {
    username: "Jesus_Tejero",
    password: "Jesus*8692",
    nombre: "Jesús Tejero",
    puesto: "Team Leader de Adorno",
    role: "PUESTO",
    permisos: ["D_22", "P_326"], // ADORNO primero y su puesto al final
  },
  {
    username: "Agustin_Acosta",
    password: "Agustin*9201",
    nombre: "Agustin Acosta",
    puesto: "Jefatura de Producción Accesorios",
    role: "JEFATURA",
    permisos: ["D_23", "D_24", "D_25", "D_26", "D_27", "P_330"], // ACCESORIOS, CINTOS, BILLETERAS, CHAMARRAS, BOLSAS y JEFATURA DE PRODUCCIÓN ACCESORIOS al final
  },
  {
    username: "Arturo_Hernandez",
    password: "Arturo*4606",
    nombre: "Arturo Hernandez",
    puesto: "Supervisor de Cintos",
    role: "PUESTO",
    permisos: ["P_331"], // Solo ve su puesto
  },
  {
    username: "Cristobal_Bautista",
    password: "Cristobal*8135",
    nombre: "Cristóbal Bautista",
    puesto: "Supervisor de Billeteras",
    role: "PUESTO",
    permisos: ["P_332"], // Solo ve su puesto
  },
  {
    username: "Fernando_Castillo",
    password: "Fernando*9914",
    nombre: "Fernando Castillo",
    puesto: "Supervisor de Chamarras",
    role: "PUESTO",
    permisos: ["P_333"], // Solo ve su puesto
  },
  {
    username: "Jose_Castillo",
    password: "Jose*9116",
    nombre: "Jose Castillo",
    puesto: "Supervisor de Bolsas",
    role: "PUESTO",
    permisos: ["P_334"], // Solo ve su puesto
  },
  {
    username: "Sergio_Arenas",
    password: "Sergio*7078",
    nombre: "Sergio Arenas",
    puesto: "Jefatura de Desarrollo Botas",
    role: "JEFATURA",
    permisos: ["D_29", "P_340"], // DESARROLLO primero y Jefatura al final
  },
  {
    username: "Alma_Martinez",
    password: "Alma*1517",
    nombre: "Alma Martinez",
    puesto: "Jefatura de Desarrollo Accesorios",
    role: "JEFATURA",
    permisos: ["D_29", "P_350"], // DESARROLLO primero y Jefatura al final
  },
  {
    username: "Rodrigo_Correa",
    password: "Rodrigo*9895",
    nombre: "Rodrigo Correa",
    puesto: "Jefatura de Ingeniería",
    role: "JEFATURA",
    permisos: ["D_30", "P_370"], // INGENIERIAS primero y Jefatura al final
  },
  {
    username: "Carlos_Villegas",
    password: "Carlos*3116",
    nombre: "Carlos Villegas",
    puesto: "Jefatura de Mantenimiento",
    role: "JEFATURA",
    permisos: ["D_31", "P_380"], // MANTENIMIENTO primero y Jefatura al final
  },
  {
    username: "Eduardo_Munoz",
    password: "Eduardo*5589",
    nombre: "Eduardo Muñoz",
    puesto: "Jefatura de Maquilas",
    role: "JEFATURA",
    permisos: ["D_28", "P_390"], // MAQUILAS primero y Jefatura al final
  },

  // ==================================================
  // 5. JEFATURAS Y COORDINACIONES DE CAPITAL HUMANO
  // ==================================================
  {
    username: "Blenda_Rodriguez",
    password: "Blenda*2693",
    nombre: "Blenda Rodriguez",
    puesto: "Jefatura de Capital Humano",
    role: "PUESTO",
    permisos: ["P_410"],
  },
  {
    username: "Brandon_Diaz",
    password: "Brandon*3010",
    nombre: "Brandon Diaz",
    puesto: "Coordinación de Seguridad Industrial",
    role: "PUESTO",
    permisos: ["P_420"],
  },
  {
    username: "Jesus_Mora",
    password: "Jesus*1037",
    nombre: "Jesús Mora",
    puesto: "Coordinación de Seguridad Patrimonial",
    role: "PUESTO",
    permisos: ["P_430"],
  },

  // ==================================================
  // 6. JEFATURA DE DISEÑO
  // ==================================================
  {
    username: "Emma_Castaneda",
    password: "Emma*1088",
    nombre: "Emma Castañeda",
    puesto: "Jefatura de Diseño",
    role: "PUESTO",
    permisos: ["P_510"],
  },

  // ==================================================
  // 7. JEFATURA DE IMAGEN Y PUBLICIDAD
  // ==================================================
  {
    username: "Elsa_Rodriguez",
    password: "Elsa*9297",
    nombre: "Elsa Rodriguez",
    puesto: "Jefatura de Marketing Digital",
    role: "PUESTO",
    permisos: ["P_610"],
  },
];
