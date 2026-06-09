/**
 * Cinematic Birthday Experience - Core Architecture Logic
 * Exclusively Engineered for Abhishek (Son of Suresh Chand)
 */

document.addEventListener("DOMContentLoaded", () => {
    initFxCanvas();
    setupCursorGlow();
    runCountdownEngine();
    setupCakeInteraction();
    setupSurpriseTakeover();
    setupScrollAnimations();
});

/* --- Global Audio Module --- */
const audioCtx = new Audio("7yrs.mp3"); 
audioCtx.loop = true;
audioCtx.volume = 0.65;

function startAudioSystem() {
    audioCtx.play().catch(err => {
        console.log("Autoplay preserved by browser rules. Fallback active.", err);
    });
}

/* --- Canvas Visual FX Framework (Stars, Particles, & Manual Fireworks) --- */
let canvas, ctx;
let fxObjects = [];
let fireworkTriggers = [];

function initFxCanvas() {
    canvas = document.getElementById("fxCanvas");
    ctx = canvas.getContext("2d");
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Populate Background Matrix Stars
    for (let i = 0; i < 120; i++) {
        fxObjects.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        });
    }
    renderLoop();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function renderLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Ambient Animated Cosmic Stars
    fxObjects.forEach(star => {
        star.opacity += star.speed;
        if (star.opacity > 1 || star.opacity < 0) star.speed = -star.speed;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.opacity)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    // Run active Custom Firework Physics Engine
    for (let i = fireworkTriggers.length - 1; i >= 0; i--) {
        let f = fireworkTriggers[i];
        f.update();
        f.draw();
        if (f.particles.length === 0) fireworkTriggers.splice(i, 1);
    }

    requestAnimationFrame(renderLoop);
}

/* Pure JS Fireworks Particles Constructor Class */
class CustomFirework {
    constructor(sx, sy) {
        this.particles = [];
        const colors = ['#00f3ff', '#ff007f', '#9d4edd', '#fff', '#ffea00'];
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];
        
        for (let i = 0; i < 45; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 2;
            this.particles.push({
                x: sx, y: sy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                decay: Math.random() * 0.015 + 0.01,
                color: chosenColor
            });
        }
    }
    update() {
        this.particles.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.04; // Gravity simulation drag
            p.alpha -= p.decay;
            if (p.alpha <= 0) this.particles.splice(idx, 1);
        });
    }
    draw() {
        this.particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }
}

function launchGlobalFirework(x, y) {
    fireworkTriggers.push(new CustomFirework(x, y));
}

/* --- Interactive Mouse Glow Trail --- */
function setupCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    window.addEventListener("mousemove", (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });
}

/* --- Cinematic Loading Counter Screen Engine --- */
function runCountdownEngine() {
    const loader = document.getElementById("loader");
    const countDisplay = document.getElementById("countdown");
    const startBtn = document.getElementById("startBtn");
    let count = 5;

    startAudioSystem();

    const interval = setInterval(() => {
        count--;
        if (count >= 1) {
            countDisplay.innerText = count;
        } else if (count === 0) {
            clearInterval(interval);
            countDisplay.classList.add("hidden");
            
            // Check if audio playing was blocked by active modern sandbox policies
            if (audioCtx.paused) {
                startBtn.classList.remove("hidden");
                startBtn.addEventListener("click", () => {
                    audioCtx.play();
                    executeTransition();
                });
            } else {
                executeTransition();
            }
        }
    }, 1000);

    function executeTransition() {
        // Trigger Massive Fireworks Array Cascade Burst
        for(let i=0; i<8; i++){
            setTimeout(() => {
                launchGlobalFirework(Math.random() * window.innerWidth, Math.random() * (window.innerHeight * 0.6));
            }, i * 200);
        }
        
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
            document.getElementById("main-content").classList.remove("hidden");
            runTypewriterHeroTitle();
        }, 1000);
    }
}

