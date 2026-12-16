
# Future Forward 2026 – Conference Schedule

A responsive conference schedule application built with React and Vite.

The application allows visitors to explore a two-day conference featuring three parallel tracks: Technology, Design, and Business. Visitors can select a conference day, view scheduled sessions, and open individual session details.

## Features

- Two-day conference schedule.
- Three parallel session tracks.
- Interactive Day 1 and Day 2 selection.
- Session cards with speaker information.
- Detailed session descriptions.
- Responsive layout for desktop, tablet, and mobile.
- Keyboard-accessible navigation.
- Visible keyboard focus indicators.
- Session details can be opened and closed using a keyboard.

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Installation

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Enter the project directory:

   cd conference-schedule

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in your terminal.

## Responsive Design

The conference has three parallel tracks: Technology, Design, and Business.

On desktop screens, the three tracks appear side by side, allowing visitors to compare sessions scheduled at the same time.

On smaller screens, the tracks are displayed vertically instead of side by side.

This approach avoids horizontal scrolling and keeps session information readable and accessible on narrow screens, including devices with a width of 320px.

## Accessibility

- Semantic HTML elements are used.
- Interactive elements are keyboard accessible.
- Buttons have visible focus indicators.
- Session details can be opened using the keyboard.
- Escape closes session details.
- Session information is presented in a clear structure.

## Project Structure

src/
├── data/
│   └── sessions.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx

## Known Limitations

- Session information is currently stored in a local JavaScript file.
- There is no backend or database.
- Visitors cannot register for individual sessions.
- The application does not include user authentication.

## Future Improvements

- Add a conference registration feature.
- Add session search and filtering.
- Connect a backend API.
- Add downloadable conference schedules.

## Author

Created as part of a frontend development internship.
