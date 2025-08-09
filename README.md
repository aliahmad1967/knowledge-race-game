# السباق المعرفي (Knowledge Race Game)

An interactive Arabic knowledge race game built with React, TypeScript, and Vite. Players compete against an AI bot by answering questions across multiple knowledge categories, with a special IQ test challenge at the end.

## 🎮 Features

- **Multiple Knowledge Categories**: Science, History, Sports, Arts, Puzzles, Geography, Religion, Arabic Language, Technology
- **IQ Test Challenge**: Complete all zones to unlock a special 5-question IQ test with timer
- **Real-time Competition**: Race against an AI bot with dynamic scoring
- **Progressive Unlocking**: Answer 3 questions correctly to unlock new zones
- **Beautiful UI**: Modern, responsive design with Arabic RTL support
- **Google Sheets Integration**: Questions fetched from Google Sheets database
- **Social Sharing**: Share your IQ test results on WhatsApp and Twitter

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd knowledge-race-game

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🧠 IQ Test Feature

After completing all knowledge zones, players unlock a special IQ test with:

- **5 Challenging Questions**: Mathematical patterns, logical reasoning, problem-solving
- **30-Second Timer**: Each question has a time limit for added challenge
- **IQ Level Assessment**:
  - 90%+ = عبقري (Genius) 🧠
  - 80%+ = متفوق (Excellent) ⭐
  - 70%+ = جيد جداً (Very Good) 🎯
  - 60%+ = جيد (Good) 👍
  - 50%+ = متوسط (Average) 🤔
  - Below 50% = يحتاج تحسين (Needs Improvement) 💪

## 🗄️ Google Sheets Integration

This application uses Google Sheets as a database for questions. See [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md) for detailed setup instructions.

### Quick Setup

1. **Enable Google Sheets API** in your Google Cloud Project
2. **Create an API Key** with Google Sheets access
3. **Configure your sheets** with the correct structure
4. **Set the API key** in `wrangler.jsonc`
5. **Deploy** to Cloudflare Workers

### Test the Integration

```bash
# Set your API key
export GOOGLE_SHEETS_API_KEY="your_api_key_here"

# Test the connection
node test-google-sheets.js
```

## 🏗️ Project Structure

```
knowledge-race-game/
├── src/
│   ├── react-app/          # React frontend
│   │   ├── components/     # UI components
│   │   │   ├── GameMap.tsx
│   │   │   ├── QuestionModal.tsx
│   │   │   ├── IQTestModal.tsx        # New IQ test component
│   │   │   └── IQTestResultModal.tsx  # New results component
│   │   ├── pages/         # Page components
│   │   └── hooks/         # Custom React hooks
│   ├── shared/            # Shared types and utilities
│   └── worker/            # Cloudflare Workers backend
├── migrations/            # Database migrations
└── scripts/              # Utility scripts
```

## 🎯 Game Mechanics

### Zone Progression
1. **Start**: Begin with the Sports zone unlocked
2. **Answer Questions**: Get 100 points per correct answer
3. **Unlock Zones**: Answer 3 questions correctly to unlock a new zone
4. **Complete All Zones**: Unlock the special IQ test
5. **IQ Challenge**: Take the 5-question IQ test with timer

### Scoring System
- **Regular Questions**: 100 points each
- **Zone Completion**: Unlock new zones every 3 correct answers
- **IQ Test**: Percentage-based scoring with level assessment
- **Bot Competition**: AI bot progresses automatically for competition

## 🛠️ Development

### Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Cloudflare Workers + Hono
- **Database**: Google Sheets + D1 (for usage tracking)
- **Deployment**: Cloudflare Pages

### Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build

# Type checking
npm run type-check       # Run TypeScript compiler

# Deployment
npm run deploy           # Deploy to Cloudflare
```

### API Endpoints

- `POST /api/questions/generate` - Generate questions from Google Sheets
- `POST /api/questions/get` - Get a random question for a specific zone
- `POST /api/questions/answer` - Answer a question
- `GET /api/questions/count` - Get question statistics
- `GET /api/categories` - Get categories from Google Sheets
- `GET /api/metadata` - Get metadata from Google Sheets

## 🎨 Customization

### Adding New Zones
1. Add zone type to `ZoneType` enum in `src/shared/types.ts`
2. Add zone configuration in `src/react-app/components/GameMap.tsx`
3. Add zone name mapping in `src/react-app/pages/Game.tsx`
4. Add questions for the new zone

### Modifying IQ Test
- Edit questions in `src/react-app/components/IQTestModal.tsx`
- Adjust timer duration (currently 30 seconds)
- Modify IQ level thresholds in `IQTestResultModal.tsx`

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Mocha](https://getmocha.com)
- Icons from [Lucide React](https://lucide.dev)
- Styling with [Tailwind CSS](https://tailwindcss.com)

---

**Need help or want to join the community?** Join our [Discord](https://discord.gg/shDEGBSe2d).
"# knowledge-race-game" 
