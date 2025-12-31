# Vercel IPTV Proxy Deployment

Follow these steps to deploy your proxy to Vercel.

## Step 1: Prepare the Folder
The files are already created for you at:
`C:\Users\Other Stores\.gemini\antigravity\scratch\iptv-proxy-vercel`

## Step 2: Deploy to Vercel

### Option A: Using Vercel CLI (Fastest if installed)
1. Open a terminal in the folder.
2. Run: `vercel`
3. Follow the prompts (Login if needed).

### Option B: Using GitHub (Recommended)
1. Create a new **Private** repository on GitHub.
2. Upload the contents of the `iptv-proxy-vercel` folder to the repo.
3. Go to [vercel.com](https://vercel.com) and click **"Add New" -> "Project"**.
4. Import your new repository.
5. Click **"Deploy"**.

## Step 3: Test Your Proxy
Once deployed, you will get a URL like `https://iptv-proxy-abc.vercel.app`.

Test it in your browser:
`https://your-project.vercel.app/player_api.php?username=YOUR_USER&password=YOUR_PASS`

## Step 4: Add to Zen Player
Use your new Vercel URL as the **URL** in Zen Player.
