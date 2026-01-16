# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Fracción Generatriz** (Generating Fraction) is an Ionic 1 / AngularJS mobile application that converts decimal numbers to their fractional representations. The app allows users to input decimal numbers with repeating periods and calculates the corresponding generating fraction.

- **Package ID**: com.racoya.generatriz
- **Framework**: Ionic 1.3.1 with AngularJS
- **Build System**: Gulp + Bower
- **Target Platforms**: Android (primary), iOS, Windows Phone

## Development Commands

### Installing Dependencies
```bash
npm install          # Install build dependencies (gulp, sass, etc.)
bower install        # Install front-end dependencies (Ionic framework)
# or
gulp install         # Runs bower install with git check
```

### Building Styles
```bash
gulp                 # Compile SASS (default task)
gulp sass            # Compile SASS to www/css/
gulp watch           # Watch SASS files for changes
```

### Cordova/Ionic Commands
```bash
# Platform management
ionic platform add android
ionic platform add ios

# Build and run
ionic build android
ionic run android
ionic emulate android

# For iOS
ionic build ios
ionic run ios
```

## Architecture

### Application Structure

```
www/
├── index.html           # Single-page application shell
├── js/
│   └── app.js          # Angular module with calculaController
├── css/                # Compiled CSS output
├── lib/                # Bower dependencies (Ionic framework)
└── img/                # Static images

scss/
└── ionic.app.scss      # Main SASS entry point

config.xml              # Cordova configuration
gulpfile.js            # Build automation
```

### Single Controller Architecture

The entire application logic is contained in **one Angular controller** (`calculaController` in `www/js/app.js`). This is not a multi-view application - all UI is in `index.html` with conditional display using `ng-show`.

**Key Controller Functions:**
- `calcula(decimal, periodo)` - Main calculation function at line 80
  - Splits decimal into: integer part, ante-period, and repeating period
  - Calculates numerator and denominator for the generating fraction
  - Uses string manipulation to extract decimal components
  - **Warning**: Uses `eval()` at line 113 for calculation

### Core Algorithm

The app implements the mathematical algorithm for converting repeating decimals to fractions:

1. **User inputs**:
   - Decimal number (e.g., 0.345)
   - Period length (0-6 digits that repeat)

2. **Processing** (`calcula` function):
   - Extracts integer part using `substring(0, indexOf("."))`
   - Extracts repeating period from last N digits
   - Calculates ante-period (non-repeating decimal part)
   - Computes fraction using formulas:
     - For non-repeating: `numerator / 10^n`
     - For repeating: `(full - ante) / (999...000...)`

3. **Display**: Shows analysis (parts breakdown) and result (fraction)

### AdMob Integration

AdMob banner advertising is configured in `app.js` lines 27-53:
- Platform detection for Android/iOS/Windows Phone
- Ad ID: `ca-app-pub-4959711621245492/7561639967`
- Banner position: `BOTTOM_CENTER`
- Auto-display enabled

## Key Files

### config.xml
Cordova configuration including:
- App metadata (name, description, author)
- Platform-specific settings (min SDK version, splash screen timing)
- Plugin declarations (device, console, whitelist, splashscreen, statusbar, keyboard)
- Icon and splash screen resources for Android

### gulpfile.js
Build tasks:
- `sass` - Compiles `scss/ionic.app.scss` to `www/css/ionic.app.css` and minified version
- `watch` - Watches SCSS files for changes
- `install` - Installs bower dependencies after git check
- `default` - Runs `sass` task

### www/js/app.js
- **String.prototype.padRight** extension at line 6 - used for padding denominators with zeros
- **Ionic platform ready** handler - configures keyboard, StatusBar, and AdMob
- **calculaController** - entire application logic

## Important Notes

### Code Quality Considerations

1. **Security**: The `eval()` call at line 113 in `app.js` evaluates user-influenced expressions. While currently limited to numeric operations, this should be replaced with a safer arithmetic parser.

2. **Legacy Dependencies**: This project uses older versions:
   - Ionic 1.3.1 (released ~2016)
   - Gulp 3.x (deprecated, Gulp 4+ is current)
   - Angular 1.x (AngularJS, now in LTS)

3. **No Test Suite**: There are no automated tests in this repository.

### Build Output

- SASS compilation outputs to `www/css/`
- Both `ionic.app.css` (readable) and `ionic.app.min.css` (minified) are generated
- The HTML currently uses pre-built CSS from `lib/ionic/css/ionic.css` - to use compiled SASS, uncomment lines 11-12 and remove line 8 in `index.html`

### Cordova Plugins

Required plugins (auto-installed from config.xml):
- cordova-plugin-device
- cordova-plugin-console
- cordova-plugin-whitelist
- cordova-plugin-splashscreen
- cordova-plugin-statusbar
- ionic-plugin-keyboard

For AdMob to work, you'll need to add the AdMob plugin manually:
```bash
cordova plugin add cordova-plugin-admobpro
```
