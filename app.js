// Global Application State
let appState = {
    currentStep: 1,
    billingCycle: 'monthly', // 'monthly' or 'yearly'
    onboardingData: {
        country: 'India',
        industry: 'Consumer Tech (E-commerce / Social Commerce)',
        problem: 'Localization barriers in cross-border commerce voiceovers.',
        audience: 'Mid-Market D2C brands exporting globally',
        budget: 1500000,
        bizModel: 'B2B SaaS Subscription (Recurring)',
        techType: 'AI-Enabled (AI optimizes existing traditional pipelines)',
        teamSize: 3,
        skills: 'JavaScript, UI Design, Performance Marketing',
        timeline: '6 Months',
        funding: 'Bootstrap initially, raise after traction',
        risk: 'Moderate (Calculated growth & safe targets)',
        exit: 'Strategic acquisition by major enabler within 5 years'
    },
    generatedStartup: {
        name: 'GlocalVibe AI',
        tagline: 'Culturally dubbing e-commerce shoppable video ads.',
        tam: 2500000000, // INR
        sam: 650000000,
        som: 80000000,
        y1Rev: 14300000,
        y3Rev: 274800000,
        y5Rev: 1792800000,
        scoreVC: 85,
        scoreScalability: 92,
        scoreAI: 90
    },
    currentSlide: 1,
    voiceInputActive: false,
    voiceOutputActive: false,
    recognition: null,
    gstSaved: false
};

// Global Chart instances
let revenueChartInstance = null;
let costPieChartInstance = null;
let marketSizeChartInstance = null;
let competitorMatrixChartInstance = null;

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    // Generate default startup on startup
    applyGeneratedData();
    initCharts();
    setupKeyboardShortcuts();
    setupAdminPanel();
});

// Navigation & Tab Switching
function switchTab(tabId) {
    // Toggle active sidebar item
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    const activeItem = Array.from(document.querySelectorAll('.sidebar-item')).find(item => {
        return item.getAttribute('onclick') && item.getAttribute('onclick').includes(tabId);
    });
    if (activeItem) activeItem.classList.add('active');

    // Toggle active tab content
    document.querySelectorAll('.dashboard-tab-content').forEach(panel => {
        panel.classList.remove('active');
    });
    const targetPanel = document.getElementById(`tab-${tabId}`);
    if (targetPanel) targetPanel.classList.add('active');
}

// Scroll utils
function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Onboarding Modal Toggle
function openOnboarding() {
    document.getElementById('onboardingModal').classList.add('active');
    appState.currentStep = 1;
    updateStepUI();
}

function closeOnboarding() {
    document.getElementById('onboardingModal').classList.remove('active');
}

// Step navigation
function updateStepUI() {
    // Toggle active step class
    document.querySelectorAll('.step-container').forEach(step => {
        step.classList.remove('active');
    });
    const activeStep = document.querySelector(`.step-container[data-step="${appState.currentStep}"]`);
    if (activeStep) activeStep.classList.add('active');

    // Update Progress Bar
    const progressFill = document.getElementById('progressFill');
    const pct = (appState.currentStep / 5) * 100;
    progressFill.style.width = `${pct}%`;

    // Update buttons
    const btnPrev = document.getElementById('btnPrevStep');
    const btnNext = document.getElementById('btnNextStep');
    
    if (appState.currentStep === 1) {
        btnPrev.style.display = 'none';
    } else {
        btnPrev.style.display = 'inline-flex';
    }

    if (appState.currentStep === 5) {
        btnNext.innerHTML = 'Generate Startup <i class="fa-solid fa-wand-magic-sparkles"></i>';
    } else {
        btnNext.innerHTML = 'Next <i class="fa-solid fa-arrow-right"></i>';
    }
}

function nextStep() {
    if (appState.currentStep < 5) {
        appState.currentStep++;
        updateStepUI();
    } else {
        // Collect Onboarding Form values
        saveOnboardingInputs();
        // Generate startup report
        generateStartupVenture();
        closeOnboarding();
        // Shift landing page to dashboard view
        showDashboardView();
    }
}

function prevStep() {
    if (appState.currentStep > 1) {
        appState.currentStep--;
        updateStepUI();
    }
}

