const portfolioData = {
  name: "James Mwaura",
  title: "Electrical Engineering Student · SPU",
  profilePhoto: "student-portrait.png",
  bio: "Hi, I'm James Mwaura, an electrical engineering student at Seattle Pacific University. My interests include power systems and renewable energy, embedded systems and robotics, and circuit and PCB design. I would like to work on projects such as renewable energy systems, electronic controls, and power electronics. I enjoy building and testing circuits and applying what I learn to practical engineering problems.",
  email: "James.mwaura204@gmail.com",
  phone: "",
  linkedin: "", // Add your actual LinkedIn profile URL here; generic homepage link removed.
  github: "https://github.com/MwauraJames197",
  resume: "student-resume.pdf",
  contactText: "Feel free to reach out for project collaborations, internship inquiries, or just to connect.",
  projects: [
    {
      title: "SupaKool — Hydroelectric Mini-Fridge",
      tag: "Senior Design",
      status: "In Progress",
      description: "Developing a refrigerator powered by flowing water with a team of three electrical and two mechanical engineering students. The proposed system combines a turbine and generator, charging electronics, battery storage, and power conversion to supply the refrigerator.",
      contributions: [
        "Analyzed generator requirements using stream measurements and estimated efficiency.",
        "Investigated charge controller and battery requirements for the electrical system.",
        "Contributed to the electrical system architecture and engineering design documentation."
      ],
      progress: "Component evaluation and initial electrical testing are underway. Full-system operation and cooling performance have not yet been verified."
    },
    {
      title: "Sallen-Key Bandpass Filter",
      tag: "Circuit Design",
      description: "Designed and tested a Sallen-Key bandpass filter tuned around 17 kHz. The project included breadboarding, frequency response testing, peak detection, and comparator behavior verification.",
      image: "IMG_7612.jpg",
      details: ["IMG_7530.jpg", "IMG_7614.jpg"],
      github: "#"
    },
    {
      title: "Gravity Light Power Monitoring System",
      tag: "Embedded Systems",
      description: "Built the monitoring subsystem for a gravity-powered light project using an Arduino Nano R4, OLED display, and INA219 sensors to measure voltage, current, power, and estimated runtime.",
      image: "gravity-light.jpg",
      details: ["gravity-light-1.jpg", "gravity-light-2.jpg"],
      github: "#"
    },
    {
      title: "Pico RC Fire Truck",
      tag: "Robotics",
      description: "Developed an RC fire truck system using a Raspberry Pi Pico W, motor control, servos, ultrasonic sensing, and wireless controller input for movement and obstacle detection.",
      image: "pico-firetruck.jpg",
      details: ["firetruck-1.jpg", "firetruck-2.jpg"],
      github: "#"
    },
    {
      title: "Power PCB Assembly",
      tag: "PCB Design",
      description: "Assembled and documented a custom power PCB, including component placement, soldering, board inspection, and preparation for electrical testing.",
      image: "power-pcb.jpg",
      details: ["pcb-1.jpg", "pcb-2.jpg"],
      github: "#"
    }
  ],
  education: [
    {
      school: "Seattle Pacific University",
      degree: "B.S. Electrical Engineering",
      date: "Expected June 2027"
    }
  ],
  certifications: [
    {
      name: "SOLIDWORKS Electrical Design Associate",
      issuer: "SOLIDWORKS / Dassault Systèmes",
      date: "October 14, 2026",
      url: "solidworks-certificate.pdf"
    }
  ],
  employment: [
    {
      title: "Open to internship and co-op opportunities",
      place: "Electrical Engineering / Embedded Systems / Power Systems",
      date: "Current"
    }
  ],
  skills: [
    "C++", "JavaScript", "Multisim", "MATLAB", "Circuit Design", "Signal Processing", "PCB Design",
    "Power Systems", "Breadboarding", "Oscilloscopes", "Filter Design", "Arduino", "Raspberry Pi Pico", "SOLIDWORKS"
  ]
};
