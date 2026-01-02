function createDiceFace(number) {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const colors = {
    1: "#FF1744", // rosso neon
    2: "#FF6D00", // arancione acceso
    3: "#FFEA00", // giallo brillante
    4: "#00E676", // verde lime neon
    5: "#2979FF", // blu elettrico
    6: "#D500F9"  // viola neon
};


    ctx.fillStyle = colors[number];
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = "black";
    const r = size * 0.08;

    const positions = {
        1: [[0.5, 0.5]],
        2: [[0.25, 0.25], [0.75, 0.75]],
        3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
        4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
        5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
        6: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.5], [0.75, 0.5], [0.25, 0.75], [0.75, 0.75]]
    };

    positions[number].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x * size, y * size, r, 0, Math.PI * 2);
        ctx.fill();
    });

    return new THREE.CanvasTexture(canvas);
}
