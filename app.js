// ================= CENTRALIZED PORTFOLIO CONFIGURATION =================
const PORTFOLIO_CONFIG = {
    name: "MANGESH DESHPANDE",
    roles: [
        "Java Backend Developer",
        "Spring Boot & Microservices Architect",
        "REST API & PostgreSQL Specialist",
        "AI-Integrated Backend Engineer"
    ],
    location: "Pune, Maharashtra",
    email: "deshpande_mangesh@outlook.com",
    phone: "+91 75882 42746",
    college: "Sipna COET",
    graduationYear: "2023",
    resumePdfPath: "Resume_Mangesh_Deshpande.pdf",
    github: "https://github.com/MangeshDeshpande14",
    linkedin: "https://www.linkedin.com/in/mangesh-deshpande-360815220/"
};

// ================= 1. LENIS SMOOTH SCROLL + GSAP SYNC =================
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
    duration: 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Smooth anchor navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            document.getElementById('mobile-drawer').classList.add('hidden');
            lenis.scrollTo(targetEl, { offset: -20 });
        }
    });
});

// Mobile drawer toggle
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.toggle('hidden');
});

// ================= 2. THREE.JS 3D INTERACTIVE SCROLL STAGE =================
const canvas = document.getElementById('bg-webgl');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 7.5);

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Master 3D Group (morphs & rotates on scroll)
const architectureGroup = new THREE.Group();
architectureGroup.position.set(2.1, 0.1, 0);
scene.add(architectureGroup);

// Core Polyhedron (Represents Central Spring Boot / Java Engine)
const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
const coreWireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.38
});
const coreMesh = new THREE.Mesh(coreGeo, coreWireMat);
architectureGroup.add(coreMesh);

// Inner Glowing Octahedron Core
const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
const innerMat = new THREE.MeshBasicMaterial({
    color: 0x818cf8,
    wireframe: true,
    transparent: true,
    opacity: 0.55
});
const innerMesh = new THREE.Mesh(innerGeo, innerMat);
architectureGroup.add(innerMesh);

// Orbiting Microservice Rings & Nodes
const orbitRingGeo = new THREE.TorusGeometry(2.35, 0.015, 16, 100);
const orbitRingMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.32
});
const orbitRing1 = new THREE.Mesh(orbitRingGeo, orbitRingMat);
orbitRing1.rotation.x = Math.PI / 2.6;
architectureGroup.add(orbitRing1);

const orbitRing2 = new THREE.Mesh(orbitRingGeo, orbitRingMat);
orbitRing2.rotation.y = Math.PI / 3;
architectureGroup.add(orbitRing2);

// Microservice Satellite Nodes
const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
const nodeColors = [0x38bdf8, 0x10b981, 0x818cf8, 0xf59e0b, 0x38bdf8, 0x10b981];
const satelliteNodes = nodeColors.map((hex, i) => {
    const mat = new THREE.MeshBasicMaterial({ color: hex });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    const angle = (i / nodeColors.length) * Math.PI * 2;
    mesh.userData = { angle, radius: 2.35, speed: 0.4 + (i % 3) * 0.15, tilt: i % 2 === 0 ? 1 : -1 };
    architectureGroup.add(mesh);
    return mesh;
});

// Ambient Data Particle Field
const particleCount = 260;
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 18;
    particlePositions[i + 1] = (Math.random() - 0.5) * 14;
    particlePositions[i + 2] = (Math.random() - 0.5) * 12;
}
const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleMat = new THREE.PointsMaterial({
    color: 0x94a3b8,
    size: 0.045,
    transparent: true,
    opacity: 0.55
});
const particleField = new THREE.Points(particleGeo, particleMat);
scene.add(particleField);

// Adjust 3D layout on mobile vs desktop
function syncResponsive3DPosition() {
    const isMobile = window.innerWidth < 920;
    architectureGroup.position.x = isMobile ? 0 : 2.1;
    architectureGroup.scale.setScalar(isMobile ? 0.78 : 1);
}
syncResponsive3DPosition();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    syncResponsive3DPosition();
});

// Mouse Parallax Tracking
const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
window.addEventListener('mousemove', e => {
    mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Scroll-Driven 3D Morphing via GSAP ScrollTrigger
const scrollState = { progress: 0 };

gsap.to(scrollState, {
    progress: 1,
    ease: 'none',
    scrollTrigger: {
        trigger: '#smooth-content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        onUpdate: self => {
            const pct = Math.round(self.progress * 100);
            document.getElementById('scroll-progress-bar').style.width = `${pct}%`;
        }
    }
});

// Update active nav link & HUD stage badge per section
document.querySelectorAll('.section').forEach(sec => {
    ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => updateActiveSection(sec),
        onEnterBack: () => updateActiveSection(sec)
    });
});

