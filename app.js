// Byzantine Generals Problem Interactive dApp
class ByzantineGeneralsApp {
    constructor() {
        this.generals = [];
        this.messages = [];
        this.currentStep = 0;
        this.simulationRunning = false;
        this.walletConnected = false;
        this.transactionHistory = [];
        this.consensusMetrics = {
            totalSimulations: 0,
            successfulConsensus: 0,
            totalMessages: 0
        };
        
        // Ensure modal is hidden immediately
        this.forceHideModal();
        
        this.init();
    }

    init() {
        // Force hide modal first
        this.forceHideModal();
        
        this.setupThemeToggle();
        this.setupNavigation();
        this.setupSimulationControls();
        this.setupExamples();
        this.setupBlockchain();
        this.setupModal();
        this.updateConditionStatus();
        
        // Show home section by default
        this.showSection('home');
    }

    // Force hide modal with multiple methods
    forceHideModal() {
        const modal = document.getElementById('resultsModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
            modal.style.visibility = 'hidden';
            modal.style.opacity = '0';
            modal.style.pointerEvents = 'none';
        }
    }

    // Theme Management
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        // Default to light theme
        this.setTheme('light');
        
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const currentTheme = document.body.getAttribute('data-color-scheme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(newTheme);
        });
    }

    setTheme(theme) {
        document.body.setAttribute('data-color-scheme', theme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                if (theme === 'dark') {
                    icon.className = 'fas fa-sun';
                } else {
                    icon.className = 'fas fa-moon';
                }
            }
        }
    }

    // Navigation - Fixed implementation
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const startSimulationBtn = document.getElementById('startSimulation');

        // Set up nav links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const targetSection = link.getAttribute('data-section');
                console.log('Navigation clicked:', targetSection); // Debug log
                if (targetSection) {
                    this.showSection(targetSection, link);
                }
            });
        });

        // Set up start button
        if (startSimulationBtn) {
            startSimulationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Start simulation clicked'); // Debug log
                this.showSection('simulation');
            });
        }
    }

    showSection(sectionId, activeLink = null) {
        console.log('Showing section:', sectionId); // Debug log
        
        // Hide all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
            console.log('Section shown:', sectionId); // Debug log
        } else {
            console.error('Section not found:', sectionId); // Debug log
        }
        
        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        if (activeLink) {
            activeLink.classList.add('active');
        } else {
            const targetNavLink = document.querySelector(`[data-section="${sectionId}"]`);
            if (targetNavLink) {
                targetNavLink.classList.add('active');
            }
        }
    }

    // Modal Management - Fixed implementation
    setupModal() {
        const modal = document.getElementById('resultsModal');
        const closeBtn = document.getElementById('closeModal');
        
        // Force hide modal
        this.forceHideModal();
        
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Modal close clicked'); // Debug log
                this.hideModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.hideModal();
                }
            });
        }
        
        // Handle escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    }

    showModal(content) {
        const modal = document.getElementById('resultsModal');
        const modalContent = document.getElementById('modalContent');
        
        if (modalContent) {
            modalContent.innerHTML = content;
        }
        
        if (modal) {
            modal.classList.remove('hidden');
            modal.style.display = 'flex';
            modal.style.visibility = 'visible';
            modal.style.opacity = '1';
            modal.style.pointerEvents = 'auto';
        }
    }

    hideModal() {
        console.log('Hiding modal'); // Debug log
        const modal = document.getElementById('resultsModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
            modal.style.visibility = 'hidden';
            modal.style.opacity = '0';
            modal.style.pointerEvents = 'none';
        }
    }

    // Simulation Controls
    setupSimulationControls() {
        const generalCountSelect = document.getElementById('generalCount');
        const traitorCountSelect = document.getElementById('traitorCount');
        const runSimulationBtn = document.getElementById('runSimulation');
        const resetSimulationBtn = document.getElementById('resetSimulation');

        if (generalCountSelect) {
            generalCountSelect.addEventListener('change', () => {
                this.updateTraitorOptions();
                this.updateConditionStatus();
                this.resetSimulation();
            });
        }

        if (traitorCountSelect) {
            traitorCountSelect.addEventListener('change', () => {
                this.updateConditionStatus();
                this.resetSimulation();
            });
        }

        if (runSimulationBtn) {
            runSimulationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Run simulation clicked'); // Debug log
                this.runSimulation();
            });
        }

        if (resetSimulationBtn) {
            resetSimulationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Reset simulation clicked'); // Debug log
                this.resetSimulation();
            });
        }

        this.updateTraitorOptions();
    }

    updateTraitorOptions() {
        const generalCountSelect = document.getElementById('generalCount');
        const traitorSelect = document.getElementById('traitorCount');
        
        if (!generalCountSelect || !traitorSelect) return;
        
        const generalCount = parseInt(generalCountSelect.value);
        const maxTraitors = Math.floor((generalCount - 1) / 3);
        
        traitorSelect.innerHTML = '';
        for (let i = 1; i <= Math.max(1, maxTraitors); i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            traitorSelect.appendChild(option);
        }
    }

    updateConditionStatus() {
        const generalCountSelect = document.getElementById('generalCount');
        const traitorCountSelect = document.getElementById('traitorCount');
        const statusElement = document.getElementById('conditionStatus');
        
        if (!generalCountSelect || !traitorCountSelect || !statusElement) return;
        
        const generalCount = parseInt(generalCountSelect.value);
        const traitorCount = parseInt(traitorCountSelect.value);
        
        const satisfiesCondition = generalCount >= (3 * traitorCount + 1);
        
        if (satisfiesCondition) {
            statusElement.className = 'status-indicator success';
            statusElement.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>3m+1 Condition Satisfied (${generalCount} ≥ ${3 * traitorCount + 1})</span>
            `;
        } else {
            statusElement.className = 'status-indicator error';
            statusElement.innerHTML = `
                <i class="fas fa-exclamation-triangle"></i>
                <span>3m+1 Condition NOT Satisfied (${generalCount} < ${3 * traitorCount + 1})</span>
            `;
        }
    }

    async runSimulation() {
        if (this.simulationRunning) return;
        
        console.log('Starting simulation...'); // Debug log
        this.simulationRunning = true;
        this.showLoadingOverlay(true);
        
        const generalCountSelect = document.getElementById('generalCount');
        const traitorCountSelect = document.getElementById('traitorCount');
        const initialCommandSelect = document.getElementById('initialCommand');
        
        if (!generalCountSelect || !traitorCountSelect || !initialCommandSelect) {
            this.logEntry('Error: Simulation controls not found', 'error');
            this.simulationRunning = false;
            this.showLoadingOverlay(false);
            return;
        }
        
        const generalCount = parseInt(generalCountSelect.value);
        const traitorCount = parseInt(traitorCountSelect.value);
        const initialCommand = initialCommandSelect.value;
        
        try {
            // Initialize generals
            this.initializeGenerals(generalCount, traitorCount);
            
            // Position generals on battlefield
            this.positionGenerals();
            
            // Clear previous logs
            this.clearLogs();
            
            // Run OM algorithm
            await this.runOMAlgorithm(initialCommand, traitorCount);
            
            // Display results
            this.displayResults();
            
            // Update metrics and blockchain
            this.updateMetrics();
            this.addBlockchainTransactions();
            
        } catch (error) {
            console.error('Simulation error:', error);
            this.logEntry('Error running simulation: ' + error.message, 'error');
        } finally {
            this.simulationRunning = false;
            this.showLoadingOverlay(false);
        }
    }

    initializeGenerals(totalCount, traitorCount) {
        this.generals = [];
        
        // Create commander (general 0)
        this.generals.push({
            id: 0,
            isTraitor: false,
            isCommander: true,
            receivedOrders: new Map(),
            finalDecision: null,
            sendOrder: function(order, recipient, level = 0) {
                if (this.isTraitor) {
                    return Math.random() > 0.5 ? 'ATTACK' : 'RETREAT';
                }
                return order;
            },
            receiveOrder: function(order, sender, level = 0) {
                if (!this.receivedOrders.has(level)) {
                    this.receivedOrders.set(level, []);
                }
                this.receivedOrders.get(level).push({ order, sender });
            },
            makeDecision: function() {
                const orders = this.receivedOrders.get(0) || [];
                const attackCount = orders.filter(o => o.order === 'ATTACK').length;
                const retreatCount = orders.filter(o => o.order === 'RETREAT').length;
                this.finalDecision = attackCount > retreatCount ? 'ATTACK' : 'RETREAT';
                return this.finalDecision;
            }
        });
        
        // Create lieutenants
        for (let i = 1; i < totalCount; i++) {
            this.generals.push({
                id: i,
                isTraitor: false,
                isCommander: false,
                receivedOrders: new Map(),
                finalDecision: null,
                sendOrder: function(order, recipient, level = 0) {
                    if (this.isTraitor) {
                        return Math.random() > 0.5 ? 'ATTACK' : 'RETREAT';
                    }
                    return order;
                },
                receiveOrder: function(order, sender, level = 0) {
                    if (!this.receivedOrders.has(level)) {
                        this.receivedOrders.set(level, []);
                    }
                    this.receivedOrders.get(level).push({ order, sender });
                },
                makeDecision: function() {
                    const orders = this.receivedOrders.get(0) || [];
                    const attackCount = orders.filter(o => o.order === 'ATTACK').length;
                    const retreatCount = orders.filter(o => o.order === 'RETREAT').length;
                    this.finalDecision = attackCount > retreatCount ? 'ATTACK' : 'RETREAT';
                    return this.finalDecision;
                }
            });
        }
        
        // Randomly assign traitors (excluding commander for simplicity)
        const lieutenants = this.generals.slice(1);
        for (let i = 0; i < traitorCount; i++) {
            if (lieutenants.length > 0) {
                const randomIndex = Math.floor(Math.random() * lieutenants.length);
                lieutenants[randomIndex].isTraitor = true;
                lieutenants.splice(randomIndex, 1);
            }
        }
    }

    positionGenerals() {
        const container = document.getElementById('generalsContainer');
        if (!container) return;
        
        container.innerHTML = '';
        
        // Set container dimensions
        const battlefield = document.querySelector('.battlefield');
        if (battlefield) {
            const rect = battlefield.getBoundingClientRect();
            const centerX = Math.max(300, rect.width / 2);
            const centerY = Math.max(200, rect.height / 2);
            const radius = Math.min(centerX, centerY) * 0.6;
            
            this.generals.forEach((general, index) => {
                const angle = (index * 2 * Math.PI) / this.generals.length;
                const x = centerX + radius * Math.cos(angle) - 25;
                const y = centerY + radius * Math.sin(angle) - 25;
                
                const generalElement = document.createElement('div');
                generalElement.className = `battlefield-general ${general.isTraitor ? 'traitor' : 'loyal'} ${general.isCommander ? 'commander' : ''}`;
                generalElement.style.left = `${Math.max(0, x)}px`;
                generalElement.style.top = `${Math.max(0, y)}px`;
                generalElement.setAttribute('data-id', general.id);
                
                generalElement.innerHTML = `
                    <div class="general-icon">
                        <i class="fas ${general.isCommander ? 'fa-crown' : (general.isTraitor ? 'fa-user-ninja' : 'fa-user-shield')}"></i>
                    </div>
                    <div class="general-label">
                        ${general.isCommander ? 'Commander' : `G${general.id}`}
                        ${general.isTraitor ? ' (T)' : ''}
                    </div>
                `;
                
                container.appendChild(generalElement);
            });
        }
    }

    async runOMAlgorithm(initialCommand, m) {
        this.logEntry(`Starting OM(${m}) Algorithm with initial command: ${initialCommand}`, 'step');
        
        const commander = this.generals[0];
        const lieutenants = this.generals.slice(1);
        
        this.logEntry('Commander sending orders to all lieutenants', 'step');
        
        // Commander sends order to each lieutenant
        for (const lieutenant of lieutenants) {
            const order = commander.sendOrder(initialCommand, lieutenant);
            lieutenant.receiveOrder(order, commander, 0);
            
            await this.animateMessage(commander.id, lieutenant.id, order);
            this.logEntry(`Commander → G${lieutenant.id}: ${order}`, 'message');
            await this.delay(500);
        }
        
        // Each lieutenant makes decision
        for (const lieutenant of lieutenants) {
            const decision = lieutenant.makeDecision();
            this.logEntry(`G${lieutenant.id} decides: ${decision}`, 'decision');
        }
    }

    async animateMessage(fromId, toId, message) {
        const fromElement = document.querySelector(`[data-id="${fromId}"]`);
        const toElement = document.querySelector(`[data-id="${toId}"]`);
        const container = document.getElementById('messagesContainer');
        
        if (!fromElement || !toElement || !container) return;
        
        const arrow = document.createElement('div');
        arrow.className = 'message-arrow';
        arrow.style.cssText = `
            position: absolute;
            height: 2px;
            background: var(--color-primary);
            left: 50px;
            top: 50px;
            width: 100px;
            opacity: 1;
        `;
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.textContent = message;
        messageText.style.cssText = `
            position: absolute;
            top: -20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--color-primary);
            color: var(--color-btn-primary-text);
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 12px;
            white-space: nowrap;
        `;
        arrow.appendChild(messageText);
        
        container.appendChild(arrow);
        
        // Remove after animation
        setTimeout(() => {
            if (container.contains(arrow)) {
                container.removeChild(arrow);
            }
        }, 2000);
    }

    displayResults() {
        const loyalGenerals = this.generals.filter(g => !g.isTraitor);
        const decisions = loyalGenerals.map(g => g.finalDecision);
        const uniqueDecisions = [...new Set(decisions)];
        
        const consensusReached = uniqueDecisions.length === 1;
        const finalDecision = consensusReached ? uniqueDecisions[0] : 'NO CONSENSUS';
        
        const resultsContent = document.getElementById('resultsContent');
        if (resultsContent) {
            resultsContent.innerHTML = `
                <div class="result-summary">
                    <div class="result-stat">
                        <span class="result-stat-value">${consensusReached ? '✓' : '✗'}</span>
                        <span class="result-stat-label">Consensus Reached</span>
                    </div>
                    <div class="result-stat">
                        <span class="result-stat-value">${finalDecision}</span>
                        <span class="result-stat-label">Final Decision</span>
                    </div>
                    <div class="result-stat">
                        <span class="result-stat-value">${loyalGenerals.length}</span>
                        <span class="result-stat-label">Loyal Generals</span>
                    </div>
                    <div class="result-stat">
                        <span class="result-stat-value">${this.generals.filter(g => g.isTraitor).length}</span>
                        <span class="result-stat-label">Traitors</span>
                    </div>
                </div>
                <h4>Individual General Decisions:</h4>
                <div class="general-decisions">
                    ${loyalGenerals.map(g => 
                        `<p><strong>G${g.id} ${g.isCommander ? '(Commander)' : ''}:</strong> ${g.finalDecision}</p>`
                    ).join('')}
                </div>
            `;
        }
    }

    // Examples
    setupExamples() {
        const exampleCards = document.querySelectorAll('.example-card');
        
        exampleCards.forEach(card => {
            const button = card.querySelector('button');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const exampleId = card.getAttribute('data-example');
                    console.log('Example clicked:', exampleId); // Debug log
                    this.loadExample(exampleId);
                });
            }
        });
    }

    loadExample(exampleId) {
        const examples = {
            '4generals_1traitor_condition1': { generals: 4, traitors: 1, command: 'ATTACK' },
            '4generals_1traitor_condition2': { generals: 4, traitors: 1, command: 'RETREAT' },
            '3generals_1traitor': { generals: 3, traitors: 1, command: 'ATTACK' }
        };
        
        const example = examples[exampleId];
        if (example) {
            const generalCountSelect = document.getElementById('generalCount');
            const traitorCountSelect = document.getElementById('traitorCount');
            const initialCommandSelect = document.getElementById('initialCommand');
            
            if (generalCountSelect) generalCountSelect.value = example.generals;
            if (traitorCountSelect) traitorCountSelect.value = example.traitors;
            if (initialCommandSelect) initialCommandSelect.value = example.command;
            
            this.updateTraitorOptions();
            this.updateConditionStatus();
            this.showSection('simulation');
            this.resetSimulation();
        }
    }

    // Blockchain Simulation
    setupBlockchain() {
        const connectWalletBtn = document.getElementById('connectWallet');
        if (connectWalletBtn) {
            connectWalletBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Connect wallet clicked'); // Debug log
                this.connectWallet();
            });
        }
    }

    connectWallet() {
        if (!this.walletConnected) {
            console.log('Connecting wallet...'); // Debug log
            setTimeout(() => {
                this.walletConnected = true;
                const walletStatus = document.getElementById('walletStatus');
                if (walletStatus) {
                    walletStatus.innerHTML = `
                        <div class="wallet-connected">
                            <i class="fas fa-check-circle"></i>
                            <span>Wallet Connected: 0x742d...3f91</span>
                            <button id="disconnectWallet" class="btn btn--outline btn--sm">
                                <i class="fas fa-unlink"></i>
                                Disconnect
                            </button>
                        </div>
                    `;
                    
                    const disconnectBtn = document.getElementById('disconnectWallet');
                    if (disconnectBtn) {
                        disconnectBtn.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            this.disconnectWallet();
                        });
                    }
                }
            }, 1000);
        }
    }

    disconnectWallet() {
        this.walletConnected = false;
        const walletStatus = document.getElementById('walletStatus');
        if (walletStatus) {
            walletStatus.innerHTML = `
                <button id="connectWallet" class="btn btn--primary">
                    <i class="fas fa-link"></i>
                    Connect Wallet
                </button>
            `;
            
            const connectBtn = document.getElementById('connectWallet');
            if (connectBtn) {
                connectBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.connectWallet();
                });
            }
        }
    }

    addBlockchainTransactions() {
        const transactionLog = document.getElementById('transactionLog');
        if (!transactionLog) return;
        
        // Simulate blockchain transactions
        const transactions = [
            {
                hash: '0x' + Math.random().toString(16).substr(2, 16),
                type: 'CONSENSUS_INIT',
                details: `Initialized consensus with ${this.generals.length} generals`
            },
            {
                hash: '0x' + Math.random().toString(16).substr(2, 16),
                type: 'MESSAGE_BATCH',
                details: `Recorded inter-general messages`
            },
            {
                hash: '0x' + Math.random().toString(16).substr(2, 16),
                type: 'CONSENSUS_RESULT',
                details: `Final consensus: ${this.getFinalConsensus()}`
            }
        ];
        
        // Clear previous if first simulation
        if (this.consensusMetrics.totalSimulations === 1) {
            transactionLog.innerHTML = '';
        }
        
        transactions.forEach((tx, index) => {
            setTimeout(() => {
                const txElement = document.createElement('div');
                txElement.className = 'transaction-item';
                txElement.innerHTML = `
                    <div class="transaction-hash">${tx.hash}</div>
                    <div class="transaction-details">
                        <span>${tx.type}</span>
                        <span>${new Date().toLocaleTimeString()}</span>
                    </div>
                    <div class="transaction-description">${tx.details}</div>
                `;
                transactionLog.appendChild(txElement);
                transactionLog.scrollTop = transactionLog.scrollHeight;
            }, index * 500);
        });
    }

    getFinalConsensus() {
        const loyalGenerals = this.generals.filter(g => !g.isTraitor);
        const decisions = loyalGenerals.map(g => g.finalDecision);
        const uniqueDecisions = [...new Set(decisions)];
        return uniqueDecisions.length === 1 ? uniqueDecisions[0] : 'NO CONSENSUS';
    }

    updateMetrics() {
        this.consensusMetrics.totalSimulations++;
        
        const consensusReached = this.getFinalConsensus() !== 'NO CONSENSUS';
        if (consensusReached) {
            this.consensusMetrics.successfulConsensus++;
        }
        
        const successRate = Math.round(
            (this.consensusMetrics.successfulConsensus / this.consensusMetrics.totalSimulations) * 100
        );
        
        const metricsContainer = document.getElementById('consensusMetrics');
        if (metricsContainer) {
            metricsContainer.innerHTML = `
                <div class="metric">
                    <span class="metric-value">${this.consensusMetrics.totalSimulations}</span>
                    <span class="metric-label">Total Simulations</span>
                </div>
                <div class="metric">
                    <span class="metric-value">${successRate}%</span>
                    <span class="metric-label">Success Rate</span>
                </div>
                <div class="metric">
                    <span class="metric-value">4</span>
                    <span class="metric-label">Avg Messages</span>
                </div>
            `;
        }
    }

    // Utility Functions
    resetSimulation() {
        this.generals = [];
        this.messages = [];
        this.currentStep = 0;
        
        const generalsContainer = document.getElementById('generalsContainer');
        const messagesContainer = document.getElementById('messagesContainer');
        
        if (generalsContainer) generalsContainer.innerHTML = '';
        if (messagesContainer) messagesContainer.innerHTML = '';
        
        this.clearLogs();
        
        const resultsContent = document.getElementById('resultsContent');
        if (resultsContent) {
            resultsContent.innerHTML = '<p>Run a simulation to see results...</p>';
        }
    }

    clearLogs() {
        const logContainer = document.getElementById('algorithmLog');
        if (logContainer) {
            logContainer.innerHTML = '';
        }
    }

    logEntry(message, type = 'info') {
        const logContainer = document.getElementById('algorithmLog');
        if (logContainer) {
            const entry = document.createElement('div');
            entry.className = `log-entry ${type}`;
            entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
            logContainer.appendChild(entry);
            logContainer.scrollTop = logContainer.scrollHeight;
        }
    }

    showLoadingOverlay(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            if (show) {
                overlay.classList.remove('hidden');
                overlay.style.display = 'flex';
            } else {
                overlay.classList.add('hidden');
                overlay.style.display = 'none';
            }
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...'); // Debug log
    new ByzantineGeneralsApp();
});

// Prevent default behavior on all clicks to avoid blue circles
document.addEventListener('click', (e) => {
    // Only prevent default for buttons and links, not all elements
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
        // Let the app handle the click
    }
});

// Enhanced error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});