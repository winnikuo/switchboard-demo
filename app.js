// App State Management
class SwitchboardApp {
    constructor() {
        this.currentScreen = 'login-screen';
        this.currentWorkOrder = null;
        this.inspectionData = {};
        this.currentStep = 0;
        this.inspectionSteps = [
            {
                id: 'visual-inspection',
                title: 'Visual & Connection Check',
                description: 'Perform visual inspection of switchboard components and connections',
                fields: [
                    { name: 'panel_condition', label: 'Overall Panel Condition', type: 'select', options: ['Good', 'Fair', 'Poor'], required: true },
                    { name: 'connection_status', label: 'Connection Status', type: 'select', options: ['Secure', 'Minor Issues', 'Major Issues'], required: true },
                    { name: 'visual_notes', label: 'Visual Inspection Notes', type: 'textarea', required: false }
                ]
            },
            {
                id: 'thermal-imaging',
                title: 'Thermographic Imaging',
                description: 'Capture thermal images of all critical components',
                fields: [
                    { name: 'thermal_images', label: 'Thermal Images', type: 'camera', required: true },
                    { name: 'max_temperature', label: 'Maximum Temperature (°C)', type: 'number', required: true },
                    { name: 'thermal_notes', label: 'Thermal Imaging Notes', type: 'textarea', required: false }
                ]
            },
            {
                id: 'basic-measurements',
                title: 'Basic Electrical Check',
                description: 'Record basic voltage measurement and system status',
                fields: [
                    { name: 'primary_voltage', label: 'Primary Voltage Reading (V)', type: 'number', required: true },
                    { name: 'system_status', label: 'System Status', type: 'select', options: ['Normal', 'Minor Deviation', 'Requires Attention'], required: true },
                    { name: 'measurement_notes', label: 'Measurement Notes', type: 'textarea', required: false }
                ]
            }
        ];
        this.capturedImages = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.showScreen('login-screen');
    }

