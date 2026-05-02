Scalable Image Upload Server
🚀 Overview
A backend system that uses NGINX as a load balancer to distribute traffic across multiple Node.js instances, uploading images directly to AWS S3.

🛠️ Setup & Running
Install Dependencies:
npm install

Environment Variables:
Configure your .env file with AWS keys and the bucket name gopika-upload-bucket.

Start Instances:

Terminal 1: $env:PORT=3001; node server.js

Terminal 2: $env:PORT=3002; node server.js

Start NGINX:
Run start .\nginx.exe from your NGINX folder.

🧪 Testing
Use PowerShell to run the upload command:
curl.exe -X POST http://localhost/upload -F "image=@test.jpg"

✅ Project Features
Validation: Limits files to 2MB and only allows JPG/PNG.

Load Balancing: NGINX routes requests between ports 3001 and 3002.

CI/CD: GitHub Actions automated build checks are configured in .github/workflows/ci.yml.