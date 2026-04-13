# Weather Dashboard

## Project Overview
The Weather Dashboard is a modern, responsive React application built with Vite and Tailwind CSS. It allows users to quickly check the current weather conditions, temperature, humidity, and wind speed for various global locations. The application features a sleek glassmorphism design approach, providing an aesthetically pleasing and user-friendly experience.

## Workflow Diagram

```mermaid
graph TD;
    A[User Selects Location] --> B{Update State}
    B --> C[Render Weather Info]
    C --> D[Display Temperature & Condition]
    C --> E[Display Humidity & Wind Speed]
    D --> F[Glassmorphism UI Updated]
    E --> F
```

## Setup Instructions

1. **Install Dependencies**
   Run the following command to install the required packages:
   ```bash
   npm install
   ```

2. **Start the Development Server**
   To start the Vite server locally, run:
   ```bash
   npm run dev
   ```

3. **Build for Production**
   To create an optimized production build:
   ```bash
   npm run build
   ```