    bindEvents() {
        // Login form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Work order actions
        document.querySelectorAll('.start-inspection, .continue-inspection').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const workOrderId = e.target.closest('.work-order-card').dataset.orderId;
                this.startWorkOrder(workOrderId);
            });
        });

        // Navigation
        document.getElementById('back-to-dashboard').addEventListener('click', () => {
            this.showScreen('dashboard-screen');
        });

        document.getElementById('open-maps-btn').addEventListener('click', () => {
            this.openGoogleMaps();
        });

        document.getElementById('arrived-btn').addEventListener('click', () => {
            this.showScreen('work-order-screen');
        });

        document.getElementById('begin-inspection').addEventListener('click', () => {
            this.showScreen('safety-screen');
        });

        // Safety form
        document.getElementById('safety-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSafetyChecklist();
        });

        // Inspection navigation
        document.getElementById('next-step').addEventListener('click', () => {
            this.nextInspectionStep();
        });

        document.getElementById('skip-step').addEventListener('click', () => {
            this.showSkipModal();
        });

        // Skip modal
        document.getElementById('cancel-skip').addEventListener('click', () => {
            this.hideSkipModal();
        });

        document.getElementById('confirm-skip').addEventListener('click', () => {
            this.confirmSkipStep();
        });

        document.getElementById('modal-close-btn').addEventListener('click', () => {
            this.hideSkipModal();
        });

        // Close modal when clicking backdrop
        document.getElementById('skip-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('skip-modal')) {
                this.hideSkipModal();
            }
        });

        // Camera controls
        document.getElementById('capture-btn').addEventListener('click', () => {
            this.captureImage();
        });

        document.getElementById('upload-btn').addEventListener('click', () => {
            this.triggerImageUpload();
        });

        document.getElementById('image-upload').addEventListener('change', (e) => {
            this.handleImageUpload(e);
        });

        document.getElementById('switch-camera').addEventListener('click', () => {
            this.switchCamera();
        });

        document.getElementById('continue-inspection').addEventListener('click', () => {
            this.continueFromCamera();
        });

        // Results actions
        document.getElementById('generate-report').addEventListener('click', () => {
            this.generateReport();
        });

        document.getElementById('submit-results').addEventListener('click', () => {
            this.submitResults();
        });

        // Back buttons
        document.querySelectorAll('.btn-back').forEach(btn => {
            btn.addEventListener('click', () => {
                this.goBack();
            });
        });
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active', 'prev');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }

    handleLogin() {
        const technicianId = document.getElementById('technician-id').value;
        const password = document.getElementById('password').value;

        // Simple validation for demo
        if (technicianId && password) {
            document.getElementById('user-name').textContent = technicianId;
            this.showScreen('dashboard-screen');
        } else {
            alert('Please enter valid credentials');
        }
    }

    handleLogout() {
        this.currentWorkOrder = null;
        this.inspectionData = {};
        this.currentStep = 0;
        this.capturedImages = [];
        document.getElementById('login-form').reset();
        this.showScreen('login-screen');
    }

    startWorkOrder(workOrderId) {
        this.currentWorkOrder = workOrderId;
        document.getElementById('work-order-title').textContent = workOrderId;
        
        // Update navigation screen with work order specific data
        this.updateNavigationScreen(workOrderId);
        
        // Show navigation screen first
        this.showScreen('navigation-screen');
    }

    updateNavigationScreen(workOrderId) {
        // Update site information based on work order
        const siteData = this.getWorkOrderSiteData(workOrderId);
        
        document.getElementById('site-address').textContent = siteData.siteName;
        document.getElementById('full-address').textContent = siteData.fullAddress;
    }

    getWorkOrderSiteData(workOrderId) {
        // Mock data for different work orders
        const siteData = {
            'WO-2024-001': {
                siteName: 'Seattle Data Center - Building A',
                fullAddress: '1234 Data Center Way, Seattle, WA 98101',
                coordinates: '47.6062° N, 122.3321° W'
            },
            'WO-2024-002': {
                siteName: 'Portland Data Center - Building B',
                fullAddress: '5678 Tech Blvd, Portland, OR 97201',
                coordinates: '45.5152° N, 122.6784° W'
            }
        };
        
        return siteData[workOrderId] || siteData['WO-2024-001'];
    }

    openGoogleMaps() {
        const address = document.getElementById('full-address').textContent;
        const encodedAddress = encodeURIComponent(address);
        const mapsUrl = `https://maps.google.com/?q=${encodedAddress}`;
        
        // Open Google Maps in a new tab/window
        window.open(mapsUrl, '_blank');
    }

    handleSafetyChecklist() {
        // Check if all required checkboxes are checked
        const requiredCheckboxes = [
            'ppe-check',
            'equipment-check',
            'area-check'
        ];
        
        const allChecked = requiredCheckboxes.every(id => {
            const checkbox = document.getElementById(id);
            return checkbox && checkbox.checked;
        });
        
        if (allChecked) {
            this.inspectionData.safetyCompleted = true;
            this.currentStep = 0;
            this.showInspectionStep();
        } else {
            alert('Please complete all safety checklist items before proceeding.');
        }
    }

    showInspectionStep() {
        this.showScreen('inspection-screen');
        const step = this.inspectionSteps[this.currentStep];
        const stepContainer = document.getElementById('current-step');
        
        stepContainer.innerHTML = `
            <h3>${step.title}</h3>
            <p class="mb-3">${step.description}</p>
            <form id="step-form">
                ${step.fields.map(field => this.renderField(field)).join('')}
            </form>
        `;

        // Update progress
        const progress = ((this.currentStep + 1) / this.inspectionSteps.length) * 100;
        document.getElementById('inspection-progress').style.width = `${progress}%`;

        // Handle camera step
        if (step.id === 'thermal-imaging') {
            this.initCamera();
        }

        // Bind step form
        document.getElementById('step-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveStepData();
        });
    }

    renderField(field) {
        switch (field.type) {
            case 'select':
                return `
                    <div class="form-group">
                        <label for="${field.name}">${field.label}</label>
                        <select id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>
                            <option value="">Select...</option>
                            ${field.options.map(option => `<option value="${option}">${option}</option>`).join('')}
                        </select>
                    </div>
                `;
            case 'number':
                return `
                    <div class="form-group">
                        <label for="${field.name}">${field.label}</label>
                        <input type="number" id="${field.name}" name="${field.name}" 
                               ${field.step ? `step="${field.step}"` : ''}
                               ${field.min ? `min="${field.min}"` : ''}
                               ${field.max ? `max="${field.max}"` : ''}
                               ${field.required ? 'required' : ''}>
                    </div>
                `;
            case 'textarea':
                return `
                    <div class="form-group">
                        <label for="${field.name}">${field.label}</label>
                        <textarea id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}></textarea>
                    </div>
                `;
            case 'camera':
                return `
                    <div class="form-group">
                        <label>${field.label}</label>
                        <button type="button" class="btn-primary" onclick="app.showCamera()">Open Camera</button>
                        <div id="captured-preview" class="mt-2"></div>
                    </div>
                `;
            default:
                return `
                    <div class="form-group">
                        <label for="${field.name}">${field.label}</label>
                        <input type="text" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>
                    </div>
                `;
        }
    }

    saveStepData() {
        const form = document.getElementById('step-form');
        const formData = new FormData(form);
        const stepData = {};
        
        for (let [key, value] of formData.entries()) {
            stepData[key] = value;
        }

        // Add captured images for thermal step
        if (this.inspectionSteps[this.currentStep].id === 'thermal-imaging') {
            stepData.thermal_images = this.capturedImages;
        }

        this.inspectionData[this.inspectionSteps[this.currentStep].id] = stepData;
        this.nextInspectionStep();
    }

    nextInspectionStep() {
        if (this.currentStep < this.inspectionSteps.length - 1) {
            this.currentStep++;
            this.showInspectionStep();
        } else {
            this.showResults();
        }
    }

    showSkipModal() {
        document.getElementById('skip-modal').classList.add('active');
    }

    hideSkipModal() {
        document.getElementById('skip-modal').classList.remove('active');
        document.getElementById('skip-reason').value = '';
        document.getElementById('skip-notes').value = '';
    }

    confirmSkipStep() {
        const reason = document.getElementById('skip-reason').value;
        const notes = document.getElementById('skip-notes').value;

        if (reason) {
            this.inspectionData[this.inspectionSteps[this.currentStep].id] = {
                skipped: true,
                skipReason: reason,
                skipNotes: notes
            };
            this.hideSkipModal();
            this.nextInspectionStep();
        } else {
            alert('Please select a reason for skipping this step.');
        }
    }

    showCamera() {
        this.showScreen('camera-screen');
        this.initCamera();
    }

    async initCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' } 
            });
            const video = document.getElementById('camera-feed');
            video.srcObject = stream;
            this.currentStream = stream;
        } catch (error) {
            console.error('Camera access denied:', error);
            alert('Camera access is required for thermal imaging. Please enable camera permissions.');
        }
    }

    captureImage() {
        const video = document.getElementById('camera-feed');
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0);

        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        this.capturedImages.push({
            data: imageData,
            timestamp: new Date().toISOString(),
            temperature: this.simulateTemperatureReading()
        });

        this.updateCapturedImagesDisplay();
    }

    simulateTemperatureReading() {
        // Simulate thermal camera temperature reading
        return {
            max: (Math.random() * 50 + 20).toFixed(1),
            min: (Math.random() * 30 + 15).toFixed(1),
            avg: (Math.random() * 40 + 18).toFixed(1)
        };
    }

    updateCapturedImagesDisplay() {
        const gallery = document.getElementById('captured-images');
        gallery.innerHTML = this.capturedImages.map((img, index) => `
            <div class="captured-image">
                <button class="delete-image" onclick="app.deleteImage(${index})" title="Delete image">×</button>
                <img src="${img.data}" alt="Thermal Image ${index + 1}">
                <div class="image-info">
                    <small>Max: ${img.temperature.max}°C</small>
                </div>
            </div>
        `).join('');

        // Update progress counter
        this.updateCaptureProgress();

        // Update preview in inspection step
        const preview = document.getElementById('captured-preview');
        if (preview) {
            preview.innerHTML = `<p>${this.capturedImages.length} image(s) captured</p>`;
        }

        // Enable/disable continue button
        this.updateContinueButton();
    }

    updateCaptureProgress() {
        const progressElement = document.getElementById('capture-count');
        if (progressElement) {
            const count = this.capturedImages.length;
            const minRequired = 2;
            progressElement.textContent = `${count} of ${minRequired}+ images captured`;
            
            if (count >= minRequired) {
                progressElement.style.color = '#28a745';
                progressElement.style.fontWeight = '600';
            } else {
                progressElement.style.color = '#1565c0';
                progressElement.style.fontWeight = '500';
            }
        }
    }

    updateContinueButton() {
        const continueBtn = document.getElementById('continue-inspection');
        if (continueBtn) {
            const hasMinImages = this.capturedImages.length >= 2;
            continueBtn.disabled = !hasMinImages;
            
            if (hasMinImages) {
                continueBtn.textContent = '✅ Continue to Next Step';
                continueBtn.classList.remove('btn-secondary');
                continueBtn.classList.add('btn-success');
            } else {
                continueBtn.textContent = `📸 Capture ${2 - this.capturedImages.length} more image(s)`;
                continueBtn.classList.remove('btn-success');
                continueBtn.classList.add('btn-secondary');
            }
        }
    }

    deleteImage(index) {
        if (confirm('Are you sure you want to delete this image?')) {
            this.capturedImages.splice(index, 1);
            this.updateCapturedImagesDisplay();
        }
    }

    continueFromCamera() {
        if (this.capturedImages.length < 2) {
            alert('Please capture at least 2 thermal images before continuing.');
            return;
        }

        // Stop camera stream
        if (this.currentStream) {
            this.currentStream.getTracks().forEach(track => track.stop());
            this.currentStream = null;
        }

        // Save thermal imaging data and continue to next step
        const thermalData = {
            thermal_images: this.capturedImages,
            max_temperature: Math.max(...this.capturedImages.map(img => parseFloat(img.temperature.max))).toString(),
            thermal_notes: ''
        };

        this.inspectionData['thermal-imaging'] = thermalData;
        this.nextInspectionStep();
    }

    triggerImageUpload() {
        document.getElementById('image-upload').click();
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file.');
            return;
        }

        // Validate file size (limit to 10MB)
        if (file.size > 10 * 1024 * 1024) {
            alert('Image file is too large. Please select an image smaller than 10MB.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const imageData = e.target.result;
            
            // Add uploaded image to captured images array
            this.capturedImages.push({
                data: imageData,
                timestamp: new Date().toISOString(),
                temperature: this.simulateTemperatureReading(),
                source: 'upload',
                filename: file.name
            });

            this.updateCapturedImagesDisplay();
            
            // Clear the file input for future uploads
            event.target.value = '';
            
            // Show success feedback
            this.showUploadSuccess();
        };

        reader.onerror = () => {
            alert('Error reading the image file. Please try again.');
        };

        reader.readAsDataURL(file);
    }

    showUploadSuccess() {
        // Create temporary success message
        const successMsg = document.createElement('div');
        successMsg.textContent = 'Image uploaded successfully!';
        successMsg.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #28a745;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            z-index: 1001;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(successMsg);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            if (successMsg.parentNode) {
                successMsg.parentNode.removeChild(successMsg);
            }
        }, 3000);
    }

    switchCamera() {
        // Implementation for switching between front/back camera
        if (this.currentStream) {
            this.currentStream.getTracks().forEach(track => track.stop());
        }
        this.initCamera();
    }

    goBack() {
        switch (this.currentScreen) {
            case 'work-order-screen':
                this.showScreen('dashboard-screen');
                break;
            case 'safety-screen':
                this.showScreen('work-order-screen');
                break;
            case 'inspection-screen':
                if (this.currentStep > 0) {
                    this.currentStep--;
                    this.showInspectionStep();
                } else {
                    this.showScreen('safety-screen');
                }
                break;
            case 'camera-screen':
                if (this.currentStream) {
                    this.currentStream.getTracks().forEach(track => track.stop());
                }
                this.showScreen('inspection-screen');
                break;
            case 'results-screen':
                this.showScreen('inspection-screen');
                break;
            default:
                this.showScreen('dashboard-screen');
        }
    }

    showResults() {
        this.showScreen('results-screen');
        this.analyzeResults();
    }

    analyzeResults() {
        const resultsContainer = document.getElementById('results-data');
        const recommendationsContainer = document.getElementById('ai-recommendations');

        // Generate results summary
        let resultsHTML = '<div class="results-grid">';
        
        Object.keys(this.inspectionData).forEach(stepId => {
            const stepData = this.inspectionData[stepId];
            const step = this.inspectionSteps.find(s => s.id === stepId);
            
            if (step && !stepData.skipped) {
                resultsHTML += `
                    <div class="result-section">
                        <h4>${step.title}</h4>
                        ${Object.keys(stepData).map(key => {
                            if (key !== 'thermal_images') {
                                return `<p><strong>${key.replace(/_/g, ' ').toUpperCase()}:</strong> ${stepData[key]}</p>`;
                            }
                            return '';
                        }).join('')}
                    </div>
                `;
            }
        });
        
        resultsHTML += '</div>';
        resultsContainer.innerHTML = resultsHTML;

        // Generate AI recommendations
        const recommendations = this.generateRecommendations();
        recommendationsContainer.innerHTML = recommendations;
    }

    generateRecommendations() {
        const recommendations = [];
        
        // Analyze basic electrical measurements
        const measurementData = this.inspectionData['basic-measurements'];
        if (measurementData && !measurementData.skipped) {
            const voltage = parseFloat(measurementData.primary_voltage);
            const systemStatus = measurementData.system_status;
            
            // Check voltage range (assuming 480V nominal)
            if (voltage < 460 || voltage > 500) {
                recommendations.push({
                    type: 'warning',
                    title: 'Voltage Out of Range',
                    description: `Primary voltage reading of ${voltage}V is outside normal operating range (460-500V).`,
                    action: 'Investigate voltage regulation and load conditions'
                });
            }
            
            // Check system status
            if (systemStatus === 'Requires Attention') {
                recommendations.push({
                    type: 'warning',
                    title: 'System Attention Required',
                    description: 'System status indicates attention is required based on electrical measurements.',
                    action: 'Schedule detailed electrical inspection within 7 days'
                });
            } else if (systemStatus === 'Minor Deviation') {
                recommendations.push({
                    type: 'info',
                    title: 'Minor System Deviation',
                    description: 'System shows minor deviations from normal parameters.',
                    action: 'Monitor closely during next inspection cycle'
                });
            }
        }

        // Analyze thermal data
        if (this.capturedImages.length > 0) {
            const maxTemp = Math.max(...this.capturedImages.map(img => parseFloat(img.temperature.max)));
            
            if (maxTemp > 75) {
                recommendations.push({
                    type: 'critical',
                    title: 'Excessive Temperature Detected',
                    description: `Maximum temperature of ${maxTemp}°C indicates potential overheating. Immediate attention required.`,
                    action: 'Schedule immediate maintenance and load reduction'
                });
            } else if (maxTemp > 60) {
                recommendations.push({
                    type: 'warning',
                    title: 'Elevated Temperature',
                    description: `Temperature of ${maxTemp}°C is above normal operating range. Monitor closely.`,
                    action: 'Increase inspection frequency to monthly'
                });
            } else {
                recommendations.push({
                    type: 'success',
                    title: 'Normal Operating Temperature',
                    description: `All temperatures within acceptable range. Equipment operating normally.`,
                    action: 'Continue standard maintenance schedule'
                });
            }
        }

        // Analyze visual inspection
        const visualData = this.inspectionData['visual-inspection'];
        if (visualData && !visualData.skipped) {
            if (visualData.panel_condition === 'Poor') {
                recommendations.push({
                    type: 'warning',
                    title: 'Poor Panel Condition',
                    description: 'Panel condition assessment indicates deterioration requiring attention.',
                    action: 'Schedule maintenance to address panel condition issues'
                });
            } else if (visualData.panel_condition === 'Fair') {
                recommendations.push({
                    type: 'info',
                    title: 'Panel Condition Monitoring',
                    description: 'Panel condition is fair - monitor for further deterioration.',
                    action: 'Increase visual inspection frequency'
                });
            }
            
            if (visualData.connection_status === 'Major Issues') {
                recommendations.push({
                    type: 'critical',
                    title: 'Major Connection Issues',
                    description: 'Major connection issues identified that require immediate attention.',
                    action: 'Schedule immediate electrical maintenance'
                });
            } else if (visualData.connection_status === 'Minor Issues') {
                recommendations.push({
                    type: 'warning',
                    title: 'Minor Connection Issues',
                    description: 'Minor connection issues detected during visual inspection.',
                    action: 'Address connection issues during next maintenance window'
                });
            }
        }

        // Default recommendation if no issues
        if (recommendations.length === 0) {
            recommendations.push({
                type: 'success',
                title: 'Equipment in Good Condition',
                description: 'All inspection parameters within acceptable limits.',
                action: 'Continue standard maintenance schedule'
            });
        }

        return recommendations.map(rec => `
            <div class="recommendation ${rec.type}">
                <h4>${rec.title}</h4>
                <p>${rec.description}</p>
                <div class="action">
                    <strong>Recommended Action:</strong> ${rec.action}
                </div>
            </div>
        `).join('');
    }

    generateReport() {
        const reportData = {
            workOrder: this.currentWorkOrder,
            technician: document.getElementById('user-name').textContent,
            timestamp: new Date().toISOString(),
            inspectionData: this.inspectionData,
            images: this.capturedImages,
            recommendations: this.generateRecommendations()
        };

        // Simulate report generation
        const reportBlob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(reportBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `inspection-report-${this.currentWorkOrder}-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        alert('Inspection report generated and downloaded successfully!');
    }

    submitResults() {
        // Simulate submission to Amazon systems
        const submissionData = {
            workOrderId: this.currentWorkOrder,
            status: 'completed',
            completedBy: document.getElementById('user-name').textContent,
            completedAt: new Date().toISOString(),
            inspectionData: this.inspectionData,
            imageCount: this.capturedImages.length
        };

        // Show loading state
        const submitBtn = document.getElementById('submit-results');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            alert('Work order submitted successfully! Results have been uploaded to ACME Asset Management system.');
            
            // Reset app state
            this.currentWorkOrder = null;
            this.inspectionData = {};
            this.currentStep = 0;
            this.capturedImages = [];
            
            // Return to dashboard
            this.showScreen('dashboard-screen');
            
            // Update work order status in UI
            const workOrderCard = document.querySelector(`[data-order-id="${this.currentWorkOrder}"]`);
            if (workOrderCard) {
                const status = workOrderCard.querySelector('.status');
                status.textContent = 'Completed';
                status.className = 'status completed';
            }
            
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SwitchboardApp();
    
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    }
    
    // Request notification permission
    if ('Notification' in window && navigator.serviceWorker) {
        Notification.requestPermission().then((permission) => {
            console.log('Notification permission:', permission);
        });
    }
});

// Global functions for inline event handlers
function goBack() {
    if (window.app) {
        window.app.goBack();
    }
}

// Offline data storage utilities
class OfflineStorage {
    static async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('SwitchboardInspector', 1);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Create object stores
                if (!db.objectStoreNames.contains('offlineData')) {
                    const store = db.createObjectStore('offlineData', { keyPath: 'id', autoIncrement: true });
                    store.createIndex('timestamp', 'timestamp', { unique: false });
                    store.createIndex('workOrderId', 'workOrderId', { unique: false });
                }
                
                if (!db.objectStoreNames.contains('inspectionImages')) {
                    const imageStore = db.createObjectStore('inspectionImages', { keyPath: 'id', autoIncrement: true });
                    imageStore.createIndex('inspectionId', 'inspectionId', { unique: false });
                }
            };
        });
    }
    
    static async saveOfflineData(data) {
        const db = await this.init();
        const transaction = db.transaction(['offlineData'], 'readwrite');
        const store = transaction.objectStore('offlineData');
        
        const offlineData = {
            ...data,
            timestamp: Date.now(),
            synced: false
        };
        
        return new Promise((resolve, reject) => {
            const request = store.add(offlineData);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
    
    static async getOfflineData() {
        const db = await this.init();
        const transaction = db.transaction(['offlineData'], 'readonly');
        const store = transaction.objectStore('offlineData');
        
        return new Promise((resolve, reject) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

// Initialize offline storage
OfflineStorage.init().catch(console.error);
