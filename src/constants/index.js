import chamberOpen from "../assets/project/algae-open.png";
import chamberInterior from "../assets/project/algae-interior.png";
import chamberClosed from "../assets/project/algae-closed.png";
import spoon from "../assets/project/cad/spoon.webp";
import spoonProfile from "../assets/project/cad/spoon-profile.webp";
import {
  aqiIndoor,
  aqiOutdoor,
  ashraeCrcRunnerup,
  ballBearing,
  cellKeepingBox,
  code,
  concepts,
  cotterJoint,
  designs,
  exhaustManifold,
  helicalGears,
  ideas,
  knuckleJoint,
  lgCombined,
  pcbEnclosure,
  psuCasing,
  samsung25RCombined,
  samsung30QCombined,
  sheetMetalBracket,
  solarCooker,
  sonyMurataCombined,
  spurGears,
  windTunnelAssembly,
  windTunnelSectional,
} from "../assets";

export const CAD_FILES_URL =
  "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgB9U0sSQN-lR5sbZZ3ZKAKMAeYUf38DJK-TBSROBuX5O_Q?e=n0OOut";

export const profile = {
  name: "Satvik Gupta",
  title: "Final-Year Mechanical Engineering Student",
  location: "Pune, Maharashtra, India",
  email: "satvikgupta679@gmail.com",
  phone: "+91 9226444174",
  phoneHref: "tel:+919226444174",
  linkedin: "https://linkedin.com/in/satvik-gupta-515aa3299",
  github: "https://github.com/Beta555-code",
  githubConfigured: true,
  tagline:
    "Designing practical engineering solutions through CAD, simulation, prototyping, and innovation.",
  objective:
    "Final-year Mechanical Engineering student who picks up new tools and domains quickly, stays current on global engineering and market trends, and is comfortable leading teams toward shared goals. Seeking an internship to apply design and analysis skills to real-world engineering problems.",
  resumePath: "/cv/Satvik-Gupta-Resume.pdf",
};

export const education = [
  {
    institution: "Symbiosis Institute of Technology, Pune",
    degree: "Bachelor of Engineering in Mechanical Engineering",
    period: "2023 – Present",
    score: "CGPA: 8.76 / 10.00",
    level: "4th Year Undergraduate",
    coursework: [
      "HVAC Systems",
      "Li-ion Cells",
      "Engineering Design",
      "3D Printing",
    ],
  },
  {
    institution: "Valmiki Shiksha Sadan",
    degree: "Higher Secondary School (+2)",
    period: "2021 – 2023",
    score: "GPA: 3.51 / 4.0",
    level: "Science Stream",
    coursework: [],
  },
];

export const experiences = [
  {
    role: "Engineering Intern",
    company: "FountLab Solutions Pvt. Ltd.",
    period: "December 2025 – January 2026",
    location: "Pune, Maharashtra, India",
    highlights: [
      "Assisted in pre-sales technical discussions with prospective clients, translating functional requirements into clear engineering possibilities.",
      "Prepared and refined CAD designs for 3D printing to produce physical prototypes with clean printability and assembly fit.",
    ],
    tags: ["3D Printing", "CAD Refinement", "Prototyping", "Client Communication"],
  },
];

export const leadership = [
  {
    role: "President",
    organization: "ASHRAE Student Club, Symbiosis Institute of Technology",
    period: "January 2026 – October 2026",
    description:
      "Leading student chapter activities, technical workshops, and HVAC/IEQ engineering initiatives at SIT Pune.",
  },
  {
    role: "Secretary",
    organization: "Interact Club, Small Heaven Model School",
    period: "August 2019 – July 2020",
    description:
      "Coordinated club operations, student teamwork, and community-oriented initiatives.",
  },
];

export const achievements = [
  {
    title: "Runner-Up, 3rd ASHRAE Region XV Paper Presentation",
    context: "3rd CRC of ASHRAE Region XV",
    image: ashraeCrcRunnerup,
    description:
      "Recognized as Runner-Up for technical paper presentation at the 3rd Chapter Regional Conference (CRC) of ASHRAE Region XV.",
  },
];

