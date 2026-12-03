(() => {
  const osTabs = [...document.querySelectorAll('.os-tab')];
  const osPanels = [...document.querySelectorAll('[data-os-panel]')];
  const toastNode = document.getElementById('toast');
  const search = document.getElementById('doc-search');
  let toastTimer;

  function setOS(os) {
    osTabs.forEach((tab) => {
      const active = tab.dataset.os === os;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    osPanels.forEach((panel) => panel.classList.toggle('active', panel.dataset.osPanel === os));
    document.documentElement.dataset.os = os;
  }

  osTabs.forEach((tab) => tab.addEventListener('click', () => setOS(tab.dataset.os)));
  setOS('windows');

  const lanHelperOS = document.getElementById('lan-helper-os');
  const lanHelperCommand = document.getElementById('lan-helper-command');
  const lanHelperTerminal = document.getElementById('lan-helper-terminal');
  const lanHelperHint = document.getElementById('lan-helper-hint');
  const lanHelperCommands = {
    ubuntu: {
      terminal: 'UBUNTU TERMINAL',
      command: 'curl -fsSL https://raw.githubusercontent.com/Krish-006-19/vaulter/main/scripts/start-vaulter-lan.sh | sh',
      hint: 'Run in a terminal on the Ubuntu computer hosting Docker. Keep this terminal open while using Vaulter.'
    },
    macos: {
      terminal: 'macOS TERMINAL',
      command: 'curl -fsSL https://raw.githubusercontent.com/Krish-006-19/vaulter/main/scripts/start-vaulter-lan.sh | sh',
      hint: 'Run in Terminal on the Mac hosting Docker. This works on both Intel and Apple Silicon Macs. Keep Terminal open while using Vaulter.'
    },
    windows: {
      terminal: 'WINDOWS POWERSHELL',
      command: 'irm https://raw.githubusercontent.com/Krish-006-19/vaulter/main/scripts/start-vaulter-lan.ps1 | iex',
      hint: 'Run in Windows PowerShell on the Windows computer hosting Docker. Keep the PowerShell window open while using Vaulter.'
    }
  };

  function updateLanHelperCommand() {
    const setup = lanHelperCommands[lanHelperOS.value];
    lanHelperTerminal.textContent = setup.terminal;
    lanHelperCommand.textContent = setup.command;
    lanHelperHint.textContent = setup.hint;
  }

  lanHelperOS.addEventListener('change', updateLanHelperCommand);
  document.getElementById('copy-lan-helper-command').addEventListener('click', (event) => {
    copyText(lanHelperCommand.textContent, event.currentTarget);
  });
  updateLanHelperCommand();

  function showToast(message) {
    toastNode.textContent = message;
    toastNode.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastNode.classList.remove('show'), 2100);
  }

  async function copyText(text, button) {
    // Read the rendered command block so copied line breaks and shell
    // continuation characters exactly match what the user can see.
    const decoded = text;
    try {
      await navigator.clipboard.writeText(decoded);
      if (button) {
        const previous = button.innerHTML;
        button.innerHTML = 'Copied <span>✓</span>';
        setTimeout(() => { button.innerHTML = previous; }, 1500);
      }
      showToast('Command copied to clipboard');
    } catch {
      const area = document.createElement('textarea');
      area.value = decoded;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      showToast('Command copied to clipboard');
    }
  }

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => {
      const block = button.closest('.command-card, .routine-card, .small-command');
      const code = block?.querySelector('pre code');
      let text = code ? code.textContent.trim() : button.dataset.copy;
      if (button.dataset.copy === 'compose-win') text = 'Copy-Item .env.example .env\nnotepad .env\n# Set DOCKER_IMAGE=krish00619/ghost-vault:latest\ndocker compose up -d';
      if (button.dataset.copy === 'compose-unix') text = 'cp .env.example .env\n# Edit .env and set DOCKER_IMAGE=krish00619/ghost-vault:latest\n${EDITOR:-nano} .env\ndocker compose up -d';
      if (button.dataset.copy === 'update') text = 'docker pull krish00619/ghost-vault:latest\ndocker rm -f ghost-vault\ndocker run -d --name ghost-vault --init --restart unless-stopped -p 127.0.0.1:6061:6061 -p 6060:6060 -p 41234:41234/udp -v ghost-vault-data:/app/data krish00619/ghost-vault:latest';
      if (button.dataset.copy === 'remove-run') text = 'docker rm -f ghost-vault\ndocker image ls krish00619/ghost-vault\ndocker image rm krish00619/ghost-vault:latest';
      if (button.dataset.copy === 'remove-check') text = 'docker ps -a --filter name=ghost-vault\ndocker image ls krish00619/ghost-vault\ndocker volume ls --filter name=ghost-vault-data';
      if (button.dataset.copy === 'remove-iptables') text = 'LAN_CIDR="192.168.1.0/24"\nsudo iptables -D DOCKER-USER -p tcp --dport 6060 -s "$LAN_CIDR" -j ACCEPT\nsudo iptables -D DOCKER-USER -p tcp --dport 6060 -j DROP';
      if (button.dataset.copy === 'publish') text = 'docker login -u krish00619\ndocker buildx create --name ghost-vault-builder --driver docker-container --use\ndocker buildx inspect --bootstrap\ndocker buildx build --platform linux/amd64,linux/arm64 -t krish00619/ghost-vault:latest -t krish00619/ghost-vault:0.1.3 --push .';
      copyText(text, button);
    });
  });

  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, .15, .35, .6] });
  sections.forEach((section) => observer.observe(section));

  const progress = document.getElementById('reading-progress');
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const sidebar = document.getElementById('sidebar');
  const menuButton = document.getElementById('mobile-menu');
  menuButton.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach((link) => link.addEventListener('click', () => {
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('click', (event) => {
    if (window.innerWidth <= 780 && sidebar.classList.contains('open') &&
        !sidebar.contains(event.target) && !menuButton.contains(event.target)) {
      sidebar.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  const searchable = [
    ...document.querySelectorAll('.chapter'),
    document.querySelector('.hero'),
  ];
  const navBySection = new Map(navLinks.map((link) => [link.getAttribute('href').slice(1), link]));
  let empty = document.querySelector('.search-empty');
  if (!empty) {
    empty = document.createElement('div');
    empty.className = 'search-empty';
    empty.textContent = 'No journal entries match that search. Try “Docker”, “firewall”, “QR”, or “volume”.';
    document.querySelector('.content-wrap').prepend(empty);
  }

  function runSearch(value) {
    const query = value.trim().toLowerCase();
    let count = 0;
    searchable.forEach((section) => {
      const match = !query || section.innerText.toLowerCase().includes(query);
      section.classList.toggle('search-hidden', !match);
      if (match) count++;
      if (section.id && navBySection.has(section.id)) {
        navBySection.get(section.id).classList.toggle('search-hidden', !match);
      }
    });
    // Keep the short orientation entry visible unless a specific query filters it out.
    document.querySelectorAll('.nav-link').forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target && target.classList.contains('search-hidden')) link.classList.add('search-hidden');
      else link.classList.remove('search-hidden');
    });
    empty.classList.toggle('show', query.length > 0 && count === 0);
  }

  search.addEventListener('input', () => runSearch(search.value));
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      search.focus();
      search.select();
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      runSearch('');
      search.blur();
    }
  });
})();