function updateActiveSection(sec) {
    const id = sec.id;
    const stageLabel = sec.dataset.stage || 'CORE // 01';
    document.getElementById('webgl-stage-pill').textContent = stageLabel;
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
    });
}

// Render Loop
const clock = new THREE.Clock();
function animate3D() {
    requestAnimationFrame(animate3D);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();

    // Smooth mouse interpolation
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    const p = scrollState.progress;

    // 3D Scroll Morph: rotation, zoom, and lateral shift across sections
    const isMobile = window.innerWidth < 920;
    const baseSideX = isMobile ? 0 : Math.cos(p * Math.PI * 2) * 2.1;
    architectureGroup.position.x = baseSideX + mouse.x * 0.35;
    architectureGroup.position.y = Math.sin(p * Math.PI) * 0.4 + mouse.y * 0.25;

    architectureGroup.rotation.y = elapsed * 0.22 + p * Math.PI * 3;
    architectureGroup.rotation.x = p * Math.PI * 1.4 + mouse.y * 0.25;

    // Expand inner core & rings dynamically as user scrolls
    const pulseScale = (isMobile ? 0.78 : 1) + Math.sin(p * Math.PI) * 0.22;
    architectureGroup.scale.setScalar(pulseScale);

    innerMesh.rotation.y = -elapsed * 0.5;
    innerMesh.rotation.z = elapsed * 0.3;

    // Orbit satellites around rings
    satelliteNodes.forEach(node => {
        const a = node.userData.angle + elapsed * node.userData.speed;
        node.position.x = Math.cos(a) * node.userData.radius;
        node.position.z = Math.sin(a) * node.userData.radius;
        node.position.y = Math.sin(a * 2) * 0.55 * node.userData.tilt;
    });

    particleField.rotation.y = elapsed * 0.03 + p * 0.5;
    renderer.render(scene, camera);
}
animate3D();

// ================= 6. PHASE 3: NEXUSAI MICROSERVICES & AI FLOW SIMULATOR =================
const NEXUS_FLOWS = {
    scope: {
        allowedRoles: ['CLIENT', 'ADMIN'],
        coreColor: '#818cf8',
        latencies: ['9ms', '4ms', '7ms', '142ms', '18ms'],
        totalMs: 180,
        request: {
            projectIdea: 'Multi-vendor booking platform with automated payouts',
            budgetRange: '$4,000 - $6,500',
            timelineWeeks: 6
        },
        response: {
            status: 'SCOPED_BY_GEMINI',
            milestones: [
                'M1: Spring Security JWT + Role Onboarding',
                'M2: Booking & Escrow Service (MongoDB)',
                'M3: Automated Payouts & Admin Audit Logs'
            ],
            recommendedStack: ['Java 17', 'Spring Boot', 'Spring Cloud', 'MongoDB'],
            estimatedEffortHours: 210
        }
    },
    match: {
        allowedRoles: ['CLIENT', 'ADMIN'],
        coreColor: '#38bdf8',
        latencies: ['8ms', '5ms', '6ms', '128ms', '22ms'],
        totalMs: 169,
        request: {
            projectId: 'PRJ-9042',
            requiredSkills: ['Spring Boot', 'Microservices', 'PostgreSQL', 'JWT']
        },
        response: {
            topCandidates: [
                { freelancerId: 'DEV-108', matchScore: '96.4%', verifiedSkills: ['Spring Boot', 'PostgreSQL', 'JWT'] },
                { freelancerId: 'DEV-219', matchScore: '91.0%', verifiedSkills: ['Java 8+', 'Spring Cloud', 'SQL'] }
            ],
            rankingEngine: 'Gemini Semantic Skill Extractor v2'
        }
    },
    gap: {
        allowedRoles: ['FREELANCER', 'ADMIN'],
        coreColor: '#10b981',
        latencies: ['7ms', '4ms', '6ms', '135ms', '15ms'],
        totalMs: 167,
        request: {
            freelancerId: 'DEV-219',
            targetProjectId: 'PRJ-9042',
            currentSkills: ['Java 8+', 'Spring Boot', 'REST APIs', 'MySQL']
        },
        response: {
            readinessScore: '82%',
            missingSkills: ['Eureka Service Discovery', 'API Gateway'],
            geminiActionPlan: 'Implement a 2-service Spring Cloud demo with Eureka registration and JWT filter.'
        }
    },
    proposal: {
        allowedRoles: ['FREELANCER', 'ADMIN'],
        coreColor: '#f59e0b',
        latencies: ['8ms', '4ms', '6ms', '154ms', '19ms'],
        totalMs: 191,
        request: {
            freelancerId: 'DEV-108',
            projectId: 'PRJ-9042',
            tone: 'CONCISE_ARCHITECTURAL'
        },
        response: {
            generatedCoverLetter: 'With 3+ years building Spring Boot REST APIs, JWT security, and relational data pipelines, I can deliver your milestone architecture with full validation and clean observability.',
            extractedHighlights: ['3+ Yrs Java/Spring', 'JWT Security', 'Production Stability']
        }
    }
};

