# CTV Advertising Interactive Presentation

A real-time web application for interactive CTV (Connected TV) advertising education, designed to foster a collaborative and psychologically safe learning environment.

## 🎯 Overview

This application serves as an interactive presentation platform with two synchronized interfaces:
- **Presenter View**: Display screen for the audience, shared via video call
- **Audience Controller**: Mobile-first interface for anonymous participant interaction

## 🚀 Technology Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for responsive, mobile-first design
- **Vite** for fast development and optimized builds
- **React Router** for client-side navigation
- **Lucide React** for consistent iconography

### Backend
- **Node.js** with Express for the server
- **Socket.IO** for real-time communication
- **CORS** enabled for cross-origin requests
- **UUID** for unique session management

### Real-time Features
- WebSocket connections for instant synchronization
- Live polling with immediate results
- Anonymous participation tracking
- Session state management

## 📋 Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:shucho28/ads.git
   cd ads
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

## 🏃‍♂️ Running Locally

### Development Mode
```bash
npm run dev
```
This runs both the server (port 3001) and client (port 5173) concurrently.

### Production Mode
```bash
npm run build
npm start
```

## 🌐 Usage

1. **Start the application** using `npm run dev`
2. **Open your browser** and navigate to `http://localhost:5173`
3. **Choose your role:**
   - **Presenter**: Click "Presenter View" to control the session
   - **Audience**: Click "Audience View" to participate on mobile

### Presenter Instructions
1. Share your screen showing the presenter view
2. Use the control buttons to advance through phases
3. Start polls during Phase 2 interactions
4. Monitor participant count and poll responses in real-time

### Audience Instructions
1. Join from your mobile device
2. Tap ❓ icons next to terms for instant definitions
3. Participate in anonymous polls when prompted
4. All interactions are private and low-stakes

## 📚 Session Structure

### Phase 1: The Evolution (5 minutes)
- YouTube video integration about digital advertising history
- No audience interaction required

### Phase 2: Core Mechanics (38-40 minutes)
Interactive content covering:
- **2.1** Consent Management (CMP)
- **2.2** Supply-Side Platform (SSP) & Ad Exchange
- **2.3** Demand-Side Platform (DSP)
- **2.4** Real-Time Bidding (RTB) & Transaction Types
- **2.5** Ad Delivery (SSAI vs CSAI)
- **2.6** Fill Rate Metrics
- **2.7** Third-Party Verification
- **2.8** Regional Challenges

### Phase 3: Wrap-up (2-3 minutes)
- Complete journey overview
- Open floor for questions

## 🎨 Features

### Psychological Safety
- **Anonymous participation** - no personal identification
- **Low-stakes interactions** - presented as estimations/opinions
- **Mobile-first design** - comfortable, familiar interface
- **On-demand definitions** - tap ❓ for instant explanations

### Real-time Interactivity
- **Live polling** with instant results visualization
- **Synchronized content** across all devices
- **Participant tracking** without personal data
- **Session state persistence** across disconnections

### Educational Design
- **Progressive disclosure** of complex concepts
- **Industry analogies** for difficult terms
- **Visual flowchart** showing the complete ad journey
- **Regional customization** for diverse team challenges

## 🔧 Development

### Project Structure
```
ads/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom hooks
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   └── vite.config.ts
├── server/                 # Node.js backend
│   └── index.js           # Express + Socket.IO server
├── package.json           # Root package configuration
└── README.md
```

### Available Scripts
- `npm run dev` - Run development servers
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run server:dev` - Run server only
- `npm run client:dev` - Run client only

## 🚀 Deployment

### Heroku Deployment
1. Create a Heroku app
2. Set the start script: `npm start`
3. Deploy from Git or GitHub integration

### Environment Variables
- `PORT` - Server port (defaults to 3001)
- `NODE_ENV` - Set to "production" for production builds

### Build Process
```bash
npm run build
```
This creates a `client/dist` folder that the Express server serves in production.

## 🤝 Contributing

This application is designed for educational use in corporate training environments. Contributions should maintain the focus on psychological safety and learning effectiveness.

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Support

For technical issues or feature requests, please contact the development team or create an issue in the repository.

---

**Built for CTV advertising education with ❤️ and focus on psychological safety**