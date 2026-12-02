const canvas = document.getElementById("pantalla");
const ctx = canvas.getContext("2d");

const instagram = document.getElementById("instagram");
const textoInferior = document.getElementById("textoInferior");

// Dimensiones de la animación
canvas.width = 900;
canvas.height = 650;

const W = canvas.width;
const H = canvas.height;

const columnas = 120;
const filas = 87;

const cw = W / columnas;
const ch = H / filas;

const caracteres = " .,:;irsXA253hMHGS#9B&@";

let inicio = performance.now();
let particulas = [];

// Función para generar números aleatorios
function aleatorio(min, max) {
    return Math.random() * (max - min) + min;
}

// ======================================
// 1. CREAR PARTÍCULAS
// ======================================

for (let i = 0; i < 180; i++) {

    particulas.push({
        x: aleatorio(0, W),
        y: aleatorio(0, H),
        velocidad: aleatorio(0.3, 1.4),
        tamano: aleatorio(0.5, 2),
        opacidad: aleatorio(0.2, 0.9),
        color: Math.random() > 0.5 ? "255,70,60" : "70,170,255"
    });
}

// ======================================
// 2. CREAR LA ROSA
// ======================================

const dibujo = document.createElement("canvas");

dibujo.width = columnas;
dibujo.height = filas;

const dctx = dibujo.getContext("2d");

function crearRosa() {

    dctx.clearRect(0, 0, columnas, filas);

    // Tallo
    const tallo = dctx.createLinearGradient(49, 38, 65, 85);

    tallo.addColorStop(0, "#aaffad");
    tallo.addColorStop(0.5, "#19b957");
    tallo.addColorStop(1, "#07552a");

    dctx.strokeStyle = tallo;
    dctx.lineWidth = 3;

    dctx.beginPath();
    dctx.moveTo(61, 39);
    dctx.bezierCurveTo(58, 53, 65, 67, 56, 84);
    dctx.stroke();

    // Hoja izquierda
    const hoja1 = dctx.createLinearGradient(37, 50, 57, 63);

    hoja1.addColorStop(0, "#aaff9d");
    hoja1.addColorStop(0.5, "#16c45c");
    hoja1.addColorStop(1, "#08732d");

    dctx.fillStyle = hoja1;

    dctx.beginPath();
    dctx.moveTo(59, 57);
    dctx.bezierCurveTo(45, 45, 35, 48, 36, 57);
    dctx.bezierCurveTo(42, 66, 52, 65, 59, 57);
    dctx.fill();

    // Hoja derecha
    const hoja2 = dctx.createLinearGradient(59, 62, 82, 70);

    hoja2.addColorStop(0, "#a5ff9c");
    hoja2.addColorStop(1, "#087c36");

    dctx.fillStyle = hoja2;

    dctx.beginPath();
    dctx.moveTo(60, 66);
    dctx.bezierCurveTo(73, 51, 84, 55, 83, 65);
    dctx.bezierCurveTo(78, 74, 68, 72, 60, 66);
    dctx.fill();

    // Nervaduras de las hojas
    dctx.strokeStyle = "#a5ffb4";
    dctx.lineWidth = 0.7;

    dctx.beginPath();
    dctx.moveTo(38, 55);
    dctx.lineTo(57, 58);

    dctx.moveTo(63, 66);
    dctx.lineTo(80, 62);

    dctx.stroke();

    // Pequeñas espinas del tallo
    dctx.strokeStyle = "#75e98b";
    dctx.lineWidth = 1;

    dctx.beginPath();
    dctx.moveTo(59, 72);
    dctx.lineTo(54, 68);

    dctx.moveTo(61, 48);
    dctx.lineTo(66, 45);
    dctx.stroke();

    // Pétalos exteriores
    const petalos = dctx.createRadialGradient(
        54, 21, 2,
        57, 25, 27
    );

    petalos.addColorStop(0, "#ffb1a0");
    petalos.addColorStop(0.3, "#ff4056");
    petalos.addColorStop(0.7, "#d90035");
    petalos.addColorStop(1, "#590019");

    dctx.fillStyle = petalos;

    dctx.beginPath();

    dctx.moveTo(60, 42);

    dctx.bezierCurveTo(38, 42, 27, 30, 34, 16);

    dctx.bezierCurveTo(36, 3, 49, 4, 53, 10);

    dctx.bezierCurveTo(59, -1, 78, 5, 81, 18);

    dctx.bezierCurveTo(91, 32, 73, 43, 60, 42);

    dctx.fill();

    // Pétalo izquierdo
    dctx.fillStyle = "#ff263f";

    dctx.beginPath();
    dctx.moveTo(58, 39);

    dctx.bezierCurveTo(40, 37, 31, 26, 39, 17);

    dctx.bezierCurveTo(47, 11, 52, 19, 58, 39);

    dctx.fill();

    // Pétalo derecho
    dctx.fillStyle = "#ed1748";

    dctx.beginPath();
    dctx.moveTo(59, 40);

    dctx.bezierCurveTo(75, 36, 82, 26, 76, 16);

    dctx.bezierCurveTo(70, 9, 65, 17, 59, 40);

    dctx.fill();

    // Pétalo central
    const centro = dctx.createLinearGradient(48, 12, 69, 34);

    centro.addColorStop(0, "#ffb0a0");
    centro.addColorStop(0.5, "#ff4164");
    centro.addColorStop(1, "#a90036");

    dctx.fillStyle = centro;

    dctx.beginPath();

    dctx.moveTo(47, 31);

    dctx.bezierCurveTo(41, 17, 52, 11, 59, 20);

    dctx.bezierCurveTo(71, 10, 77, 24, 64, 35);

    dctx.bezierCurveTo(58, 41, 51, 38, 47, 31);

    dctx.fill();

    // Espiral del centro de la rosa
    dctx.strokeStyle = "#ffd0a0";
    dctx.lineWidth = 1.5;

    dctx.beginPath();
    dctx.arc(58, 25, 5, 0, Math.PI * 1.7);
    dctx.stroke();

    // Brillos de los pétalos
    dctx.fillStyle = "#ffe0c2";

    dctx.fillRect(47, 17, 2, 2);
    dctx.fillRect(65, 16, 2, 2);
    dctx.fillRect(56, 20, 2, 2);
}

