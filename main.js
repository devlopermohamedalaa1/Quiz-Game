// Dom Elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContanier = document.getElementById("answer-contanier");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Operating Systems questions (IT306) - MCQs (4 options) + True/False (2 options)
// Operating Systems questions (IT306) - extracted from the revision PDF (all multiple choice; True/False has 2 options)
const quizQuestions = [
  // ===== Tutorial 1 =====
  {
    question: "What is the primary role of an operating system?",
    answers: [
      { text: "To manufacture computer hardware", correct: false },
      {
        text: "To manage computer resources and provide an environment for program execution",
        correct: true,
      },
      { text: "To replace the CPU", correct: false },
      { text: "To store all files permanently", correct: false },
    ],
  },
  {
    question:
      "Which of the following is responsible for managing and coordinating hardware resources among applications and users?",
    answers: [
      { text: "Application program", correct: false },
      { text: "Operating system", correct: true },
      { text: "Keyboard", correct: false },
      { text: "Monitor", correct: false },
    ],
  },
  {
    question: "Which CPU component performs arithmetic and logical operations?",
    answers: [
      { text: "Control Unit (CU)", correct: false },
      { text: "Registers", correct: false },
      { text: "Arithmetic Logic Unit (ALU)", correct: true },
      { text: "RAM", correct: false },
    ],
  },
  {
    question:
      "Which CPU component fetches and decodes instructions and controls the flow of data between components?",
    answers: [
      { text: "ALU", correct: false },
      { text: "Control Unit (CU)", correct: true },
      { text: "SSD", correct: false },
      { text: "Data bus", correct: false },
    ],
  },
  {
    question:
      "Which type of memory is the fastest and smallest memory located inside the CPU?",
    answers: [
      { text: "Secondary storage", correct: false },
      { text: "RAM", correct: false },
      { text: "ROM", correct: false },
      { text: "Registers", correct: true },
    ],
  },
  {
    question: "What is the main function of the data bus?",
    answers: [
      { text: "To carry actual data and instructions", correct: true },
      { text: "To identify memory addresses", correct: false },
      { text: "To carry control signals only", correct: false },
      { text: "To initialize the computer", correct: false },
    ],
  },
  {
    question:
      "Which program runs first when a computer is powered on or rebooted?",
    answers: [
      { text: "A word processor", correct: false },
      { text: "The bootstrap program", correct: true },
      { text: "A web browser", correct: false },
      { text: "An application program", correct: false },
    ],
  },
  {
    question: "Where is the bootstrap program typically stored?",
    answers: [
      { text: "In the keyboard", correct: false },
      { text: "In RAM permanently", correct: false },
      { text: "In firmware, such as ROM or flash memory", correct: true },
      { text: "In the CPU cache only", correct: false },
    ],
  },
  {
    question: "What is the role of a device controller?",
    answers: [
      {
        text: "To manage communication with a particular type of I/O device",
        correct: true,
      },
      { text: "To execute every user application", correct: false },
      { text: "To replace the operating system", correct: false },
      { text: "To perform all arithmetic calculations", correct: false },
    ],
  },
  {
    question:
      "What happens when an I/O device finishes an operation and needs to notify the CPU?",
    answers: [
      { text: "The computer must restart", correct: false },
      { text: "The device sends an interrupt", correct: true },
      {
        text: "The CPU permanently stops executing instructions",
        correct: false,
      },
      { text: "The data bus is removed", correct: false },
    ],
  },

  // ===== Tutorial 2 =====
  {
    question:
      "In synchronous (blocking) I/O, control returns to the user program:",
    answers: [
      { text: "immediately after the I/O starts", correct: false },
      { text: "only after the I/O completes", correct: true },
      { text: "when the program counter reaches zero", correct: false },
      { text: "when the cache becomes full", correct: false },
    ],
  },
  {
    question: "Which of these is NOT a feature of synchronous I/O?",
    answers: [
      { text: "A wait instruction idles the CPU", correct: false },
      {
        text: "The CPU may repeatedly poll the device in a wait loop",
        correct: false,
      },
      {
        text: "At most one I/O request is outstanding at a time",
        correct: false,
      },
      { text: "The CPU executes other tasks while waiting", correct: true },
    ],
  },
  {
    question: "The device-status table stores, for each I/O device:",
    answers: [
      { text: "only its current state", correct: false },
      { text: "the program counter and the ISR address", correct: false },
      { text: "its type, address and state", correct: true },
      { text: "its cache size and replacement policy", correct: false },
    ],
  },
  {
    question: "The main purpose of DMA (Direct Memory Access) is to:",
    answers: [
      { text: "let the CPU copy each word faster", correct: false },
      { text: "increase the disk's capacity", correct: false },
      { text: "replace the operating system", correct: false },
      {
        text: "move blocks of data between a device and main memory without the CPU handling every word",
        correct: true,
      },
    ],
  },
  {
    question:
      "With DMA, how many interrupts are generated for a transferred block of data?",
    answers: [
      { text: "One per byte", correct: false },
      { text: "One per block", correct: true },
      { text: "One per word", correct: false },
      { text: "None at all", correct: false },
    ],
  },
  {
    question:
      "Which is the only large storage medium the CPU can access directly?",
    answers: [
      { text: "Main memory", correct: true },
      { text: "Hard disk", correct: false },
      { text: "Solid-state disk", correct: false },
      { text: "Optical disk", correct: false },
    ],
  },
  {
    question:
      "Which special-purpose processor handles graphics and heavy calculations under the control of the main CPU?",
    answers: [
      { text: "I/O processor", correct: false },
      { text: "Network processor", correct: false },
      { text: "GPU", correct: true },
      { text: "Master CPU", correct: false },
    ],
  },
  {
    question: "In asymmetric multiprocessing (AMP):",
    answers: [
      { text: "every CPU can run any task", correct: false },
      { text: "one master CPU controls the other CPUs", correct: true },
      { text: "no CPU runs the operating system", correct: false },
      { text: "the CPUs share no memory", correct: false },
    ],
  },
  {
    question:
      "If one CPU fails in a multiprocessor system, the system usually:",
    answers: [
      { text: "crashes immediately", correct: false },
      { text: "restarts all running jobs", correct: false },
      { text: "stops accepting users", correct: false },
      {
        text: "keeps running with reduced performance (graceful degradation)",
        correct: true,
      },
    ],
  },
  {
    question: "Multiprogramming improves CPU use mainly because:",
    answers: [
      { text: "it makes the disk faster", correct: false },
      { text: "it adds more CPUs", correct: false },
      {
        text: "the OS switches to another job when one job waits for I/O",
        correct: true,
      },
      { text: "it removes the need for main memory", correct: false },
    ],
  },

  // ===== Revision Sheet =====
  {
    question:
      "What acts as an intermediary between the computer user and the hardware?",
    answers: [
      { text: "Compiler", correct: false },
      { text: "Operating System", correct: true },
      { text: "Application Program", correct: false },
      { text: "Hardware", correct: false },
    ],
  },
  {
    question: "Which of the following is an example of an operating system?",
    answers: [
      { text: "Compiler", correct: false },
      { text: "Database", correct: false },
      { text: "Linux", correct: true },
      { text: "Browser", correct: false },
    ],
  },
  {
    question:
      "Which of the following is a primary goal of an operating system?",
    answers: [
      { text: "Make the computer system convenient to use", correct: false },
      { text: "Execute user programs efficiently", correct: false },
      { text: "Use hardware in an efficient manner", correct: false },
      { text: "All of the above", correct: true },
    ],
  },
  {
    question: "Which memory is closest to the CPU?",
    answers: [
      { text: "Hard disk", correct: false },
      { text: "RAM", correct: false },
      { text: "Cache", correct: true },
      { text: "Optical disk", correct: false },
    ],
  },
  {
    question:
      "In the storage hierarchy, which memory is the fastest and smallest, located inside the CPU?",
    answers: [
      { text: "RAM", correct: false },
      { text: "Cache", correct: false },
      { text: "Registers", correct: true },
      { text: "SSD", correct: false },
    ],
  },
  {
    question: "A system call is used to:",
    answers: [
      { text: "Access hardware directly", correct: false },
      { text: "Request services from the OS", correct: true },
      { text: "Compile programs", correct: false },
      { text: "Load applications", correct: false },
    ],
  },

  // ===== Tutorial 1 - True / False (two options only) =====
  {
    question:
      "True or False: The operating system manages hardware resources and coordinates their use among applications and users.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: The ALU is responsible for fetching and decoding instructions.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: Secondary storage, such as an HDD or SSD, is used for long-term data storage.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: The control bus carries the actual data being transferred between the CPU and memory.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question: "True or False: A keyboard is an example of an input device.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: The bootstrap program runs after the operating system has finished loading.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: The CPU and I/O devices can operate concurrently.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: A device controller has a local buffer that can temporarily hold data during transfer.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: When an interrupt occurs, the operating system never needs to save the CPU state.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: A trap or exception can be generated by software because of an error or a user request.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },

  // ===== Tutorial 2 - True / False (two options only) =====
  {
    question:
      "True or False: In synchronous I/O, the CPU can overlap several I/O operations.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: Polling the device in a wait loop wastes CPU cycles.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: In asynchronous I/O, control returns to the user program immediately after the I/O starts.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: A system call is a way for the operating system to request a service from a user program.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: In a DMA transfer, the CPU first programs the DMA controller with an address, a count and control information.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: DMA is mainly used for slow devices such as keyboards.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: ROM is typically volatile, while RAM is nonvolatile.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: A cache is usually smaller than the storage it caches.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: In symmetric multiprocessing (SMP), one master CPU assigns tasks to slave CPUs.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: In timesharing, the CPU switches between users' programs so quickly that each user feels the program is running at the same time.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },

  // ===== Revision Sheet - True / False (two options only) =====
  {
    question:
      "True or False: An operating system is primarily a resource allocator.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: The active state means a process is installed on the computer.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question: "True or False: An operating system is interrupt-driven.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question: "True or False: Cache memory is slower than RAM.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: The interrupt vector contains the addresses of all the service routines.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question: "True or False: User programs run in kernel mode.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: During an interrupt, the OS does not need to save the state of the CPU.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question: "True or False: Multiprogramming increases CPU utilization.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question: "True or False: RAM is typically nonvolatile.",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
    ],
  },
  {
    question:
      "True or False: A running process can be interrupted by an I/O request.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },
  {
    question:
      "True or False: Asynchronous I/O allows the CPU to do other work while waiting for I/O to finish.",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ],
  },

  // ===== Find and correct the mistake (4 options) =====
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "The operating system runs in user mode to access all hardware."',
    answers: [
      {
        text: "The operating system runs in user mode to access no hardware.",
        correct: false,
      },
      {
        text: "The operating system runs in kernel mode to access all hardware.",
        correct: true,
      },
      {
        text: "The application runs in kernel mode to access all hardware.",
        correct: false,
      },
      {
        text: "The operating system runs in safe mode to access all hardware.",
        correct: false,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "ROM is volatile memory that loses data when power is off."',
    answers: [
      {
        text: "Cache is non-volatile memory that loses data when power is off.",
        correct: false,
      },
      {
        text: "RAM is volatile memory that loses data when power is off.",
        correct: true,
      },
      {
        text: "ROM is non-volatile memory that loses data when power is off.",
        correct: false,
      },
      {
        text: "RAM is non-volatile memory that loses data when power is off.",
        correct: false,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "Asynchronous I/O means the CPU must wait until I/O finishes."',
    answers: [
      {
        text: "Synchronous I/O means the CPU continues other tasks while I/O runs.",
        correct: false,
      },
      {
        text: "Synchronous I/O means the CPU must wait until I/O finishes.",
        correct: true,
      },
      {
        text: "Asynchronous I/O means the CPU must wait until I/O starts.",
        correct: false,
      },
      {
        text: "Asynchronous I/O means the CPU must poll the device until I/O finishes.",
        correct: false,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "Multiprogramming allows only one process in memory at a time."',
    answers: [
      {
        text: "Multiprogramming allows only one process in memory but many CPUs.",
        correct: false,
      },
      {
        text: "Multiprocessing allows only one process in memory at a time.",
        correct: false,
      },
      {
        text: "Multiprogramming allows only one CPU in the system at a time.",
        correct: false,
      },
      {
        text: "Multiprogramming allows multiple processes in memory at a time.",
        correct: true,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "A process is passive and a program is active."',
    answers: [
      { text: "A program is passive; a process is active.", correct: true },
      {
        text: "A process is a file stored on disk; a program is in memory.",
        correct: false,
      },
      { text: "A program and a process are both passive.", correct: false },
      { text: "A program and a process are both active.", correct: false },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "Kernel mode is used for regular user applications."',
    answers: [
      {
        text: "User mode is used for regular user applications.",
        correct: true,
      },
      {
        text: "Safe mode is used for regular user applications.",
        correct: false,
      },
      { text: "User mode is used for the operating system.", correct: false },
      {
        text: "Kernel mode is used for regular user applications with limited privileges.",
        correct: false,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "Deadlock prevention means the OS allows deadlock to occur and then fixes it."',
    answers: [
      {
        text: "Deadlock prevention means the OS fixes deadlock after it occurs.",
        correct: false,
      },
      {
        text: "Deadlock detection means the OS stops deadlock from ever occurring.",
        correct: false,
      },
      {
        text: "Deadlock prevention means the OS allows deadlock to occur and then ignores it.",
        correct: false,
      },
      {
        text: "Deadlock detection means the OS allows deadlock to occur and then fixes it.",
        correct: true,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "In symmetric multiprocessing, one CPU is the master and controls all others."',
    answers: [
      {
        text: "In asymmetric multiprocessing, all CPUs are peers and equal.",
        correct: false,
      },
      {
        text: "In symmetric multiprocessing, one CPU is the slave and controls all others.",
        correct: false,
      },
      {
        text: "In asymmetric multiprocessing, one CPU is the master and controls all others.",
        correct: true,
      },
      {
        text: "In symmetric multiprocessing, no CPU runs the operating system.",
        correct: false,
      },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "Caching makes data access slower by adding extra steps."',
    answers: [
      { text: "Caching makes data access slower but cheaper.", correct: false },
      { text: "Caching makes the disk larger.", correct: false },
      { text: "Caching makes data storage permanent.", correct: false },
      { text: "Caching makes data access faster.", correct: true },
    ],
  },
  {
    question:
      'Find the mistake and choose the correct version of this sentence: "The bootstrap program is stored in main memory (RAM)."',
    answers: [
      {
        text: "The bootstrap program is stored in the CPU cache.",
        correct: false,
      },
      { text: "The bootstrap program is stored in ROM.", correct: true },
      {
        text: "The bootstrap program is stored in the keyboard.",
        correct: false,
      },
      {
        text: "The bootstrap program is stored in a user application.",
        correct: false,
      },
    ],
  },

  // ===== Complete the sentences - Tutorial 1 (User Text Input) =====
  {
    question:
      "Complete the sentence: An operating system acts as an ______ between computer users and the underlying hardware.",
    type: "fill",
    acceptedAnswers: ["intermediary"],
    displayAnswer: "intermediary",
  },
  {
    question:
      "Complete the sentence: The operating system is a resource ______ that manages computer resources and handles conflicting requests.",
    type: "fill",
    acceptedAnswers: ["allocator"],
    displayAnswer: "allocator",
  },
  {
    question:
      "Complete the sentence: The ______ is the CPU component responsible for arithmetic and logical operations.",
    type: "fill",
    acceptedAnswers: [
      "alu",
      "arithmetic logic unit",
      "alu (arithmetic logic unit)",
    ],
    displayAnswer: "ALU (Arithmetic Logic Unit)",
  },
  {
    question:
      "Complete the sentence: The ______ controls the execution of instructions and coordinates the activities of CPU components.",
    type: "fill",
    acceptedAnswers: ["cu", "control unit", "control unit (cu)"],
    displayAnswer: "Control Unit (CU)",
  },
  {
    question:
      "Complete the sentence: ______ is temporary storage used for running programs and data.",
    type: "fill",
    acceptedAnswers: ["ram", "main memory", "main memory (ram)"],
    displayAnswer: "Main memory (RAM)",
  },
  {
    question:
      "Complete the sentence: The ______ carries the addresses of data or instructions between components.",
    type: "fill",
    acceptedAnswers: ["address bus"],
    displayAnswer: "address bus",
  },
  {
    question:
      "Complete the sentence: The ______ program initializes the computer hardware and loads the operating system kernel.",
    type: "fill",
    acceptedAnswers: ["bootstrap", "bootstrap program"],
    displayAnswer: "bootstrap",
  },
  {
    question:
      "Complete the sentence: A ______ is hardware that manages communication between the computer system and a particular type of I/O device.",
    type: "fill",
    acceptedAnswers: ["device controller"],
    displayAnswer: "device controller",
  },
  {
    question:
      "Complete the sentence: An ______ is a signal or event that notifies the CPU that an operation requires attention.",
    type: "fill",
    acceptedAnswers: ["interrupt"],
    displayAnswer: "interrupt",
  },
  {
    question:
      "Complete the sentence: An Interrupt Service Routine (ISR) is operating-system code designed to handle a particular ______.",
    type: "fill",
    acceptedAnswers: ["interrupt"],
    displayAnswer: "interrupt",
  },

  // ===== Complete the sentences - Tutorial 2 (User Text Input) =====
  {
    question:
      "Complete the sentence: In ______ I/O, also called blocking I/O, control returns to the program only when the I/O is complete.",
    type: "fill",
    acceptedAnswers: ["synchronous"],
    displayAnswer: "synchronous",
  },
  {
    question:
      "Complete the sentence: The OS keeps a ______ table that records the type, address and state of each I/O device.",
    type: "fill",
    acceptedAnswers: ["device-status", "device status"],
    displayAnswer: "device-status",
  },
  {
    question:
      "Complete the sentence: When an interrupt occurs, the CPU transfers control to the ______, a special piece of code connected with the interrupt vector.",
    type: "fill",
    acceptedAnswers: [
      "isr",
      "interrupt service routine",
      "interrupt service routine (isr)",
    ],
    displayAnswer: "interrupt service routine (ISR)",
  },
  {
    question:
      "Complete the sentence: The ______ is a CPU register that stores the address of the next instruction to execute.",
    type: "fill",
    acceptedAnswers: ["program counter", "pc"],
    displayAnswer: "program counter",
  },
  {
    question:
      "Complete the sentence: A byte is ___ bits, so a 64-bit word is ___ bytes.",
    type: "fill",
    acceptedAnswers: ["8, 8", "8,8"],
    displayAnswer: "8, 8",
  },
  {
    question:
      "Complete the sentence: A disk surface is logically divided into ______, which are subdivided into ______.",
    type: "fill",
    acceptedAnswers: ["tracks, sectors", "tracks,sectors"],
    displayAnswer: "tracks, sectors",
  },
  {
    question:
      "Complete the sentence: Storage systems are organized in a hierarchy according to speed, cost and ______.",
    type: "fill",
    acceptedAnswers: ["size"],
    displayAnswer: "size",
  },
  {
    question:
      "Complete the sentence: When the requested data is not found in the cache, it is ______ to the cache and used there.",
    type: "fill",
    acceptedAnswers: ["loaded", "brought", "loaded (brought)"],
    displayAnswer: "loaded (brought)",
  },
  {
    question:
      "Complete the sentence: In ______ multiprocessing, all CPUs are peers and the OS decides which process runs on which CPU.",
    type: "fill",
    acceptedAnswers: ["symmetric"],
    displayAnswer: "symmetric",
  },
  {
    question:
      "Complete the sentence: Multiprogramming keeps several ______ in main memory so the CPU always has something to execute.",
    type: "fill",
    acceptedAnswers: ["jobs", "processes", "jobs (processes)"],
    displayAnswer: "jobs (processes)",
  },

  // ===== Complete the sentences - Revision Sheet (User Text Input) =====
  {
    question:
      "Complete the sentence: The operating system acts as an intermediary between the ______ and the ______.",
    type: "fill",
    acceptedAnswers: [
      "user, computer hardware",
      "user,computer hardware",
      "user, hardware",
    ],
    displayAnswer: "user, computer hardware",
  },
  {
    question:
      "Complete the sentence: The bootstrap program is stored in ______ and is responsible for ______.",
    type: "fill",
    acceptedAnswers: [
      "rom, loading the operating system",
      "rom,loading the operating system",
      "rom, loading the os",
    ],
    displayAnswer: "ROM, loading the operating system",
  },
  {
    question:
      "Complete the sentence: A program becomes a process when it ______.",
    type: "fill",
    acceptedAnswers: [
      "starts execution",
      "becomes active",
      "starts execution (becomes active)",
    ],
    displayAnswer: "starts execution (becomes active)",
  },
  {
    question:
      "Complete the sentence: The two main modes of CPU operation are ______ mode and ______ mode.",
    type: "fill",
    acceptedAnswers: ["user, kernel", "user,kernel"],
    displayAnswer: "user, kernel",
  },
  {
    question:
      "Complete the sentence: In asynchronous I/O, the CPU ______ while the I/O operation is in progress.",
    type: "fill",
    acceptedAnswers: ["executes other tasks"],
    displayAnswer: "executes other tasks",
  },
  {
    question:
      "Complete the sentence: Multiprogramming increases CPU efficiency by ______.",
    type: "fill",
    acceptedAnswers: ["executing multiple jobs"],
    displayAnswer: "executing multiple jobs",
  },
  {
    question:
      "Complete the sentence: The system bus connects the ______, ______, and ______.",
    type: "fill",
    acceptedAnswers: [
      "cpu, memory, i/o devices",
      "cpu,memory,i/o devices",
      "cpu, memory, io devices",
    ],
    displayAnswer: "CPU, memory, I/O devices",
  },
  {
    question: "Complete the sentence: A dual-core processor means ______.",
    type: "fill",
    acceptedAnswers: ["two cpu cores on one chip", "two cores on one chip"],
    displayAnswer: "two CPU cores on one chip",
  },
  {
    question:
      "Complete the sentence: The operating system is said to be ______-driven because it reacts to signals from hardware or software.",
    type: "fill",
    acceptedAnswers: ["interrupt"],
    displayAnswer: "interrupt",
  },
  {
    question: "Complete the sentence: Deadlock occurs when ______.",
    type: "fill",
    acceptedAnswers: [
      "two or more processes wait for each other's resources",
      "two or more processes wait for each other",
    ],
    displayAnswer: "two or more processes wait for each other's resources",
  },
  // ===== Name the definition (User Text Input) =====
  {
    question:
      "Which term matches this definition? A program that initializes hardware and loads the operating system during startup.",
    type: "fill",
    acceptedAnswers: ["bootstrap program", "bootstrap"],
    displayAnswer: "Bootstrap Program",
  },
  {
    question:
      "Which term matches this definition? A temporary storage area that keeps frequently used data for faster access.",
    type: "fill",
    acceptedAnswers: ["cache", "cache memory"],
    displayAnswer: "Cache",
  },
  {
    question:
      "Which term matches this definition? A hardware signal that temporarily stops CPU execution to handle an event.",
    type: "fill",
    acceptedAnswers: ["interrupt"],
    displayAnswer: "Interrupt",
  },
  {
    question:
      "Which term matches this definition? Memory that loses its contents (running programs) when power is turned off.",
    type: "fill",
    acceptedAnswers: ["ram", "main memory"],
    displayAnswer: "RAM",
  },
  {
    question:
      "Which term matches this definition? A unit of work within the system; an active program.",
    type: "fill",
    acceptedAnswers: ["process"],
    displayAnswer: "Process",
  },
  {
    question:
      "Which term matches this definition? A system that uses multiple CPUs sharing one memory.",
    type: "fill",
    acceptedAnswers: ["multiprocessor system", "multiprocessor"],
    displayAnswer: "Multiprocessor System",
  },
  {
    question:
      "Which term matches this definition? The smallest, fastest type of memory used to store temporary data inside the CPU.",
    type: "fill",
    acceptedAnswers: ["register", "registers"],
    displayAnswer: "Register",
  },
  {
    question:
      "Which term matches this definition? The CPU mode that allows full hardware access and executes privileged instructions.",
    type: "fill",
    acceptedAnswers: ["kernel mode", "kernel"],
    displayAnswer: "Kernel Mode",
  },
  {
    question:
      "Which term matches this definition? A table that holds the addresses of all interrupt service routines.",
    type: "fill",
    acceptedAnswers: ["interrupt vector"],
    displayAnswer: "Interrupt Vector",
  },
];

// QUIZ STATE VARS

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function normalizeAnswer(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s+/g, " ");
}

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;

  // todo: explain this in a second
  answerContanier.innerHTML = "";

  if (currentQuestion.type === "fill") {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type your answer here...";
    input.classList.add("fill-input");
    input.autocomplete = "off";

    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Submit";
    submitBtn.classList.add("answer-btn", "submit-fill-btn");

    const feedback = document.createElement("p");
    feedback.classList.add("fill-feedback");

    submitBtn.addEventListener("click", () => {
      submitFillAnswer(input, submitBtn, feedback, currentQuestion);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        submitFillAnswer(input, submitBtn, feedback, currentQuestion);
      }
    });

    answerContanier.appendChild(input);
    answerContanier.appendChild(submitBtn);
    answerContanier.appendChild(feedback);
    input.focus();
  } else {
    currentQuestion.answers.forEach((answer) => {
      const button = document.createElement("button");
      button.textContent = answer.text;
      button.classList.add("answer-btn");

      // what is dataset?
      button.dataset.correct = answer.correct;

      button.addEventListener("click", selectAnswer);

      answerContanier.appendChild(button);
    });
  }

  progressBar.style.width =
    (currentQuestionIndex / quizQuestions.length) * 100 + "%";
}

function submitFillAnswer(input, submitBtn, feedback, currentQuestion) {
  if (answersDisabled) return;

  const userVal = normalizeAnswer(input.value);
  if (!userVal) return;

  answersDisabled = true;
  input.disabled = true;
  submitBtn.disabled = true;

  const accepted = (currentQuestion.acceptedAnswers || []).map(normalizeAnswer);
  const isCorrect = accepted.includes(userVal);

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
    input.classList.add("correct");
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    input.classList.add("incorrect");
    feedback.textContent = `Incorrect! Correct answer: ${currentQuestion.displayAnswer}`;
    feedback.style.color = "crimson";
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1100);
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // todo: explain this in a second
  Array.from(answerContanier.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 500);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect You Are a Genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great Jop! You Know Your Stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Great effort! Keep Learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not Bad! Try Again To Improve!";
  } else {
    resultMessage.textContent = "Keep Studying! You Will Get Better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