let activeFlowKey = 'scope';
let activeSimRole = 'CLIENT';
let simRunning = false;

function syntaxHighlightJSON(obj) {
    const json = JSON.stringify(obj, null, 2);
    return json.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
        match => {
            if (/^"/.test(match)) {
                return /:$/.test(match)
                    ? `<span class="c-key">${match}</span>`
                    : `<span class="c-str">${match}</span>`;
            }
            return `<span style="color:#f59e0b;">${match}</span>`;
        }
    );
}

function renderSimulatorPayloads() {
    const flow = NEXUS_FLOWS[activeFlowKey];
    const reqBox = document.getElementById('sim-request-box');
    const authBadge = document.getElementById('sim-auth-badge');
    if (!reqBox || !flow) return;

    authBadge.textContent = `Bearer eyJhbGci... [${activeSimRole}]`;
    reqBox.innerHTML = syntaxHighlightJSON(flow.request);
}

async function runNexusSimulation() {
    if (simRunning) return;
    simRunning = true;

    const flow = NEXUS_FLOWS[activeFlowKey];
    const nodes = [...document.querySelectorAll('#pipeline-visualizer .pipe-node')];
    const pulses = [...document.querySelectorAll('#pipeline-visualizer .pipe-pulse')];
    const statusLabel = document.getElementById('sim-status-label');
    const resBox = document.getElementById('sim-response-box');

    // Reset node states
    nodes.forEach(n => n.classList.remove('active', 'done', 'denied'));
    pulses.forEach(p => { p.style.width = '0%'; });
    statusLabel.textContent = 'ROUTING // EXECUTING PIPELINE...';
    resBox.innerHTML = `<span style="color:var(--muted);">// Dispatching request through Spring Cloud API Gateway...</span>`;

    morphCoreColor(flow.coreColor);

    const isAuthorized = flow.allowedRoles.includes(activeSimRole);

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].classList.add('active');
        const latEl = document.getElementById(`pipe-lat-${i}`);
        if (latEl) latEl.textContent = flow.latencies[i];

        // Stop at Step 2 (JWT & RBAC) if role lacks permission
        if (i === 2 && !isAuthorized) {
            await new Promise(r => setTimeout(r, 260));
            nodes[i].classList.remove('active');
            nodes[i].classList.add('denied');
            if (latEl) latEl.textContent = '403 FORBIDDEN';

            statusLabel.textContent = 'RESPONSE // 403 FORBIDDEN (RBAC DENIED)';
            resBox.innerHTML = syntaxHighlightJSON({
                error: 'ACCESS_DENIED',
                status: 403,
                roleClaim: activeSimRole,
                requiredRoles: flow.allowedRoles,
                message: `Role [${activeSimRole}] is not authorized for ${activeFlowKey.toUpperCase()} workflow.`
            });
            simRunning = false;
            return;
        }

        await new Promise(r => setTimeout(r, 220));
        nodes[i].classList.remove('active');
        nodes[i].classList.add('done');

        if (pulses[i] && typeof anime !== 'undefined') {
            anime({
                targets: pulses[i],
                width: ['0%', '100%'],
                duration: 200,
                easing: 'easeOutQuad'
            });
        }
    }

    statusLabel.textContent = `RESPONSE // 200 OK (${flow.totalMs}ms)`;
    resBox.innerHTML = syntaxHighlightJSON(flow.response);

    if (typeof anime !== 'undefined') {
        anime({
            targets: '#sim-response-box',
            opacity: [0.35, 1],
            translateY: [6, 0],
            duration: 320,
            easing: 'easeOutQuad'
        });
    }

    simRunning = false;
}

