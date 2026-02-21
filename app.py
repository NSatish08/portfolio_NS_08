from flask import Flask, send_from_directory
import os

app = Flask(__name__, static_folder='../Front end')

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/download-resume')
def download_resume():
    return send_from_directory(os.path.dirname(__file__), 'resume.pdf', as_attachment=True)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