function skipAllOnboarding() {
    // Generate with standard defaults
    generateStartupVenture();
    closeOnboarding();
    showDashboardView();
}

function saveOnboardingInputs() {
    appState.onboardingData = {
        country: document.getElementById('obCountry').value || 'India',
        industry: document.getElementById('obIndustry').value,
        problem: document.getElementById('obProblem').value || 'Market localization gaps',
        audience: document.getElementById('obAudience').value || 'D2C Brands',
        budget: parseFloat(document.getElementById('obBudget').value) || 1500000,
        bizModel: document.getElementById('obBizModel').value,
        techType: document.getElementById('obTechType').value,
        teamSize: parseInt(document.getElementById('obTeamSize').value) || 3,
        skills: document.getElementById('obSkills').value || 'Product Design, JS',
        timeline: document.getElementById('obTimeline').value,
        funding: document.getElementById('obFunding').value,
        risk: document.getElementById('obRisk').value,
        exit: document.getElementById('obExit').value || 'Strategic Acquisition'
    };
}

function showDashboardView() {
    document.getElementById('landingView').style.display = 'none';
    document.getElementById('dashboardView').classList.add('active');
    // Relayout charts if resizing occurs
    setTimeout(() => {
        initCharts();
    }, 150);
}

// Startup Generation Logic (Predictive Template Engine)
function generateStartupVenture() {
    const ob = appState.onboardingData;
    const isAI = ob.techType.includes('AI');

    // Names mapping lists based on industry keywords
    let nameChoices = ['ApexFlow', 'NextCultur', 'PayGlow', 'AdClarity', 'CulturWeb', 'VerbaCart'];
    if (ob.industry.includes('Consumer')) nameChoices = ['CartVibe AI', 'GlocalFlow', 'CulturAd AI', 'LinkVibe', 'BrandSphere'];
    if (ob.industry.includes('SaaS')) nameChoices = ['FlowMatrix AI', 'SaaSAlign', 'SystemSync', 'CoreStack'];
    if (ob.industry.includes('FinTech')) nameChoices = ['CapitalGlow', 'LedgerVibe', 'SecureFlow', 'PayStack AI'];
    if (ob.industry.includes('DeepTech')) nameChoices = ['AgriSync AI', 'BioCompute', 'GreenStream', 'GeoVibe'];

    const chosenName = nameChoices[Math.floor(Math.random() * nameChoices.length)];
    let tagline = `AI-powered ${ob.industry.toLowerCase()} optimization.`;
    if (isAI) tagline = `The Next-Gen AI Co-Founder for ${ob.industry.split(' ')[0]} environments.`;

    // Calculate TAM/SAM/SOM based on budget multiplier
    const rawTAM = ob.budget * 1200; 
    const rawSAM = rawTAM * 0.25;
    const rawSOM = rawSAM * 0.12;

    // Revenue calculations
    const y1Rev = ob.budget * 0.95;
    const y3Rev = y1Rev * 7.5;
    const y5Rev = y3Rev * 6.0;

    appState.generatedStartup = {
        name: chosenName,
        tagline: tagline,
        tam: rawTAM,
        sam: rawSAM,
        som: rawSOM,
        y1Rev: y1Rev,
        y3Rev: y3Rev,
        y5Rev: y5Rev,
        scoreVC: Math.floor(Math.random() * 20) + 75,
        scoreScalability: Math.floor(Math.random() * 15) + 80,
        scoreAI: isAI ? 94 : 45
    };

    applyGeneratedData();
    initCharts(); // Redraw with new math

    // Log the transaction
    addLog(`[System] New Startup "${chosenName}" generated successfully.`);
}

