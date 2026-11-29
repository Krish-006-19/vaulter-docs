GHOST VAULT FIELD JOURNAL — STATIC DOCUMENTATION UI
===================================================

This ZIP contains only the frontend documentation website. It has no backend,
server, build step, npm install, or external JavaScript dependency.

FILES
-----
index.html          Main documentation page
assets/styles.css  Responsive visual design
assets/app.js      OS tabs, command copy, search, navigation and reading progress
assets/mark.svg    Small site icon

OPEN LOCALLY
------------
1. Extract the ZIP.
2. Open index.html in a modern browser.
3. Use the operating-system tabs to view Windows, macOS or Linux commands.
4. Use the Copy buttons to copy each command.

The site is static. You can host the extracted folder on GitHub Pages, Netlify,
Cloudflare Pages, or any static file host. Keep the relative assets/ folder beside
index.html.

CONTENT NOTES
-------------
- Docker Hub image: krish00619/ghost-vault
- Control Panel: http://localhost:6061 (host-only)
- Vault dashboard: TCP 6060 (LAN clients)
- Persistent Docker volume: ghost-vault-data mounted at /app/data
- The LAN helper source is currently documented from the feature/lan-connectivity
  branch. Prebuilt release downloads should only be linked once a GitHub Release
  actually contains the matching binary assets.
- Linux firewall behaviour varies by firewall backend. The guide specifically
  warns that Docker-published ports can bypass UFW's regular INPUT rules.

The macOS firewall commands add/unblock Docker Desktop's backend application;
Windows uses a private-profile, local-subnet, TCP 6060 firewall rule; Linux
advanced iptables rules are clearly marked for the iptables DOCKER-USER backend.