export const certifications = [
  {
    id: "ansys-simulation-challenge",
    title: "ANSYS Simulation Challenge",
    issuer: "ANSYS",
    category: "Simulation & FEA",
    description:
      "Technical certificate awarded for completing an engineering simulation project.",
    skills: ["ANSYS", "Engineering Simulation"],
  },
  {
    id: "fountlab-internship",
    title: "Internship Completion Certificate",
    issuer: "FountLab Solutions Pvt. Ltd.",
    category: "Industry Experience",
    date: "Dec 2025 – Jan 2026",
    description:
      "Awarded upon completing the Engineering Internship covering pre-sales technical discussions and 3D-printed prototype refinement.",
    skills: ["3D Printing", "Prototyping", "Pre-Sales Engineering"],
  },
  {
    id: "compex-scholarship",
    title: "COMPEX Scholarship",
    issuer: "Indian Embassy",
    category: "Academic Merit",
    description:
      "Scholarship awarded by the Indian Embassy in recognition of academic merit for undergraduate studies.",
    skills: ["Academic Excellence", "Mechanical Engineering"],
  },
  {
    id: "mathematics-olympiad",
    title: "Mathematics Olympiad",
    issuer: "Mathematics Olympiad",
    category: "Analytical Competition",
    description:
      "Participation certificate for competing in a high-level mathematics competition.",
    skills: ["Applied Mathematics", "Problem Solving"],
  },
  {
    id: "national-level-quiz",
    title: "National Level Quiz",
    issuer: "National Level Quiz",
    category: "STEM Competition",
    description:
      "Participation certificate in a nationwide scientific knowledge contest.",
    skills: ["Scientific Aptitude", "Technical Awareness"],
  },
];

export const projectCategories = [
  "All",
  "Flagship Engineering",
  "CAD & Assemblies",
  "Sheet Metal & DfAM",
];

