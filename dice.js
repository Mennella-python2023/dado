let totalScore = 0;

// --- SCENA ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// --- LUCE ---
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(3, 5, 8);
scene.add(light);

// --- DADO PIÙ GRANDE ---
const geometry = new THREE.BoxGeometry(3, 3, 3);

const materials = [
    new THREE.MeshBasicMaterial({ map: createDiceFace(3) }), // RIGHT
    new THREE.MeshBasicMaterial({ map: createDiceFace(4) }), // LEFT
    new THREE.MeshBasicMaterial({ map: createDiceFace(1) }), // TOP
    new THREE.MeshBasicMaterial({ map: createDiceFace(6) }), // BOTTOM
    new THREE.MeshBasicMaterial({ map: createDiceFace(5) }), // FRONT
    new THREE.MeshBasicMaterial({ map: createDiceFace(2) })  // BACK
];


const dice = new THREE.Mesh(geometry, materials);
scene.add(dice);

camera.position.z = 6;

// --- STATI ---
let isSpinning = false;      // fase 1: giro libero
let isAligning = false;      // fase 2: allineamento finale
let rotationSpeed = 0;

// --- ROTAZIONI FINALI PER OGNI FACCIA ---
const finalRotations = {
    6: { x: -Math.PI/2, y: 0, z: 0 },      // TOP verso la camera
    2: { x: 0, y: Math.PI, z: 0 },         // BACK verso la camera
    3: { x: 0, y: -Math.PI/2, z: 0 },      // RIGHT verso la camera
    4: { x: 0, y: Math.PI/2, z: 0 },       // LEFT verso la camera
    5: { x: 0, y: 0, z: 0 },               // FRONT verso la camera
    1: { x: Math.PI/2, y: 0, z: 0 }        // BOTTOM verso la camera
};


// --- LANCIO ---
function rollDice() {
    if (isSpinning || isAligning) return;

    isSpinning = true;
    rotationSpeed = 0.3;

    // 1) Gira liberamente per un po'
    setTimeout(() => {
        // ferma la rotazione continua
        isSpinning = false;
        rotationSpeed = 0;

        // 2) Estrai risultato
        const result = Math.floor(Math.random() * 6) + 1;
        const target = finalRotations[result];

        // 3) Avvia fase di allineamento
        isAligning = true;
        alignToTarget(target, result);

    }, 1000);
}

// --- ALLINEAMENTO FINALE ---
function alignToTarget(target, result) {
    function step() {
        if (!isAligning) return;

        dice.rotation.x += (target.x - dice.rotation.x) * 0.25;
        dice.rotation.y += (target.y - dice.rotation.y) * 0.25;
        dice.rotation.z += (target.z - dice.rotation.z) * 0.25;

        const dx = Math.abs(dice.rotation.x - target.x);
        const dy = Math.abs(dice.rotation.y - target.y);
        const dz = Math.abs(dice.rotation.z - target.z);

        if (dx < 0.02 && dy < 0.02 && dz < 0.02) {
            dice.rotation.x = target.x;
            dice.rotation.y = target.y;
            dice.rotation.z = target.z;

            isAligning = false;
            updateScore(result);
            return;
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// --- PUNTEGGIO CUMULATIVO ---
function updateScore(value) {
    totalScore += value;
    document.getElementById("result").innerText =
        "Score: " + value + " | Tot: " + totalScore;
}

// --- ANIMAZIONE ---
function animate() {
    requestAnimationFrame(animate);

    if (isSpinning) {
        dice.rotation.x += rotationSpeed;
        dice.rotation.y += rotationSpeed * 0.7;
    }

    renderer.render(scene, camera);
}
animate();

// --- BOTTONE ---
document.getElementById("rollButton").addEventListener("click", rollDice);

// --- RESIZE ---
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