function initArchitectureSimulator() {
    const simShell = document.getElementById('nexus-simulator');
    if (!simShell) return;

    document.querySelectorAll('#sim-endpoints .endpoint-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#sim-endpoints .endpoint-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFlowKey = btn.dataset.flow;
            renderSimulatorPayloads();
            runNexusSimulation();
        });
    });

    document.querySelectorAll('#sim-role-group .sim-role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#sim-role-group .sim-role-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeSimRole = btn.dataset.role;
            renderSimulatorPayloads();
            runNexusSimulation();
        });
    });

    document.getElementById('btn-run-sim').addEventListener('click', runNexusSimulation);

    document.getElementById('btn-copy-json').addEventListener('click', () => {
        const flow = NEXUS_FLOWS[activeFlowKey];
        const isAuthorized = flow.allowedRoles.includes(activeSimRole);
        const payload = isAuthorized
            ? flow.response
            : { error: 'ACCESS_DENIED', status: 403, roleClaim: activeSimRole, requiredRoles: flow.allowedRoles };
        navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
        const copyBtn = document.getElementById('btn-copy-json');
        copyBtn.innerHTML = `<i class="material-icons">check</i> Copied`;
        setTimeout(() => {
            copyBtn.innerHTML = `<i class="material-icons">content_copy</i> Copy`;
        }, 1800);
    });

    renderSimulatorPayloads();
    runNexusSimulation();
}

initArchitectureSimulator();

// ================= 7. PHASE 4: 3D LAYER DECK, CREDENTIALS & CONTACT CONSOLE =================
const ARCHITECTURE_LAYERS = [
    {
        badge: 'TIER 01 // EDGE & REST',
        title: 'RESTful APIs & Domain Business Logic',
        desc: 'Designing clean controller-service-repository pipelines in Java and Spring Boot with structured exception handling, dynamic filtering, and paginated endpoints for enterprise frontends.',
        tags: ['Java 8+', 'Spring Boot', 'Spring MVC', 'REST APIs', 'Pagination & Filtering'],
        color: '#38bdf8'
    },
    {
        badge: 'TIER 02 // ZERO-TRUST',
        title: 'Authentication & Role Governance',
        desc: 'Hardening enterprise and multi-tenant applications with stateless JWT token validation, Spring Security filter chains, and granular Role-Based Access Control (Client, Freelancer, Admin).',
        tags: ['Spring Security', 'JWT Auth', 'RBAC Policies', 'Endpoint Guards'],
        color: '#10b981'
    },
    {
        badge: 'TIER 03 // DATA & INGESTION',
        title: 'Persistence & Bulk Data Validation',
        desc: 'Architecting relational and NoSQL schemas in PostgreSQL, MySQL, and MongoDB using Spring Data JPA and Hibernate-including Excel bulk upload pipelines validated against central employee records.',
        tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Spring Data JPA', 'Hibernate', 'Excel Bulk Validation'],
        color: '#818cf8'
    },
    {
        badge: 'TIER 04 // CLOUD & AI',
        title: 'Microservices & Google Gemini AI',
        desc: 'Orchestrating distributed services with Spring Cloud, Eureka Service Discovery, and API Gateway while integrating Google Gemini API for intelligent scoping, skill extraction, and talent matching.',
        tags: ['Spring Cloud', 'Eureka Discovery', 'API Gateway', 'Google Gemini API', 'SonarQube'],
        color: '#f59e0b'
    }
];

let activeDeckIndex = 0;
let deckScrollSpread = 0; // 0 (stacked) -> 1 (fanned out in 3D on scroll)