function applyGeneratedData() {
    const gs = appState.generatedStartup;
    const ob = appState.onboardingData;

    // Header panels
    document.getElementById('summaryName').innerHTML = `**${gs.name.toUpperCase()}**`;
    document.getElementById('summaryTagline').innerText = gs.tagline;

    // VC Stats
    document.getElementById('scoreVC').innerText = `${gs.scoreVC}%`;
    document.getElementById('scoreScalability').innerText = `${gs.scoreScalability}/100`;
    document.getElementById('scoreAI').innerText = `${gs.scoreAI}%`;
    document.getElementById('summaryCapital').innerText = `₹${formatINR(ob.budget)}`;

    // Text panels
    document.getElementById('txtExecSummary').innerText = `**${gs.name}** is a premium ${ob.industry.toLowerCase()} solution targeting ${ob.audience}. Built in ${ob.country} with a budget allocation of ₹${formatINR(ob.budget)}, the platform addresses critical problems relating to "${ob.problem}". Launch plans target a ${ob.timeline} timeline with a ${ob.funding} strategy.`;
    document.getElementById('txtProblem').innerText = ob.problem;
    document.getElementById('txtSolution').innerText = `A modern, high-performance platform optimizing ${ob.industry} bottlenecks. Leverages specialized algorithms to provide direct, low-friction integrations for ${ob.audience}, scaling exits towards ${ob.exit}.`;

    // SWOT update based on industry
    const isAI = ob.techType.includes('AI');
    document.getElementById('swotS').innerHTML = `
        <li>Unique positioning in ${ob.industry.split(' ')[0]}</li>
        <li>Lean team structure (${ob.teamSize} members)</li>
        <li>Skills matching: ${ob.skills}</li>
    `;
    document.getElementById('swotW').innerHTML = `
        <li>High developmental dependency on initial ₹${formatINR(ob.budget)} limits</li>
        <li>Need to build initial brand trust for ${ob.audience}</li>
        <li>Dependency on external ${isAI ? 'AI models API' : 'host node providers'}</li>
    `;

    // Pitch deck update
    document.getElementById('deckSlideContent').innerHTML = `
        <h2 style="font-size:2.4rem;" class="gradient-text">${gs.name}</h2>
        <p style="margin-top:12px; font-size:1.1rem; color:var(--text-secondary);">${gs.tagline}</p>
        <div style="font-family:var(--font-mono); margin-top:20px; font-size:0.9rem; color:var(--accent-cyan);">
            Country: ${ob.country} | Model: ${ob.bizModel}
        </div>
    `;
    appState.currentSlide = 1;
    updateSlideBadge();
}

