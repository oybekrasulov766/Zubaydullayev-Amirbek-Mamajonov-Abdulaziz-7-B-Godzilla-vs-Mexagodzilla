let score = 0;
let spawnTime = 1200; // boshida sekin
let obstacles = [];

// 🟢 BOSHLANISHI OSON
let speed = 0.8;
let spawnTime = 1200;

// 🔥 QIYINLASHISH
function difficulty() {

    if(score > 10) {
        speed = 1.2;
        spawnTime = 900;
    }

    if(score > 25) {
        speed = 1.8;
        spawnTime = 700;
    }

    if(score > 50) {
        speed = 2.5;
        spawnTime = 500;
    }
}