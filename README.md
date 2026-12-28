# Classroom 404 / connection-metadata demo

## Files
- `index.html` — minimalist 404-style page with a clear consent prompt.
- `netlify/edge-functions/log-ip.js` — logs connection metadata only after the visitor clicks **Continue with demo**.

## Deploy to Netlify
1. Create a GitHub repository and upload the contents of this folder.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Leave the build command and publish directory blank, then deploy.
4. Open the deployed URL and test it yourself first.
5. In Netlify, open the Edge Functions logs to view entries after consent.

The consent cookie lasts one hour and is used only to gate the demo log. The IP address and user-agent are still personal data; show the notice before asking anyone to continue, use only with their permission, and delete logs when the class demo is over. Netlify may retain platform logs according to its own policies.
