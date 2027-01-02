# Etch-a-Sketch

A browser-based Etch-a-Sketch built with HTML, CSS, and JavaScript.

## Features

- Adjustable square grid from 1x1 to 100x100
- Hover and left-click drawing modes
- Rainbow and single-color drawing
- Circular color picker for single-color mode
- Eraser tool
- Clear canvas button
- Retro-style interface

## How to Use

1. Open `index.html` in a browser.
2. Choose a grid size using the range slider.
3. Choose a drawing mode:
   - **Hover:** Move the mouse over squares to color them.
   - **Click:** Hold the left mouse button and drag across squares to color them.
4. Choose a color mode:
   - **Rainbow:** Applies a randomly generated color to each square.
   - **Single Color:** Opens the circular color picker. Choose a color before drawing.
5. Use **Eraser** to turn on erasing. In Hover mode, hover to erase; in Click mode, hold and drag to erase.
6. Select **Eraser** again to turn it off.
7. Use **Clear** to remove all colors and return to a blank canvas.

## Project Files

### `index.html`

Creates the page structure and contains:

- The grid size label and range slider
- Hover and Click mode buttons
- Rainbow and Single Color buttons
- Circular color picker
- Eraser and Clear buttons
- The drawing canvas container

### `style.css`

Controls the appearance and layout, including:

- The 520x520 pixel drawing canvas
- Flexbox page layout
- Retro font
- Grid and button styling
- Active button styles
- Circular color picker
- The white background and shadow of the canvas

The page loads a local retro-style font from `FONTS/PressStart2P-Regular.ttf`.

### `script.js`

Controls all project behavior:

- `CreateGrid(number)` removes the previous grid and creates the requested number of squares.
- Each square is sized by dividing 520 pixels by the selected grid number.
- `AddHoverEvents()` adds mouse events to every square.
- `DrawBlob(blob)` changes a square's color or applies the eraser.
- The range slider rebuilds the grid whenever it changes.
- The Clear button rebuilds the grid.
- `drawMode` controls whether Hover or Click dragging is used.
- `mouseDown` tracks whether the left mouse button is held in Click mode.
- `colorMode` switches between rainbow and single-color behavior.
- `eraserEnabled` switches the eraser on and off.
- `classList.add()` and `classList.remove()` visually highlight the currently active buttons.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM event handling
- Flexbox
- HTML range input
- HTML color input

## Running the Project

Open `index.html` directly in a browser. No package installation or build step is required.