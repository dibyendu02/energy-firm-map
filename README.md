# Energy Firms Map

An interactive web application for visualizing and managing renewable energy facilities across Germany and Austria. Built for exploring solar and wind farm locations with an intuitive map interface.

## Overview

This application provides a clean, interactive map view of energy facilities. Users can browse existing installations, view detailed information about each facility, and add new locations directly by clicking on the map. All data is stored in-memory for this proof-of-concept version.

## Features

- Interactive map centered on Germany with OpenStreetMap tiles
- Visual markers for solar and wind facilities with distinct styling
- Detailed facility information including capacity, status, and establishment year
- Click-to-add functionality for creating new facility entries
- Automatic marker clustering for better visualization at different zoom levels
- Responsive design with modern UI components

## Tech Stack

- React 19 with TypeScript
- Vite for build tooling
- Leaflet.js for mapping functionality
- TailwindCSS for styling
- DM Sans typography

## Getting Started

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## Usage

The map loads with pre-populated energy facilities across Germany and Austria. Click any marker to view details about that facility. Click anywhere on the map to open a form and add a new facility at that location. Coordinates are automatically captured from the click position.

Note: All data is stored in browser memory and will reset on page refresh.

## Project Structure

```
src/
  components/     Map, markers, and modal components
  data/          Sample facility data
  types/         TypeScript type definitions
```

## Development

This is a proof-of-concept application demonstrating interactive mapping capabilities for renewable energy infrastructure visualization. It does not include backend integration or persistent storage.
