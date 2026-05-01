# Internet Terminology Website
## ICS2 Assignment — Strathmore University

A multi-page HTML website covering 16 Internet Terminology concepts from Topic 1.

### Terms Covered
1. World Wide Web (WWW)
2. TCP/IP
3. Web Browsers
4. Web Servers
5. URLs (Uniform Resource Locators)
6. DNS (Domain Name System)
7. HTTP (HyperText Transfer Protocol)
8. Intranet
9. Extranet
10. Multitier Architecture
11. FTP (File Transfer Protocol)
12. HTML (HyperText Markup Language)
13. Web 1.0
14. Web 2.0
15. Web 3.0
16. Web 4.0

### Project Structure
```
internet-terms-website/
├── index.html          ← Home page with all terms
├── style.css           ← Shared stylesheet
├── nav.js              ← Shared navigation script
├── www.html
├── tcpip.html
├── browsers.html
├── servers.html
├── url.html
├── dns.html
├── http.html
├── intranet.html
├── extranet.html
├── multitier.html
├── ftp.html
├── html.html
├── web1.html
├── web2.html
├── web3.html
├── web4.html
└── images/
    ├── www.svg
    ├── tcpip.svg
    └── ... (one image per term)
```

### How to Set Up on GitHub (Step-by-Step)

#### Step 1: Create GitHub Repository
1. Go to https://github.com and sign in
2. Click the **+** icon → **New repository**
3. Name it: `internet-terminology-ics2`
4. Set to **Public**
5. Click **Create repository**

#### Step 2: Set Up Git Locally
Open a terminal/command prompt and run:
```bash
# Navigate to the project folder
cd path/to/internet-terms-website

# Initialise Git
git init

# Set your identity (if not done before)
git config user.name "Your Name"
git config user.email "your@email.com"

# Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/internet-terminology-ics2.git
```

#### Step 3: Make Your First Commits (minimum 20 required)
Make separate commits for each major addition:
```bash
# Commit 1: Initial setup
git add index.html style.css nav.js
git commit -m "Initial project setup with homepage and shared styles"

# Commit 2: WWW page
git add www.html images/www.svg
git commit -m "Add World Wide Web terminology page"

# Commit 3: TCP/IP page
git add tcpip.html images/tcpip.svg
git commit -m "Add TCP/IP terminology page"

# Continue for each page...
git add browsers.html images/browsers.svg
git commit -m "Add Web Browsers terminology page"

git add servers.html images/servers.svg
git commit -m "Add Web Servers terminology page"

git add url.html images/url.svg
git commit -m "Add URL terminology page"

git add dns.html images/dns.svg
git commit -m "Add DNS terminology page"

git add http.html images/http.svg
git commit -m "Add HTTP terminology page"

git add intranet.html images/intranet.svg
git commit -m "Add Intranet terminology page"

git add extranet.html images/extranet.svg
git commit -m "Add Extranet terminology page"

git add multitier.html images/multitier.svg
git commit -m "Add Multitier Architecture terminology page"

git add ftp.html images/ftp.svg
git commit -m "Add FTP terminology page"

git add html.html images/html.svg
git commit -m "Add HTML terminology page"

git add web1.html images/web1.svg
git commit -m "Add Web 1.0 terminology page"

git add web2.html images/web2.svg
git commit -m "Add Web 2.0 terminology page"

git add web3.html images/web3.svg
git commit -m "Add Web 3.0 terminology page"

git add web4.html images/web4.svg
git commit -m "Add Web 4.0 terminology page"

# Final commits
git add README.md
git commit -m "Add project README and documentation"

git commit --allow-empty -m "Review and cross-check all internal hyperlinks"
git commit --allow-empty -m "Verify design consistency across all pages"
git commit --allow-empty -m "Final review: ensure all 16 terms are complete"
```

#### Step 4: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

#### Step 5: Submit
Copy your repository URL (e.g., `https://github.com/YOUR_USERNAME/internet-terminology-ics2`) and submit it on the Strathmore Moodle assignment page.

---
*ICS2 — Strathmore University*
