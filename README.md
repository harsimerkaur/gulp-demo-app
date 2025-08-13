# Gulp Demo App

This project demonstrates how to use [Gulp](https://gulpjs.com/) for automating front-end build tasks such as copying HTML, optimizing images, compiling Sass, concatenating and minifying JavaScript files.

## Features

- **Copy HTML:** Moves HTML files from `src/` to `dist/`.
- **Minify Images:** Optimizes images from `src/images/` to `dist/images/`.
- **Compile Sass:** Compiles SCSS files from `src/sass/` to CSS in `dist/css/`.
- **Concat & Minify JS:** Concatenates and minifies JS files from `src/js/` to `dist/js/main.js`.
- **Watch:** Automatically rebuilds files on changes.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd gulp-demo-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Usage

- **Run all build tasks:**
  ```
  gulp
  ```

- **Watch for changes:**
  ```
  gulp watch
  ```

## Project Structure

```
gulp-demo-app/
├── src/
│   ├── images/
│   ├── js/
│   ├── sass/
│   └── *.html
├── dist/
├── gulpfile.mjs
├── package.json
└── .gitignore
```

## License

MIT
