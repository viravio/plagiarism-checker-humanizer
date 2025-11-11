# 📝 Plagiarism Checker & AI Humanizer

A comprehensive Next.js full-stack application that analyzes text for plagiarism, detects AI-generated content, and humanizes text to make it more natural and conversational.

## ✨ Features

- 🔍 **Plagiarism Detection** - Analyze text for potential plagiarism with detailed risk assessment
- 🤖 **AI Content Detection** - Identify AI-generated content with probability scoring
- ✍️ **Text Humanization** - Transform robotic text into natural, conversational language
- 📊 **Comprehensive Analysis** - Get detailed metrics including:
  - Word count, sentence count, and paragraph analysis
  - Readability level and tone assessment
  - Vocabulary complexity and sentence variety
  - Grammar issues and unique phrases
  - Key topics extraction
  - Strengths and weaknesses identification
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- ⚡ **Real-time Processing** - Fast analysis powered by Claude AI
- 📋 **Copy to Clipboard** - Easy sharing of humanized text

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Provider**: Anthropic Claude API (claude-sonnet-4-20250514)
- **Icons**: Lucide React
- **API Routes**: Next.js API Routes

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/viravio/plagiarism-checker-humanizer.git
   cd plagiarism-checker-humanizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

   You can get your API key from [Anthropic's Console](https://console.anthropic.com/).

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Environment Variables

Create a `.env.local` file with the following variable:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

⚠️ **Important**: Never commit your `.env.local` file to version control. The `.env.example` file is provided as a template.

## 📖 Usage

### Analyzing Content

1. Paste your text into the input field
2. Click **"Analyze Content"**
3. View comprehensive analysis including:
   - Plagiarism risk and score
   - AI detection probability
   - Detailed text metrics
   - Writing quality assessment
   - Recommendations for improvement

### Humanizing Text

1. Paste AI-generated or robotic text into the input field
2. Click **"Humanize Text"**
3. Get natural, conversational version of your text
4. Copy the result with one click

## 🌐 API Endpoints

### POST /api/analyze

Analyzes text for plagiarism and AI-generated content.

**Request Body:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "plagiarismRisk": "low|medium|high",
  "plagiarismScore": 25,
  "plagiarismIndicators": ["indicator1", "indicator2"],
  "aiProbability": "low|medium|high",
  "aiScore": 35,
  "aiIndicators": ["indicator1", "indicator2"],
  "contentType": "human-written|ai-generated|mixed",
  "overallAssessment": "Assessment text...",
  "recommendations": ["rec1", "rec2"],
  "detailedAnalysis": {
    "wordCount": 150,
    "sentenceCount": 8,
    "paragraphCount": 2,
    "avgWordsPerSentence": 18.75,
    "readabilityLevel": "high-school",
    "tone": "formal",
    "writingStyle": "Academic with clear structure...",
    "vocabularyComplexity": "moderate",
    "sentenceVariety": "high",
    "keyTopics": ["topic1", "topic2"],
    "strengths": ["strength1", "strength2"],
    "weaknesses": ["weakness1", "weakness2"],
    "grammarIssues": 1,
    "uniquePhrases": 12,
    "repetitivePatterns": []
  }
}
```

### POST /api/humanize

Rewrites text to sound more natural and human.

**Request Body:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "humanizedText": "Rewritten natural text..."
}
```

## 📁 Project Structure

```
plagiarism-checker-humanizer/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/
│   │   │   │   └── route.ts          # Analysis API endpoint
│   │   │   └── humanize/
│   │   │       └── route.ts          # Humanization API endpoint
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Home page
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── ContentAnalyzer.tsx       # Main container component
│   │   ├── InputSection.tsx          # Text input and action buttons
│   │   ├── AnalysisResults.tsx       # Analysis display component
│   │   └── HumanizedText.tsx         # Humanized text display
│   └── types/
│       └── analysis.ts               # TypeScript interfaces
├── public/                           # Static files
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore rules
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies
└── README.md                         # This file
```

## 🚀 Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add your `ANTHROPIC_API_KEY` environment variable in Vercel project settings
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/viravio/plagiarism-checker-humanizer)

### Environment Variables on Vercel

In your Vercel project settings, add:
- **Name**: `ANTHROPIC_API_KEY`
- **Value**: Your Anthropic API key

## 🔮 Future Enhancements

- [ ] User authentication and history
- [ ] Batch processing for multiple files
- [ ] Export reports as PDF
- [ ] Integration with more AI providers
- [ ] Real-time collaboration features
- [ ] Advanced plagiarism source detection
- [ ] Support for multiple languages
- [ ] API rate limiting and usage tracking
- [ ] Dark mode support
- [ ] Mobile app version

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

If you have any questions or need help, please open an issue on GitHub.

## ⚠️ Disclaimer

This tool is designed to assist with text analysis and improvement. It should not be used as the sole method for detecting plagiarism or AI-generated content in academic or professional settings. Always use multiple verification methods and human judgment.

---

Made with ❤️ using Next.js and Claude AI
