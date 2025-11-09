// frontend/public/config.js
window._config = {
  cognito: {
    userPoolId: "us-east-1_zmry9HtXXXX",        // 🔁 Replace with your User Pool ID
    userPoolClientId: "3rcn92kfnkf9qv8ksk2ddXXXX", // 🔁 Replace with your App Client ID
    region: "us-east-1",                         // 🔁 Replace with your region
    oauthDomain: "lms-app-nani.auth.us-east-1.amazoncognito.com" // 🔁 Replace with your domain
  },
  api: {
    invokeUrl: "https://main.d191h74gopltx5.amplifyapp.com" // temporary: your Amplify frontend URL or backend API URL
  }
};
