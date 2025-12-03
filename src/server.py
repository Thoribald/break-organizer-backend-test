from flask import Flask, send_from_directory
from flask_basicauth import BasicAuth
import os
import numpy as np
from scipy.io.wavfile import write
from PIL import Image, ImageDraw, ImageFont

app = Flask(__name__)

# Configure basic auth
app.config['BASIC_AUTH_USERNAME'] = 'admin'  # Change this to your desired username
app.config['BASIC_AUTH_PASSWORD'] = 'geheim'  # Change this to your desired password
app.config['BASIC_AUTH_FORCE'] = True

basic_auth = BasicAuth(app)


# Serve static files
@app.route('/')
@basic_auth.required
def serve_index():
    return send_from_directory('public', 'index.html')


@app.route('/<path:path>')
@basic_auth.required
def serve_static(path):
    return send_from_directory('public', path)


def create_banner():
    """Create a simple banner if it doesn't exist"""
    try:
        img = Image.new('RGB', (1200, 200), color=(37, 99, 235))  # Blue background
        d = ImageDraw.Draw(img)
        try:
            font = ImageFont.truetype("arial.ttf", 60)
        except:
            # Fallback to default font if Arial is not available
            font = ImageFont.load_default()
        d.text((100, 80), "Pausenmanager", fill=(255, 255, 255), font=font)
        img.save('public/banner.jpg')
        print("Created banner.jpg")
    except Exception as e:
        print(f"Could not create banner: {e}")


def create_alarm_sound():
    """Create a simple alarm sound if it doesn't exist"""
    try:
        sample_rate = 44100  # Sample rate
        duration = 1.0  # seconds
        frequency = 880.0  # A5 note

        t = np.linspace(0, duration, int(sample_rate * duration), False)
        tone = np.sin(2 * np.pi * frequency * t) * 0.5  # 50% volume
        tone = np.int16(tone * 32767)  # Convert to 16-bit PCM

        # Create WAV file
        write('public/alarm.wav', sample_rate, tone)

        # Try to convert to MP3 if ffmpeg is available
        try:
            import subprocess
            subprocess.run(
                ['ffmpeg', '-i', 'public/alarm.wav', '-codec:a', 'libmp3lame', '-qscale:a', '2', 'public/alarm.mp3'],
                check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            os.remove('public/alarm.wav')
            print("Created alarm.mp3")
        except:
            # If ffmpeg is not available, keep the WAV file
            os.rename('public/alarm.wav', 'public/alarm.mp3')
            print("Created alarm.mp3 (WAV format)")
    except Exception as e:
        print(f"Could not create alarm sound: {e}")


if __name__ == '__main__':
    # Create public directory if it doesn't exist
    if not os.path.exists('public'):
        os.makedirs('public')

    # Create necessary files
    create_banner()
    create_alarm_sound()

    # Run the server
    print("Starting server...")
    print("Open http://localhost:5000 in your browser")
    print("Username: admin")
    print("Password: geheim")
    app.run(host='0.0.0.0', port=5000, debug=True)