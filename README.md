# MELA — AI Smartphone Recommendation System

A full-stack smartphone discovery and recommendation web application built with **React.js** on the frontend and **FastAPI (Python)** on the backend. Users can search phones by budget or specifications, switch between English and Amharic interfaces, and get tailored smartphone recommendations from a smartphone dataset.

## Key Features
- **Catalog Search & Filtering:** Filter smartphones by budget (single value or range), specifications, or both.
- **AI Recommendation Engine:** Request smartphone recommendations via `/recommend` based on RAM, storage, maximum budget, and minimum camera megapixels.
- **Bilingual UI (EN / አማ):** Supports both English and Amharic (`Noto Sans Ethiopic`) interface text.
- **Responsive Card Layout:** Displays pricing (converted to USD), ratings, RAM, storage, processor, battery, display, and camera details.

## Tech Stack
- **Frontend:** React.js, Axios, CSS3
- **Backend:** Python, FastAPI, Uvicorn
- **Dataset:** Smartphone catalog dataset (`Smartphone_2024_enhanced_4.csv`)

## Project Structure
- `Back_end/` — FastAPI application (`main.py`) and smartphone dataset
- `Front_end/` — React application (`src/`, `public/`, `package.json`)

## How to Run Locally

### 1. Start the Backend Server
```bash
cd Back_end
pip install fastapi uvicorn
python -m uvicorn main:app --reload --port 8000
###2. Start the Frontend Application
cd Front_end
npm install
npm start