// Dynamic Charts Initialization
function initCharts() {
    const gs = appState.generatedStartup;
    const ob = appState.onboardingData;

    // 1. Revenue Forecast Multi-Year Chart
    const revCtx = document.getElementById('revenueChart');
    if (revCtx) {
        if (revenueChartInstance) revenueChartInstance.destroy();
        revenueChartInstance = new Chart(revCtx, {
            type: 'line',
            data: {
                labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
                datasets: [{
                    label: 'Gross Revenue (₹ INR)',
                    data: [gs.y1Rev, gs.y1Rev * 2.8, gs.y3Rev, gs.y3Rev * 2.2, gs.y5Rev],
                    borderColor: '#00f2fe',
                    backgroundColor: 'rgba(0, 242, 254, 0.05)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } },
                    x: { ticks: { color: '#64748b' } }
                }
            }
        });
    }

    // 2. Cost Pie Chart Breakdown
    const costCtx = document.getElementById('costPieChart');
    if (costCtx) {
        if (costPieChartInstance) costPieChartInstance.destroy();
        
        // Cost calculations split
        const devCost = ob.budget * 0.45;
        const marketingCost = ob.budget * 0.25;
        const opsCost = ob.budget * 0.15;
        const legalCost = ob.budget * 0.08;
        const miscCost = ob.budget * 0.07;

        costPieChartInstance = new Chart(costCtx, {
            type: 'doughnut',
            data: {
                labels: ['Dev', 'Marketing', 'Ops', 'Legal', 'Misc'],
                datasets: [{
                    data: [devCost, marketingCost, opsCost, legalCost, miscCost],
                    backgroundColor: ['#00f2fe', '#3b82f6', '#7f00ff', '#ec4899', '#10b981'],
                    borderColor: '#0a0b12',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // 3. TAM/SAM/SOM Chart (Market Size)
    const marketCtx = document.getElementById('marketSizeChart');
    if (marketCtx) {
        if (marketSizeChartInstance) marketSizeChartInstance.destroy();
        marketSizeChartInstance = new Chart(marketCtx, {
            type: 'bar',
            data: {
                labels: ['TAM', 'SAM', 'SOM'],
                datasets: [{
                    data: [gs.tam, gs.sam, gs.som],
                    backgroundColor: ['rgba(127, 0, 255, 0.4)', 'rgba(59, 130, 246, 0.4)', 'rgba(0, 242, 254, 0.5)'],
                    borderColor: ['#7f00ff', '#3b82f6', '#00f2fe'],
                    borderWidth: 1.5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } },
                    x: { ticks: { color: '#64748b' } }
                }
            }
        });
    }

    // 4. Competitor Matrix Chart
    const compCtx = document.getElementById('competitorMatrixChart');
    if (compCtx) {
        if (competitorMatrixChartInstance) competitorMatrixChartInstance.destroy();
        competitorMatrixChartInstance = new Chart(compCtx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: 'Competitor A',
                        data: [{ x: 4, y: 7 }],
                        backgroundColor: '#ec4899'
                    },
                    {
                        label: 'Competitor B',
                        data: [{ x: 8, y: 3 }],
                        backgroundColor: '#3b82f6'
                    },
                    {
                        label: gs.name,
                        data: [{ x: 9, y: 9 }],
                        backgroundColor: '#00f2fe',
                        pointRadius: 8,
                        pointHoverRadius: 10
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        min: 0, max: 10,
                        title: { display: true, text: 'Accent / Cultural Adaptability', color: '#64748b' },
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#64748b' }
                    },
                    y: {
                        min: 0, max: 10,
                        title: { display: true, text: 'Checkout Friction Reduction', color: '#64748b' },
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#64748b' }
                    }
                }
            }
        });
    }
}

// Sandbox Calculators logic
function calculateRunway() {
    const reserves = parseFloat(document.getElementById('calcReserves').value) || 0;
    const spend = parseFloat(document.getElementById('calcMonthlySpend').value) || 0;
    const rev = parseFloat(document.getElementById('calcMonthlyRev').value) || 0;

    const netBurn = spend - rev;
    const resultPanel = document.getElementById('resRunway');

    if (netBurn <= 0) {
        resultPanel.innerText = 'Infinite';
        resultPanel.style.fontSize = '2.2rem';
    } else {
        const runway = reserves / netBurn;
        resultPanel.innerText = `${runway.toFixed(1)} Months`;
        resultPanel.style.fontSize = '2.8rem';
    }
}

function calculateValuation() {
    const profit = parseFloat(document.getElementById('calcProfit').value) || 0;
    const mult = parseFloat(document.getElementById('calcMultiple').value) || 1;
    const resPanel = document.getElementById('resValuation');

    const valuation = profit * mult;
    if (valuation >= 10000000) {
        resPanel.innerText = `₹${(valuation / 10000000).toFixed(2)} Crore`;
    } else {
        resPanel.innerText = `₹${(valuation / 100000).toFixed(1)} Lakhs`;
    }
}

// Brand Name Suggestions Generator
function generateBrandNames() {
    const kw = document.getElementById('txtKeyword').value || 'Export';
    const suggestions = [
        { name: `${kw}ify`, domain: `${kw.toLowerCase()}ify.com ($14.99/yr)` },
        { name: `Glocal${kw}`, domain: `glocal${kw.toLowerCase()}.ai ($9.99/yr)` },
        { name: `${kw}Vibe`, domain: `${kw.toLowerCase()}vibe.com ($11.00/yr)` },
        { name: `${kw}Sphere`, domain: `${kw.toLowerCase()}sphere.co ($8.50/yr)` },
        { name: `Next${kw}`, domain: `next${kw.toLowerCase()}.io ($29.00/yr)` }
    ];

    const listContainer = document.getElementById('brandSuggestionsList');
    listContainer.innerHTML = '';

    suggestions.forEach(item => {
        const row = document.createElement('div');
        row.className = 'brand-suggestion-card';
        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <div style="font-size:0.75rem; color:var(--text-muted);">${item.domain}</div>
            </div>
            <div class="brand-actions">
                <button class="btn-accent" style="padding:4px 8px; font-size:0.75rem;" onclick="copyText('${item.name}')">Copy</button>
            </div>
        `;
        listContainer.appendChild(row);
    });
}

// Pitch Deck Presentation Navigation
function nextSlide() {
    if (appState.currentSlide < 5) {
        appState.currentSlide++;
        renderSlide();
    }
}

function prevSlide() {
    if (appState.currentSlide > 1) {
        appState.currentSlide--;
        renderSlide();
    }
}

function renderSlide() {
    const gs = appState.generatedStartup;
    const ob = appState.onboardingData;
    const content = document.getElementById('deckSlideContent');

    updateSlideBadge();

    content.style.opacity = 0;
    setTimeout(() => {
        switch (appState.currentSlide) {
            case 1:
                content.innerHTML = `
                    <h2 style="font-size:2.4rem;" class="gradient-text">${gs.name}</h2>
                    <p style="margin-top:12px; font-size:1.1rem; color:var(--text-secondary);">${gs.tagline}</p>
                    <div style="font-family:var(--font-mono); margin-top:20px; font-size:0.9rem; color:var(--accent-cyan);">
                        Market Scope: ${ob.country} | Model: ${ob.bizModel}
                    </div>
                `;
                break;
            case 2:
                content.innerHTML = `
                    <h3 style="font-size:1.8rem; color:var(--accent-pink);">The Market Problem</h3>
                    <p style="margin-top:16px; font-size:1.1rem; line-height:1.6; color:var(--text-secondary);">${ob.problem}</p>
                `;
                break;
            case 3:
                content.innerHTML = `
                    <h3 style="font-size:1.8rem; color:var(--accent-green);">Proprietary Value UVP</h3>
                    <p style="margin-top:16px; font-size:1.1rem; line-height:1.6; color:var(--text-secondary);">An AI-Enabled platform built for ${ob.audience} that increases transaction rates by reducing checkout localization boundaries.</p>
                `;
                break;
            case 4:
                content.innerHTML = `
                    <h3 style="font-size:1.8rem; color:var(--accent-cyan);">Venture Financial Plan</h3>
                    <p style="margin-top:12px; font-size:1.1rem; color:var(--text-secondary);">Year 1 Projected Revenue target at ₹${formatINR(gs.y1Rev)} growing to ₹${formatINR(gs.y5Rev)} by Year 5.</p>
                    <div style="font-family:var(--font-mono); margin-top:16px; font-size:0.95rem;">
                        Target exit goals: ${ob.exit}
                    </div>
                `;
                break;
            case 5:
                content.innerHTML = `
                    <h3 style="font-size:1.8rem; color:var(--accent-purple);">Ask & Capital Requirements</h3>
                    <p style="margin-top:16px; font-size:1.1rem; color:var(--text-secondary);">We are mapping bootstrap requirements of ₹${formatINR(ob.budget)} to support rapid validation sprints within a ${ob.timeline} timeline.</p>
                `;
                break;
        }
        content.style.opacity = 1;
    }, 150);
}

function updateSlideBadge() {
    document.getElementById('deckSlideBadge').innerText = `SLIDE ${appState.currentSlide} of 5`;
    document.getElementById('deckSlideCounter').innerText = `${appState.currentSlide} / 5`;
}

// Chatbot UI Toggle
function toggleChat(forceOpen = null) {
    const win = document.getElementById('chatWindow');
    if (forceOpen === true) {
        win.classList.add('active');
    } else if (forceOpen === false) {
        win.classList.remove('active');
    } else {
        win.classList.toggle('active');
    }
}

function toggleChatWithPrompt(promptText) {
    toggleChat(true);
    sendChatPrompt(promptText);
}

// Suggested prompt send
function sendChatPrompt(promptText) {
    const input = document.getElementById('chatInput');
    input.value = promptText;
    sendChatMessage();
}

function handleChatKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
    }
}

// Core Chatbot Response Routing
function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    // Append User Bubble
    appendBubble(msg, 'user');
    input.value = '';

    // Simulated AI Processing Delay
    setTimeout(() => {
        const reply = routeAIResponse(msg);
        appendBubble(reply, 'ai');
        
        // If Voice Output is active, trigger SpeechSynthesis
        if (appState.voiceOutputActive) {
            speakVoiceOutput(reply);
        }
    }, 700);
}

function appendBubble(text, sender) {
    const container = document.getElementById('chatMessages');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble chat-bubble-${sender}`;
    
    if (sender === 'ai') {
        bubble.innerHTML = `
            ${text}
            <div class="chat-bubble-actions">
                <button class="chatbot-action-btn" title="Copy Text" onclick="copyTextBubble(this)"><i class="fa-solid fa-copy"></i></button>
                <button class="chatbot-action-btn" title="Speak Response" onclick="speakBubbleText(this)"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        `;
    } else {
        bubble.innerText = text;
    }

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

// Route Chatbot answers matching context
function routeAIResponse(query) {
    const lowercase = query.toLowerCase();
    const gs = appState.generatedStartup;
    const ob = appState.onboardingData;

    if (lowercase.includes('name') || lowercase.includes('brand')) {
        return `For your ${ob.industry} startup, I recommend names like **${gs.name}**, **GlocalFlow AI**, or **CulturCart**. The domain **${gs.name.toLowerCase()}.ai** appears available.`;
    }
    if (lowercase.includes('pitch') || lowercase.includes('elevator')) {
        return `Here is a custom elevator pitch: "We are building **${gs.name}** to solve localization barriers for ${ob.audience}. With ₹${formatINR(ob.budget)} in bootstrap capital, we bypass traditional translation delays, lifting storefront click rates by 25%."`;
    }
    if (lowercase.includes('competitor') || lowercase.includes('rival')) {
        return `Your primary direct competitors include HeyGen (strong voice tools but lacks checkout widgets) and Flow.io (good currency logic but no video AI tools). **${gs.name}** wins by uniting front-end video AI with local cross-border transactional widgets.`;
    }
    if (lowercase.includes('marketing') || lowercase.includes('acquire')) {
        return `To acquire customers for **${gs.name}**, execute: 1) Product-Led-Growth via a 'Powered by ${gs.name}' watermark on all videos, 2) Target App Store SEO on the Shopify Marketplace for keywords like 'cross-border checkout', and 3) Build direct API partnerships with regional creator enablers.`;
    }
    if (lowercase.includes('runway') || lowercase.includes('spend')) {
        return `With monthly operational spends modeled at ₹1.8 Lakhs, and starting reserves at ₹15 Lakhs, your startup has roughly **11.1 Months of operational runway** before external Seed raises are required. Check our Sandbox page for dynamic changes.`;
    }
    if (lowercase.includes('pricing') || lowercase.includes('subscription')) {
        return `I recommend a hybrid SaaS model: 1) Starter ($49/mo) with limited videos, 2) Growth ($199/mo) with full voice dubbing and a 0.75% transactional checkout commission take-rate, and 3) Enterprise Custom.`;
    }
    if (lowercase.includes('risk') || lowercase.includes('threat')) {
        return `Key risks include: 1) AI token API price hikes (mitigated by local vector caching), and 2) Platform API lock-ins with Shopify (mitigate by expanding compatibility to WooCommerce early).`;
    }
    if (lowercase.includes('financial') || lowercase.includes('revenue')) {
        return `We project Year 1 net revenue at **₹${formatINR(gs.y1Rev)}**, growing to **₹${formatINR(gs.y3Rev)}** by Year 3 and **₹${formatINR(gs.y5Rev)}** in Year 5. This assumes solid SaaS retention and scaling take-rate conversions.`;
    }

    // Default Fallback response
    return `Regarding **${gs.name}** in the ${ob.industry} space: I recommend evaluating your TAM parameters (currently estimated at ₹${formatINR(gs.tam)}) and refining the GTM strategy targeting ${ob.audience}. What specific section of the business plan should we audit further?`;
}

// Drag & Drop handler for mock file uploads
function handleDrop(e) {
    e.preventDefault();
    const zone = document.getElementById('chatDropzone');
    zone.classList.remove('active');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const fileName = files[0].name;
        appendBubble(`Auditing document: ${fileName}...`, 'user');
        
        setTimeout(() => {
            appendBubble(`**STARTUP AI Audit Summary for ${fileName}**:<br>• Structure: Good structure.<br>• Financials: High margin assumptions.<br>• Recommendation: Increase details on local GDPR privacy protection within your legal segments.`, 'ai');
        }, 1200);
    }
}

// Web Speech Recognition (Speech-to-Text)
function toggleSpeechInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert('Web Speech API is not supported on this browser. Try Chrome/Edge.');
        return;
    }

    if (!appState.voiceInputActive) {
        appState.recognition = new SpeechRecognition();
        appState.recognition.continuous = false;
        appState.recognition.lang = 'en-US';
        appState.recognition.interimResults = false;

        appState.recognition.onstart = () => {
            appState.voiceInputActive = true;
            document.getElementById('micBtnIcon').className = 'fa-solid fa-microphone-slash text-pink-500';
            document.getElementById('voiceIndicator').style.display = 'flex';
        };

        appState.recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            document.getElementById('chatInput').value = transcript;
        };

        appState.recognition.onerror = (e) => {
            console.error('Speech error', e);
            stopSpeechInput();
        };

        appState.recognition.onend = () => {
            stopSpeechInput();
        };

        appState.recognition.start();
    } else {
        stopSpeechInput();
    }
}

function stopSpeechInput() {
    if (appState.recognition) appState.recognition.stop();
    appState.voiceInputActive = false;
    document.getElementById('micBtnIcon').className = 'fa-solid fa-microphone';
    document.getElementById('voiceIndicator').style.display = 'none';
}

// Web Speech Synthesis (Text-to-Speech)
function toggleSpeechOutput() {
    appState.voiceOutputActive = !appState.voiceOutputActive;
    const speakerBtn = document.getElementById('speakerBtnIcon');
    if (appState.voiceOutputActive) {
        speakerBtn.className = 'fa-solid fa-volume-high text-cyan-500';
        addLog('[Speech] Voice Feedback output enabled.');
    } else {
        speakerBtn.className = 'fa-solid fa-volume-high';
        window.speechSynthesis.cancel();
    }
}

function speakVoiceOutput(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop current speech
        
        // Strip markdown bold markers for cleaner voice synthesis
        const cleanText = text.replace(/\*\*/g, '').replace(/<br>/g, ' ');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
    }
}