function applyDeck3DTransforms() {
    const cards = [...document.querySelectorAll('#deck-3d-stack .deck-3d-card')];
    if (!cards.length) return;

    cards.forEach((card, idx) => {
        const rel = idx - activeDeckIndex;
        const isSelected = idx === activeDeckIndex;

        // Interpolate between compact stacked deck and fanned 3D isometric layers
        const baseSpacing = 54 + deckScrollSpread * 24;
        const translateY = -50 + rel * baseSpacing;
        const translateZ = isSelected ? 48 : -Math.abs(rel) * (26 + deckScrollSpread * 14);
        const rotateX = 16 - deckScrollSpread * 10;
        const rotateY = -12 + deckScrollSpread * 8;
        const scale = isSelected ? 1.03 : 0.96 - Math.abs(rel) * 0.02;

        card.classList.toggle('active', isSelected);
        card.style.zIndex = String(20 - Math.abs(rel));
        card.style.transform = `translateY(${translateY}%) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    });
}

function selectArchitectureLayer(idx, animatePanel = true) {
    activeDeckIndex = idx;
    const layer = ARCHITECTURE_LAYERS[idx];
    if (!layer) return;

    applyDeck3DTransforms();
    morphCoreColor(layer.color);

    document.getElementById('inspector-tier-badge').textContent = layer.badge;
    document.getElementById('inspector-title').textContent = layer.title;
    document.getElementById('inspector-desc').textContent = layer.desc;
    document.getElementById('inspector-metrics').innerHTML = layer.tags
        .map(t => `<span>${t}</span>`)
        .join('');

    document.querySelectorAll('#inspector-dots .deck-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === idx);
    });

    if (animatePanel && typeof anime !== 'undefined') {
        anime({
            targets: '#deck-inspector h3, #deck-inspector .inspector-desc, #inspector-metrics span',
            translateY: [10, 0],
            opacity: [0.2, 1],
            delay: anime.stagger(25),
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
}

function initArchitectureLayerDeck() {
    const triggerEl = document.getElementById('layer-deck-trigger');
    if (!triggerEl) return;

    document.querySelectorAll('#deck-3d-stack .deck-3d-card').forEach(card => {
        card.addEventListener('click', () => {
            selectArchitectureLayer(Number(card.dataset.layer), true);
        });
    });

    document.querySelectorAll('#inspector-dots .deck-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            selectArchitectureLayer(Number(dot.dataset.layer), true);
        });
    });

    // Wait until the section is well inside the viewport before stepping through layers
    const deckProxy = { spread: 0 };
    gsap.to(deckProxy, {
        spread: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: triggerEl,
            start: 'top 38%',
            end: 'bottom 55%',
            scrub: 0.75,
            onLeaveBack: () => {
                deckScrollSpread = 0;
                selectArchitectureLayer(0, false);
            },
            onUpdate: self => {
                deckScrollSpread = deckProxy.spread;
                const p = self.progress;
                const autoIdx = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
                if (autoIdx !== activeDeckIndex) {
                    selectArchitectureLayer(autoIdx, true);
                } else {
                    applyDeck3DTransforms();
                }
            }
        }
    });

    selectArchitectureLayer(0, false);
}

// ---- Credentials, Contact Console & Resume Dossier ----
function flashCopyFeedback(btnEl, defaultLabel = 'Copy') {
    btnEl.innerHTML = `<i class="material-icons">check</i> Copied`;
    setTimeout(() => {
        btnEl.innerHTML = `<i class="material-icons">content_copy</i> ${defaultLabel}`;
    }, 1800);
}

function initCredentialsAndContact() {
    const locEl = document.getElementById('contact-location-val');
    const emailEl = document.getElementById('contact-email-val');
    const phoneEl = document.getElementById('contact-phone-val');
    const linkedInEl = document.getElementById('contact-linkedin-link');
    const collegeEl = document.getElementById('edu-college-display');
    const yearEl = document.getElementById('edu-year-display');

    if (locEl) locEl.textContent = PORTFOLIO_CONFIG.location;
    if (emailEl) emailEl.textContent = PORTFOLIO_CONFIG.email;
    if (phoneEl) phoneEl.textContent = PORTFOLIO_CONFIG.phone;
    if (linkedInEl) linkedInEl.href = PORTFOLIO_CONFIG.linkedin;
    if (collegeEl) collegeEl.textContent = PORTFOLIO_CONFIG.college;
    if (yearEl) yearEl.textContent = `Class of ${PORTFOLIO_CONFIG.graduationYear}`;

    // Populate Resume Dossier Modal fields
    const rsContact = document.getElementById('rs-contact-line');
    const rsEdu = document.getElementById('rs-edu-meta');
    if (rsContact) {
        rsContact.textContent = `${PORTFOLIO_CONFIG.location} • ${PORTFOLIO_CONFIG.phone} • ${PORTFOLIO_CONFIG.email}`;
    }
    if (rsEdu) {
        rsEdu.textContent = `${PORTFOLIO_CONFIG.college} • ${PORTFOLIO_CONFIG.graduationYear}`;
    }

    // One-click Copy Buttons
    const copyEmailBtn = document.getElementById('btn-copy-email');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
            flashCopyFeedback(copyEmailBtn);
        });
    }

    const copyPhoneBtn = document.getElementById('btn-copy-phone');
    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(PORTFOLIO_CONFIG.phone);
            flashCopyFeedback(copyPhoneBtn);
        });
    }

    // Dispatch Form (Mailto + Copy Formatted Pitch)
    const dispatchForm = document.getElementById('contact-dispatch-form');
    if (dispatchForm) {
        dispatchForm.addEventListener('submit', e => {
            e.preventDefault();
            const sender = document.getElementById('sender-name').value.trim();
            const subject = document.getElementById('sender-subject').value;
            const body = document.getElementById('sender-message').value.trim();
            const fullBody = `Hi Mangesh,\n\n${body}\n\nBest regards,\n${sender}`;
            window.location.href = `mailto:${encodeURIComponent(PORTFOLIO_CONFIG.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
        });
    }

    const copyPitchBtn = document.getElementById('btn-copy-pitch');
    if (copyPitchBtn) {
        copyPitchBtn.addEventListener('click', () => {
            const sender = document.getElementById('sender-name').value.trim() || 'Recruiter';
            const subject = document.getElementById('sender-subject').value;
            const body = document.getElementById('sender-message').value.trim() || 'Interested in connecting regarding Java Backend / Spring Boot opportunities.';
            const formatted = `To: ${PORTFOLIO_CONFIG.email}\nSubject: ${subject}\n\nHi Mangesh,\n${body}\n\n- ${sender}`;
            navigator.clipboard.writeText(formatted);
            copyPitchBtn.innerHTML = `<i class="material-icons">check</i><span>Copied!</span>`;
            setTimeout(() => {
                copyPitchBtn.innerHTML = `<i class="material-icons">content_copy</i><span>Copy Formatted Message</span>`;
            }, 1800);
        });
    }

    // Wire Resume PDF paths from PORTFOLIO_CONFIG
    const pdfPath = PORTFOLIO_CONFIG.resumePdfPath;
    const downloadBtn = document.getElementById('btn-download-resume');
    const modalDownloadBtn = document.getElementById('btn-modal-download-resume');
    const newTabBtn = document.getElementById('btn-newtab-resume');
    const pdfFrame = document.getElementById('resume-pdf-frame');

    if (downloadBtn) downloadBtn.href = pdfPath;
    if (modalDownloadBtn) modalDownloadBtn.href = pdfPath;
    if (newTabBtn) newTabBtn.href = pdfPath;
    if (pdfFrame) pdfFrame.src = `${pdfPath}#view=FitH`;

    // Resume PDF Viewer Modal Controls (Locks background Lenis scroll while open)
    const resumeModal = document.getElementById('resume-modal');
    const openResumeBtn = document.getElementById('btn-open-resume');
    const closeResumeBtn = document.getElementById('btn-close-resume');

    function openResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.remove('hidden');
        lenis.stop();
        if (typeof anime !== 'undefined') {
            anime({
                targets: '.resume-modal-shell',
                scale: [0.95, 1],
                opacity: [0, 1],
                duration: 240,
                easing: 'easeOutQuad'
            });
        }
    }

    function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.add('hidden');
        lenis.start();
    }

    if (openResumeBtn) openResumeBtn.addEventListener('click', openResumeModal);
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeModal);
    if (resumeModal) {
        resumeModal.addEventListener('click', e => {
            if (e.target === resumeModal) closeResumeModal();
        });
    }
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && resumeModal && !resumeModal.classList.contains('hidden')) {
            closeResumeModal();
        }
    });
}

