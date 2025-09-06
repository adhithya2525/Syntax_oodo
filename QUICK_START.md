# EcoFinds - Quick Start Guide

This guide will help you quickly get started with running the EcoFinds frontend project.

## Prerequisites

- Node.js (version 18 or newer)
- npm (comes with Node.js)

## Steps to Run the Project

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ecofinds
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Access the application**

   Open your browser and go to: http://localhost:5173 
   (The exact port may vary if 5173 is already in use)

## Troubleshooting Common Issues

### Issue: "Cannot find module" errors

**Solution**: Run `npm install` again to ensure all dependencies are installed correctly.

### Issue: Tailwind CSS classes not working

**Solution**: 
- Make sure you're using the custom color classes correctly (e.g., `bg-primary-light`, not `bg-primary-light-500`)
- The project uses hyphenated key format (`primary-light`) for custom colors in the Tailwind configuration

### Issue: TypeScript errors

**Solution**: Run `npm run lint` to identify and fix TypeScript issues.

### Issue: Changes not showing up in browser

**Solution**: Try hard refreshing your browser (Ctrl+F5 or Cmd+Shift+R) or restart the development server.

## Building for Production

To create a production build:

```bash
npm run build
```

This will generate optimized files in the `dist` directory that can be deployed to any static web hosting service.