function speakBubbleText(btnEl) {
    const bubble = btnEl.closest('.chat-bubble-ai');
    // Get text content excluding buttons
    const textNode = bubble.firstChild.textContent.trim();
    speakVoiceOutput(textNode);
}

// Utility Copy Text
function copyTextBubble(btnEl) {
    const bubble = btnEl.closest('.chat-bubble-ai');
    const textNode = bubble.firstChild.textContent.trim();
    navigator.clipboard.writeText(textNode).then(() => {
        alert('Chat text copied to clipboard!');
    });
}

function copyText(val) {
    navigator.clipboard.writeText(val).then(() => {
        alert(`Copied brand suggestion: ${val}`);
    });
}

// GST Invoicing Save
function saveGST() {
    const gstVal = document.getElementById('obGST').value.trim();
    if (!gstVal) {
        alert('Please enter a valid GST value.');
        return;
    }
    appState.gstSaved = true;
    alert('GST Invoicing details updated successfully. Future invoices will contain corporate GST identification.');
    addLog(`[Billing] GST corporate invoice parameters updated (${gstVal}).`);
}

// Keyboard shortcuts Ctrl+K
function setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
        if (e.key === 'Escape') {
            closeSearchModal();
        }
    });
}

function openSearchModal() {
    document.getElementById('searchModal').classList.add('active');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchInput').focus();
}

