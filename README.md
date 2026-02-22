# Portfolio Dashboard with Groq AI Chatbot

A premium, modern portfolio website built with Flask, featuring a "Night Pink/Purple" theme and an integrated AI chatbot powered by Groq.

## Features

- **Responsive Dashboard**: Dark theme with glassmorphism effects.
- **AI Assistant**: Minimizable chatbot using Groq's Llama-3.3-70b-versatile model.
- **Dynamic Content**: Portfolio data driven by a backend structure.
- **Sleek UI**: Smooth animations, 3D interactive profile picture, and pink/purple accents.

## Local Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd resume
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment**:
   Create a `.env` file in the root directory and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Run the app**:
   ```bash
   python app.py
   ```
   The app will be available at `http://localhost:5000`.

## Deployment on Render

This project is ready for deployment on [Render](https://render.com/).

1. **GitHub**: Push your code to a GitHub repository.
2. **New Web Service**: Create a new Web Service on Render and connect your repository.
3. **Environment Variables**: In the Render dashboard, go to the **Environment** tab and add:
   - `GROQ_API_KEY`: Your actual Groq API key.
4. **Settings**:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`

## Technologies Used

- **Backend**: Python, Flask
- **AI**: Groq SDK (Llama 3.3)
- **Frontend**: HTML5, CSS3 (Vanilla JS), Font Awesome
