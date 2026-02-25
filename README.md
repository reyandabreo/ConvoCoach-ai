# 🎙️ ConvoCoach AI

**ConvoCoach AI** is an advanced real-time conversation practice platform powered by Google Gemini AI. Enhance your communication skills through interactive voice conversations with AI-powered coaching, real-time feedback, and detailed performance analytics.

![ConvoCoach AI](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

### 🎤 Real-Time Voice Conversations
- **Natural Voice Interaction**: Speak naturally with Leo, your AI conversation coach
- **Live Audio Visualization**: Stunning circular frequency spectrum visualizer with 64-bar audio analysis
- **Multilingual Support**: Automatic transcription in multiple languages (English, Hindi, and more)
- **WebSocket Streaming**: Low-latency real-time audio processing with Google Gemini Live API

### 📊 Performance Analytics
- **Live Metrics Dashboard**: 
  - Speaking pace (Words Per Minute)
  - Filler word detection and counting
  - Real-time volume monitoring
- **Session Reports**: Comprehensive post-conversation analysis including:
  - Clarity & Delivery score
  - Grammar & Fluency assessment
  - Conversational Skills evaluation
  - Detailed feedback and improvement suggestions

### 🎯 Practice Scenarios
Choose from multiple conversation scenarios:
- **Job Interviews**: Practice answering common interview questions
- **Small Talk**: Improve casual conversation skills
- **Public Speaking**: Enhance presentation abilities
- **Debates**: Sharpen argumentative skills
- **Free Chat**: Open-ended conversation practice

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful translucent interfaces with backdrop blur effects
- **Smooth Animations**: Powered by Framer Motion for fluid transitions
- **Dark Theme**: Eye-friendly dark mode with purple/indigo accents
- **Responsive Layout**: Optimized for various screen sizes
- **Message Timestamps**: Clear conversation history with time tracking

---

## 🛠️ Technologies

- **Frontend Framework**: React 19.2.0 with TypeScript 5.8.2
- **Build Tool**: Vite 6.2.0 for lightning-fast development
- **Animation**: Framer Motion for smooth, performant animations
- **Styling**: Tailwind CSS (CDN) for utility-first styling
- **AI Engine**: Google Gemini 2.5 Flash (gemini-2.5-flash-native-audio-preview-09-2025)
- **Audio Processing**: Web Audio API with AudioContext and AnalyserNode
- **Real-time Communication**: WebSocket-based streaming for live transcription

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **Google Gemini API Key** ([Get one here](https://aistudio.google.com/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ConvoCoach-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env.local` file in the root directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173`
   - Allow microphone access when prompted

---

## 📁 Project Structure

```
ConvoCoach-ai/
├── components/          # React components
│   ├── ConversationOrb.tsx       # Audio visualizer with frequency spectrum
│   ├── ConversationModeSelector.tsx  # Scenario selection interface
│   ├── RealtimeDashboard.tsx     # Live metrics display
│   ├── SessionReport.tsx         # Post-session analytics
│   ├── LandingPage.tsx           # Home page
│   ├── Navbar.tsx                # Navigation bar
│   └── InfoPages.tsx             # Static pages (About, Pricing, etc.)
├── hooks/
│   └── useConvoCoach.ts          # Main conversation logic hook
├── services/
│   └── geminiService.ts          # Gemini API integration
├── utils/
│   ├── audioUtils.ts             # Audio processing utilities
│   └── navigation.ts             # Navigation helpers
├── App.tsx                       # Main app component
├── types.ts                      # TypeScript type definitions
├── index.tsx                     # App entry point
└── vite.config.ts               # Vite configuration
```

---

## 🎮 Usage

### Starting a Conversation

1. **Launch the App**: Open the application and click "Get Started"
2. **Select a Scenario**: Choose from Job Interview, Small Talk, Public Speaking, etc.
3. **Start Speaking**: Allow microphone access and begin your conversation
4. **View Live Metrics**: Monitor your pace, filler words, and volume in real-time
5. **End Session**: Click "End & Get Report" to finish and view detailed analytics

### Understanding Your Report

After each session, you'll receive:
- **Clarity & Delivery Score**: How clearly you communicate
- **Pace Analysis**: Speaking speed with recommendations
- **Filler Word Count**: Track "um", "uh", "like", etc.
- **Grammar Assessment**: Language quality evaluation
- **Conversational Skills**: Engagement and flow rating
- **Overall Feedback**: Personalized improvement suggestions

---

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

### Key Configuration Files

- **vite.config.ts**: Vite build configuration
- **tsconfig.json**: TypeScript compiler options
- **.env.local**: Environment variables (not committed)

---

## 🎨 Design Philosophy

ConvoCoach AI follows modern design principles:
- **Minimalist Interface**: Focus on the conversation, not the UI
- **Glassmorphism**: Translucent elements with backdrop blur
- **Dark Mode First**: Reduces eye strain during extended practice
- **Accessibility**: High contrast ratios and clear typography
- **Smooth Animations**: Non-intrusive, purposeful motion

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **Google Gemini AI**: For the powerful multimodal AI capabilities
- **Framer Motion**: For beautiful animation primitives
- **Tailwind CSS**: For rapid UI development
- **React Community**: For excellent tooling and ecosystem

---

## 📧 Contact

For questions, feedback, or support:
- Open an issue on GitHub
- Visit our website (coming soon)

---

<div align="center">
  <p>Built with ❤️ using React, TypeScript, and Google Gemini AI</p>
  <p>© 2026 ConvoCoach AI. All rights reserved.</p>
</div>
