const originalProblems = [
  {
    type: "engine",
    title: "Low Power Output",
    problem: "The motorcycle feels weak during acceleration.",
    solution: "Clean the air filter, check spark plug, and ensure proper fuel mixture."
  },
  {
    type: "service",
    title: "Oil Change Interval",
    problem: "Uncertain when to perform the next oil change.",
    solution: "Recommended every 2,000–2,500 km using 10W-30 motorcycle oil."
  },
  {
    type: "electrical",
    title: "Battery Drains Quickly",
    problem: "Battery discharges overnight or after short rides.",
    solution: "Check for parasitic draw, ensure the regulator/rectifier is working properly."
  },
  {
    type: "brakes",
    title: "Brake Lever Feels Soft",
    problem: "Lever travel increases or braking feels weak.",
    solution: "Bleed the brake lines and replace the brake fluid if it's dark or old."
  },
  {
    type: "engine",
    title: "Excessive Vibration",
    problem: "Strong vibrations at mid-range RPM.",
    solution: "Tighten engine mounts and check for misaligned chain tension."
  },
  {
    type: "service",
    title: "Chain Noise",
    problem: "Rattling or clicking noise from the rear area.",
    solution: "Clean and lubricate the chain, maintain proper slack (20–30mm)."
  },
];

let allProblems = [...originalProblems];

function loadUserProblems() {
  const userProblems = localStorage.getItem("userProblems");
  if (userProblems) {
    try {
      const parsedProblems = JSON.parse(userProblems);
    
      allProblems = [...originalProblems, ...parsedProblems];
    } catch (error) {
      console.error("Error loading user problems:", error);
      allProblems = [...originalProblems];
    }
  }
}

const grid = document.getElementById("problemsGrid");
const filter = document.getElementById("typeFilter");

function displayProblems(type = "all") {
  grid.innerHTML = "";
  const filtered = type === "all" ? allProblems : allProblems.filter(p => p.type === type);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("problem-card");

    const title = document.createElement("h3");
    title.textContent = p.title;

    const text = document.createElement("p");
    text.textContent = p.problem;

    card.append(title, text);
    grid.appendChild(card);

    card.addEventListener("mouseenter", () => {
      title.textContent = "Solution:";
      text.textContent = p.solution;
    });
    card.addEventListener("mouseleave", () => {
      title.textContent = p.title;
      text.textContent = p.problem;
    });
  });
}

filter.addEventListener("change", e => displayProblems(e.target.value));

loadUserProblems();
displayProblems();

document.getElementById("problemForm").addEventListener("submit", e => {
  e.preventDefault();
  const type = document.getElementById("problemType").value;
  const problem = document.getElementById("problemText").value.trim();
  const solution = document.getElementById("solutionText").value.trim() || "No solution provided yet.";

  if (!problem) {
    alert("Please describe the problem.");
    return;
  }

  const newProblem = { 
    type, 
    title: "User Reported Issue", 
    problem, 
    solution 
  };
  
  allProblems.push(newProblem);
  
  const userProblems = allProblems.filter(p => p.title === "User Reported Issue");
  localStorage.setItem("userProblems", JSON.stringify(userProblems));

  const currentFilter = filter.value;
  displayProblems(currentFilter);
  
  e.target.reset();
  
  alert("Problem added successfully!");
});

document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("show");
});