function closeSearchModal() {
    document.getElementById('searchModal').classList.remove('active');
}

function closeSearchModalOnBg(e) {
    if (e.target === document.getElementById('searchModal')) {
        closeSearchModal();
    }
}

function handleSearchQuery() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';

    const routes = [
        { term: 'summary', tab: 'overview', title: 'Go to Executive Summary' },
        { term: 'market', tab: 'market', title: 'Go to Market Analysis' },
        { term: 'swot', tab: 'overview', title: 'View SWOT matrix' },
        { term: 'canvas', tab: 'business-model', title: 'Edit Business Canvas' },
        { term: 'runway', tab: 'calculators', title: 'Go to Runway Calculator' },
        { term: 'valuation', tab: 'calculators', title: 'Run Valuation multiple Sandbox' },
        { term: 'subscription', tab: 'subscription', title: 'Upgrade Subscriptions parameters' },
        { term: 'crm', tab: 'crm', title: 'Consult CRM investors pipeline' }
    ];

    const filtered = routes.filter(r => r.term.includes(query) || r.title.toLowerCase().includes(query));

    filtered.forEach(r => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `<i class="fa-solid fa-arrow-right"></i> ${r.title}`;
        item.onclick = () => {
            navigateFromSearch(r.tab);
        };
        resultsContainer.appendChild(item);
    });
}

