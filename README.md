# Anusha K — Student Portfolio

A professional single-page portfolio website built with React and Vite. It showcases education, skills, projects, and contact details in a clean, responsive layout with smooth navigation.

## Live Preview

Run the development server locally:

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- **Single-page application** with smooth scroll navigation
- **Sticky navbar** with active section highlighting
- **Responsive design** for desktop, tablet, and mobile
- **Sections:** Home, About, Education, Skills, Projects, Contact
- **Profile image** with professional hero layout
- **Easy to update** — all content lives in one data file

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI components |
| Vite 8 | Build tool & dev server |
| CSS3 | Styling (custom, no framework) |
| Google Fonts | Inter & Playfair Display |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

```bash
# Clone or navigate to the project folder
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Portfolio/
├── public/
│   └── profile.png          # Profile photo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Hero.jsx         # Landing section
│   │   ├── About.jsx        # About & interests
│   │   ├── Education.jsx    # Academic timeline
│   │   ├── Skills.jsx       # Technical skills
│   │   ├── Projects.jsx     # Project cards
│   │   ├── Contact.jsx      # Contact & social links
│   │   └── Footer.jsx       # Footer
│   ├── data/
│   │   └── portfolioData.js # All portfolio content
│   ├── App.jsx              # Main app layout
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
└── README.md
```

## Customization

To update portfolio content, edit `src/data/portfolioData.js`:

- Personal info (name, email, phone, social links)
- About summary
- Education history
- Skills and languages
- Projects
- Interests

To change the profile photo, replace `public/profile.png` with your image (keep the same filename, or update the path in `portfolioData.js`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |

## Author

**Anusha K**

- Email: ani482046@gmail.com
- LinkedIn: [anusha-k-88416324a](https://linkedin.com/in/anusha-k-88416324a)
- GitHub: [Anusha-k-ani](https://github.com/Anusha-k-ani)
- LeetCode: [Anushani](https://leetcode.com/u/Anushani)

## License

This project is for personal and academic use.