initArchitectureLayerDeck();
initCredentialsAndContact();

// ================= 3. ANIME.JS KINETIC TEXT & NUMBER TELEMETRY =================
function initKineticHero() {
    const titleEl = document.getElementById('hero-name');
    const rawText = PORTFOLIO_CONFIG.name;

    // Split name into individual animated characters while preserving word spaces
    titleEl.innerHTML = rawText
        .split(' ')
        .map(word =>
            `<span class="word" style="display:inline-block;white-space:nowrap;">${word
                .split('')
                .map(ch => `<span class="char">${ch}</span>`)
                .join('')}</span>`
        )
        .join(' ');

    anime({
        targets: '#hero-name .char',
        translateY: [38, 0],
        rotateX: [-75, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 950,
        delay: anime.stagger(35, { start: 120 })
    });

    anime({
        targets: '.reveal-fade',
        translateY: [22, 0],
        opacity: [0, 1],
        easing: 'easeOutQuad',
        duration: 750,
        delay: anime.stagger(110, { start: 350 })
    });

    // Animate Telemetry Numbers
    document.querySelectorAll('.telemetry-num').forEach(el => {
        const target = Number(el.dataset.target) || 0;
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };

        anime({
            targets: obj,
            val: target,
            round: 1,
            duration: 1400,
            delay: 550,
            easing: 'easeOutExpo',
            update: () => {
                el.textContent = `${obj.val}${suffix}`;
            }
        });
    });
}