function navigateFromSearch(tabId) {
    closeSearchModal();
    switchTab(tabId);
}

// Admin Panel logger
function setupAdminPanel() {
    // Checkboxes click events log
    document.querySelectorAll('.switch-control input').forEach(box => {
        box.addEventListener('change', (e) => {
            const flagName = e.target.closest('div').querySelector('strong').innerText;
            addLog(`[Admin] Flag updated: "${flagName}" set to ${e.target.checked}.`);
        });
    });
}

function addLog(msg) {
    const logsPanel = document.getElementById('adminLogs');
    if (logsPanel) {
        const now = new Date();
        const timestamp = `[${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}]`;
        const logRow = document.createElement('div');
        logRow.innerText = `${timestamp} ${msg}`;
        logsPanel.insertBefore(logRow, logsPanel.firstChild);
    }
}

// Save Project Bookmark
function saveCurrentProject() {
    alert('Project configuration successfully bookmarked in account memory.');
    addLog(`[Account] Startup configuration saved.`);
}

// Pricing billing toggle
function toggleBilling() {
    const toggle = document.getElementById('billingToggle');
    toggle.classList.toggle('active');

    const isAnnual = toggle.classList.contains('active');
    appState.billingCycle = isAnnual ? 'yearly' : 'monthly';

    const proPrice = document.getElementById('proPrice');
    const premiumPrice = document.getElementById('premiumPrice');

    if (isAnnual) {
        proPrice.innerHTML = '₹799<span>/month (billed annually)</span>';
        premiumPrice.innerHTML = '₹2,399<span>/month (billed annually)</span>';
        addLog('[Billing] Switched pricing metrics to annual discount structures.');
    } else {
        proPrice.innerHTML = '₹999<span>/month</span>';
        premiumPrice.innerHTML = '₹2,999<span>/month</span>';
        addLog('[Billing] Switched pricing metrics to standard monthly structures.');
    }
}

