const ships = [
  {
    id: "s1",
    name: "Pacific Voyager",
    type: "Container Ship",
    subType: "Post-Panamax",
    imo: 9876543,
    grossTonnage: 50412,
    built: 2015,
    nextDrydock: "2024-09-15",
    flag: "Panama",
    manager: "Oceanic Shipping Co.",
    crewRequirements: {
      Captain: { requires: ["Advanced Container Operations"] },
      "Chief Engineer": { requires: ["Container Ship Propulsion"] },
    },
  },
  {
    id: "s2",
    name: "Atlantic Explorer",
    type: "Bulk Carrier",
    subType: "Capesize",
    imo: 8765432,
    grossTonnage: 82350,
    built: 2012,
    nextDrydock: "2024-11-20",
    flag: "Liberia",
    manager: "Global Marine Ltd.",
    crewRequirements: {
      Captain: { requires: ["Bulk Carrier Handling"] },
      "Chief Officer": { requires: ["Bulk Cargo Operations"] },
    },
  },
  {
    id: "s3",
    name: "Indian Ocean Queen",
    type: "Tanker",
    subType: "Crude Oil",
    imo: 7654321,
    grossTonnage: 115000,
    built: 2018,
    nextDrydock: "2025-02-10",
    flag: "Marshall Islands",
    manager: "PetroTrans Inc.",
    crewRequirements: {
      All: { requires: ["Basic Tanker Safety"] },
      Captain: { requires: ["Advanced Oil Tanker Operations"] },
    },
  },
  {
    id: "s4",
    name: "Arctic Pioneer",
    type: "Tanker",
    subType: "LNG Carrier",
    imo: 6543210,
    grossTonnage: 95000,
    built: 2020,
    nextDrydock: "2025-05-05",
    flag: "Bahamas",
    manager: "GasMaritime",
    crewRequirements: {
      All: { requires: ["LNG Safety"] },
      Captain: { requires: ["LNG Carrier Command"] },
    },
  },
  {
    id: "s7",
    name: "Baltic Trader",
    type: "General Cargo",
    subType: "Multipurpose",
    imo: 3210987,
    grossTonnage: 18500,
    built: 2014,
    nextDrydock: "2024-10-30",
    flag: "Netherlands",
    manager: "NorthSea Shipping",
    crewRequirements: {
      "Deck Officers": { requires: ["Heavy Lift Operations"] },
    },
  },
  {
    id: "s8",
    name: "Red Sea Express",
    type: "Ro-Ro",
    subType: "Vehicle Carrier",
    imo: 2109876,
    grossTonnage: 32600,
    built: 2016,
    nextDrydock: "2025-03-12",
    flag: "Singapore",
    manager: "AsiaLink Maritime",
    crewRequirements: {
      Captain: { requires: ["Roll-on/Roll-off Operations"] },
    },
  },
  {
    id: "s9",
    name: "Yangtze Horizon",
    type: "Container Ship",
    subType: "Ultra Large",
    imo: 9876540,
    grossTonnage: 194000,
    built: 2021,
    nextDrydock: "2026-01-10",
    flag: "Hong Kong",
    manager: "Pacific Alliance",
    crewRequirements: {
      Captain: { requires: ["Mega Container Ship Handling"] },
    },
  },
  {
    id: "s10",
    name: "Amazon Venture",
    type: "Bulk Carrier",
    subType: "Supramax",
    imo: 8765439,
    grossTonnage: 58200,
    built: 2019,
    nextDrydock: "2025-04-25",
    flag: "Greece",
    manager: "Hellenic Bulk",
    crewRequirements: {
      "Chief Officer": { requires: ["Grab Operations"] },
    },
  },
  {
    id: "s11",
    name: "Nile Explorer",
    type: "Tanker",
    subType: "Chemical",
    imo: 7654328,
    grossTonnage: 48700,
    built: 2017,
    nextDrydock: "2024-12-05",
    flag: "Malta",
    manager: "MedTankers",
    crewRequirements: {
      All: { requires: ["Chemical Tanker Safety"] },
    },
  },
  {
    id: "s12",
    name: "Mississippi Dawn",
    type: "Tanker",
    subType: "Product",
    imo: 6543217,
    grossTonnage: 37500,
    built: 2016,
    nextDrydock: "2025-09-15",
    flag: "USA",
    manager: "Gulf Coast Shipping",
    crewRequirements: {
      "Deck Crew": { requires: ["Cargo Sampling"] },
    },
  },
  {
    id: "s13",
    name: "Danube Princess",
    type: "Passenger Ship",
    subType: "River Cruise",
    imo: 5432106,
    grossTonnage: 8500,
    built: 2020,
    nextDrydock: "2025-06-20",
    flag: "Germany",
    manager: "European River Cruises",
    crewRequirements: {
      Captain: { requires: ["Inland Waterways"] },
    },
  },
  {
    id: "s14",
    name: "Volga Trader",
    type: "General Cargo",
    subType: "Heavy Lift",
    imo: 4321095,
    grossTonnage: 22400,
    built: 2018,
    nextDrydock: "2024-11-30",
    flag: "Russia",
    manager: "Baltic Shipping Co.",
    crewRequirements: {
      "Deck Officers": { requires: ["Project Cargo"] },
    },
  },
  {
    id: "s15",
    name: "Ganges Mariner",
    type: "Ro-Ro",
    subType: "PCTC",
    imo: 3210984,
    grossTonnage: 68400,
    built: 2021,
    nextDrydock: "2026-03-01",
    flag: "India",
    manager: "South Asia Maritime",
    crewRequirements: {
      All: { requires: ["Vehicle Securement"] },
    },
  },
];

