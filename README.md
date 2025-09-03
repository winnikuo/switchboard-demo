# Switchboard Inspector - ACME Asset Management

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PWA](https://img.shields.io/badge/PWA-enabled-blue.svg)](https://web.dev/progressive-web-apps/)
[![Mobile Friendly](https://img.shields.io/badge/Mobile-Friendly-green.svg)](https://search.google.com/test/mobile-friendly)

A Progressive Web App (PWA) designed for vendor technicians to perform thermographic inspections of switchboards and electrical equipment. This mobile-friendly application integrates with ACME's Asset Management and Work Order systems to provide a guided workflow for data capture, intelligent analysis, and closed-loop work order management.

## 🚀 Live Demo

**[Try the Live Demo](https://YOUR_USERNAME.github.io/switchboard-demo/)**

> **Note**: Camera access requires HTTPS. The GitHub Pages demo includes full PWA functionality.

## Features

### 🔧 Core Functionality
- **Guided Workflow Experience**: Step-by-step inspection process with validation
- **Thermographic Imaging**: Camera integration for thermal image capture with simulated temperature readings
- **Intelligent Analysis**: AI-powered recommendations based on inspection data
- **Flexible Workflow**: Skip steps with reason tracking for non-standard sites
- **Closed-Loop Management**: Complete work order lifecycle from assignment to completion

### 📱 Mobile-First Design
- **Progressive Web App**: Installable on mobile devices
- **Responsive Design**: Optimized for tablets and smartphones
- **Offline Capability**: Continue inspections without internet connection
- **Touch-Friendly Interface**: Large buttons and intuitive navigation

### 🔒 Safety & Compliance
- **Safety Checklist**: Streamlined safety verification before inspections
- **PPE Verification**: Personal Protective Equipment compliance checks
- **Single-Person Operation**: Optimized for individual technician workflow
- **Emergency Contacts**: Quick access to emergency information

### 📊 Data Management
- **Real-time Validation**: Immediate feedback on measurement inputs
- **Image Capture**: High-quality thermal imaging with metadata
- **Report Generation**: Automated inspection reports
- **ACME Integration**: Mock integration with Asset Management systems

## Inspection Workflow

### 1. Login & Authentication
- Technician ID and password verification
- Role-based access control

### 2. Work Order Management
- View assigned work orders
- Access site and equipment information
- Track inspection progress

### 3. Safety Checklist
- PPE verification (safety glasses, insulated gloves)
- Thermal camera calibration verification
- Work area security confirmation

### 4. Streamlined Inspection Steps

#### Visual & Connection Check
- Overall panel condition assessment
- Connection status verification
- Visual documentation notes

#### Thermographic Imaging
- Thermal image capture with camera integration
- Maximum temperature recording
- Hot spot identification and documentation

#### Basic Electrical Check
- Primary voltage measurement
- System status assessment
- Basic electrical condition verification

### 5. Intelligent Analysis
- **Automated Recommendations**: AI-powered analysis of inspection data
- **Risk Assessment**: Critical, warning, and normal condition identification
- **Action Items**: Specific maintenance recommendations
- **Compliance Verification**: Regulatory requirement validation

### 6. Results & Reporting
- Comprehensive inspection summary
- Visual data presentation
- Downloadable reports (JSON format)
- ACME system integration

## Technical Architecture

### Frontend Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript ES6+**: Modular architecture with classes
- **PWA Features**: Service Worker, Web App Manifest

### Key Components
- **SwitchboardApp Class**: Main application controller
- **Screen Management**: Single-page application with screen transitions
- **Camera Integration**: WebRTC for thermal imaging simulation
- **Offline Storage**: IndexedDB for local data persistence
- **Service Worker**: Caching and background sync

### Mobile Optimization
- **Responsive Breakpoints**: 768px and 480px
- **Touch Targets**: Minimum 48px for accessibility
- **Performance**: Optimized images and lazy loading
- **Battery Efficiency**: Minimal background processing

## Installation & Setup

### Prerequisites
- Modern web browser with PWA support
- HTTPS server (required for camera access and service worker)
- Mobile device or desktop with camera access

### Quick Start
1. Clone or download the project files
2. Serve files from an HTTPS server
3. Open `index.html` in a web browser
4. Install as PWA when prompted

### Local Development
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

### HTTPS Setup (Required for PWA features)
```bash
# Using mkcert for local HTTPS
mkcert -install
mkcert localhost 127.0.0.1 ::1
```

## Usage Guide

### Demo Credentials
- **Technician ID**: Any text (e.g., "TECH001")
- **Password**: Any text (e.g., "password")

### Sample Workflow
1. **Login** with demo credentials
2. **Select Work Order** from dashboard (choose "Preventive Maintenance Inspection" or "Routine Thermal Survey")
3. **Review** site information and safety requirements
4. **Complete Safety Checklist** (3 simple checks)
5. **Perform Inspection Steps**:
   - Visual & connection check (2 required fields)
   - Thermal imaging (camera access required)
   - Basic electrical measurements (voltage reading + system status)
6. **Review Results** and AI recommendations
7. **Generate Report** and submit to system

### Testing Scenarios

#### Normal Operation
- Primary voltage: 460-500V (480V nominal)
- Temperature readings: 20-60°C
- Panel condition: Good, Connections: Secure
- System status: Normal
- Expected: Success recommendations

#### Warning Conditions
- Voltage outside range: <460V or >500V
- Elevated temperature: 60-75°C
- Panel condition: Fair, Connections: Minor Issues
- System status: Minor Deviation
- Expected: Warning recommendations with actions

#### Critical Conditions
- Excessive temperature: >75°C
- Panel condition: Poor, Connections: Major Issues
- System status: Requires Attention
- Expected: Critical recommendations requiring immediate action

## File Structure

```
switchboard-demo/
├── index.html          # Main application HTML
├── styles.css          # Application styling
├── app.js             # Main application logic
├── manifest.json      # PWA manifest
├── sw.js             # Service worker
└── README.md         # This documentation
```

## Browser Compatibility

### Supported Browsers
- **Chrome/Edge**: Full PWA support
- **Firefox**: Core functionality (limited PWA features)
- **Safari**: iOS 11.3+ for PWA support
- **Mobile Browsers**: Optimized for mobile Chrome/Safari

### Required Features
- ES6+ JavaScript support
- CSS Grid and Flexbox
- WebRTC (for camera access)
- Service Worker API
- IndexedDB
- Web App Manifest

## Security Considerations

### Data Protection
- Local data storage only (no external transmission)
- Secure camera access permissions
- No sensitive data persistence

### Privacy
- Camera access only during thermal imaging
- No location tracking
- No personal data collection beyond technician ID

## Future Enhancements

### Planned Features
- **Real ACME Integration**: Actual API connections
- **Advanced Analytics**: Machine learning for predictive maintenance
- **Multi-language Support**: Internationalization
- **Barcode Scanning**: Equipment identification
- **Voice Commands**: Hands-free operation
- **Augmented Reality**: Overlay guidance for inspections

### Technical Improvements
- **Real-time Sync**: Live data synchronization
- **Enhanced Offline**: Full offline capability
- **Performance**: Further optimization for low-end devices
- **Accessibility**: WCAG 2.1 AA compliance

## 🤝 Contributing

We welcome contributions! This project is perfect for:
- Learning PWA development
- Practicing mobile-first design
- Exploring thermal imaging simulation
- Understanding enterprise app workflows

### Quick Start for Contributors
1. Fork the repository
2. Clone your fork locally
3. Make your changes
4. Test thoroughly
5. Submit a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

### Areas We'd Love Help With
- 📱 Mobile UX improvements
- ♿ Accessibility enhancements
- 🚀 Performance optimizations
- 🧪 Test coverage
- 📚 Documentation improvements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### What This Means
- ✅ Use for personal or commercial projects
- ✅ Modify and distribute freely
- ✅ Private use allowed
- ❗ Include original license and copyright notice
- ❗ No warranty provided

## Support

For questions or issues with this demonstration:
1. Check browser console for error messages
2. Verify HTTPS setup for PWA features
3. Ensure camera permissions are granted
4. Test on supported browsers

---

**Note**: This is a demonstration application with simulated data and mock integrations. For production deployment, implement proper security, authentication, and API integrations according to ACME's requirements and industry standards.