crearRosa();

// Obtener los colores de la rosa
const pixeles = dctx.getImageData(
    0, 0, columnas, filas
).data;

// ======================================
// 3. DIBUJAR PARTÍCULAS
// ======================================

function dibujarParticulas() {

    particulas.forEach(p => {

        p.y -= p.velocidad * 0.45;
        p.x += Math.sin(p.y * 0.03) * 0.4;

        if (p.y < 0) {
            p.y = H;
            p.x = aleatorio(0, W);
        }

        ctx.fillStyle =
            `rgba(${p.color},${p.opacidad})`;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.tamano,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });
}

// ======================================
// 4. LÍNEAS TECNOLÓGICAS
// ======================================

function dibujarLineas(tiempo) {

    for (let i = 0; i < 16; i++) {

        let y = (i * 48 + tiempo * 30) % H;

        ctx.strokeStyle = "rgba(255,70,60,0.10)";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }
}

// ======================================
// 5. COLORES DE LOS CARACTERES
// ======================================

function obtenerColor(r, g, b) {

    // Pétalos rojos
    if (r > g * 1.35 && r > b * 1.15) {

        return `rgb(${r},${Math.floor(g * 0.8)},${b})`;
    }

    // Hojas y tallo verdes
    if (g > r * 1.15 && g > b * 1.1) {

        return `rgb(${Math.floor(r * 0.8)},${g},${Math.floor(b * 0.8)})`;
    }

    // Detalles luminosos
    return `rgb(${r},${g},${b})`;
}

// ======================================
// 6. ANIMACIÓN ASCII
// ======================================

function dibujarRosa(progreso) {

    let filasVisibles = Math.floor(filas * progreso);

    ctx.font = "7px monospace";
    ctx.textBaseline = "top";

    for (let y = 0; y < filasVisibles; y++) {

        for (let x = 0; x < columnas; x++) {

            const pos = (y * columnas + x) * 4;

            const r = pixeles[pos];
            const g = pixeles[pos + 1];
            const b = pixeles[pos + 2];
            const a = pixeles[pos + 3];

            if (a < 20) continue;

            const brillo = (r + g + b) / 3;

            if (brillo < 15) continue;

            const indice = Math.floor(
                brillo / 255 * (caracteres.length - 1)
            );

            const caracter = caracteres[indice];

            ctx.fillStyle = obtenerColor(r, g, b);

            ctx.fillText(
                caracter,
                x * cw,
                y * ch
            );
        }
    }
}

// ======================================
// 7. DESTELLOS
// ======================================

function dibujarDestellos(tiempo) {

    if (tiempo < 3 || tiempo > 11) return;

    for (let i = 0; i < 5; i++) {

        const x = aleatorio(0, W);
        const y = aleatorio(0, H);

        ctx.fillStyle = "rgba(255,120,100,0.8)";

        ctx.fillRect(x, y, 2, 2);
    }
}

// ======================================
// 8. ANIMACIÓN PRINCIPAL
// ======================================

function animar(ahora) {

    let tiempo = (ahora - inicio) / 1000;

    // Reiniciar el ciclo
    if (tiempo >= 16) {

        inicio = ahora;
        tiempo = 0;

        instagram.classList.remove("visible");
        textoInferior.style.opacity = "1";
    }

    // Fondo negro
    ctx.fillStyle = "#000";

    ctx.fillRect(0, 0, W, H);

    // Efectos de fondo
    dibujarParticulas();
    dibujarLineas(tiempo);

    // La rosa aparece progresivamente
    const progreso = Math.min(tiempo / 7, 1);

    dibujarRosa(progreso);

    // Destellos
    dibujarDestellos(tiempo);

    // Aparición del final
    if (tiempo >= 9) {

        instagram.classList.add("visible");
        textoInferior.style.opacity = "0";
    }

    requestAnimationFrame(animar);
}

// ======================================
// 9. INICIAR AUTOMÁTICAMENTE
// ======================================

ctx.fillStyle = "#000";
ctx.fillRect(0, 0, W, H);

requestAnimationFrame(animar);