/* --- Typewriter Hero & Narrative Letters Module --- */
function runTypewriterHeroTitle() {
    const textTarget = document.getElementById("typewriter-title");
    const titleString = "🎉 Happy Birthday Abhishek 🎉";
    let index = 0;

    function type() {
        if (index < titleString.length) {
            textTarget.innerHTML += titleString.charAt(index);
            index++;
            setTimeout(type, 90);
        } else {
            document.getElementById("hero-subtitle").classList.remove("opacity-0");
            setupLetterTriggerObserver();
        }
    }
    type();
}

const letterMessageText = `Dear Abhishek,
Happy Birthday, Brother.

No matter how many times we argue, fight, disagree, or get angry with each other, one thing will never change — You will always be my brother.

Real brotherhood is not about never fighting. It's about staying together even after every fight. We've shared laughter, memories, stupid moments, serious talks, and countless experiences that I will never forget.

Sometimes we may not understand each other. Sometimes our opinions may clash. But deep inside, I will always care for you and respect you.

Thank you for being a part of my life. On your special day, I wish you happiness, success, good health, and everything you dream of.

Keep smiling. Keep winning. Keep being yourself.

Happy Birthday once again, Brother ❤️

`;

function setupLetterTriggerObserver() {
    const letterBox = document.getElementById("emotional-letter");
    let started = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                runLiveLetterTyping(letterBox, letterMessageText);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(document.getElementById("message"));
}

function runLiveLetterTyping(targetElement, fullText) {
    let i = 0;
    targetElement.innerHTML = "";
    
    function stream() {
        if (i < fullText.length) {
            const char = fullText.charAt(i);
            targetElement.innerHTML += char === "\n" ? "<br>" : char;
            i++;
            setTimeout(stream, window.innerWidth < 600 ? 15 : 25); // Accelerated rendering metrics for long bodies
        }
    }
    stream();
}

