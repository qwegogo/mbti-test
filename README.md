# MBTI Personality Test 🧠

A modern, multilingual MBTI personality test application built with Vue 3 and TailwindCSS.

## Features

- 🧠 **60 Questions** - Comprehensive MBTI assessment
- 🌍 **4 Languages** - English, 简体中文, 繁體中文, 日本語
- 🌓 **Theme Support** - Light, Dark, and Auto modes
- 📱 **Responsive Design** - Mobile-first approach
- 🔗 **Shareable Results** - URL-based sharing without backend
- 🔒 **Privacy First** - No data stored on server, runs entirely in browser
- 🚀 **SEO Optimized** - Static content for better search engine visibility

## Tech Stack

- **Frontend**: Vue 3 + Vite
- **Styling**: TailwindCSS v3
- **Internationalization**: vue-i18n
- **Routing**: Vue Router

## 16 Personality Types

| Analysts | Diplomats | Sentinels | Explorers |
|----------|-----------|-----------|-----------|
| INTJ - Architect | INFJ - Advocate | ISTJ - Logistician | ISTP - Virtuoso |
| INTP - Logician | INFP - Mediator | ISFJ - Defender | ISFP - Adventurer |
| ENTJ - Commander | ENFJ - Protagonist | ESTJ - Executive | ESTP - Entrepreneur |
| ENTP - Debater | ENFP - Campaigner | ESFJ - Consul | ESFP - Entertainer |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/qwegogo/mbti-test.git

# Navigate to project directory
cd mbti-test

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
mbti-test/
├── public/             # Static assets
├── src/
│   ├── assets/         # CSS and other assets
│   ├── components/     # Vue components
│   ├── composables/    # Vue composables
│   ├── data/           # JSON data (questions, types)
│   ├── i18n/           # Internationalization files
│   ├── router/         # Vue Router configuration
│   ├── utils/          # Utility functions
│   └── views/          # Vue views
├── index.html          # Entry HTML with SEO content
├── package.json
└── vite.config.js
```

## Features in Detail

### URL-Based Result Sharing

Results are encoded in the URL, allowing users to share their personality type without any backend storage:

```
https://mbti.kd05.com/result?r=INTJ-30-70-25-75-80-20-65-35
```

The URL format: `{TYPE}-{E}-{I}-{S}-{N}-{T}-{F}-{J}-{P}`

### Internationalization

The app supports four languages out of the box:
- **English** (en)
- **简体中文** (zh-CN)
- **繁體中文** (zh-TW)
- **日本語** (ja)

### Theme System

Three theme options:
- **Light** - Light color scheme
- **Dark** - Dark color scheme
- **Auto** - Follows system preference

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Author

Developed by [kd05.com](https://kd05.com)

---

If you found this project helpful, please consider giving it a ⭐!