export const projects = [
  {
    id: "bio-algae-chamber",
    name: "Bio-algae chamber for CO₂ reduction",
    category: "Flagship Engineering",
    featured: true,
    status: "Prototype in progress",
    image: chamberOpen,
    photoStrip: true,
    gallery: [chamberOpen, chamberInterior, chamberClosed],
    galleryAlt: [
      "Open wooden enclosure with two front fans and a lit chamber inside",
      "Top view of the chamber, tubing, wiring and rear fans",
      "Closed prototype with two fans mounted in the front panel",
    ],
    shortOverview:
      "I’m building an algae chamber to test whether it can reduce CO₂ concentration in air. Inlet and exhaust fans move air through the enclosure, and a CO₂ sensor tracks changes in concentration.",
    objective:
      "Find out whether the algae make a measurable difference to CO₂ levels beyond the effect of ventilation alone.",
    contribution:
      "I’m assembling the enclosure and integrating the CO₂ sensor with the inlet and exhaust fans.",
    process:
      "The wooden housing surrounds a transparent, illuminated chamber. The removable lid gives me access to the tubing, wiring and fans while I work on the prototype.",
    concepts: ["Forced ventilation", "Air quality monitoring", "Mechanical prototyping"],
    tags: ["CO₂ sensor", "Inlet fans", "Exhaust fans", "LED lighting"],
  },
  {
    id: "spoon",
    name: "Spoon",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: spoon,
    gallery: [spoon, spoonProfile],
    shortOverview:
      "I used surface tools in SolidWorks to shape the spoon’s curved bowl and blend it into the handle.",
    objective:
      "Create a shallow bowl with a smooth transition through the narrow neck to the flatter handle.",
    contribution:
      "I modelled the bowl, neck and handle in SolidWorks.",
    process:
      "I used surface modelling to control the curvature of the bowl and the changing profile along the handle.",
    concepts: ["Surface Modelling", "Curvature", "Profile Transitions"],
    results: "Rotate the completed spoon to inspect the depth of the bowl and the curve of the handle.",
    tags: ["SolidWorks", "Surface Modelling"],
  },
  {
    id: "simple-exhaust-manifold",
    name: "Simple Exhaust Manifold",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: exhaustManifold,
    gallery: [exhaustManifold],
    shortOverview:
      "4-into-1 tubular exhaust manifold CAD model with individual cylinder mounting flanges, bolt holes, and a merged collector flange.",
    objective:
      "Model a 4-runner exhaust manifold in CAD with smooth runner transitions converging into a single outlet flange.",
    contribution:
      "Modelled the four primary runners, individual 2-bolt cylinder head flanges, collector junction, and outlet flange.",
    process:
      "Constructed swept tubular runners from four angled mounting flanges into a unified collector outlet with a square bolted flange.",
    concepts: [
      "Exhaust Flow & Collector Geometry",
      "Multi-Flange Mounting Layout",
      "Swept Tubular CAD Modelling",
      "3D Assembly & Sectioning",
    ],
    results:
      "Completed 3D CAD model and project files.",
    tags: ["CAD", "Exhaust Manifold", "Tubular Design", "Mechanical Design"],
  },
  {
    id: "campus-iaq-monitoring",
    name: "Monitoring air quality on campus",
    category: "Flagship Engineering",
    featured: true,
    status: "Ongoing",
    image: aqiIndoor,
    gallery: [aqiIndoor, aqiOutdoor],
    shortOverview:
      "I’m working with faculty and the ASHRAE student chapter to place sensors and compare air quality inside and outside campus buildings.",
    objective:
      "Establish a hands-on Indoor Environmental Quality (IEQ) monitoring and analysis setup across campus spaces to measure real-time indoor and outdoor air-quality parameters and evaluate compliance with ASHRAE Standards 62.1 and 55.",
    contribution:
      "Coordinating sensor deployment planning, parameter tracking, and engineering data analysis alongside ASHRAE Student Club and faculty guidance.",
    process:
      "Secured $4,900 in ASHRAE Undergraduate Equipment Grant funding and $4,000 in industry partner support (FountLab Solutions Pvt. Ltd.). Deploying multi-parameter IAQ sensors (tracking CO₂, CO, VOCs, PM₂.₅, PM₁₀, temperature, and humidity) across naturally and mechanically ventilated campus spaces, paired with cloud logging and dashboard visualization.",
    concepts: [
      "HVAC & Ventilation Effectiveness",
      "ASHRAE Standards 62.1 & 55",
      "IoT Environmental Sensing",
      "Thermal Comfort & IAQ Analytics",
    ],
    results:
      "Ongoing implementation: funding secured ($4,900 ASHRAE + $4,000 industry partners) and sensor deployment/data analysis actively underway.",
    tags: ["IAQ Sensors", "ASHRAE 62.1 / 55", "HVAC", "Data Analysis", "IoT"],
  },
  {
    id: "li-ion-lifecycle-testing",
    name: "Testing lithium-ion cells",
    category: "Flagship Engineering",
    featured: true,
    status: "Completed / Academic Research",
    image: samsung25RCombined,
    gallery: [
      samsung25RCombined,
      lgCombined,
      samsung30QCombined,
      sonyMurataCombined,
      cellKeepingBox,
    ],
    shortOverview:
      "I tracked how cylindrical cells lost capacity over repeated charge and discharge cycles, then analysed the data in Excel.",
    objective:
      "Evaluate capacity fade, Ampere-hour (Ah) and Watt-hour (Wh) efficiencies, and degradation behaviour of commercial 18650/21700 Li-ion cells under controlled cycling, and predict remaining cell life.",
    contribution:
      "Executed controlled cell testing, processed raw cycler logs in Microsoft Excel to plot discharge capacity vs. cycle curves, and supported regression and machine-learning life-prediction modelling.",
    process:
      "Tested cylindrical Li-ion cells (including Samsung 25R, Samsung 30Q, LG HE4, and Sony Murata) using an 8-channel battery testing system inside a custom thermal insulating box (maintained at 28 °C–33 °C) at 3C discharge rate and 100% Depth of Discharge (DOD) with 10-minute rest intervals. Exported test data to Excel for capacity-fade analysis and trained linear regression and ML models.",
    concepts: [
      "CC–CV Charging & 3C Cycling",
      "Ah & Wh Efficiency Analysis",
      "Thermal Insulation & Cell Safety",
      "Capacity Fade & ML Prediction",
    ],
    results:
      "Generated comparative discharge-capacity degradation curves and ML/regression prediction plots across tested cell chemistries without relying on high-cost industrial cyclers.",
    tags: ["Li-ion Cells", "Microsoft Excel", "Machine Learning", "Battery Testing"],
  },
  {
    id: "pcb-enclosure-dfam",
    name: "3D-Printed Self-Designed PCB Enclosure",
    category: "Sheet Metal & DfAM",
    featured: true,
    status: "Completed",
    image: pcbEnclosure,
    gallery: [pcbEnclosure],
    shortOverview:
      "Custom CAD PCB enclosure designed specifically for Design-for-Additive-Manufacturing (DfAM) and fabricated via 3D printing.",
    objective:
      "Design a protective, mountable PCB enclosure in CAD optimized for 3D printing, ensuring clean port access, fastener alignment, and printability.",
    contribution:
      "Independently modelled the multi-part enclosure geometry in CAD and prepared the design for additive manufacturing.",
    process:
      "Created a dark rectangular main housing paired with a green top mounting plate featuring two slotted mounting holes, a raised blue central port block with dual fastener holes and a rounded rectangular connector opening, and a curved lower detail with three circular pass-through openings.",
    concepts: [
      "Design for Additive Manufacturing (DfAM)",
      "Enclosure Packaging & Clearances",
      "Slotted & Boss Mounting Features",
      "3D Printing Prototyping",
    ],
    results:
      "Successfully 3D printed the self-designed enclosure as part of a DfAM project.",
    tags: ["CAD", "DfAM", "3D Printing", "Enclosure Design"],
  },
  {
    id: "sheet-metal-bracket",
    name: "Sheet-Metal Bracket CAD Design",
    category: "Sheet Metal & DfAM",
    featured: true,
    status: "CAD Design",
    image: sheetMetalBracket,
    gallery: [sheetMetalBracket],
    shortOverview:
      "Multi-flange sheet-metal mounting bracket modelled in CAD with a central circular bore, bolt-hole flanges, and a reinforcing rib.",
    objective:
      "Develop a compact, rigid sheet-metal mounting bracket capable of supporting multi-axis fastening while keeping material thickness uniform.",
    contribution:
      "Modelled the complete sheet-metal bracket geometry, bend reliefs, mounting hole pattern, and structural stiffening rib in CAD.",
    process:
      "Constructed a central planar web with a large circular bore, bent upward and downward mounting flanges each carrying dual circular fastener holes, an additional perpendicular side flange, and a triangular reinforcing gusset rib across the primary bend.",
    concepts: [
      "Sheet-Metal Bend Geometry",
      "Structural Rib / Gusset Stiffening",
      "Multi-Flange Fastener Layout",
      "Design for Manufacturability (DFM)",
    ],
    results:
      "Completed 3D CAD part model and STEP geometry ready for downstream engineering review.",
    tags: ["Sheet Metal", "CAD", "Gusset Rib", "Mechanical Design"],
  },
  {
    id: "hydraulic-claw-machine",
    name: "Hydraulic claw",
    category: "Flagship Engineering",
    featured: true,
    status: "Completed",
    image: "/claw.svg",
    gallery: [],
    shortOverview:
      "I built a gripper and arm with linked hydraulic cylinders. Pushing one piston moves the claw at the other end.",
    objective:
      "Design and fabricate a functional hydraulic claw mechanism demonstrating fluid power transmission and mechanical advantage.",
    contribution:
      "Designed the linkage and hydraulic actuation layout and fabricated the physical claw assembly.",
    process:
      "Applied Pascal's law principles using interconnected fluid-filled cylinders to convert manual input force into controlled multi-axis gripping motion at the claw end-effector.",
    concepts: [
      "Pascal's Law",
      "Fluid Power Transmission",
      "Linkage & Gripper Kinematics",
      "Physical Fabrication",
    ],
    tags: ["Pascal's Law", "Hydraulics", "Mechanism Design", "Fabrication"],
  },
  {
    id: "solar-cooker",
    name: "Solar cooker",
    category: "Flagship Engineering",
    featured: false,
    status: "Completed",
    image: solarCooker,
    gallery: [solarCooker],
    shortOverview:
      "I arranged mirrors inside an insulated box to direct sunlight onto a steel cooking vessel.",
    objective:
      "Design and build a low-cost solar thermal cooking unit capable of concentrating solar radiation and retaining heat.",
    contribution:
      "Constructed the reflective-surface enclosure and integrated the steel cooking vessel for solar heat absorption.",
    process:
      "Arranged angled mirror panels inside an insulated box to reflect incoming solar irradiance onto a dark/steel container, minimizing convective heat loss.",
    concepts: [
      "Solar Thermal Concentration",
      "Radiative Heat Transfer",
      "Thermal Insulation",
      "Renewable Energy Application",
    ],
    tags: ["Solar Energy", "Heat Transfer", "Thermal Design", "Fabrication"],
  },
  {
    id: "wind-tunnel-assembly",
    name: "Subsonic Wind Tunnel Assembly & Sectional View",
    category: "CAD & Assemblies",
    featured: true,
    status: "CAD Design",
    image: windTunnelSectional,
    gallery: [windTunnelSectional, windTunnelAssembly],
    shortOverview:
      "Full 3D CAD assembly and cutaway sectional model of a subsonic wind tunnel with contraction cone, flow straighteners, test section, and diffuser.",
    objective:
      "Model a complete subsonic wind tunnel assembly in CAD to visualize internal airflow conditioning stages and structural mounting.",
    contribution:
      "Created the multi-part CAD assembly and sectional cutaway view highlighting internal flow-conditioning components.",
    process:
      "Modelled the inlet ring, settling chamber with honeycomb/screen stages, contraction cone, rectangular test section, diverging diffuser, fan housing, and twin-pedestal support base.",
    concepts: [
      "Fluid Mechanics & Aerodynamics",
      "Contraction & Diffuser Geometry",
      "Flow Conditioning",
      "Sectional CAD Visualization",
    ],
    results:
      "Produced both full-assembly and sectional-cutaway CAD renders alongside STEP assembly files.",
    tags: ["CAD Assembly", "Wind Tunnel", "Fluid Mechanics", "Sectional View"],
  },
  {
    id: "psu-sheet-metal-casing",
    name: "Outer Sheet-Metal Casing for Power Supply Unit",
    category: "Sheet Metal & DfAM",
    featured: false,
    status: "CAD Design",
    image: psuCasing,
    gallery: [psuCasing],
    shortOverview:
      "Sheet-metal PSU enclosure featuring bent mounting flanges, louver ventilation slots, radial fan grille cutout, and connector ports.",
    objective:
      "Design a ventilated, manufacturable sheet-metal outer casing for a power supply unit with integrated cooling and I/O cutouts.",
    contribution:
      "Modelled the sheet-metal housing, ventilation slot arrays, fan grille geometry, and rear/side cutouts in CAD.",
    process:
      "Designed a formed U-channel/flanged sheet-metal shell incorporating elongated side ventilation slots, a circular fan opening with a radial protective grille, rectangular power/switch cutouts, and corner fastening holes.",
    concepts: [
      "Sheet-Metal Forming & Flanges",
      "Thermal Ventilation Cutouts",
      "Electronic Packaging",
      "DFM for Stamping/Laser Cutting",
    ],
    results:
      "Completed 3D sheet-metal CAD model and STEP export.",
    tags: ["Sheet Metal", "CAD", "Thermal Ventilation", "PSU Enclosure"],
  },
  {
    id: "cell-keeping-box",
    name: "Multi-Compartment Cell Keeping Box",
    category: "Sheet Metal & DfAM",
    featured: false,
    status: "CAD Design",
    image: cellKeepingBox,
    gallery: [cellKeepingBox],
    shortOverview:
      "Partitioned rectangular cell-keeping enclosure with internal divider walls and side circular pass-through holes.",
    objective:
      "Create a structured, compartmentalized housing to safely separate and organize battery cells during handling or testing.",
    contribution:
      "Designed the outer box walls, internal grid partitions, and side lead/sensor pass-through holes in CAD.",
    process:
      "Modelled a rigid rectangular enclosure with intersecting internal divider ribs forming individual cell bays and circular side ports for wiring or thermal probe routing.",
    concepts: [
      "Battery Packaging & Spacing",
      "Structural Ribbing",
      "Thermal & Electrical Isolation",
      "3D CAD Modelling",
    ],
    results:
      "Completed CAD model and STEP geometry supporting battery-testing workflows.",
    tags: ["CAD", "Battery Packaging", "Li-ion", "Enclosure"],
  },
  {
    id: "helical-gear-assembly",
    name: "Helical Gear Pair Assembly",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: helicalGears,
    gallery: [helicalGears],
    shortOverview:
      "Parallel-shaft helical gear and pinion CAD assembly featuring angled teeth for smooth power transmission.",
    objective:
      "Model a meshing helical gear pair on parallel shafts to study tooth helix geometry and gear-train alignment.",
    contribution:
      "Generated the driving pinion, driven gear, and shaft geometry and constrained them in a meshing CAD assembly.",
    process:
      "Modelled matching opposite-hand helical teeth on the pinion and gear with central shafts, verifying center-distance alignment and tooth engagement.",
    concepts: [
      "Helical Gear Kinematics",
      "Parallel-Shaft Power Transmission",
      "Gear Ratio & Center Distance",
      "CAD Assembly Constraints",
    ],
    results:
      "Completed meshing CAD assembly and turntable animation.",
    tags: ["CAD Assembly", "Helical Gears", "Power Transmission", "Machine Design"],
  },
  {
    id: "spur-gear-train",
    name: "Compound Spur Gear Train Assembly",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: spurGears,
    gallery: [spurGears],
    shortOverview:
      "Multi-stage spur gear train CAD assembly with stepped gears and parallel shafts.",
    objective:
      "Model a multi-stage compound spur gear train to represent staged speed reduction and torque multiplication.",
    contribution:
      "Created individual spur gear stages, compound shafts, and full-train meshing constraints in CAD.",
    process:
      "Assembled input pinion, intermediate compound gear pair, and output gear on parallel axes with consistent module and tooth engagement.",
    concepts: [
      "Compound Gear Trains",
      "Involute Spur Gear Geometry",
      "Speed Reduction & Torque Ratio",
      "Mechanical Assemblies",
    ],
    results:
      "Completed multi-stage spur gear CAD assembly.",
    tags: ["CAD Assembly", "Spur Gears", "Gear Train", "Machine Design"],
  },
  {
    id: "ball-bearing-assembly",
    name: "Deep-Groove Ball Bearing CAD Model",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: ballBearing,
    gallery: [ballBearing],
    shortOverview:
      "Precision rolling-element bearing CAD assembly with inner race, outer race, and eight spherical balls.",
    objective:
      "Model a standard deep-groove ball bearing assembly demonstrating concentric raceway geometry and rolling-element fit.",
    contribution:
      "Modelled the inner ring, outer ring, raceway grooves, and spherical rolling elements in CAD.",
    process:
      "Constructed grooved inner and outer races via revolved profiles and patterned eight spherical balls along the pitch circle.",
    concepts: [
      "Rolling-Element Bearings",
      "Concentricity & Raceway Geometry",
      "Shaft Support Components",
      "Parametric CAD",
    ],
    results:
      "Completed ball bearing CAD assembly and STEP file.",
    tags: ["CAD", "Ball Bearing", "Machine Elements", "Mechanical Design"],
  },
  {
    id: "cotter-joint-assembly",
    name: "Socket & Spigot Cotter Joint Assembly",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: cotterJoint,
    gallery: [cotterJoint],
    shortOverview:
      "Axial-load mechanical joint CAD assembly comprising a spigot rod, socket collar, and tapered cotter key.",
    objective:
      "Model a classic socket-and-spigot cotter joint for joining two coaxial rods subjected to axial tensile or compressive loads.",
    contribution:
      "Modelled the spigot, socket, and tapered cotter key and assembled them with proper slot alignment.",
    process:
      "Designed the stepped spigot end, matching socket sleeve with rectangular cotter slot, and tapered cotter wedge to lock the coaxial rods.",
    concepts: [
      "Machine Joint Design",
      "Axial Shear & Bearing Stress",
      "Tapered Wedge Locking",
      "CAD Assembly",
    ],
    results:
      "Completed cotter joint CAD assembly and motion/analysis visualization.",
    tags: ["CAD Assembly", "Cotter Joint", "Machine Design", "Mechanical Joints"],
  },
  {
    id: "knuckle-joint-assembly",
    name: "Knuckle Joint Assembly",
    category: "CAD & Assemblies",
    featured: false,
    status: "CAD Design",
    image: knuckleJoint,
    gallery: [knuckleJoint],
    shortOverview:
      "Articulated pin-connected knuckle joint CAD assembly with eye end, fork end, knuckle pin, collar, and retaining pin.",
    objective:
      "Model a knuckle joint assembly allowing limited angular articulation between two rods under axial tension.",
    contribution:
      "Modelled all five mating components (eye end, double-eye fork end, knuckle pin, collar, and taper/split pin) and constrained the assembly.",
    process:
      "Built the hexagonal-transition eye and fork rods, aligned the coaxial pin bores, and secured the knuckle pin using the collar and retaining pin.",
    concepts: [
      "Articulated Pin Joints",
      "Double-Shear Pin Loading",
      "Clearance & Fit",
      "Multi-Part CAD Assembly",
    ],
    results:
      "Completed knuckle joint CAD assembly and STEP model.",
    tags: ["CAD Assembly", "Knuckle Joint", "Machine Design", "Mechanical Joints"],
  },
];

