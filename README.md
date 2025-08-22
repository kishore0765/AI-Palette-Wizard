 # 🎨 AI Color Palette Wizard

A simple yet powerful React application that leverages AI to generate beautiful color palettes based on your creative prompts and desired moods.

## ✨ Features

- **AI-Powered Palette Generation:** Describe a theme, brand, or idea (e.g., "ocean sunset", "vintage sci-fi poster") and get a matching color palette.
- **Mood Selection:** Fine-tune the generated colors by selecting a mood like "Calm", "Neon", "Vintage", "Dark", or "Pastel".
- **Customizable Count:** Specify how many colors (from 3 to 7) you want in your palette.
- **Instant Clipboard Copy:** Easily copy any hex color code with a single click.
- **Save Your Favorites:** Store your generated palettes in your browser's local storage to revisit them later.
- **Light & Dark Previews:** See how your palette looks on both light and dark backgrounds instantly.
- **Responsive Design:** Works beautifully on both desktop and mobile devices.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/kishore0765/AI-Palette-Wizard.git
    cd "AI Color Palette"
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project and add your OpenRouter API key. You can get one for free from OpenRouter.ai.

    ```env
    VITE_OPENAI_API_KEY="your_openrouter_api_key_here"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

## 📂 Folder Structure

The main files and folders are structured as follows:

```
.
├── public/              # Static assets that are not processed by Vite
├── src/
│   ├── components/      # Reusable React components
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles (including Tailwind directives)
│   └── main.jsx         # Application entry point
├── .env                 # Environment variables (API keys)
├── index.html           # Main HTML file for Vite to inject the app
├── package.json         # Project dependencies and scripts
├── postcss.config.js    # PostCSS configuration (for Tailwind)
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite build and development configuration
```

## 🛠️ Built With

- React - A JavaScript library for building user interfaces.
- Vite - Next Generation Frontend Tooling.
- Tailwind CSS - A utility-first CSS framework.
- OpenRouter AI - for the AI-powered color generation.
- Axios - for making API requests.

## 🏁 Conclusion

This project demonstrates the power of integrating modern AI APIs into a front-end application to create dynamic, user-driven content. It's a great starting point for anyone looking to explore AI-powered creative tools.
