// Navigation items - used to generate nav on every page
const NAV_TERMS = [
  { label: "HOME", href: "index.html" },
  { label: "WWW", href: "www.html" },
  { label: "TCP/IP", href: "tcpip.html" },
  { label: "Browsers", href: "browsers.html" },
  { label: "Servers", href: "servers.html" },
  { label: "URL", href: "url.html" },
  { label: "DNS", href: "dns.html" },
  { label: "HTTP", href: "http.html" },
  { label: "Intranet", href: "intranet.html" },
  { label: "Extranet", href: "extranet.html" },
  { label: "Multitier", href: "multitier.html" },
  { label: "FTP", href: "ftp.html" },
  { label: "HTML", href: "html.html" },
  { label: "Web 1.0", href: "web1.html" },
  { label: "Web 2.0", href: "web2.html" },
  { label: "Web 3.0", href: "web3.html" },
  { label: "Web 4.0", href: "web4.html" },
];

function buildNav(activePage) {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  let html = `<a class="nav-brand" href="index.html">INTERNET TERMS</a><ul class="nav-links">`;
  NAV_TERMS.forEach(t => {
    const active = t.href === activePage ? ' class="active"' : '';
    html += `<li><a href="${t.href}"${active}>${t.label}</a></li>`;
  });
  html += `</ul>`;
  nav.innerHTML = html;
}
