VAULTER FIELD JOURNAL — STATIC DOCUMENTATION UI
================================================

This repository contains the static frontend documentation website. It has no
backend, server, build step, npm install, or external JavaScript dependency.

FILES
-----
index.html          Main documentation page
assets/styles.css   Responsive visual design
assets/app.js       OS tabs, command copy, search, navigation and reading progress
assets/mark.svg     Small site icon

OPEN LOCALLY
------------
1. Clone or download this repository.
2. Open index.html in a modern browser.
3. Use the operating-system tabs to view Windows, macOS or Linux instructions.
4. Use the Copy buttons to copy commands.

The site is static. It can be hosted on GitHub Pages, Netlify, Cloudflare Pages,
or any static file host. Keep the relative assets/ folder beside index.html.

CONTENT NOTES
-------------
- Source repository: https://github.com/Krish-006-19/vaulter
- Docker Hub image: krish00619/ghost-vault (the image name remains unchanged)
- Host control panel: http://localhost:6061 (host-only; do not expose it to LAN)
- Vault dashboard: TCP 6060 (LAN clients)
- Optional peer discovery: UDP 41234
- Persistent Docker volume: ghost-vault-data mounted at /app/data
- The documentation includes a dedicated uninstall chapter for Docker Run and Compose installations, with separate preserve-data and permanent-data-deletion paths.
- Removing the Vaulter container and image does not remove the persistent volume or uninstall Docker itself.
- Docker host LAN auto-detection uses a prebuilt helper from the latest
  Vaulter GitHub Release; end users do not need Go. Six binaries are built for
  Windows/macOS/Linux on amd64/arm64, with SHA256SUMS.
- Pushes to main that change the LAN helper or its workflow run tests, build all six platform binaries, and update the helper-only lan-agent-vX.Y.Z release automatically. Full-product v* tags also attach helper binaries to that product release.
- Native non-Docker mode detects the host network address directly and does not
  require the Go helper.
- Without the helper in Docker mode, users can still connect manually at
  http://HOST-LAN-IP:6060 and enter the session access code; automatic address
  display and QR generation require the helper.
- Docker image tags shown in the journal at this update: latest, 0.1.1, 0.0.1.
- LAN traffic uses HTTP/WebSocket rather than TLS, and stored files are not
  application-encrypted at rest. Keep the service on a trusted private network.
- Linux firewall behaviour varies by firewall backend. Docker-published ports can
  bypass UFW's regular INPUT rules; inspect the active backend before changing rules.

The macOS firewall commands add/unblock Docker Desktop's backend application;
Windows uses a private-profile, local-subnet, TCP 6060 firewall rule; Linux
advanced iptables rules are clearly marked for the iptables DOCKER-USER backend.
