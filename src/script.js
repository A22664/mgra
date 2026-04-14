// ========================================================
// 🌟 إعدادات المجرة الخاصة بك (مجهزة بالكامل) 🌟
// ========================================================

const myStartPhrase = "رحلتنا الأبدية تبدأ هنا..."; // العبارة الترحيبية
const myPlanetChoice = "earth"; // كوكب الأرض
const myMusicFile = "music.mp3"; // اسم ملف الصوت

// الكلمات والرسائل التي ستتطاير في الفضاء
const myMessages = [
    "جبيدان مالتي", "القلب", "حبيبتي", "عمري", "ام بيتي", "روحي", "نور عيوني", 
    "نبض قلبي", "حياتي", "دنيتي", "غلاتي", "روحي الثانية", "سر سعادتي", "بهجة عمري", 
    "قمر بيتي", "شمعة داري", "وردتي", "زهرتي", "نسمتي", "ملاكي", "سكني", 
    "طمأنينتي", "فرحتي", "عافيتي", "نبضي", "عزوتي", "تاج راسي", "سندي", 
    "حظي الحلو", "سر فرحتي", "نوري", "دفاي", "غيمة خير", "وردة عمري", "أم عيوني", 
    "روح الروح", "كل دنيتي", "حبي الأبدي", "سعادتي", "ضحكتي", "حلمي", "أماني", 
    "غناتي", "دفا قلبي", "حبيب الروح", "قطعة من قلبي", "بسمة حياتي", "أغلى الناس", 
    "نور الدار", "زهرة البيت", "نجمة عمري", "أم الخير", "نبع الحنان", "أم السعادة", 
    "ست الحبايب", "سر دنيتي", "حلا عمري", "أم الروح", "روح بيتي", "وردة داري", 
    "قرة عيني", "مهجة القلب", "حبي الكبير", "شمس حياتي", "نبع الأمان", "دفء الروح", 
    "سر نبضي", "عطر حياتي", "أم الحنية", "سر الغلا", "سيدة القلب", "غالية الروح", 
    "وردة قلبي", "أنفاسي", "حب العمر", "شوقي", "أم الغلا", "سر ابتسامتي", "أم الفرح", 
    "حبيبة الروح", "ملاك حياتي", "كنزي", "غيمة فرح", "شمسي", "زهرة قلبي", "أنشودة عمري", 
    "عسل قلبي", "غيمة حنان", "روح الدار", "أم الدفا", "ست البيت", "فرحة عمري", "أم الحظ", 
    "نبع الدفا", "حورية قلبي", "سكن الفؤاد", "أم الأمان", "نجمة الدار", "سر السعادة", "نبضة روحي"
];

// أسماء صورك الأربعة (تأكد أن أسماء الصور في المجلد مطابقة لهذه الأسماء)
const myImagesFiles = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg"
];

// ========================================================
// 🛑 لا تقم بتعديل الأكواد في الأسفل 🛑
// ========================================================

let scene, camera, renderer, controls, earth, stars, starGeo;
let orbitingItems = [];
let isWarping = false;
let focusedItem = null;
let pointerDownX = 0, pointerDownY = 0;
let currentQrCode = null;
let spaceAudio = new Audio(myMusicFile);
spaceAudio.loop = true;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('enterBtn').addEventListener('click', () => {
        spaceAudio.play().catch(e => console.log("المتصفح منع التشغيل التلقائي"));
        
        document.getElementById('start-screen').style.opacity = '0';
        document.getElementById('warp-overlay').style.display = 'block';
        
        setTimeout(() => {
            document.getElementById('start-screen').style.display = 'none';
            setupSpace();
            startWarpEffect();
        }, 1000);
    });

    document.getElementById('music-toggle').addEventListener('click', () => {
        if (spaceAudio.paused) spaceAudio.play(); else spaceAudio.pause();
    });

    document.getElementById('qrBtn').addEventListener('click', () => {
        const qrContainer = document.getElementById('qrcode-container');
        qrContainer.innerHTML = ""; 
        
        const shareUrl = window.location.href.split('?')[0]; 
        document.getElementById('shareUrlInput').value = shareUrl;

        try {
            currentQrCode = new QRCodeStyling({
                width: 220, height: 220, type: "svg", data: shareUrl,
                image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff1493'%3E%3Cpath d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/%3E%3C/svg%3E",
                dotsOptions: { type: "rounded", gradient: { type: "linear", rotation: Math.PI / 4, colorStops: [{ offset: 0, color: "#ff69b4" }, { offset: 1, color: "#9400d3" }] } },
                backgroundOptions: { color: "#ffffff" },
                imageOptions: { crossOrigin: "anonymous", margin: 8 },
                cornersSquareOptions: { type: "extra-rounded", color: "#9400d3" },
                cornersDotOptions: { type: "dot", color: "#ff1493" }
            });
            currentQrCode.append(qrContainer);
        } catch (error) { console.error(error); }
        document.getElementById('qr-modal').style.display = 'flex';
    });
});