export const featuredProjects = projects.filter((p) =>
  [
    "bio-algae-chamber",
    "campus-iaq-monitoring",
    "li-ion-lifecycle-testing",
    "hydraulic-claw-machine",
    "solar-cooker",
  ].includes(p.id)
);

export const CAD_ONEDRIVE_LINKS = {
  "simple-exhaust-manifold":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgA5wbxtfMxrRJbfDUk1G-b_AeVNdnjn_9YOuhm4IMi4fu0?e=fNzN1F",
  "pcb-enclosure-dfam":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgBNsCPIPR7ESJADXZH-jzVqASXFKKTaiSOPKsMqsVBYVV8?e=WLGrHy",
  "helical-gear-assembly":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgD0SOTfUSDKTLaExccOtqF3AfxZClKKJVsmdsWfB4XyqQA?e=OxfYGj",
  "spur-gear-train":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgD0SOTfUSDKTLaExccOtqF3AfxZClKKJVsmdsWfB4XyqQA?e=OxfYGj",
  "wind-tunnel-assembly":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgDTcATTF-6ATpEigRCqnBEZAdHgDAYrkJfUPNM1iOs9FqA?e=mcFtWb",
  "ball-bearing-assembly":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgBFsTH-mz0xRojtDAYNJVr-ASH4u7J3wpYzMFHkHC0ex6c?e=KaTg1u",
  "sheet-metal-bracket":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgA3jxzZEVyOQq_JqhEpkPVZAQuTJtmI7-cp-gpoMvXOB-k?e=kBLG20",
  "cell-keeping-box":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgAY2LiALO0fQaPKFTz6UsaOAeVfTA_I4jimr_WhM4F693o?e=xei58K",
  "cotter-joint-assembly":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgACFXOpHPKqTJhM510QuTRgASLdKUvaOLO5IkcJpEBKmzE?e=6nEKSy",
  "knuckle-joint-assembly":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgBiZNS1U1ikTJWvVD8bKzfoASnkdZqip9MvVCMc3RWcexg?e=k2ZTEG",
  "psu-sheet-metal-casing":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgAWqgIRvyCwToIEcZPSbbZ4AdKBe_hPh99xn-4HTKWv_04?e=jxMfdO",
  "spoon":
    "https://1drv.ms/f/c/b79b6a5ec2c91c8a/IgC08xSwdVRwT6SB07rFN3wxAVz1cBEnWD6gSR0KLmSkz30?e=yXq3zU",
};

