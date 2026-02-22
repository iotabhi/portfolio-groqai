from flask import Flask, render_template, request, jsonify
from groq import Groq
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)

# Initialize Groq client using environment variable
api_key = os.environ.get("GROQ_API_KEY")
client = Groq(api_key=api_key)

@app.route('/')
def home():
    user_data = {
        'name': 'Abhilasha Manjeet',
        'role': 'Full Stack Developer',
        'image': 'profile.jpg',
        'about': 'Passionate developer with expertise in building scalable web applications and intuitive user interfaces. I love turning complex problems into simple, beautiful designs.',
        'skills': ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'React', 'SQL', 'Git'],
        'projects': [
            {'name': 'AI Diet and Calorie Planner', 'desc': 'A full-featured online store with payment integration using Scikit-learn and Streamlit.'},
            {'name': 'Time Management Pomodoro App', 'desc': 'An application that helps users manage their time effectively using the Pomodoro Technique.'},
            {'name': 'Portfolio Website', 'desc': 'This very dashboard you are looking at right now!'}
        ],
        'contact': {
            'email': 'abhilashamanjeet7@gmail.com',
            'phone': '+91 7319732318',
            'linkedin': 'linkedin.com/in/abhilashamanjeet',
            'github': 'github.com/iotabhi'
        }
    }
    return render_template('index.html', user=user_data)

@app.route('/chat', methods=['POST'])
def chat():
    user_message = request.json.get('message')
    if not user_message:
        return jsonify({'error': 'No message provided'}), 400

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a helpful assistant for Abhilasha Manjeet's portfolio website. Answer questions about her projects, skills, and experience. Keep responses concise and friendly."},
                {"role": "user", "content": user_message}
            ],
            temperature=1,
            max_completion_tokens=1024,
            top_p=1,
            stream=False,
            stop=None,
        )
        return jsonify({'response': completion.choices[0].message.content})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
