ECHO "Setting up developer environment..."
cd ./back-end-api/WorkoutTrackerApi/
start cmd /k dotnet run
cd ../../front-end-app/
start cmd /k npm start
start code .
exit