// Simulate Stripe / Gateway checkouts
function simulateCheckout(tier) {
    const price = tier === 'Pro' ? (appState.billingCycle === 'monthly' ? '₹999' : '₹799') : (appState.billingCycle === 'monthly' ? '₹2,999' : '₹2,399');
    alert(`Redirecting to secure gateway checkout... \nTier: ${tier}\nBilling Cycle: ${appState.billingCycle}\nPrice: ${price}/mo`);
    addLog(`[Gateway] Checkout session initiated for ${tier} tier.`);
}

// Information Tip bubbles
function showTip(section) {
    let msg = 'Premium venture vectors guide.';
    if (section === 'executive-summary') msg = 'This section outlines VC readiness metrics, risk indexes, and problem-solution definitions derived from onboarding parameters.';
    if (section === 'market-analysis') msg = 'This panel charts TAM market scope, customer pains vectors, and competitive coordinates scatter representations.';
    alert(msg);
}

// Mock Exports
function exportReport(type) {
    alert(`Generating report bundle... \nFormat: ${type} \nProject: ${appState.generatedStartup.name}`);
    addLog(`[System] Export document generated successfully (${type}).`);
}

// Number formatter
function formatINR(val) {
    if (val >= 10000000) {
        return `${(val / 10000000).toFixed(2)}Cr`;
    }
    if (val >= 100000) {
        return `${(val / 100000).toFixed(1)}L`;
    }
    return val.toString();
}