const CAD_DISPLAY_ORDER = [
  { id: "spoon", title: "Spoon" },
  { id: "simple-exhaust-manifold", title: "Simple Exhaust Manifold" },
  { id: "psu-sheet-metal-casing", title: "Outer Sheet Metal for Power Supply" },
  { id: "pcb-enclosure-dfam", title: "3D-Printed PCB Enclosure" },
  { id: "helical-gear-assembly", title: "Assembly of Helical Gears" },
  { id: "spur-gear-train", title: "Spur Gear" },
  { id: "wind-tunnel-assembly", title: "Wind Tunnel" },
  { id: "ball-bearing-assembly", title: "Ball Bearing" },
  { id: "sheet-metal-bracket", title: "Sheet-Metal Bracket" },
  { id: "cell-keeping-box", title: "Cell Keeping Box" },
  { id: "cotter-joint-assembly", title: "Cotter Joint" },
  { id: "knuckle-joint-assembly", title: "Knuckle Joint" },
];

export const cadProjects = CAD_DISPLAY_ORDER.map(({ id, title }) => {
  const base = projects.find((p) => p.id === id);
  return {
    ...base,
    name: title,
    filesUrl: CAD_ONEDRIVE_LINKS[id],
    video: `/cad/${id}.mp4`,
    model: `/cad/${id}.glb`,
  };
});

export const words = [
  { text: "CAD", imgPath: designs, font: "'Space Grotesk', sans-serif" },
  { text: "Simulation", imgPath: concepts, font: "'Courier New', monospace" },
  { text: "Prototypes", imgPath: ideas, font: "'Georgia', serif" },
  { text: "Systems", imgPath: code, font: "'Fira Mono', monospace" },
  { text: "CAD", imgPath: designs, font: "'Space Grotesk', sans-serif" },
  { text: "Simulation", imgPath: concepts, font: "'Courier New', monospace" },
  { text: "Prototypes", imgPath: ideas, font: "'Georgia', serif" },
  { text: "Systems", imgPath: code, font: "'Fira Mono', monospace" },
];
