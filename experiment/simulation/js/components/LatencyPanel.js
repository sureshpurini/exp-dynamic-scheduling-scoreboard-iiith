// js/components/LatencyPanel.js

class LatencyPanel {
    constructor(containerId, scoreboard) {
        this.container = document.getElementById(containerId);
        this.scoreboard = scoreboard;
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.container.innerHTML = `
            <h2 class="card-title">Execution Latencies</h2>
            <div class="card-body">
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4" id="latency-inputs">
                    ${Object.entries(DEFAULT_EXECUTION_CYCLES).map(([type, cycles]) => `
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">${type}</label>
                            <input type="number" min="1" value="${this.scoreboard.executionCycles[type]}" data-type="${type}" class="latency-input w-full p-2 border rounded" />
                        </div>
                    `).join('')}
                </div>
                <div class="mt-4 flex justify-between">
                    <div id="latency-error" class="text-red-500"></div>
                    <button id="reset-latencies" class="btn btn-secondary">Reset to Defaults</button>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Handle input changes
        this.container.addEventListener('input', (e) => {
            if (e.target.classList.contains('latency-input')) {
                const type = e.target.dataset.type;
                const value = parseInt(e.target.value, 10);
                if (!Number.isInteger(value) || value <= 0) {
                    e.target.value = this.scoreboard.executionCycles[type];
                    document.getElementById('latency-error').textContent = 'Please enter a positive integer.';
                    return;
                }
                document.getElementById('latency-error').textContent = '';
                try {
                    this.scoreboard.setExecutionCycle(type, value);
                } catch (err) {
                    e.target.value = this.scoreboard.executionCycles[type];
                    document.getElementById('latency-error').textContent = err.message;
                }
            }
        });

        // Handle reset to defaults
        this.container.addEventListener('click', (e) => {
            if (e.target.id === 'reset-latencies') {
                Object.entries(DEFAULT_EXECUTION_CYCLES).forEach(([type, cycles]) => {
                    this.scoreboard.setExecutionCycle(type, cycles);
                });
                this.render();
            }
        });
    }
}
