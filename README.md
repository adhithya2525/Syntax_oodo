# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

# EcoFinds - Sustainable Marketplace Frontend

A modern, aesthetic frontend for a sustainable second-hand marketplace platform built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Modern UI with eco-friendly color scheme
- Animated components using Framer Motion
- Responsive design for all screen sizes
- Product browsing and detailed product views
- Shopping cart functionality
- User authentication
- Animations and transitions between views

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible UI components
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd ecofinds
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to http://localhost:5173 (or the URL shown in your terminal)

## Project Structure

```
ecofinds/
├── public/            # Static assets
├── src/
│   ├── components/    # UI components
│   │   ├── features/  # Feature components
│   │   ├── layout/    # Layout components
│   │   └── ui/        # Reusable UI components
│   ├── hooks/         # Custom React hooks
│   ├── types/         # TypeScript type definitions
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Main App component
│   └── index.css      # Global styles
├── index.html         # HTML entry point
├── tailwind.config.js # Tailwind CSS configuration
├── postcss.config.js  # PostCSS configuration
├── vite.config.ts     # Vite configuration
└── tsconfig.json      # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## Design System

The project uses a custom eco-friendly color palette:

- **Primary Light**: Sage Green (#87A96B)
- **Primary Dark**: Forest Green (#2D5016)
- **Secondary Light**: Warm Beige (#F5F1EB)
- **Secondary Dark**: Cream (#FEFCF8)
- **Accent**: Sunset Orange (#E07A5F)
- **Neutral Dark**: Charcoal (#36454F)
- **Neutral Light**: Soft Gray (#9CA3AF)

Custom components like buttons, cards, and form elements use these colors consistently throughout the application.

## Troubleshooting

### Common Issues

1. **Tailwind CSS classes not working**
   - Make sure the `tailwind.config.js` file is correctly configured
   - Check that the custom colors are defined with the correct format (use hyphenated keys like 'primary-light' rather than nested objects)
   - Ensure the content paths in tailwind.config.js include all your template files

2. **Build errors related to TypeScript**
   - Run `npm run lint` to identify and fix TypeScript issues
   - Check that your component props match their interfaces

3. **Missing dependencies**
   - If you encounter errors about missing packages, run `npm install` again

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add some amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