const crew = [
  // ==================== Pacific Voyager (s1) - Container Ship ====================
  {
    id: "s1-c1",
    name: "Robert Wilson",
    nationality: "American",
    dateOfBirth: "1975-03-12",
    rank: "Captain",
    licenseNumber: "US123456",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Post-Panamax", "Panamax", "Ultra Large"],
        certified: true,
        experienceMonths: 132,
        lastShip: "s9",
      },
      {
        type: "General Cargo",
        subTypes: ["Multipurpose"],
        certified: true,
        experienceMonths: 36,
        lastShip: "s7",
      },
    ],
    certifications: [
      {
        name: "Advanced Container Operations",
        expiry: "2026-05-15",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Mega Container Command",
        expiry: "2025-12-01",
        requiredFor: ["Container Ship>Ultra Large"],
      },
      { name: "Crisis Management", expiry: "2025-11-30", requiredFor: ["All"] },
    ],
    onboard: [
      {
        ship: "s1",
        startDate: "2024-09-15",
        endDate: "2025-07-31",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s9",
        type: "Container Ship",
        subType: "Ultra Large",
        startDate: "2022-06-01",
        endDate: "2024-01-10",
        rank: "Captain",
        days: 589,
      },
      {
        ship: "s7",
        type: "General Cargo",
        subType: "Multipurpose",
        startDate: "2020-03-15",
        endDate: "2022-05-20",
        rank: "Chief Officer",
        days: 796,
      },
    ],
    training: [
      {
        course: "Advanced Navigation Systems",
        date: "2024-02-15",
        expiry: "2026-02-15",
        institution: "Maritime Training Academy",
      },
      {
        course: "ECDIS Refresher",
        date: "2023-11-01",
        expiry: "2025-11-01",
        institution: "Oceanic Training Center",
      },
    ],
    medical: {
      lastExam: "2024-05-10",
      expiry: "2025-05-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s3-c1", "ac1", "ac21"],
  },
  {
    id: "s1-c2",
    name: "Maria Sanchez",
    nationality: "Spanish",
    dateOfBirth: "1980-07-20",
    rank: "Chief Engineer",
    licenseNumber: "ES789012",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Post-Panamax", "Panamax"],
        certified: true,
        experienceMonths: 96,
        lastShip: "s9",
      },
      {
        type: "Tanker",
        subTypes: ["Crude Oil"],
        certified: true,
        experienceMonths: 48,
        lastShip: "s3",
      },
    ],
    certifications: [
      {
        name: "Container Ship Propulsion",
        expiry: "2025-10-20",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Engine Room Management",
        expiry: "2026-01-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s1",
        startDate: "2024-02-01",
        endDate: "2025-05-30",
        rank: "Chief Engineer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s9",
        type: "Container Ship",
        subType: "Ultra Large",
        startDate: "2022-08-10",
        endDate: "2024-02-28",
        rank: "First Engineer",
        days: 567,
      },
      {
        ship: "s3",
        type: "Tanker",
        subType: "Crude Oil",
        startDate: "2018-05-01",
        endDate: "2020-04-30",
        rank: "Second Engineer",
        days: 730,
      },
    ],
    training: [
      {
        course: "High Voltage Systems",
        date: "2024-03-01",
        expiry: "2026-03-01",
        institution: "Global Maritime Institute",
      },
    ],
    medical: {
      lastExam: "2024-06-15",
      expiry: "2025-06-15",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s3-c2", "ac2"],
  },
  // ==================== Atlantic Explorer (s2) - Bulk Carrier ====================
  {
    id: "s2-c1",
    name: "David Lee",
    nationality: "British",
    dateOfBirth: "1978-11-05",
    rank: "Captain",
    licenseNumber: "UK345678",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize", "Panamax"],
        certified: true,
        experienceMonths: 120,
        lastShip: "s10",
      },
      {
        type: "General Cargo",
        subTypes: ["Multipurpose"],
        certified: true,
        experienceMonths: 24,
        lastShip: "s14",
      },
    ],
    certifications: [
      {
        name: "Bulk Carrier Handling",
        expiry: "2026-08-01",
        requiredFor: ["Bulk Carrier"],
      },
      {
        name: "Bridge Team Management",
        expiry: "2025-09-10",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s2",
        startDate: "2024-09-01",
        endDate: "2025-4-20",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s10",
        type: "Bulk Carrier",
        subType: "Supramax",
        startDate: "2023-01-20",
        endDate: "2024-04-05",
        rank: "Captain",
        days: 439,
      },
      {
        ship: "s14",
        type: "General Cargo",
        subType: "Heavy Lift",
        startDate: "2020-09-01",
        endDate: "2022-01-15",
        rank: "Chief Officer",
        days: 502,
      },
    ],
    training: [
      {
        course: "Ship Stability & Trim",
        date: "2024-01-05",
        expiry: "2026-01-05",
        institution: "Marine Academy London",
      },
    ],
    medical: {
      lastExam: "2024-07-20",
      expiry: "2025-07-20",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s10-c1", "ac3"],
  },
  {
    id: "s2-c2",
    name: "Fatima Khan",
    nationality: "Pakistani",
    dateOfBirth: "1985-02-18",
    rank: "Chief Officer",
    licenseNumber: "PK901234",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize", "Supramax"],
        certified: true,
        experienceMonths: 72,
        lastShip: "s10",
      },
    ],
    certifications: [
      {
        name: "Bulk Cargo Operations",
        expiry: "2025-11-10",
        requiredFor: ["Bulk Carrier"],
      },
      {
        name: "GMDSS Operator",
        expiry: "2026-04-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s2",
        startDate: "2025-04-01",
        endDate: "2025-11-15",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s10",
        type: "Bulk Carrier",
        subType: "Supramax",
        startDate: "2023-03-01",
        endDate: "2024-05-15",
        rank: "Chief Officer",
        days: 441,
      },
    ],
    training: [
      {
        course: "ISM Code Implementation",
        date: "2024-05-01",
        expiry: "2026-05-01",
        institution: "Maritime Safety Institute",
      },
    ],
    medical: {
      lastExam: "2024-08-01",
      expiry: "2025-08-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s10-c2", "ac4"],
  },
  // ==================== Indian Ocean Queen (s3) - Tanker (Crude Oil) ====================
  {
    id: "s3-c1",
    name: "Alexey Petrov",
    nationality: "Russian",
    dateOfBirth: "1970-09-25",
    rank: "Captain",
    licenseNumber: "RU567890",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Crude Oil", "Product"],
        certified: true,
        experienceMonths: 180,
        lastShip: "s12",
      },
      {
        type: "Bulk Carrier",
        subTypes: ["Panamax"],
        certified: true,
        experienceMonths: 60,
        lastShip: "s2",
      },
    ],
    certifications: [
      {
        name: "Advanced Oil Tanker Operations",
        expiry: "2026-03-01",
        requiredFor: ["Tanker>Crude Oil"],
      },
      {
        name: "Basic Tanker Safety",
        expiry: "2026-03-01",
        requiredFor: ["All"],
      },
      {
        name: "Ship Security Officer",
        expiry: "2025-10-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s3",
        startDate: "2025-01-20",
        endDate: "2025-10-31",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2022-09-01",
        endDate: "2024-03-15",
        rank: "Captain",
        days: 561,
      },
      {
        ship: "s2",
        type: "Bulk Carrier",
        subType: "Capesize",
        startDate: "2018-01-01",
        endDate: "2020-01-01",
        rank: "Chief Officer",
        days: 731,
      },
    ],
    training: [
      {
        course: "Environmental Protection Regulations",
        date: "2024-04-10",
        expiry: "2026-04-10",
        institution: "International Maritime College",
      },
    ],
    medical: {
      lastExam: "2024-09-01",
      expiry: "2025-09-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s12-c1", "ac5"],
  },
  {
    id: "s3-c2",
    name: "Sophie Dubois",
    nationality: "French",
    dateOfBirth: "1990-01-01",
    rank: "Chief Officer",
    licenseNumber: "FR012345",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Crude Oil", "Product"],
        certified: true,
        experienceMonths: 60,
        lastShip: "s12",
      },
      {
        type: "Container Ship",
        subTypes: ["Panamax"],
        certified: true,
        experienceMonths: 24,
        lastShip: "s1",
      },
    ],
    certifications: [
      {
        name: "Basic Tanker Safety",
        expiry: "2026-02-20",
        requiredFor: ["All"],
      },
      {
        name: "Advanced Fire Fighting",
        expiry: "2025-11-15",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s3",
        startDate: "2025-02-05",
        endDate: "2025-10-25",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2022-10-01",
        endDate: "2024-04-01",
        rank: "Chief Officer",
        days: 548,
      },
      {
        ship: "s1",
        type: "Container Ship",
        subType: "Post-Panamax",
        startDate: "2020-06-01",
        endDate: "2022-05-30",
        rank: "Second Officer",
        days: 729,
      },
    ],
    training: [
      {
        course: "Shipboard Medical First Aid",
        date: "2024-06-01",
        expiry: "2026-06-01",
        institution: "National Seafarers Training",
      },
    ],
    medical: {
      lastExam: "2024-10-01",
      expiry: "2025-10-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s12-c2", "ac6"],
  },
  // ==================== Arctic Pioneer (s4) - Tanker (LNG Carrier) ====================
  {
    id: "s4-c1",
    name: "Kenji Tanaka",
    nationality: "Japanese",
    dateOfBirth: "1982-04-03",
    rank: "Captain",
    licenseNumber: "JP876543",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["LNG Carrier"],
        certified: true,
        experienceMonths: 96,
        lastShip: null,
      },
    ],
    certifications: [
      {
        name: "LNG Carrier Command",
        expiry: "2026-07-01",
        requiredFor: ["Tanker>LNG Carrier"],
      },
      {
        name: "LNG Safety",
        expiry: "2026-07-01",
        requiredFor: ["All"],
      },
      {
        name: "Polar Code Operations",
        expiry: "2025-09-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s4",
        startDate: "2025-03-10",
        endDate: "2025-12-10",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s4", // Assuming this is his first assignment on Arctic Pioneer
        type: "Tanker",
        subType: "LNG Carrier",
        startDate: "2022-01-01",
        endDate: "2024-12-31", // Example: Previous contract on same ship
        rank: "Chief Officer",
        days: 1095,
      },
    ],
    training: [
      {
        course: "Arctic Navigation",
        date: "2024-02-20",
        expiry: "2026-02-20",
        institution: "Polar Maritime Academy",
      },
    ],
    medical: {
      lastExam: "2024-11-05",
      expiry: "2025-11-05",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["ac7"],
  },
  {
    id: "s4-c2",
    name: "Lena Schmidt",
    nationality: "German",
    dateOfBirth: "1988-06-25",
    rank: "Chief Engineer",
    licenseNumber: "DE234567",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["LNG Carrier", "Chemical"],
        certified: true,
        experienceMonths: 72,
        lastShip: "s11",
      },
    ],
    certifications: [
      {
        name: "LNG Safety",
        expiry: "2026-06-15",
        requiredFor: ["All"],
      },
      {
        name: "Gas Fuelled Ship Operations",
        expiry: "2025-10-30",
        requiredFor: ["Tanker>LNG Carrier"],
      },
    ],
    onboard: [
      {
        ship: "s4",
        startDate: "2025-04-01",
        endDate: "2025-11-30",
        rank: "Chief Engineer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s11",
        type: "Tanker",
        subType: "Chemical",
        startDate: "2022-03-01",
        endDate: "2024-01-10",
        rank: "First Engineer",
        days: 680,
      },
    ],
    training: [
      {
        course: "Advanced LNG Bunkering",
        date: "2024-05-01",
        expiry: "2026-05-01",
        institution: "LNG Training Center",
      },
    ],
    medical: {
      lastExam: "2024-12-01",
      expiry: "2025-12-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s11-c2", "ac8"],
  },
  // ==================== Baltic Trader (s7) - General Cargo ====================
  {
    id: "s7-c1",
    name: "Hans Müller",
    nationality: "German",
    dateOfBirth: "1973-09-10",
    rank: "Captain",
    licenseNumber: "DE123456",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Multipurpose", "Heavy Lift"],
        certified: true,
        experienceMonths: 150,
        lastShip: "s14",
      },
      {
        type: "Container Ship",
        subTypes: ["Feeder"],
        certified: true,
        experienceMonths: 30,
        lastShip: "s1",
      },
    ],
    certifications: [
      {
        name: "Heavy Lift Operations",
        expiry: "2026-08-20",
        requiredFor: ["General Cargo"],
      },
      {
        name: "Cargo Securing",
        expiry: "2025-07-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s7",
        startDate: "2025-01-01",
        endDate: "2025-10-31",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s14",
        type: "General Cargo",
        subType: "Heavy Lift",
        startDate: "2022-07-10",
        endDate: "2024-01-05",
        rank: "Captain",
        days: 543,
      },
      {
        ship: "s1",
        type: "Container Ship",
        subType: "Post-Panamax",
        startDate: "2019-01-01",
        endDate: "2021-01-01",
        rank: "Chief Officer",
        days: 731,
      },
    ],
    training: [
      {
        course: "Dangerous Goods Handling (IMDG)",
        date: "2024-03-01",
        expiry: "2026-03-01",
        institution: "Hamburg Maritime College",
      },
    ],
    medical: {
      lastExam: "2024-06-10",
      expiry: "2025-06-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s14-c1", "ac9"],
  },
  {
    id: "s7-c2",
    name: "Olga Ivanova",
    nationality: "Ukrainian",
    dateOfBirth: "1987-05-12",
    rank: "Chief Officer",
    licenseNumber: "UA765432",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Multipurpose", "Heavy Lift"],
        certified: true,
        experienceMonths: 84,
        lastShip: "s14",
      },
    ],
    certifications: [
      {
        name: "Heavy Lift Operations",
        expiry: "2025-09-01",
        requiredFor: ["General Cargo"],
      },
      {
        name: "Shipboard Crane Operations",
        expiry: "2026-02-15",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [
      {
        ship: "s7",
        startDate: "2025-02-10",
        endDate: "2025-10-20",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s14",
        type: "General Cargo",
        subType: "Heavy Lift",
        startDate: "2022-09-01",
        endDate: "2024-03-31",
        rank: "Chief Officer",
        days: 578,
      },
    ],
    training: [
      {
        course: "Stability and Seakeeping",
        date: "2024-04-05",
        expiry: "2026-04-05",
        institution: "Black Sea Maritime University",
      },
    ],
    medical: {
      lastExam: "2024-07-01",
      expiry: "2025-07-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s14-c2", "ac10"],
  },
  // ==================== Red Sea Express (s8) - Ro-Ro ====================
  {
    id: "s8-c1",
    name: "Chen Wei",
    nationality: "Chinese",
    dateOfBirth: "1979-08-20",
    rank: "Captain",
    licenseNumber: "CN987654",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["Vehicle Carrier", "PCTC"],
        certified: true,
        experienceMonths: 108,
        lastShip: "s15",
      },
    ],
    certifications: [
      {
        name: "Roll-on/Roll-off Operations",
        expiry: "2026-09-10",
        requiredFor: ["Ro-Ro"],
      },
      {
        name: "Vehicle Securement",
        expiry: "2025-08-01",
        requiredFor: ["Ro-Ro"],
      },
    ],
    onboard: [
      {
        ship: "s8",
        startDate: "2025-02-15",
        endDate: "2025-11-20",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s15",
        type: "Ro-Ro",
        subType: "PCTC",
        startDate: "2022-05-01",
        endDate: "2024-01-30",
        rank: "Captain",
        days: 640,
      },
    ],
    training: [
      {
        course: "Marine Incident Investigation",
        date: "2024-06-01",
        expiry: "2026-06-01",
        institution: "Shanghai Maritime University",
      },
    ],
    medical: {
      lastExam: "2024-09-15",
      expiry: "2025-09-15",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s15-c1", "ac11"],
  },
  {
    id: "s8-c2",
    name: "Lim Choon-Hee",
    nationality: "South Korean",
    dateOfBirth: "1983-11-30",
    rank: "Chief Officer",
    licenseNumber: "KR654321",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["Vehicle Carrier", "PCTC"],
        certified: true,
        experienceMonths: 72,
        lastShip: "s15",
      },
    ],
    certifications: [
      {
        name: "Vehicle Securement",
        expiry: "2026-01-15",
        requiredFor: ["Ro-Ro"],
      },
      {
        name: "Cargo Loading and Discharging",
        expiry: "2025-10-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s8",
        startDate: "2025-03-01",
        endDate: "2025-11-10",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s15",
        type: "Ro-Ro",
        subType: "PCTC",
        startDate: "2022-07-01",
        endDate: "2024-03-01",
        rank: "Chief Officer",
        days: 609,
      },
    ],
    training: [
      {
        course: "Port State Control Inspection Prep",
        date: "2024-05-10",
        expiry: "2026-05-10",
        institution: "Busan Maritime Training",
      },
    ],
    medical: {
      lastExam: "2024-10-05",
      expiry: "2025-10-05",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s15-c2", "ac12"],
  },
  // ==================== Yangtze Horizon (s9) - Container Ship (Ultra Large) ====================
  {
    id: "s9-c1",
    name: "Miguel Garcia",
    nationality: "Mexican",
    dateOfBirth: "1972-01-10",
    rank: "Captain",
    licenseNumber: "MX123987",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Ultra Large", "Post-Panamax"],
        certified: true,
        experienceMonths: 168,
        lastShip: "s1",
      },
    ],
    certifications: [
      {
        name: "Mega Container Ship Handling",
        expiry: "2026-04-20",
        requiredFor: ["Container Ship>Ultra Large"],
      },
      {
        name: "Advanced Container Operations",
        expiry: "2026-04-20",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Ship Manoeuvring & Handling",
        expiry: "2025-12-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s9",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s1",
        type: "Container Ship",
        subType: "Post-Panamax",
        startDate: "2022-03-01",
        endDate: "2024-01-15",
        rank: "Captain",
        days: 685,
      },
    ],
    training: [
      {
        course: "Port Calls & Logistics",
        date: "2024-02-01",
        expiry: "2026-02-01",
        institution: "American Maritime Officers Union",
      },
    ],
    medical: {
      lastExam: "2024-05-20",
      expiry: "2025-05-20",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s1-c1", "ac13"],
  },
  {
    id: "s9-c2",
    name: "Chloe Dupont",
    nationality: "French",
    dateOfBirth: "1992-07-07",
    rank: "Chief Engineer",
    licenseNumber: "FR908765",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Ultra Large", "Post-Panamax"],
        certified: true,
        experienceMonths: 84,
        lastShip: "s1",
      },
    ],
    certifications: [
      {
        name: "Container Ship Propulsion",
        expiry: "2026-03-10",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Engine Room Resource Management",
        expiry: "2025-11-20",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s9",
        startDate: "2025-02-01",
        endDate: "2025-11-30",
        rank: "Chief Engineer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s1",
        type: "Container Ship",
        subType: "Post-Panamax",
        startDate: "2022-04-01",
        endDate: "2024-02-28",
        rank: "First Engineer",
        days: 699,
      },
    ],
    training: [
      {
        course: "Cyber Security for Maritime Systems",
        date: "2024-06-15",
        expiry: "2026-06-15",
        institution: "European Maritime Cyber Academy",
      },
    ],
    medical: {
      lastExam: "2024-09-01",
      expiry: "2025-09-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s1-c2", "ac14"],
  },
  // ==================== Amazon Venture (s10) - Bulk Carrier (Supramax) ====================
  {
    id: "s10-c1",
    name: "Nikolaos Papadopoulos",
    nationality: "Greek",
    dateOfBirth: "1976-04-20",
    rank: "Captain",
    licenseNumber: "GR456789",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Supramax", "Panamax"],
        certified: true,
        experienceMonths: 144,
        lastShip: "s2",
      },
    ],
    certifications: [
      {
        name: "Bulk Carrier Handling",
        expiry: "2026-07-01",
        requiredFor: ["Bulk Carrier"],
      },
      {
        name: "Grab Operations",
        expiry: "2025-09-01",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [
      {
        ship: "s10",
        startDate: "2025-01-10",
        endDate: "2025-11-30",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s2",
        type: "Bulk Carrier",
        subType: "Capesize",
        startDate: "2022-06-01",
        endDate: "2024-02-15",
        rank: "Captain",
        days: 624,
      },
    ],
    training: [
      {
        course: "Energy Efficiency on Ships",
        date: "2024-03-05",
        expiry: "2026-03-05",
        institution: "Piraeus Maritime Training",
      },
    ],
    medical: {
      lastExam: "2024-08-10",
      expiry: "2025-08-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s2-c1", "ac15"],
  },
  {
    id: "s10-c2",
    name: "Sophia Rodriguez",
    nationality: "Argentinian",
    dateOfBirth: "1989-03-01",
    rank: "Chief Officer",
    licenseNumber: "AR098765",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Supramax", "Handysize"],
        certified: true,
        experienceMonths: 60,
        lastShip: null,
      },
    ],
    certifications: [
      {
        name: "Grab Operations",
        expiry: "2026-02-01",
        requiredFor: ["Bulk Carrier"],
      },
      {
        name: "Grain Loading Regulations",
        expiry: "2025-10-10",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [
      {
        ship: "s10",
        startDate: "2025-02-01",
        endDate: "2025-10-31",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s2",
        type: "Bulk Carrier",
        subType: "Capesize",
        startDate: "2023-01-01",
        endDate: "2024-03-31",
        rank: "Second Officer",
        days: 456,
      },
    ],
    training: [
      {
        course: "Maritime English for Officers",
        date: "2024-04-15",
        expiry: "2026-04-15",
        institution: "South American Maritime Academy",
      },
    ],
    medical: {
      lastExam: "2024-09-05",
      expiry: "2025-09-05",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s2-c2", "ac16"],
  },
  // ==================== Nile Explorer (s11) - Tanker (Chemical) ====================
  {
    id: "s11-c1",
    name: "Ahmed Hassan",
    nationality: "Egyptian",
    dateOfBirth: "1977-06-05",
    rank: "Captain",
    licenseNumber: "EG123456",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Chemical", "Product"],
        certified: true,
        experienceMonths: 132,
        lastShip: "s12",
      },
    ],
    certifications: [
      {
        name: "Chemical Tanker Safety",
        expiry: "2026-05-01",
        requiredFor: ["All"],
      },
      {
        name: "Advanced Chemical Tanker Operations",
        expiry: "2026-05-01",
        requiredFor: ["Tanker>Chemical"],
      },
    ],
    onboard: [
      {
        ship: "s11",
        startDate: "2025-01-25",
        endDate: "2025-11-15",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2022-08-01",
        endDate: "2024-02-28",
        rank: "Captain",
        days: 608,
      },
    ],
    training: [
      {
        course: "Emergency Response & Hazmat",
        date: "2024-04-20",
        expiry: "2026-04-20",
        institution: "Alexandria Maritime Academy",
      },
    ],
    medical: {
      lastExam: "2024-09-10",
      expiry: "2025-09-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s12-c1", "ac17"],
  },
  {
    id: "s11-c2",
    name: "Jessica White",
    nationality: "Canadian",
    dateOfBirth: "1991-09-15",
    rank: "Chief Officer",
    licenseNumber: "CA789012",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Chemical", "Product"],
        certified: true,
        experienceMonths: 48,
        lastShip: "s12",
      },
    ],
    certifications: [
      {
        name: "Chemical Tanker Safety",
        expiry: "2026-03-01",
        requiredFor: ["All"],
      },
      {
        name: "Cargo Pump Systems",
        expiry: "2025-10-01",
        requiredFor: ["Tanker"],
      },
    ],
    onboard: [
      {
        ship: "s11",
        startDate: "2025-03-01",
        endDate: "2025-10-31",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2023-01-01",
        endDate: "2024-04-01",
        rank: "Second Officer",
        days: 457,
      },
    ],
    training: [
      {
        course: "MARPOL Regulations",
        date: "2024-05-15",
        expiry: "2026-05-15",
        institution: "Great Lakes Maritime Institute",
      },
    ],
    medical: {
      lastExam: "2024-10-10",
      expiry: "2025-10-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s12-c2", "ac18"],
  },
  // ==================== Mississippi Dawn (s12) - Tanker (Product) ====================
  {
    id: "s12-c1",
    name: "John Miller",
    nationality: "American",
    dateOfBirth: "1974-02-28",
    rank: "Captain",
    licenseNumber: "US987654",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Product", "Crude Oil"],
        certified: true,
        experienceMonths: 156,
        lastShip: "s3",
      },
    ],
    certifications: [
      {
        name: "Cargo Sampling",
        expiry: "2026-06-01",
        requiredFor: ["Deck Crew"],
      },
      {
        name: "Product Tanker Operations",
        expiry: "2026-06-01",
        requiredFor: ["Tanker>Product"],
      },
    ],
    onboard: [
      {
        ship: "s12",
        startDate: "2025-01-15",
        endDate: "2025-11-30",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s3",
        type: "Tanker",
        subType: "Crude Oil",
        startDate: "2022-07-01",
        endDate: "2024-01-20",
        rank: "Captain",
        days: 569,
      },
    ],
    training: [
      {
        course: "Pipeline Operations",
        date: "2024-03-25",
        expiry: "2026-03-25",
        institution: "Maritime Petroleum Institute",
      },
    ],
    medical: {
      lastExam: "2024-08-20",
      expiry: "2025-08-20",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s3-c1", "ac19"],
  },
  {
    id: "s12-c2",
    name: "Wang Li",
    nationality: "Chinese",
    dateOfBirth: "1990-04-05",
    rank: "Deck Crew",
    licenseNumber: "CN123456",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Product"],
        certified: true,
        experienceMonths: 36,
        lastShip: "s11",
      },
    ],
    certifications: [
      {
        name: "Cargo Sampling",
        expiry: "2026-01-01",
        requiredFor: ["Deck Crew"],
      },
      {
        name: "Confined Space Entry",
        expiry: "2025-10-20",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s12",
        startDate: "2025-02-01",
        endDate: "2025-09-30",
        rank: "Deck Crew",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s11",
        type: "Tanker",
        subType: "Chemical",
        startDate: "2023-03-01",
        endDate: "2024-05-01",
        rank: "Pumpman",
        days: 428,
      },
    ],
    training: [
      {
        course: "Tank Cleaning Procedures",
        date: "2024-04-10",
        expiry: "2026-04-10",
        institution: "Dalian Maritime University",
      },
    ],
    medical: {
      lastExam: "2024-09-01",
      expiry: "2025-09-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s11-c2", "ac20"],
  },
  // ==================== Danube Princess (s13) - Passenger Ship (River Cruise) ====================
  {
    id: "s13-c1",
    name: "Friedrich Meier",
    nationality: "German",
    dateOfBirth: "1968-01-15",
    rank: "Captain",
    licenseNumber: "DE789012",
    vesselQualifications: [
      {
        type: "Passenger Ship",
        subTypes: ["River Cruise"],
        certified: true,
        experienceMonths: 200,
        lastShip: null, // Often stay on same river cruise ships
      },
    ],
    certifications: [
      {
        name: "Inland Waterways",
        expiry: "2026-07-01",
        requiredFor: ["Passenger Ship>River Cruise"],
      },
      {
        name: "Passenger Ship Safety",
        expiry: "2025-08-01",
        requiredFor: ["Passenger Ship"],
      },
    ],
    onboard: [
      {
        ship: "s13",
        startDate: "2025-03-01",
        endDate: "2025-10-31", // Seasonal operation
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s13",
        type: "Passenger Ship",
        subType: "River Cruise",
        startDate: "2023-03-01",
        endDate: "2023-10-31",
        rank: "Captain",
        days: 245,
      },
      {
        ship: "s13",
        type: "Passenger Ship",
        subType: "River Cruise",
        startDate: "2024-03-01",
        endDate: "2024-10-31",
        rank: "Captain",
        days: 245,
      },
    ],
    training: [
      {
        course: "Crowd Management",
        date: "2024-02-10",
        expiry: "2026-02-10",
        institution: "River Cruise Training Center",
      },
    ],
    medical: {
      lastExam: "2024-05-01",
      expiry: "2025-05-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["ac21"],
  },
  // ==================== Volga Trader (s14) - General Cargo (Heavy Lift) ====================
  {
    id: "s14-c1",
    name: "Dmitry Volkov",
    nationality: "Russian",
    dateOfBirth: "1975-10-01",
    rank: "Captain",
    licenseNumber: "RU098765",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Heavy Lift", "Multipurpose"],
        certified: true,
        experienceMonths: 130,
        lastShip: "s7",
      },
    ],
    certifications: [
      {
        name: "Project Cargo",
        expiry: "2026-04-10",
        requiredFor: ["General Cargo"],
      },
      {
        name: "Heavy Lift Operations",
        expiry: "2026-04-10",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [
      {
        ship: "s14",
        startDate: "2025-01-01",
        endDate: "2025-10-31",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s7",
        type: "General Cargo",
        subType: "Multipurpose",
        startDate: "2022-06-01",
        endDate: "2024-01-01",
        rank: "Captain",
        days: 579,
      },
    ],
    training: [
      {
        course: "Offshore Wind Turbine Logistics",
        date: "2024-02-05",
        expiry: "2026-02-05",
        institution: "Baltic Maritime Training Center",
      },
    ],
    medical: {
      lastExam: "2024-07-05",
      expiry: "2025-07-05",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s7-c1", "ac22"],
  },
  {
    id: "s14-c2",
    name: "Elena Popova",
    nationality: "Russian",
    dateOfBirth: "1986-03-20",
    rank: "Chief Officer",
    licenseNumber: "RU210987",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Heavy Lift", "Multipurpose"],
        certified: true,
        experienceMonths: 72,
        lastShip: "s7",
      },
    ],
    certifications: [
      {
        name: "Project Cargo",
        expiry: "2025-09-01",
        requiredFor: ["General Cargo"],
      },
      {
        name: "Lashing & Securing of Project Cargo",
        expiry: "2026-01-20",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [
      {
        ship: "s14",
        startDate: "2025-02-01",
        endDate: "2025-10-20",
        rank: "Chief Officer",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s7",
        type: "General Cargo",
        subType: "Multipurpose",
        startDate: "2022-08-01",
        endDate: "2024-03-10",
        rank: "Chief Officer",
        days: 588,
      },
    ],
    training: [
      {
        course: "Ro-Ro Cargo Loading",
        date: "2024-05-01",
        expiry: "2026-05-01",
        institution: "St. Petersburg Maritime University",
      },
    ],
    medical: {
      lastExam: "2024-08-01",
      expiry: "2025-08-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s7-c2", "ac23"],
  },
  // ==================== Ganges Mariner (s15) - Ro-Ro (PCTC) ====================
  {
    id: "s15-c1",
    name: "Prakash Sharma",
    nationality: "Indian",
    dateOfBirth: "1980-05-05",
    rank: "Captain",
    licenseNumber: "IN123456",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["PCTC", "Vehicle Carrier"],
        certified: true,
        experienceMonths: 100,
        lastShip: "s8",
      },
    ],
    certifications: [
      {
        name: "Vehicle Securement",
        expiry: "2026-07-10",
        requiredFor: ["All"],
      },
      {
        name: "PCTC Operations",
        expiry: "2026-07-10",
        requiredFor: ["Ro-Ro>PCTC"],
      },
    ],
    onboard: [
      {
        ship: "s15",
        startDate: "2025-01-20",
        endDate: "2025-11-20",
        rank: "Captain",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s8",
        type: "Ro-Ro",
        subType: "Vehicle Carrier",
        startDate: "2022-04-01",
        endDate: "2024-01-31",
        rank: "Captain",
        days: 671,
      },
    ],
    training: [
      {
        course: "Dangerous Goods in Ro-Ro Cargo",
        date: "2024-03-15",
        expiry: "2026-03-15",
        institution: "Indian Maritime University",
      },
    ],
    medical: {
      lastExam: "2024-09-01",
      expiry: "2025-09-01",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s8-c1", "ac24"],
  },
  {
    id: "s15-c2",
    name: "Deepa Singh",
    nationality: "Indian",
    dateOfBirth: "1992-01-25",
    rank: "Deck Crew", // Assuming crewRequirements for "All" applies to Deck Crew
    licenseNumber: "IN987654",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["PCTC"],
        certified: true,
        experienceMonths: 36,
        lastShip: "s8",
      },
    ],
    certifications: [
      {
        name: "Vehicle Securement",
        expiry: "2026-01-01",
        requiredFor: ["All"],
      },
      {
        name: "Mooring Operations",
        expiry: "2025-10-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [
      {
        ship: "s15",
        startDate: "2025-02-01",
        endDate: "2025-10-31",
        rank: "Deck Crew",
        assignmentType: "Primary",
      },
    ],
    pastVoyages: [
      {
        ship: "s8",
        type: "Ro-Ro",
        subType: "Vehicle Carrier",
        startDate: "2023-01-01",
        endDate: "2024-04-01",
        rank: "Able Seaman",
        days: 457,
      },
    ],
    training: [
      {
        course: "Ramp Operations Safety",
        date: "2024-05-01",
        expiry: "2026-05-01",
        institution: "Mumbai Maritime Training",
      },
    ],
    medical: {
      lastExam: "2024-09-10",
      expiry: "2025-09-10",
      restrictions: "None",
    },
    status: "Onboard",
    replacementOptions: ["s8-c2", "ac25"],
  },
  // ==================== Additional Crew Members (Available for Replacement) ====================
  {
    id: "ac1", // Available Captain for Container Ships
    name: "Arthur Clarke",
    nationality: "Australian",
    dateOfBirth: "1970-12-01",
    rank: "Captain",
    licenseNumber: "AU112233",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Post-Panamax", "Panamax"],
        certified: true,
        experienceMonths: 180,
        lastShip: "s1",
      },
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize"],
        certified: false, // Not certified for Bulk Carrier as Captain
        experienceMonths: 24,
        lastShip: null,
      },
    ],
    certifications: [
      {
        name: "Advanced Container Operations",
        expiry: "2025-10-01",
        requiredFor: ["Container Ship"],
      },
      { name: "Crisis Management", expiry: "2025-09-15", requiredFor: ["All"] },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s1",
        type: "Container Ship",
        subType: "Post-Panamax",
        startDate: "2022-01-01",
        endDate: "2024-12-31",
        rank: "Captain",
        days: 1095,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-06-01",
      expiry: "2025-06-01",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac2", // Available Chief Engineer for Container Ships
    name: "Benjamin Davies",
    nationality: "British",
    dateOfBirth: "1980-02-05",
    rank: "Chief Engineer",
    licenseNumber: "UK998877",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Post-Panamax", "Panamax"],
        certified: true,
        experienceMonths: 100,
        lastShip: "s9",
      },
    ],
    certifications: [
      {
        name: "Container Ship Propulsion",
        expiry: "2025-11-10",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Engine Room Management",
        expiry: "2025-12-05",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s9",
        type: "Container Ship",
        subType: "Ultra Large",
        startDate: "2022-09-01",
        endDate: "2024-03-31",
        rank: "First Engineer",
        days: 578,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-07-15",
      expiry: "2025-07-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac3", // Available Captain for Bulk Carriers
    name: "Charles Green",
    nationality: "Irish",
    dateOfBirth: "1977-03-17",
    rank: "Captain",
    licenseNumber: "IE567890",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize", "Supramax"],
        certified: true,
        experienceMonths: 110,
        lastShip: "s10",
      },
    ],
    certifications: [
      {
        name: "Bulk Carrier Handling",
        expiry: "2026-06-01",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s10",
        type: "Bulk Carrier",
        subType: "Supramax",
        startDate: "2023-02-01",
        endDate: "2024-04-30",
        rank: "Captain",
        days: 455,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-08-01",
      expiry: "2025-08-01",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac4", // Available Chief Officer for Bulk Carriers
    name: "Diana King",
    nationality: "Canadian",
    dateOfBirth: "1986-09-22",
    rank: "Chief Officer",
    licenseNumber: "CA109876",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize", "Supramax"],
        certified: true,
        experienceMonths: 65,
        lastShip: "s2",
      },
    ],
    certifications: [
      {
        name: "Bulk Cargo Operations",
        expiry: "2025-12-01",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s2",
        type: "Bulk Carrier",
        subType: "Capesize",
        startDate: "2023-03-01",
        endDate: "2024-05-31",
        rank: "Second Officer",
        days: 458,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-10",
      expiry: "2025-09-10",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac5", // Available Captain for Tankers (Crude/Product)
    name: "Edward Lee",
    nationality: "Filipino",
    dateOfBirth: "1973-04-01",
    rank: "Captain",
    licenseNumber: "PH123789",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Crude Oil", "Product"],
        certified: true,
        experienceMonths: 160,
        lastShip: "s3",
      },
    ],
    certifications: [
      {
        name: "Advanced Oil Tanker Operations",
        expiry: "2026-02-10",
        requiredFor: ["Tanker>Crude Oil"],
      },
      {
        name: "Basic Tanker Safety",
        expiry: "2026-02-10",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s3",
        type: "Tanker",
        subType: "Crude Oil",
        startDate: "2022-07-01",
        endDate: "2024-01-31",
        rank: "Captain",
        days: 579,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-08-05",
      expiry: "2025-08-05",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac6", // Available Chief Officer for Tankers (Crude/Product)
    name: "Fiona Garcia",
    nationality: "Colombian",
    dateOfBirth: "1989-10-10",
    rank: "Chief Officer",
    licenseNumber: "CO987123",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Crude Oil", "Product"],
        certified: true,
        experienceMonths: 55,
        lastShip: "s11",
      },
    ],
    certifications: [
      {
        name: "Basic Tanker Safety",
        expiry: "2026-01-15",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s11",
        type: "Tanker",
        subType: "Chemical",
        startDate: "2023-02-01",
        endDate: "2024-04-30",
        rank: "Second Officer",
        days: 455,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-15",
      expiry: "2025-09-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac7", // Available Captain for LNG Carrier
    name: "George Chen",
    nationality: "Singaporean",
    dateOfBirth: "1975-07-07",
    rank: "Captain",
    licenseNumber: "SG123456",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["LNG Carrier"],
        certified: true,
        experienceMonths: 100,
        lastShip: "s4",
      },
    ],
    certifications: [
      {
        name: "LNG Carrier Command",
        expiry: "2026-05-20",
        requiredFor: ["Tanker>LNG Carrier"],
      },
      {
        name: "LNG Safety",
        expiry: "2026-05-20",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s4",
        type: "Tanker",
        subType: "LNG Carrier",
        startDate: "2022-01-01",
        endDate: "2024-12-31",
        rank: "Chief Officer",
        days: 1095,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-10-01",
      expiry: "2025-10-01",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac8", // Available Chief Engineer for LNG Carrier
    name: "Hannah Kim",
    nationality: "South Korean",
    dateOfBirth: "1985-03-03",
    rank: "Chief Engineer",
    licenseNumber: "KR901234",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["LNG Carrier"],
        certified: true,
        experienceMonths: 80,
        lastShip: "s4",
      },
    ],
    certifications: [
      {
        name: "LNG Safety",
        expiry: "2026-04-10",
        requiredFor: ["All"],
      },
      {
        name: "Gas Fuelled Ship Operations",
        expiry: "2025-11-01",
        requiredFor: ["Tanker>LNG Carrier"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s4",
        type: "Tanker",
        subType: "LNG Carrier",
        startDate: "2022-03-01",
        endDate: "2024-03-31",
        rank: "First Engineer",
        days: 760,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-11-15",
      expiry: "2025-11-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac9", // Available Captain for General Cargo
    name: "Ivan Popov",
    nationality: "Russian",
    dateOfBirth: "1971-06-12",
    rank: "Captain",
    licenseNumber: "RU345678",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Multipurpose", "Heavy Lift"],
        certified: true,
        experienceMonths: 140,
        lastShip: "s14",
      },
    ],
    certifications: [
      {
        name: "Heavy Lift Operations",
        expiry: "2026-07-01",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s14",
        type: "General Cargo",
        subType: "Heavy Lift",
        startDate: "2022-05-01",
        endDate: "2024-02-28",
        rank: "Captain",
        days: 669,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-06-20",
      expiry: "2025-06-20",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac10", // Available Chief Officer for General Cargo
    name: "Julia Rossi",
    nationality: "Italian",
    dateOfBirth: "1988-08-08",
    rank: "Chief Officer",
    licenseNumber: "IT678901",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Multipurpose", "Heavy Lift"],
        certified: true,
        experienceMonths: 68,
        lastShip: "s7",
      },
    ],
    certifications: [
      {
        name: "Heavy Lift Operations",
        expiry: "2025-10-10",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s7",
        type: "General Cargo",
        subType: "Multipurpose",
        startDate: "2022-09-01",
        endDate: "2024-04-30",
        rank: "Second Officer",
        days: 608,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-05",
      expiry: "2025-09-05",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac11", // Available Captain for Ro-Ro
    name: "Kevin Wong",
    nationality: "Malaysian",
    dateOfBirth: "1978-01-25",
    rank: "Captain",
    licenseNumber: "MY102938",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["Vehicle Carrier", "PCTC"],
        certified: true,
        experienceMonths: 95,
        lastShip: "s8",
      },
    ],
    certifications: [
      {
        name: "Roll-on/Roll-off Operations",
        expiry: "2026-08-01",
        requiredFor: ["Ro-Ro"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s8",
        type: "Ro-Ro",
        subType: "Vehicle Carrier",
        startDate: "2022-03-01",
        endDate: "2024-02-29",
        rank: "Chief Officer",
        days: 731,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-07-20",
      expiry: "2025-07-20",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac12", // Available Chief Officer for Ro-Ro
    name: "Linda Chen",
    nationality: "Vietnamese",
    dateOfBirth: "1990-09-01",
    rank: "Chief Officer",
    licenseNumber: "VN765432",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["Vehicle Carrier", "PCTC"],
        certified: true,
        experienceMonths: 50,
        lastShip: "s15",
      },
    ],
    certifications: [
      {
        name: "Vehicle Securement",
        expiry: "2025-11-01",
        requiredFor: ["Ro-Ro"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s15",
        type: "Ro-Ro",
        subType: "PCTC",
        startDate: "2023-01-01",
        endDate: "2024-04-30",
        rank: "Second Officer",
        days: 486,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-10-10",
      expiry: "2025-10-10",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac13", // Available Captain for Ultra Large Container Ship
    name: "Mark Johnson",
    nationality: "American",
    dateOfBirth: "1971-03-03",
    rank: "Captain",
    licenseNumber: "US554433",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Ultra Large", "Post-Panamax"],
        certified: true,
        experienceMonths: 175,
        lastShip: "s9",
      },
    ],
    certifications: [
      {
        name: "Mega Container Ship Handling",
        expiry: "2026-03-01",
        requiredFor: ["Container Ship>Ultra Large"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s9",
        type: "Container Ship",
        subType: "Ultra Large",
        startDate: "2022-01-01",
        endDate: "2024-12-31",
        rank: "Captain",
        days: 1095,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-05-10",
      expiry: "2025-05-10",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac14", // Available Chief Engineer for Ultra Large Container Ship
    name: "Nancy Lee",
    nationality: "South Korean",
    dateOfBirth: "1983-07-14",
    rank: "Chief Engineer",
    licenseNumber: "KR123456",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Ultra Large", "Post-Panamax"],
        certified: true,
        experienceMonths: 90,
        lastShip: "s9",
      },
    ],
    certifications: [
      {
        name: "Container Ship Propulsion",
        expiry: "2026-02-15",
        requiredFor: ["Container Ship"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s9",
        type: "Container Ship",
        subType: "Ultra Large",
        startDate: "2022-05-01",
        endDate: "2024-04-30",
        rank: "First Engineer",
        days: 731,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-08-20",
      expiry: "2025-08-20",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac15", // Available Captain for Supramax Bulk Carrier
    name: "Oscar Jensen",
    nationality: "Danish",
    dateOfBirth: "1976-09-09",
    rank: "Captain",
    licenseNumber: "DK987654",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Supramax", "Panamax"],
        certified: true,
        experienceMonths: 135,
        lastShip: "s10",
      },
    ],
    certifications: [
      {
        name: "Bulk Carrier Handling",
        expiry: "2026-05-01",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s10",
        type: "Bulk Carrier",
        subType: "Supramax",
        startDate: "2022-06-01",
        endDate: "2024-03-31",
        rank: "Chief Officer",
        days: 670,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-07-01",
      expiry: "2025-07-01",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac16", // Available Chief Officer for Supramax Bulk Carrier
    name: "Patricia Brown",
    nationality: "American",
    dateOfBirth: "1987-12-12",
    rank: "Chief Officer",
    licenseNumber: "US765432",
    vesselQualifications: [
      {
        type: "Bulk Carrier",
        subTypes: ["Supramax", "Handysize"],
        certified: true,
        experienceMonths: 58,
        lastShip: "s2",
      },
    ],
    certifications: [
      {
        name: "Grab Operations",
        expiry: "2025-11-20",
        requiredFor: ["Bulk Carrier"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s2",
        type: "Bulk Carrier",
        subType: "Capesize",
        startDate: "2023-01-01",
        endDate: "2024-04-30",
        rank: "Second Officer",
        days: 486,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-25",
      expiry: "2025-09-25",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac17", // Available Captain for Chemical Tanker
    name: "Quentin Jones",
    nationality: "British",
    dateOfBirth: "1974-04-04",
    rank: "Captain",
    licenseNumber: "UK123456",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Chemical", "Product"],
        certified: true,
        experienceMonths: 145,
        lastShip: "s11",
      },
    ],
    certifications: [
      {
        name: "Chemical Tanker Safety",
        expiry: "2026-04-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s11",
        type: "Tanker",
        subType: "Chemical",
        startDate: "2022-05-01",
        endDate: "2024-03-31",
        rank: "Chief Officer",
        days: 699,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-08-15",
      expiry: "2025-08-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac18", // Available Chief Officer for Chemical Tanker
    name: "Rachel Davis",
    nationality: "Australian",
    dateOfBirth: "1989-11-11",
    rank: "Chief Officer",
    licenseNumber: "AU987654",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Chemical", "Product"],
        certified: true,
        experienceMonths: 40,
        lastShip: "s12",
      },
    ],
    certifications: [
      {
        name: "Chemical Tanker Safety",
        expiry: "2026-02-20",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2023-03-01",
        endDate: "2024-05-31",
        rank: "Third Officer",
        days: 458,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-10-05",
      expiry: "2025-10-05",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac19", // Available Captain for Product Tanker
    name: "Samuel Taylor",
    nationality: "Norwegian",
    dateOfBirth: "1972-05-15",
    rank: "Captain",
    licenseNumber: "NO123456",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Product", "Crude Oil"],
        certified: true,
        experienceMonths: 150,
        lastShip: "s12",
      },
    ],
    certifications: [
      {
        name: "Cargo Sampling",
        expiry: "2026-05-01",
        requiredFor: ["Deck Crew"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s12",
        type: "Tanker",
        subType: "Product",
        startDate: "2022-04-01",
        endDate: "2024-03-31",
        rank: "Captain",
        days: 731,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-07-10",
      expiry: "2025-07-10",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac20", // Available Deck Crew for Product Tanker
    name: "Tina Rodriguez",
    nationality: "Peruvian",
    dateOfBirth: "1991-03-01",
    rank: "Deck Crew",
    licenseNumber: "PE098765",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Product"],
        certified: true,
        experienceMonths: 30,
        lastShip: "s11",
      },
    ],
    certifications: [
      {
        name: "Cargo Sampling",
        expiry: "2025-12-10",
        requiredFor: ["Deck Crew"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s11",
        type: "Tanker",
        subType: "Chemical",
        startDate: "2023-01-01",
        endDate: "2024-04-30",
        rank: "Able Seaman",
        days: 486,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-01",
      expiry: "2025-09-01",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac21", // Available Captain for Passenger Ship (River Cruise)
    name: "Ulrich Schneider",
    nationality: "Austrian",
    dateOfBirth: "1969-02-20",
    rank: "Captain",
    licenseNumber: "AT123456",
    vesselQualifications: [
      {
        type: "Passenger Ship",
        subTypes: ["River Cruise"],
        certified: true,
        experienceMonths: 190,
        lastShip: "s13",
      },
    ],
    certifications: [
      {
        name: "Inland Waterways",
        expiry: "2026-06-01",
        requiredFor: ["Passenger Ship>River Cruise"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s13",
        type: "Passenger Ship",
        subType: "River Cruise",
        startDate: "2023-03-01",
        endDate: "2023-10-31",
        rank: "Captain",
        days: 245,
      },
      {
        ship: "s13",
        type: "Passenger Ship",
        subType: "River Cruise",
        startDate: "2024-03-01",
        endDate: "2024-10-31",
        rank: "Chief Officer", // Demonstrates progression
        days: 245,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-05-20",
      expiry: "2025-05-20",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac22", // Available Captain for Heavy Lift General Cargo
    name: "Victor Morozov",
    nationality: "Ukrainian",
    dateOfBirth: "1970-07-07",
    rank: "Captain",
    licenseNumber: "UA987654",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Heavy Lift", "Multipurpose"],
        certified: true,
        experienceMonths: 140,
        lastShip: "s14",
      },
    ],
    certifications: [
      {
        name: "Project Cargo",
        expiry: "2026-03-10",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s14",
        type: "General Cargo",
        subType: "Heavy Lift",
        startDate: "2022-04-01",
        endDate: "2024-03-31",
        rank: "Chief Officer",
        days: 731,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-06-15",
      expiry: "2025-06-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac23", // Available Chief Officer for Heavy Lift General Cargo
    name: "Wilma Lundgren",
    nationality: "Swedish",
    dateOfBirth: "1985-02-01",
    rank: "Chief Officer",
    licenseNumber: "SE123456",
    vesselQualifications: [
      {
        type: "General Cargo",
        subTypes: ["Heavy Lift", "Multipurpose"],
        certified: true,
        experienceMonths: 65,
        lastShip: "s7",
      },
    ],
    certifications: [
      {
        name: "Project Cargo",
        expiry: "2025-10-01",
        requiredFor: ["General Cargo"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s7",
        type: "General Cargo",
        subType: "Multipurpose",
        startDate: "2022-07-01",
        endDate: "2024-04-30",
        rank: "Second Officer",
        days: 670,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-09-10",
      expiry: "2025-09-10",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac24", // Available Captain for PCTC Ro-Ro
    name: "Xavier Lim",
    nationality: "Filipino",
    dateOfBirth: "1979-04-10",
    rank: "Captain",
    licenseNumber: "PH654321",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["PCTC", "Vehicle Carrier"],
        certified: true,
        experienceMonths: 105,
        lastShip: "s15",
      },
    ],
    certifications: [
      {
        name: "PCTC Operations",
        expiry: "2026-06-10",
        requiredFor: ["Ro-Ro>PCTC"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s15",
        type: "Ro-Ro",
        subType: "PCTC",
        startDate: "2022-03-01",
        endDate: "2024-02-29",
        rank: "Chief Officer",
        days: 731,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-07-25",
      expiry: "2025-07-25",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },
  {
    id: "ac25", // Available Deck Crew for PCTC Ro-Ro
    name: "Yara Benali",
    nationality: "Moroccan",
    dateOfBirth: "1993-06-05",
    rank: "Deck Crew",
    licenseNumber: "MA123456",
    vesselQualifications: [
      {
        type: "Ro-Ro",
        subTypes: ["PCTC"],
        certified: true,
        experienceMonths: 30,
        lastShip: "s8",
      },
    ],
    certifications: [
      {
        name: "Vehicle Securement",
        expiry: "2025-11-01",
        requiredFor: ["All"],
      },
    ],
    onboard: [],
    pastVoyages: [
      {
        ship: "s8",
        type: "Ro-Ro",
        subType: "Vehicle Carrier",
        startDate: "2023-01-01",
        endDate: "2024-04-30",
        rank: "Able Seaman",
        days: 486,
      },
    ],
    training: [],
    medical: {
      lastExam: "2024-10-15",
      expiry: "2025-10-15",
      restrictions: "None",
    },
    status: "Available",
    replacementOptions: [],
  },

  // ==================== Available Crew Pool ====================
  {
    id: "ac1",
    name: "Alexander Petrov",
    nationality: "Russian",
    dateOfBirth: "1982-05-14",
    rank: "Captain",
    licenseNumber: "RU123789",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Post-Panamax", "Ultra Large"],
        certified: true,
        experienceMonths: 96,
        lastShip: "s9",
      },
      {
        type: "Bulk Carrier",
        subTypes: ["Capesize"],
        certified: true,
        experienceMonths: 60,
        lastShip: "s2",
      },
    ],
    certifications: [
      {
        name: "Advanced Container Operations",
        expiry: "2026-08-20",
        requiredFor: ["Container Ship"],
      },
      {
        name: "Bulk Carrier Handling",
        expiry: "2027-03-15",
        requiredFor: ["Bulk Carrier"],
      },
      {
        name: "Bridge Resource Management",
        expiry: "2025-12-31",
        requiredFor: ["All"],
      },
    ],
    lastAssignment: {
      ship: "s3",
      type: "Tanker",
      subType: "Crude Oil",
      startDate: "2023-06-01",
      endDate: "2024-12-15",
      rank: "Captain",
      days: 563,
    },
    training: [
      {
        course: "Tanker Familiarization",
        date: "2024-01-10",
        expiry: "2026-01-10",
        institution: "PetroMaritime Training",
      },
    ],
    medical: {
      lastExam: "2024-09-15",
      expiry: "2025-09-15",
      restrictions: "None",
    },
    status: "Available",
    availableFrom: "2025-01-01",
    preferredVesselTypes: ["Container Ship", "Bulk Carrier"],
    replacementFor: ["s1-c1", "s2-c1"],
    onboard: [],
  },

  {
    id: "ac2",
    name: "Sophie Dubois",
    nationality: "French",
    dateOfBirth: "1988-09-22",
    rank: "Chief Officer",
    licenseNumber: "FR456123",
    vesselQualifications: [
      {
        type: "Passenger Ship",
        subTypes: ["Cruise Ship", "Ferry"],
        certified: true,
        experienceMonths: 48,
        lastShip: "s5",
      },
      {
        type: "Container Ship",
        subTypes: ["Panamax"],
        certified: true,
        experienceMonths: 24,
        lastShip: "s1",
      },
    ],
    certifications: [
      {
        name: "Passenger Ship Safety",
        expiry: "2026-05-30",
        requiredFor: ["Passenger Ship"],
      },
      {
        name: "Crowd Management",
        expiry: "2025-12-31",
        requiredFor: ["Passenger Ship"],
      },
      { name: "ECDIS", expiry: "2026-06-15", requiredFor: ["All"] },
    ],
    lastAssignment: {
      ship: "s5",
      type: "Passenger Ship",
      subType: "Ferry",
      startDate: "2023-03-01",
      endDate: "2025-01-10",
      rank: "Chief Officer",
      days: 681,
    },
    training: [
      {
        course: "High-Speed Craft",
        date: "2024-02-20",
        expiry: "2026-02-20",
        institution: "Fast Ferry Institute",
      },
    ],
    medical: {
      lastExam: "2024-08-10",
      expiry: "2025-08-10",
      restrictions: "None",
    },
    status: "Available",
    availableFrom: "2025-01-11",
    preferredVesselTypes: ["Passenger Ship", "Container Ship"],
    replacementFor: ["s1-c2", "s5-c2"],
    onboard: [],
  },

  {
    id: "ac21",
    name: "Nikolai Ivanov",
    nationality: "Russian",
    dateOfBirth: "1980-07-11",
    rank: "Captain",
    licenseNumber: "RU456123",
    vesselQualifications: [
      {
        type: "Tanker",
        subTypes: ["Crude Oil", "Chemical", "LNG"],
        certified: true,
        experienceMonths: 144,
        lastShip: "s4",
      },
    ],
    certifications: [
      {
        name: "Advanced Oil Tanker Operations",
        expiry: "2027-06-30",
        requiredFor: ["Tanker>Crude Oil"],
      },
      {
        name: "Chemical Tanker Safety",
        expiry: "2026-12-15",
        requiredFor: ["Tanker>Chemical"],
      },
      {
        name: "LNG Carrier Command",
        expiry: "2025-11-20",
        requiredFor: ["Tanker>LNG"],
      },
    ],
    lastAssignment: {
      ship: "s4",
      type: "Tanker",
      subType: "LNG",
      startDate: "2022-01-15",
      endDate: "2024-11-30",
      rank: "Captain",
      days: 1050,
    },
    training: [
      {
        course: "Cryogenic Operations",
        date: "2023-09-15",
        expiry: "2025-09-15",
        institution: "Gas Maritime Academy",
      },
    ],
    medical: {
      lastExam: "2024-10-05",
      expiry: "2025-10-05",
      restrictions: "None",
    },
    status: "Available",
    availableFrom: "2024-12-01",
    preferredVesselTypes: ["Tanker"],
    replacementFor: ["s3-c1", "s4-c1", "s11-c1"],
    onboard: [],
  },

  {
    id: "ac22",
    name: "Yuki Nakamura",
    nationality: "Japanese",
    dateOfBirth: "1986-11-25",
    rank: "Chief Officer",
    licenseNumber: "JP789456",
    vesselQualifications: [
      {
        type: "Container Ship",
        subTypes: ["Ultra Large", "Post-Panamax"],
        certified: true,
        experienceMonths: 72,
        lastShip: "s9",
      },
    ],
    certifications: [
      {
        name: "Mega Container Ship Handling",
        expiry: "2026-09-15",
        requiredFor: ["Container Ship>Ultra Large"],
      },
      {
        name: "Container Securement",
        expiry: "2025-12-31",
        requiredFor: ["Container Ship"],
      },
    ],
    lastAssignment: {
      ship: "s9",
      type: "Container Ship",
      subType: "Ultra Large",
      startDate: "2023-02-01",
      endDate: "2024-12-15",
      rank: "Chief Officer",
      days: 683,
    },
    training: [
      {
        course: "Advanced Cargo Planning",
        date: "2024-03-10",
        expiry: "2026-03-10",
        institution: "Container Operations Institute",
      },
    ],
    medical: {
      lastExam: "2024-07-20",
      expiry: "2025-07-20",
      restrictions: "None",
    },
    status: "Available",
    availableFrom: "2024-12-16",
    preferredVesselTypes: ["Container Ship"],
    replacementFor: ["s1-c2", "s9-c2"],
    onboard: [],
  },
];
