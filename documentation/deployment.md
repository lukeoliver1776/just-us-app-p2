# Deployment process (AWS Elastic Beanstalk)

This document describes how the Just Us Node.js app was deployed to AWS.

## What was deployed

- Service: AWS Elastic Beanstalk
- Application name: just-us-app
- Environment name: Just-us-app-env
- Platform: Node.js 26 on 64bit Amazon Linux 2023
- Region: us-east-2 (Ohio)
- App URL (Domain):
  http://just-us-app-env.eba-sdpturmu.us-east-2.elasticbeanstalk.com

Amplify was not used. This app is a Node/Express server, not a static website.

## 1. Make the app use the host port

Elastic Beanstalk sets a PORT environment variable (often 8080). The app must listen on that port, not only 3000.

In `app.js`:

```
const port = process.env.PORT || 3000;
```

Local `npm start` still uses 3000 when PORT is not set.

## 2. Create a zip of the project

From the project folder on the local machine, with `dev` up to date:

```
cd /Users/lukeoliver/Code/school/devops/just-us-app-p2
git checkout dev
git pull
zip -r ~/Desktop/just-us-app-p2-deploy.zip . -x "node_modules/*" -x ".git/*"
```

The zip is created inside the project folder so `app.js` and `package.json` are at the top of the zip, not inside another folder. `node_modules` is left out. Elastic Beanstalk runs `npm install` on the server.

## 3. Create the Elastic Beanstalk environment (first deploy)

1. Sign in to the AWS console.
2. Open Elastic Beanstalk.
3. Create an application named `just-us-app`.
4. Create an environment named `Just-us-app-env`.
5. Set the platform to Node.js.
6. Choose Upload your code and select `just-us-app-p2-deploy.zip`.
7. Create the environment and wait until Health is Ok.

## 4. First load failed (502)

The first upload used code that still listened only on port 3000.

- The Elastic Beanstalk Domain did not load in the browser at first.
- The EC2 instance had a public IP (`13.184.199.98`).
- Opening `http://13.184.199.98` showed **502 Bad Gateway** from nginx.

That means nginx (Beanstalk) was reachable, but Node was not listening on the port nginx expected.

## 5. Fix and redeploy

1. Merge the PORT change into `dev`.
2. Make a new zip with the same zip command as step 2.
3. On the environment page, choose **Upload and deploy**.
4. Select the new zip.
5. Wait until Health is Ok.

## 6. Open the live app

Use **http**, not https:

http://just-us-app-env.eba-sdpturmu.us-east-2.elasticbeanstalk.com

The room page should load. Two player names and Start Game open the tic-tac-toe page.

## 7. After the assignment is graded

Delete the Elastic Beanstalk environment and related resources (EC2 instance, load balancer if any, security groups created for this app). Stopping the instance is not enough. Delete so AWS does not keep charging for storage.