/* --- Advanced Intersection Scroll Tracking Engine --- */
function setupScrollAnimations() {
    const items = document.querySelectorAll(".scroll-reveal, .scroll-reveal-text");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("revealed");
            }
        });
    }, { threshold: 0.15 });

    items.forEach(el => observer.observe(el));

    // Card Perspective 3D Hover Parallax Effect Matrix
    const cards3D = document.querySelectorAll('.interactive-3d');
    cards3D.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - (rect.width/2);
            const y = e.clientY - rect.top - (rect.height/2);
            card.style.transform = `perspective(1000px) rotateX(${-y / 25}deg) rotateY(${x / 25}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });
}

/* --- Interactive Birthday Cake Logic --- */
function setupCakeInteraction() {
    const box = document.getElementById("candlesBox");
    const cake = document.getElementById("birthdayCake");
    const candleCount = 5;

    // Dynamically space candles across top surface layer
    for (let i = 0; i < candleCount; i++) {
        const c = document.createElement("div");
        c.className = "candle";
        c.style.left = `${20 + (i * 22)}px`;
        
        const flame = document.createElement("div");
        flame.className = "candle-flame";
        c.appendChild(flame);
        box.appendChild(c);
    }

    cake.addEventListener("click", () => {
        // Light the candles instantly
        const flames = document.querySelectorAll(".candle-flame");
        flames.forEach(f => f.classList.add("lit"));

        // THE ULTIMATE SURPRISE FX BLAST (Moved directly to the cake click)
        let duration = 4 * 1000; // Sparks for 4 full seconds
        let end = Date.now() + duration;

        (function frame() {
            // Shoots sweeping side confetti streams
            confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0, y: 0.7 } });
            confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1, y: 0.7 } });
            
            // Random center pop
            if (Math.random() < 0.2) {
                confetti({ particleCount: 20, spread: 60, origin: { x: 0.5, y: 0.6 } });
            }

            // Launches canvas particle fireworks all over the screen
            if (Math.random() < 0.15) {
                launchGlobalFirework(Math.random() * window.innerWidth, Math.random() * (window.innerHeight * 0.7));
            }

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    });
}

/* --- Fullscreen Secret Surprise Mini-Game Engine --- */
function setupSurpriseTakeover() {
    const btn = document.getElementById("surpriseBtn");
    const overlay = document.getElementById("surprise-overlay");
    const close = document.getElementById("closeSurprise");
    const gameGrid = document.getElementById("gameGrid");
    const gameStage = document.getElementById("game-stage");
    const winStage = document.getElementById("win-stage");

    // Game Dataset constructed out of your custom inside jokes
    const cardDeckData = [
        { name: "BIHARI GAWAR", emoji: "👊" },
        { name: "PETROL PUMP WITH NICE BOOBS", emoji: "⛽" },
        { name: "APARICHIT'S COPY", emoji: "🎭" },
        { name: "THE BEST(ME)", emoji: "😎" }
    ];

    // Duplicate dataset array to generate perfect matching duplicates (8 total cards)
    let fullDeck = [...cardDeckData, ...cardDeckData];
    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matchCount = 0;

    btn.addEventListener("click", () => {
        // Reset stages visibility configurations safely
        gameStage.style.opacity = "1";
        gameStage.classList.remove("hidden");
        winStage.classList.add("hidden");
        
        overlay.classList.remove("hidden");
        overlay.style.opacity = "1";
        
        initializeNewGame();
    });

    function initializeNewGame() {
        gameGrid.innerHTML = "";
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        matchCount = 0;

        // Secure Fisher-Yates pure randomization shuffle execution
        for (let i = fullDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [fullDeck[i], fullDeck[j]] = [fullDeck[j], fullDeck[i]];
        }

        // Dynamically inject 3D HTML Node Structure elements inside the view wrapper
        fullDeck.forEach(item => {
            const card = document.createElement("div");
            card.className = "memory-card";
            card.dataset.name = item.name;

            card.innerHTML = `
                <div class="card-face card-back">✨</div>
                <div class="card-face card-front">
                    <span class="card-emoji">${item.emoji}</span>
                    <h4>${item.name}</h4>
                </div>
            `;

            card.addEventListener("click", flipCard);
            gameGrid.appendChild(card);
        });
    }

    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;

        this.classList.add("flipped");

        if (!firstCard) {
            firstCard = this;
            return;
        }

        secondCard = this;
        checkForMatch();
    }

    function checkForMatch() {
        let isMatch = firstCard.dataset.name === secondCard.dataset.name;
        isMatch ? disableCards() : unflipCards();
    }

    function disableCards() {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        
        firstCard.removeEventListener("click", flipCard);
        secondCard.removeEventListener("click", flipCard);

        matchCount++;
        if (matchCount === cardDeckData.length) {
            setTimeout(triggerWinSequence, 800);
        }

        resetTrackerValues();
    }

    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTrackerValues();
        }, 1000);
    }

    function resetTrackerValues() {
        [firstCard, secondCard] = [null, null];
        [lockBoard, _] = [false, false];
    }

    function triggerWinSequence() {
        // Animate the game grid fading away seamlessly
        gameStage.style.opacity = "0";
        
        setTimeout(() => {
            gameStage.classList.add("hidden");
            winStage.classList.remove("hidden");
            
            // Continuous programmatic celebratory fireworks explosion array
            let duration = 5 * 1000;
            let end = Date.now() + duration;

            (function animationFrameLoop() {
                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: 0.7 } });
                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: 0.7 } });
                
                if (Math.random() < 0.15) {
                    launchGlobalFirework(Math.random() * window.innerWidth, Math.random() * (window.innerHeight * 0.6));
                }

                if (Date.now() < end) {
                    requestAnimationFrame(animationFrameLoop);
                }
            }());
        }, 600);
    }

    close.addEventListener("click", () => {
        overlay.style.opacity = "0";
        setTimeout(() => overlay.classList.add("hidden"), 600);
    });
}