// Typewriter Role Rotator with Readable Hold Pause
function startRoleTypewriter() {
    const roleEl = document.getElementById('dynamic-role');
    let roleIdx = 0;
    let charIdx = PORTFOLIO_CONFIG.roles[0].length;
    let isDeleting = true;

    function tick() {
        const currentRole = PORTFOLIO_CONFIG.roles[roleIdx];

        if (isDeleting) {
            charIdx--;
            roleEl.textContent = currentRole.slice(0, charIdx);

            if (charIdx <= 0) {
                isDeleting = false;
                roleIdx = (roleIdx + 1) % PORTFOLIO_CONFIG.roles.length;
                setTimeout(tick, 350); // Brief pause before typing next role
                return;
            }
            setTimeout(tick, 38); // Smooth backspacing speed
        } else {
            charIdx++;
            roleEl.textContent = currentRole.slice(0, charIdx);

            if (charIdx >= currentRole.length) {
                isDeleting = true;
                setTimeout(tick, 1800); // Hold 1.8s so the full phrase is easy to read
                return;
            }
            setTimeout(tick, 65); // Crisp typing speed
        }
    }

    // Hold initial role for 1.8s on page load before erasing
    setTimeout(tick, 1800);
}

// ================= 4. 3D PERSPECTIVE TILT & MAGNETIC BUTTONS =================
// Reusable 3D Perspective Tilt + Specular Glare Binder
function bindTiltCards(root = document) {
    root.querySelectorAll('.tilt-card').forEach(card => {
        if (card.dataset.tiltBound === 'true') return;
        card.dataset.tiltBound = 'true';

        const glare = card.querySelector('.card-glare');
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width;
            const relY = (e.clientY - rect.top) / rect.height;
            const x = relX - 0.5;
            const y = relY - 0.5;

            card.style.transform = `perspective(900px) rotateY(${x * 11}deg) rotateX(${-y * 11}deg) translateZ(8px)`;
            if (glare) {
                glare.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
                glare.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
        });
    });
}
bindTiltCards();

document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.28;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.28;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

// Scroll-triggered entrance for section headers & cards
gsap.utils.toArray('.scroll-reveal').forEach(el => {
    gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true
        }
    });
});

// ================= 8. PHASE 5: BOOT PRELOADER, CUSTOM CURSOR & PERFORMANCE =================
function initBootSequence() {
    const preloader = document.getElementById('boot-preloader');
    const percentEl = document.getElementById('boot-percent');
    const barFill = document.getElementById('boot-bar-fill');
    const logText = document.getElementById('boot-log-text');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!preloader || prefersReduced) {
        if (preloader) preloader.remove();
        initKineticHero();
        startRoleTypewriter();
        return;
    }

    lenis.stop();
    const bootStages = [
        { at: 0, text: 'INITIALIZING JVM & SPRING CONTEXT...' },
        { at: 38, text: 'MOUNTING 3D WEBGL TOPOLOGY...' },
        { at: 74, text: 'SYNCING TELEMETRY // MANGESH DESHPANDE' }
    ];

    const state = { pct: 0 };
    anime({
        targets: state,
        pct: 100,
        round: 1,
        duration: 1050,
        easing: 'easeInOutCubic',
        update: () => {
            percentEl.textContent = `${state.pct}%`;
            barFill.style.width = `${state.pct}%`;
            for (let i = bootStages.length - 1; i >= 0; i--) {
                if (state.pct >= bootStages[i].at) {
                    logText.textContent = bootStages[i].text;
                    break;
                }
            }
        },
        complete: () => {
            gsap.to(preloader, {
                yPercent: -100,
                duration: 0.65,
                ease: 'power4.inOut',
                onStart: () => {
                    initKineticHero();
                    startRoleTypewriter();
                },
                onComplete: () => {
                    lenis.start();
                    preloader.remove();
                }
            });
        }
    });
}

