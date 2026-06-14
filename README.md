use this command to run backend

$env:JAVA_HOME = "C:\Program Files\Java\jdk-21.0.10"; .\mvnw.cmd spring-boot:run

if front end is corrupted then run the following to fix

for cmd

cd D:\RideSphere\frontend\ridesphere-web
cmd /c rd /s /q node_modules
npm cache clean --force
npm install
npm run dev

for powershell
cd D:\RideSphere\frontend\ridesphere-web
Remove-Item -Recurse -Force node_modules
npm cache clean --force
npm install
npm run dev 

always run the run command for both frontend and backend inside its project if not it will say package is not there or some error

when it usually says there are vulnerability dont do npm audit at the same moment it is fine we can fix vulnerability later because if you do it might crash sometimes

dont use the latest node 22 version it might be incompactible with 
React 19
Vite 8
Node 22
Tailwind 4
Rolldown

