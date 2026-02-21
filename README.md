# Portfolio Fullstack Web App

This project is a fullstack portfolio for N Satish Kumar, featuring a modern frontend and a Python backend for resume download.

## Features

- Modern portfolio UI
- Download resume as PDF
- Professional Experience and Technical Stack sections
- Glowing border for profile image

## Backend (Python)

### Requirements

- Python 3.8+
- Flask

### Setup

1. Navigate to the Backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   pip install flask
   ```
3. Place your resume PDF as `resume.pdf` in the Backend folder.
4. Start the backend server:
   ```bash
   python app.py
   ```

### API

- `/download-resume` : Download resume PDF

## Frontend

- Open `Front end/index.html` in your browser or access via backend server (http://localhost:5000)

## Deployment

1. Deploy backend (Flask) to any Python hosting (Heroku, Render, etc.)
2. Serve frontend static files from Flask or a static host.
3. Update resume as needed.

## License

Copyright (c) 2026 N Satish Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY.