function initCustomCursor() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    const label = document.getElementById('cursor-label');
    if (!isFinePointer || !dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'left', { duration: 0.08, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'top', { duration: 0.08, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'left', { duration: 0.24, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'top', { duration: 0.24, ease: 'power3.out' });

    let visible = false;
    window.addEventListener('mousemove', e => {
        if (!visible) {
            visible = true;
            dot.style.opacity = '1';
            ring.style.opacity = '1';
        }
        moveDotX(e.clientX);
        moveDotY(e.clientY);
        moveRingX(e.clientX);
        moveRingY(e.clientY);

        const target = e.target;
        const interactive = target.closest('a, button, input, select, textarea, .tilt-card, .deck-3d-card');
        if (!interactive) {
            ring.classList.remove('hover-active', 'hover-labeled');
            label.textContent = '';
            return;
        }

        let tag = '';
        if (interactive.matches('#btn-run-sim, .endpoint-btn')) tag = 'EXEC';
        else if (interactive.matches('#btn-open-resume, #btn-download-resume')) tag = 'PDF';
        else if (interactive.matches('.deck-3d-card')) tag = 'LAYER';
        else if (interactive.matches('.tilt-card')) tag = '3D';

        if (tag) {
            ring.classList.add('hover-labeled');
            ring.classList.remove('hover-active');
            label.textContent = tag;
        } else {
            ring.classList.add('hover-active');
            ring.classList.remove('hover-labeled');
            label.textContent = '';
        }
    });

    document.addEventListener('mouseleave', () => {
        visible = false;
        dot.style.opacity = '0';
        ring.style.opacity = '0';
    });
}

// Launch Complete Portfolio
initCustomCursor();
initBootSequence();

// ================= 5. PHASE 2: 3D SKILL MATRIX & SCROLL-SCRUBBED PIPELINE =================
const SKILL_DOMAINS = [
    {
        category: 'backend',
        layer: 'LANGUAGE & CORE',
        icon: 'code',
        title: 'Core Java & SQL',
        skills: ['Java 8+', 'Stream API', 'Collections', 'OOP Design', 'Exception Handling', 'SQL']
    },
    {
        category: 'backend',
        layer: 'FRAMEWORK',
        icon: 'dns',
        title: 'Spring Ecosystem',
        skills: ['Spring Boot', 'Spring MVC', 'REST APIs', 'Spring Data JPA', 'Hibernate']
    },
    {
        category: 'distributed',
        layer: 'DISTRIBUTED',
        icon: 'hub',
        title: 'Microservices Architecture',
        skills: ['Spring Cloud', 'Eureka Discovery', 'API Gateway', 'Service Routing']
    },
    {
        category: 'distributed',
        layer: 'SECURITY & AI',
        icon: 'verified_user',
        title: 'Security & AI Integration',
        skills: ['Spring Security', 'JWT Auth', 'RBAC', 'Google Gemini API', 'Prompt Workflows']
    },
    {
        category: 'data-ops',
        layer: 'PERSISTENCE',
        icon: 'storage',
        title: 'Relational & NoSQL DBs',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Query Optimization', 'Schema Design']
    },
    {
        category: 'data-ops',
        layer: 'TOOLING & OPS',
        icon: 'build',
        title: 'DevOps & Quality Gates',
        skills: ['Git', 'Postman', 'Apache Tomcat', 'SonarQube', 'SLF4J Logging']
    }
];

function morphCoreColor(hexColor) {
    const targetColor = new THREE.Color(hexColor);
    gsap.to(coreWireMat.color, {
        r: targetColor.r,
        g: targetColor.g,
        b: targetColor.b,
        duration: 0.65,
        ease: 'power2.out'
    });
}

function renderSkillMatrix(filterCategory = 'all', animateItems = true) {
    const grid = document.getElementById('skills-3d-grid');
    if (!grid) return;

    const visible = SKILL_DOMAINS.filter(
        d => filterCategory === 'all' || d.category === filterCategory
    );

    grid.innerHTML = visible.map(d => `
        <article class="skill-3d-card tilt-card">
            <div class="card-glare"></div>
            <div class="skill-card-head">
                <div class="skill-icon-box">
                    <i class="material-icons">${d.icon}</i>
                </div>
                <span class="skill-layer-badge">${d.layer}</span>
            </div>
            <h3 class="skill-card-title">${d.title}</h3>
            <div class="skill-tags-wrap">
                ${d.skills.map(s => `<span class="skill-chip">${s}</span>`).join('')}
            </div>
        </article>
    `).join('');

    bindTiltCards(grid);

    if (animateItems && typeof anime !== 'undefined') {
        anime({
            targets: '#skills-3d-grid .skill-3d-card',
            translateY: [24, 0],
            rotateX: [-14, 0],
            opacity: [0, 1],
            delay: anime.stagger(55),
            duration: 520,
            easing: 'easeOutExpo'
        });
    }
}

document.querySelectorAll('#skill-filter-bar .skill-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('#skill-filter-bar .skill-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderSkillMatrix(tab.dataset.category, true);
        if (tab.dataset.color) morphCoreColor(tab.dataset.color);
    });
});

// Scroll-Scrubbed Capgemini Timeline Spine & 3D Milestone Cards
function initExperiencePipeline() {
    const timeline = document.getElementById('exp-timeline');
    const fill = document.getElementById('exp-timeline-fill');
    if (!timeline || !fill) return;

    gsap.to(fill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: timeline,
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: 0.6
        }
    });

    gsap.utils.toArray('.exp-step').forEach(step => {
        const card = step.querySelector('.exp-card');
        gsap.from(card, {
            x: 28,
            rotateY: -10,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: step,
                start: 'top 78%',
                onEnter: () => step.classList.add('lit'),
                onLeaveBack: () => step.classList.remove('lit')
            }
        });
    });
}

renderSkillMatrix('all', false);
initExperiencePipeline();