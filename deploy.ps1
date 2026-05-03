Write-Host "Starting Google Cloud Authentication..."
gcloud auth login

Write-Host "Setting project to wired-standard-470903-g0..."
gcloud config set project wired-standard-470903-g0

Write-Host "Deploying to Cloud Run..."
gcloud run deploy civic-companion --source . --region us-central1 --allow-unauthenticated --port 80

Write-Host "Deployment finished!"
pause
