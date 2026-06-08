// arrays for one peice

const agents = [
    "Luffy",
    "Zoro",
    "Sanji",
    "Nami",
    "Robin"
];

const locations = [
    "Wano",
    "Egghead",
    "Dressrosa",
    "Whole Cake Island",
    "Elbaf"
];

const weapons = [
    "Gear 5",
    "Enma",
    "Clima-Tact",
    "Raid Suit",
    "Hana Hana no Mi"
];

const objectives = [
    "Defeat a Yonko",
    "Find a Road Poneglyph",
    "Rescue a Crew Member",
    "Protect the Thousand Sunny",
    "Gather Secret Intel"
];

const risks = [
    "Low",
    "Medium",
    "High",
    "Extreme"
];



let selectedAgent = "";
let selectedLocation = "";
let selectedWeapon = "";
let selectedObjective = "";
let selectedRisk = "";


let agentIndex = 0;
let locationIndex = 0;
let weaponIndex = 0;
let objectiveIndex = 0;
let riskIndex = 0;


function changeAgent() {
    selectedAgent = agents[agentIndex];

    document.getElementById("agent").textContent = selectedAgent;

    agentIndex++;

    if (agentIndex >= agents.length) {
        agentIndex = 0;
    }
}

document.getElementById("agentBtn").addEventListener("click", changeAgent);

//array for location
function changeLocation() {
    selectedLocation = locations[locationIndex];

    document.getElementById("location").textContent = selectedLocation;

    locationIndex++;

    if (locationIndex >= locations.length) {
        locationIndex = 0;
    }
}

document.getElementById("locationBtn").addEventListener("click", changeLocation);

function changeWeapon() {
    selectedWeapon = weapons[weaponIndex];

    document.getElementById("weapon").textContent = selectedWeapon;

    weaponIndex++;

    if (weaponIndex >= weapons.length) {
        weaponIndex = 0;
    }
}

document.getElementById("weaponBtn").addEventListener("click", changeWeapon);

function changeRisk() {
    selectedRisk = risks[riskIndex];

    document.getElementById("risk").textContent = selectedRisk;

    riskIndex++;

    if (riskIndex >= risks.length) {
        riskIndex = 0;
    }
}

document.getElementById("riskBtn").addEventListener("click", changeRisk);

function changeObjective() {
    selectedObjective = objectives[objectiveIndex];

    document.getElementById("objective").textContent = selectedObjective;

    objectiveIndex++;

    if (objectiveIndex >= objectives.length) {
        objectiveIndex = 0;
    }
}

document.getElementById("objectiveBtn").addEventListener("click", changeObjective);




function generateMission() {

    if (
        selectedAgent === "" ||
        selectedLocation === "" ||
        selectedWeapon === "" ||
        selectedObjective === "" ||
        selectedRisk === ""
    ) {
        document.getElementById("briefing").innerHTML =
            "<h3>Please complete all the missions first!</h3>";

        return;
    }

    document.getElementById("briefing").innerHTML = `
        <h2>MISSION BRIEFING</h2>

        <p><strong>Agent:</strong> ${selectedAgent}</p>

        <p><strong>Location:</strong> ${selectedLocation}</p>

        <p><strong>Weapon:</strong> ${selectedWeapon}</p>

        <p><strong>Objective:</strong> ${selectedObjective}</p>

        <p><strong>Risk Level:</strong> ${selectedRisk}</p>

        <p>
            The Straw Hat Pirates have assigned
            ${selectedAgent} to travel to ${selectedLocation}.
            Your mission is to ${selectedObjective}
            using ${selectedWeapon}.
            Risk Level: ${selectedRisk}.
        </p>
    `;
}

document.getElementById("launchBtn")
    .addEventListener("click", generateMission);