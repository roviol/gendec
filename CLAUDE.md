# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Fracción Generatriz** (Generating Fraction) is a mobile application built with **Ionic 7** and **Angular 17** that converts decimal numbers to their fractional representations. The app allows users to input decimal numbers with repeating periods and calculates the corresponding generating fraction.

- **Package ID**: com.racoya.generatriz
- **Framework**: Ionic 7.8.6 with Angular 17.3
- **Build System**: Angular CLI + Capacitor 6
- **Target Platforms**: Android (primary), iOS (future)

## Development Commands

### Installing Dependencies
```bash
npm install          # Install all dependencies
```

### Development Server
```bash
npm start            # Start development server (ng serve)
ionic serve          # Start Ionic development server with live reload
```

### Building
```bash
npm run build        # Build for production (outputs to www/)
ng build             # Angular build command
ionic build          # Ionic wrapper for ng build
```

### Testing
```bash
npm test             # Run unit tests with Karma
ng test              # Angular test command
```

### Linting
```bash
npm run lint         # Run ESLint on TypeScript files
ng lint              # Angular lint command
```

### Capacitor Commands
```bash
# Sync web assets to native platforms
npx cap sync

# Open native IDE
npx cap open android
npx cap open ios

# Run on device/emulator
ionic cap run android
ionic cap run ios

# Build native app
ionic cap build android
ionic cap build ios
```

## Architecture

### Modern Angular Application Structure

```
src/
├── app/
│   ├── home/                      # Home page (lazy-loaded module)
│   │   ├── home.page.ts          # Calculator component logic
│   │   ├── home.page.html        # Calculator UI template
│   │   ├── home.page.scss        # Calculator styles
│   │   ├── home.module.ts        # Home page module
│   │   └── home-routing.module.ts
│   ├── services/
│   │   └── calculator.service.ts # Calculation logic (replaces old controller)
│   ├── app.component.ts          # Root component
│   ├── app.module.ts             # Main app module
│   └── app-routing.module.ts     # App routing configuration
├── theme/
│   └── variables.scss            # Ionic theme variables
├── global.scss                   # Global styles
├── index.html                    # App entry point
├── main.ts                       # Angular bootstrap
└── polyfills.ts                  # Browser polyfills

android/                          # Capacitor Android project
capacitor.config.ts              # Capacitor configuration
angular.json                     # Angular CLI configuration
tsconfig.json                    # TypeScript configuration
```

### Service-Based Architecture

The application now follows Angular best practices with a **service-based architecture**:

**CalculatorService** (`src/app/services/calculator.service.ts`):
- Extracted from the old AngularJS controller
- Contains the core calculation algorithm
- Provides `calcula(decimal, periodo)` method that returns a `CalculationResult` object
- **Security improvement**: Replaced unsafe `eval()` with a safe arithmetic parser (`safeEval()`)

**HomePage Component** (`src/app/home/home.page.ts`):
- Manages UI state and user interactions
- Uses Angular's reactive data binding with `[(ngModel)]`
- Delegates calculation logic to `CalculatorService`
- TypeScript-based with proper type safety

### Core Algorithm

The mathematical algorithm remains the same but is now implemented in TypeScript:

1. **User inputs**:
   - Decimal number (e.g., 0.345)
   - Period length (0-6 digits that repeat, controlled by slider)

2. **Processing** (`CalculatorService.calcula`):
   - Extracts integer part using `substring(0, indexOf("."))`
   - Extracts repeating period from last N digits
   - Calculates ante-period (non-repeating decimal part)
   - Computes fraction using formulas:
     - For non-repeating: `numerator / 10^n`
     - For repeating: `(full - ante) / (999...000...)`

3. **Display**:
   - Shows formatted number with visual highlighting
   - Toggle-based "Análisis" section for detailed breakdown
   - Toggle-based "Resultado" section for fraction display

### Modern UI Components

The UI has been updated to use Ionic 7 components:
- `<ion-input>` for decimal number input (replaces plain input)
- `<ion-range>` for period selection (replaces old range input)
- `<ion-toggle>` for showing/hiding sections (replaces checkboxes)
- `<ion-grid>`, `<ion-row>`, `<ion-col>` for responsive layout
- Automatic dark mode support through Ionic's theming system

## Key Files

### capacitor.config.ts
Capacitor configuration replacing the old `config.xml`:
- App ID and name
- Web directory (`www/`)
- Splash screen configuration
- Platform-specific settings

### angular.json
Angular CLI build configuration:
- Build output directory: `www/`
- Asset copying configuration
- Production optimization settings
- Testing setup

### src/app/services/calculator.service.ts
Core business logic:
- `calcula(decimal: number, periodo: number): CalculationResult` - Main calculation method
- `safeEval(expression: string): number` - Safe arithmetic evaluation (replaces eval())
- `padRight(str: string, length: number, char: string)` - String padding utility

### src/app/home/home.page.ts
Main UI controller:
- Reactive properties: `decimal`, `periodo`, `result`, `operdisp`, `resultdisp`
- Methods: `calculate()`, `onDecimalChange()`, `onPeriodChange()`
- Uses dependency injection to access `CalculatorService`

## Important Notes

### Migration Improvements

1. **Security**: The unsafe `eval()` call has been replaced with a safe arithmetic parser that only handles simple addition and subtraction operations.

2. **Type Safety**: Full TypeScript implementation with interfaces and type checking:
   ```typescript
   export interface CalculationResult {
     decimalmostrar: string;
     entero: string;
     // ... other typed properties
   }
   ```

3. **Modern Framework**:
   - Angular 17 with standalone components support
   - Ionic 7 with latest web components
   - Capacitor 6 (replaces Cordova)

4. **Build System**:
   - No more Gulp or Bower
   - Angular CLI handles all building and bundling
   - Webpack-based with tree-shaking and optimization

5. **Testing**: Infrastructure is now in place for unit tests with Jasmine/Karma (tests need to be written)

### Capacitor vs Cordova

This app now uses **Capacitor** instead of Cordova:
- Native projects are checked into git (`android/` folder)
- Plugins are managed through npm packages
- No more `config.xml` - configuration is in `capacitor.config.ts`
- Native code can be directly modified if needed

### Available Capacitor Plugins

The following Capacitor plugins are included:
- `@capacitor/app` - App state and URL handling
- `@capacitor/haptics` - Haptic feedback
- `@capacitor/keyboard` - Keyboard control
- `@capacitor/splash-screen` - Splash screen management
- `@capacitor/status-bar` - Status bar styling

For AdMob integration, you'll need to add:
```bash
npm install @capacitor-community/admob
npx cap sync
```

### Legacy Code

The old Ionic 1/AngularJS code is preserved in:
- `www/js/app.js` (old controller)
- `www/index.html` (old template)
- `gulpfile.js` (old build system)
- `bower.json` (old dependency management)

These files are kept for reference but are no longer used by the application.

## Development Workflow

1. **Make changes** in `src/` directory
2. **Test in browser**: `ionic serve` for hot reload
3. **Build**: `npm run build` to compile to `www/`
4. **Sync to native**: `npx cap sync` to copy web assets
5. **Run on device**: `ionic cap run android` or open in Android Studio

## Performance Notes

- Initial bundle size: ~481 KB (optimized with lazy loading)
- Home module is lazy-loaded for faster initial load
- Production builds include tree-shaking and minification
- Service Worker support can be added for PWA functionality