function setupSpace() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.body.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 0.8; controls.enablePan = false; 

    starGeo = new THREE.BufferGeometry();
    let starCoords = [], starColors = []; const color = new THREE.Color();
    for(let i=0; i<6000; i++) {
        starCoords.push((Math.random()-0.5)*1000, (Math.random()-0.5)*1000, (Math.random()-0.5)*1000);
        color.setHSL(Math.random() * 0.2 + 0.7, 1.0, Math.random() * 0.5 + 0.5);
        starColors.push(color.r, color.g, color.b);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(starCoords), 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(starColors), 3));
    stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.8, vertexColors: true, transparent: true, opacity: 0.8 }));
    scene.add(stars);

    const loader = new THREE.TextureLoader();
    let planetTex = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'; 
    if(myPlanetChoice === 'mars') planetTex = 'https://unpkg.com/three-globe/example/img/earth-night.jpg';
    else if(myPlanetChoice === 'moon') planetTex = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg';

    earth = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 64), new THREE.MeshPhongMaterial({ map: loader.load(planetTex) }));
    scene.add(earth);
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(5.2, 64, 64), new THREE.MeshBasicMaterial({ color: 0xff69b4, transparent: true, opacity: 0.15, side: THREE.BackSide })));
    scene.add(new THREE.AmbientLight(0xffccff, 0.8));
    const pointLight = new THREE.PointLight(0xff1493, 1, 100); pointLight.position.set(10, 10, 10); scene.add(pointLight);

    // إضافة جميع الكلمات والرسائل للمجرة
    myMessages.forEach((msg) => {
        const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 256; const ctx = canvas.getContext('2d');
        ctx.direction = 'rtl'; ctx.font = 'bold 60px Tajawal'; ctx.fillStyle = 'white'; 
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#ff69b4'; ctx.shadowBlur = 20;
        ctx.fillText(msg, 512, 128);
        let mesh = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(canvas), transparent: true}));
        placeItemInOrbit(mesh);
    });

    // إضافة الصور من المجلد
    myImagesFiles.forEach((imgSrc) => {
        let mesh = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({map: loader.load(imgSrc), transparent: true}));
        placeItemInOrbit(mesh);
    });

    camera.position.z = 100; 
    window.addEventListener('pointerdown', (e) => { pointerDownX = e.clientX; pointerDownY = e.clientY; }, false);
    window.addEventListener('pointerup', onDocumentPointerUp, false);
    window.addEventListener('resize', onWindowResize, false);
    animate();
}

function placeItemInOrbit(mesh) {
    const r = 12 + Math.random() * 20; const p = Math.random() * Math.PI * 2; const t = Math.acos(2 * Math.random() - 1);
    mesh.position.set(r*Math.sin(t)*Math.cos(p), r*Math.sin(t)*Math.sin(p), r*Math.cos(t));
    mesh.userData = { isMemory: true }; scene.add(mesh);
    orbitingItems.push({mesh, angle: Math.random()*10, speed: 0.001 + Math.random()*0.003});
}

function startWarpEffect() {
    isWarping = true;
    new TWEEN.Tween(camera.position).to({ z: 30 }, 2500)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .onComplete(() => {
            isWarping = false;
            document.getElementById('warp-overlay').style.display = 'none';
            document.getElementById('instruction-hint').style.display = 'block';
            document.getElementById('floating-controls').style.display = 'flex';
            controls.autoRotate = true;

            if (myStartPhrase !== "") {
                const welcomeOverlay = document.getElementById('welcome-overlay');
                document.getElementById('welcome-text').innerText = myStartPhrase;
                welcomeOverlay.style.opacity = '1';
                setTimeout(() => { welcomeOverlay.style.opacity = '0'; }, 4000);
            }
        }).start();
}

function onDocumentPointerUp(event) {
    if (isWarping || event.target.closest('.floating-controls') || event.target.closest('#qr-modal')) return; 
    if (Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY) > 10) return; 

    const mouse = new THREE.Vector2((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
    const raycaster = new THREE.Raycaster(); raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children);

    if (intersects.length > 0 && intersects[0].object.userData.isMemory) {
        const target = intersects[0].object; focusedItem = target;
        controls.autoRotate = false; controls.enabled = false; 
        const targetPos = target.position.clone().normalize().multiplyScalar(target.position.length() - 5);
        new TWEEN.Tween(camera.position).to({ x: targetPos.x, y: targetPos.y, z: targetPos.z }, 1000).easing(TWEEN.Easing.Cubic.Out).onComplete(() => { controls.enabled = true; }).start();
    } else {
        controls.enabled = false;
        new TWEEN.Tween(camera.position).to({ x: 0, y: 0, z: 30 }, 1000).onComplete(() => { controls.enabled = true; controls.autoRotate = true; focusedItem = null; }).start();
    }
}

function onWindowResize() {
    if(camera && renderer) { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); }
}

function animate(time) {
    requestAnimationFrame(animate); TWEEN.update(time);
    if(controls && controls.enabled) controls.update(); 
    if(isWarping && stars) { stars.rotation.z += 0.2; stars.scale.set(1, 1, 3); } else if(stars) { stars.rotation.y += 0.0005; stars.scale.set(1, 1, 1); }
    if(earth) earth.rotation.y += 0.001;
    orbitingItems.forEach(item => {
        if (focusedItem !== item.mesh) { item.angle += item.speed; item.mesh.position.y += Math.sin(item.angle) * 0.02; }
        item.mesh.lookAt(camera.position); 
    });
    if(renderer) renderer.render(scene, camera);
}

window.copyShareLink = function() {
    const copyText = document.getElementById("shareUrlInput"); copyText.select(); copyText.setSelectionRange(0, 99999);
    document.execCommand("copy"); alert("✅ تم نسخ الرابط!");
};

window.downloadQR = function() {
    if (currentQrCode) currentQrCode.download({ name: "My-Galaxy-QR", extension: "png" });
    else alert("الرجاء توليد الباركود أولاً!");
};
