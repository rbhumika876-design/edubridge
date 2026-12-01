const BRANCHES = {
  CSE: {
    code: "CSE",
    name: "Computer Science & Engineering",
    icon: "💻",
    description: "Programming fundamentals, discrete mathematics, and digital logic.",
    subjects: {
      "Programming Basics": {
        questions: [
          {
            q: "Which data structure follows the Last-In, First-Out (LIFO) principle?",
            options: ["Queue", "Stack", "Linked List", "Hash Table"],
            answer: 1
          },
          {
            q: "What is the time complexity of binary search on a sorted array of n elements?",
            options: ["O(n)", "O(n^2)", "O(log n)", "O(1)"],
            answer: 2
          },
          {
            q: "In C/Java/JavaScript, which loop always executes its body at least once?",
            options: ["for loop", "while loop", "do-while loop", "foreach loop"],
            answer: 2
          }
        ],
        foundationTopics: [
          "Variables, Data Types, and Control Flow",
          "Functions, Recursion, and Arrays",
          "Basic Data Structures: Stacks and Queues"
        ],
        advancedTopics: [
          "Algorithm Complexity & Big-O Analysis",
          "Problem Solving with Searching & Sorting"
        ]
      },
      "Discrete Mathematics": {
        questions: [
          {
            q: "If a set A has 3 elements, how many subsets does A have?",
            options: ["3", "6", "8", "9"],
            answer: 2
          },
          {
            q: "Which logical connective is false ONLY when p is true and q is false?",
            options: ["p AND q", "p OR q", "p -> q (Implication)", "p XOR q"],
            answer: 2
          },
          {
            q: "A graph with n vertices and no cycles that is connected has how many edges?",
            options: ["n", "n - 1", "n + 1", "2n"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Propositional Logic & Truth Tables",
          "Set Theory, Relations, and Functions",
          "Counting Principles & Permutations"
        ],
        advancedTopics: [
          "Graph Theory & Trees Fundamentals",
          "Modular Arithmetic & Recurrence Relations"
        ]
      },
      "Digital Logic": {
        questions: [
          {
            q: "What is the binary representation of the decimal number 13?",
            options: ["1011", "1101", "1110", "1001"],
            answer: 1
          },
          {
            q: "Which logic gate outputs HIGH (1) only when both inputs are different?",
            options: ["AND", "NAND", "NOR", "XOR"],
            answer: 3
          },
          {
            q: "According to De Morgan's theorem, NOT(A AND B) equals:",
            options: ["(NOT A) AND (NOT B)", "(NOT A) OR (NOT B)", "A OR B", "A XOR B"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Number Systems & Binary Conversions",
          "Basic Logic Gates & Boolean Algebra",
          "Karnaugh Maps (K-Maps) Simplification"
        ],
        advancedTopics: [
          "Combinational Circuits: Adders & Multiplexers",
          "Sequential Circuits: Flip-Flops & Registers"
        ]
      }
    }
  },

  ECE: {
    code: "ECE",
    name: "Electronics & Communication Engineering",
    icon: "📡",
    description: "Semiconductor devices, circuits, signals, and engineering mathematics.",
    subjects: {
      "Basic Electronics": {
        questions: [
          {
            q: "In a p-n junction diode, forward bias occurs when:",
            options: [
              "P-side is connected to negative terminal",
              "P-side is connected to positive terminal and N-side to negative",
              "Both sides are grounded",
              "Reverse voltage exceeds breakdown"
            ],
            answer: 1
          },
          {
            q: "What are the three terminals of a Bipolar Junction Transistor (BJT)?",
            options: [
              "Anode, Cathode, Gate",
              "Source, Drain, Gate",
              "Emitter, Base, Collector",
              "Input, Output, Ground"
            ],
            answer: 2
          },
          {
            q: "A semiconductor doped with pentavalent impurity becomes:",
            options: ["P-type", "N-type", "Intrinsic", "Insulator"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Semiconductors & P-N Junction Diodes",
          "Rectifiers, Clippers, and Zener Regulators",
          "BJT & MOSFET Operating Regions"
        ],
        advancedTopics: [
          "Small-Signal Amplifier Fundamentals",
          "Operational Amplifiers (Op-Amp) Basics"
        ]
      },
      "Signals & Circuits": {
        questions: [
          {
            q: "Using Ohm's Law, if V = 12V and R = 4 Ohms, what is the current I?",
            options: ["48 A", "3 A", "0.33 A", "8 A"],
            answer: 1
          },
          {
            q: "Kirchhoff's Current Law (KCL) is based on conservation of:",
            options: ["Energy", "Momentum", "Charge", "Mass"],
            answer: 2
          },
          {
            q: "What is the unit of frequency of a periodic signal?",
            options: ["Henry", "Farad", "Hertz", "Tesla"],
            answer: 2
          }
        ],
        foundationTopics: [
          "Ohm's Law, KVL, and KCL Circuit Analysis",
          "Thevenin & Norton Equivalent Theorems",
          "Time-Domain vs Frequency-Domain Signals"
        ],
        advancedTopics: [
          "RC & RLC Transient Response",
          "Fourier Series & Analog Modulation Basics"
        ]
      },
      "Engineering Mathematics": {
        questions: [
          {
            q: "What is the derivative of sin(2x) with respect to x?",
            options: ["cos(2x)", "2cos(2x)", "-2cos(2x)", "sin(2x)"],
            answer: 1
          },
          {
            q: "What is the value of j^2 in complex numbers (where j = sqrt(-1))?",
            options: ["1", "-1", "0", "j"],
            answer: 1
          },
          {
            q: "If a 2x2 identity matrix is multiplied by a vector [3, 5], the result is:",
            options: ["[0, 0]", "[5, 3]", "[3, 5]", "[8, 8]"],
            answer: 2
          }
        ],
        foundationTopics: [
          "Complex Numbers & Phasor Algebra",
          "Differential & Integral Calculus Refresher",
          "Matrices, Determinants, and Linear Systems"
        ],
        advancedTopics: [
          "Laplace Transforms for Circuit Analysis",
          "First-Order Differential Equations"
        ]
      }
    }
  },

  EEE: {
    code: "EEE",
    name: "Electrical & Electronics Engineering",
    icon: "⚡",
    description: "DC/AC circuits, electromagnetism, electrical machines, and math.",
    subjects: {
      "Electrical Circuits": {
        questions: [
          {
            q: "Two 10-Ohm resistors connected in parallel have an equivalent resistance of:",
            options: ["20 Ohms", "10 Ohms", "5 Ohms", "100 Ohms"],
            answer: 2
          },
          {
            q: "Electrical power dissipated in a resistor is given by:",
            options: ["P = I * R", "P = I^2 * R", "P = V / I", "P = V * R"],
            answer: 1
          },
          {
            q: "In an AC circuit, power factor is defined as:",
            options: ["sin(phi)", "tan(phi)", "cos(phi)", "sec(phi)"],
            answer: 2
          }
        ],
        foundationTopics: [
          "Series & Parallel DC Networks",
          "Mesh & Nodal Analysis Methods",
          "Single-Phase AC Circuits & Power Factor"
        ],
        advancedTopics: [
          "Three-Phase Balanced Systems",
          "Resonance & Network Theorems"
        ]
      },
      "Electromagnetism & Machines": {
        questions: [
          {
            q: "Faraday's law of electromagnetic induction relates induced EMF to rate of change of:",
            options: ["Electric charge", "Magnetic flux", "Resistance", "Capacitance"],
            answer: 1
          },
          {
            q: "A transformer works on the principle of:",
            options: ["Self-induction", "Mutual induction", "Electrostatics", "Photoelectric effect"],
            answer: 1
          },
          {
            q: "What is the SI unit of magnetic flux?",
            options: ["Weber", "Tesla", "Volt", "Coulomb"],
            answer: 0
          }
        ],
        foundationTopics: [
          "Magnetic Circuits & Faraday's Laws",
          "Single-Phase Transformer Principles",
          "DC Motor & Generator Basics"
        ],
        advancedTopics: [
          "Three-Phase Induction Motor Operation",
          "Power Generation & Transmission Overview"
        ]
      },
      "Engineering Mathematics": {
        questions: [
          {
            q: "What is the integral of 3x^2 dx?",
            options: ["6x + C", "x^3 + C", "3x^3 + C", "x^2 + C"],
            answer: 1
          },
          {
            q: "In polar form, a vector of magnitude 5 at 0 degrees has rectangular form:",
            options: ["0 + j5", "5 + j0", "5 + j5", "-5 + j0"],
            answer: 1
          },
          {
            q: "Determinant of matrix [[2, 1], [1, 3]] is:",
            options: ["5", "6", "7", "1"],
            answer: 0
          }
        ],
        foundationTopics: [
          "Phasor & Complex Number Operations",
          "Calculus: Differentiation & Integration",
          "Linear Algebra & Determinants"
        ],
        advancedTopics: [
          "Differential Equations for RL/RC Circuits",
          "Laplace Transforms in Power Systems"
        ]
      }
    }
  },

  MECH: {
    code: "MECH",
    name: "Mechanical Engineering",
    icon: "⚙️",
    description: "Engineering mechanics, thermodynamics, and applied mathematics.",
    subjects: {
      "Engineering Mechanics": {
        questions: [
          {
            q: "What is the SI unit of Force?",
            options: ["Joule", "Watt", "Newton", "Pascal"],
            answer: 2
          },
          {
            q: "According to Newton's Second Law, Force equals:",
            options: ["Mass / Acceleration", "Mass x Velocity", "Mass x Acceleration", "Work / Time"],
            answer: 2
          },
          {
            q: "Friction force always acts in a direction:",
            options: [
              "Same as applied force",
              "Opposing relative motion or tendency of motion",
              "Perpendicular to the surface",
              "Upward vertically"
            ],
            answer: 1
          }
        ],
        foundationTopics: [
          "Force Systems, Moments, and Equilibrium",
          "Free-Body Diagrams & Friction Laws",
          "Kinematics of Particles & Rigid Bodies"
        ],
        advancedTopics: [
          "Work, Energy, and Impulse-Momentum",
          "Stress, Strain, and Hooke's Law Basics"
        ]
      },
      "Thermodynamics Basics": {
        questions: [
          {
            q: "The First Law of Thermodynamics is a statement of conservation of:",
            options: ["Mass", "Momentum", "Energy", "Entropy"],
            answer: 2
          },
          {
            q: "An isothermal process takes place at constant:",
            options: ["Pressure", "Volume", "Temperature", "Entropy"],
            answer: 2
          },
          {
            q: "What is the SI unit of Pressure?",
            options: ["Newton", "Pascal", "Joule", "Kelvin"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Thermodynamic Systems, Properties, and Zeroth Law",
          "Ideal Gas Law & First Law of Thermodynamics",
          "Thermodynamic Processes (Isobaric, Isochoric, Isothermal)"
        ],
        advancedTopics: [
          "Second Law, Entropy, and Carnot Efficiency",
          "Heat Transfer Modes: Conduction, Convection, Radiation"
        ]
      },
      "Applied Mathematics": {
        questions: [
          {
            q: "Dot product of two perpendicular vectors A and B is:",
            options: ["1", "|A||B|", "0", "-1"],
            answer: 2
          },
          {
            q: "Derivative of x^4 with respect to x is:",
            options: ["4x^3", "x^3", "4x^4", "12x^2"],
            answer: 0
          },
          {
            q: "What is sin(30 degrees)?",
            options: ["0", "0.5", "0.866", "1"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Vectors, Dot & Cross Products in 3D",
          "Trigonometry & Coordinate Geometry",
          "Derivatives & Integrals for Mechanics"
        ],
        advancedTopics: [
          "Ordinary Differential Equations for Vibrations",
          "Numerical Methods & Matrices"
        ]
      }
    }
  },

  CIVIL: {
    code: "CIVIL",
    name: "Civil Engineering",
    icon: "🏗️",
    description: "Structural mechanics, surveying & materials, and applied mathematics.",
    subjects: {
      "Structural Mechanics": {
        questions: [
          {
            q: "Stress is defined as:",
            options: [
              "Force x Area",
              "Internal resisting force per unit cross-sectional area",
              "Change in length / Original length",
              "Mass / Volume"
            ],
            answer: 1
          },
          {
            q: "A simply supported beam has supports at:",
            options: ["Only one end fixed", "Both ends supported", "Middle only", "No supports"],
            answer: 1
          },
          {
            q: "Young's modulus is the ratio of:",
            options: [
              "Strain to Stress",
              "Stress to Strain within elastic limit",
              "Force to Acceleration",
              "Load to Displacement"
            ],
            answer: 1
          }
        ],
        foundationTopics: [
          "Support Reactions & Free-Body Diagrams",
          "Axial Stress, Strain, and Elastic Constants",
          "Shear Force & Bending Moment Basics"
        ],
        advancedTopics: [
          "Bending & Shear Stress in Beams",
          "Columns & Buckling Fundamentals"
        ]
      },
      "Surveying & Materials": {
        questions: [
          {
            q: "Which ingredient in concrete acts as the binding material?",
            options: ["Sand", "Gravel", "Cement", "Steel"],
            answer: 2
          },
          {
            q: "Which instrument is commonly used in surveying to measure horizontal and vertical angles?",
            options: ["Barometer", "Theodolite", "Voltmeter", "Hydrometer"],
            answer: 1
          },
          {
            q: "Why is curing done on freshly placed concrete?",
            options: [
              "To dry it immediately",
              "To retain moisture for hydration and strength gain",
              "To change its color",
              "To reduce cement quantity"
            ],
            answer: 1
          }
        ],
        foundationTopics: [
          "Chain & Compass Surveying Principles",
          "Leveling & Contour Mapping Basics",
          "Properties of Cement, Aggregates, and Concrete"
        ],
        advancedTopics: [
          "Mix Design & Concrete Testing Standards",
          "Modern Total Station & GPS Surveying"
        ]
      },
      "Applied Mathematics": {
        questions: [
          {
            q: "Area of a triangle with base 10 m and height 6 m is:",
            options: ["60 m^2", "30 m^2", "16 m^2", "20 m^2"],
            answer: 1
          },
          {
            q: "If tan(theta) = 1, then acute angle theta is:",
            options: ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
            answer: 1
          },
          {
            q: "What is the definite integral of 2x from x = 0 to x = 3?",
            options: ["6", "9", "3", "12"],
            answer: 1
          }
        ],
        foundationTopics: [
          "Trigonometry for Surveying Calculations",
          "Mensuration: Areas & Earthwork Volumes",
          "Calculus & Centroid / Moment of Inertia"
        ],
        advancedTopics: [
          "Matrices for Structural Analysis",
          "Probability & Quality Control Basics"
        ]
      }
    }
  }
};

function getPublicBranches() {
  return Object.values(BRANCHES).map((branch) => ({
    code: branch.code,
    name: branch.name,
    icon: branch.icon,
    description: branch.description,
    subjects: Object.keys(branch.subjects),
    quiz: Object.entries(branch.subjects).map(([subjectName, subjectData]) => ({
      subject: subjectName,
      questions: subjectData.questions.map((item, index) => ({
        id: `${subjectName}__${index}`,
        q: item.q,
        options: item.options
      }))
    }))
  }));
}

function evaluateAndBuildRoadmap(branchCode, submittedAnswers) {
  const branch = BRANCHES[branchCode];
  if (!branch) {
    throw new Error("Invalid engineering branch selected.");
  }

  const answersMap = submittedAnswers && typeof submittedAnswers === "object" ? submittedAnswers : {};
  const subjectScores = {};
  const strongSubjects = [];
  const weakSubjects = [];

  for (const [subjectName, subjectData] of Object.entries(branch.subjects)) {
    const total = subjectData.questions.length;
    let correct = 0;

    subjectData.questions.forEach((item, index) => {
      const qId = `${subjectName}__${index}`;
      if (Number(answersMap[qId]) === item.answer) {
        correct += 1;
      }
    });

    const percentage = Math.round((correct / total) * 100);
    const isStrong = percentage >= 67;
    const status = isStrong ? "Strong" : "Weak";

    subjectScores[subjectName] = { correct, total, percentage, status };
    if (isStrong) {
      strongSubjects.push(subjectName);
    } else {
      weakSubjects.push(subjectName);
    }
  }

  // Generate 4-week personalized roadmap prioritizing weak subjects first
  const orderedSubjects = [
    ...weakSubjects.map((name) => ({ name, priority: "Weak Subject Focus", isWeak: true })),
    ...strongSubjects.map((name) => ({ name, priority: "Strong Subject Mastery", isWeak: false }))
  ];

  const weeks = [];
  let topicCounter = 1;

  // Week 1 & Week 2: Foundations for weak subjects (or core refresh if all strong)
  const primaryFocus = orderedSubjects[0];
  const secondaryFocus = orderedSubjects[1];
  const tertiaryFocus = orderedSubjects[2];

  const buildTopic = (subject, title) => ({
    id: `topic_${topicCounter++}`,
    subject,
    title,
    completed: false
  });

  // Week 1: Highest-priority subject foundations
  const w1Data = branch.subjects[primaryFocus.name];
  weeks.push({
    weekNumber: 1,
    title: `Week 1: ${primaryFocus.name} Foundations`,
    focusSubject: primaryFocus.name,
    priority: primaryFocus.isWeak ? "High Priority (Weak Area)" : "Core Refresh (Strong Area)",
    topics: (primaryFocus.isWeak ? w1Data.foundationTopics : w1Data.foundationTopics.slice(0, 2)).map((t) =>
      buildTopic(primaryFocus.name, t)
    )
  });

  // Week 2: Second-priority subject foundations
  const w2Data = branch.subjects[secondaryFocus.name];
  weeks.push({
    weekNumber: 2,
    title: `Week 2: ${secondaryFocus.name} Core Concepts`,
    focusSubject: secondaryFocus.name,
    priority: secondaryFocus.isWeak ? "High Priority (Weak Area)" : "Skill Reinforcement",
    topics: (secondaryFocus.isWeak ? w2Data.foundationTopics : w2Data.foundationTopics.slice(0, 2)).map((t) =>
      buildTopic(secondaryFocus.name, t)
    )
  });

  // Week 3: Third subject + strengthening weak areas
  const w3Data = branch.subjects[tertiaryFocus.name];
  const w3Topics = (tertiaryFocus.isWeak ? w3Data.foundationTopics : w3Data.advancedTopics).map((t) =>
    buildTopic(tertiaryFocus.name, t)
  );
  if (primaryFocus.isWeak && w1Data.advancedTopics[0]) {
    w3Topics.push(buildTopic(primaryFocus.name, w1Data.advancedTopics[0]));
  }
  weeks.push({
    weekNumber: 3,
    title: `Week 3: ${tertiaryFocus.name} & Applied Bridge`,
    focusSubject: tertiaryFocus.name,
    priority: tertiaryFocus.isWeak ? "High Priority (Weak Area)" : "Applied Mastery",
    topics: w3Topics
  });

  // Week 4: Integration & branch readiness
  const w4Topics = [];
  orderedSubjects.forEach((item) => {
    const adv = branch.subjects[item.name].advancedTopics;
    const picked = item.isWeak ? adv[adv.length - 1] : adv[0];
    if (picked) {
      w4Topics.push(buildTopic(item.name, picked));
    }
  });
  w4Topics.push(buildTopic(branch.code, `${branch.code} Branch Mini Practice Test & Review`));

  weeks.push({
    weekNumber: 4,
    title: `Week 4: ${branch.code} Integration & Practice`,
    focusSubject: `${branch.code} Overall`,
    priority: "Branch Readiness",
    topics: w4Topics
  });

  return {
    branch: branch.code,
    branchName: branch.name,
    subjectScores,
    strongSubjects,
    weakSubjects,
    weeks
  };
}

module.exports = {
  BRANCHES,
  getPublicBranches,
  evaluateAndBuildRoadmap
};
