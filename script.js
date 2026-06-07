// ===========================================
// ZerodayFORGE SECURITY HUB - ENHANCED FEATURES
// ===========================================

// Enhanced tools and resources database
const SECURITY_RESOURCES = {
  "web": [
    { title: "Burp Suite Pro", category: "Web", version: "2025.1", downloads: 4520, desc: "Leading web proxy for manual testing, scanning, and exploitation" },
    { title: "OWASP ZAP", category: "Web", version: "2.14", downloads: 3840, desc: "Free automated scanner for web application security testing" },
    { title: "PayloadsAllTheThings", category: "Web", version: "Live", downloads: 5200, desc: "Comprehensive payload repository for XSS, SQLi, SSRF, XXE, and more" },
    { title: "sqlmap", category: "Web", version: "1.8", downloads: 3100, desc: "Automated SQL injection and database takeover tool" },
    { title: "Nuclei", category: "Web", version: "3.2", downloads: 2890, desc: "YAML-based vulnerability scanner with 6000+ templates" },
  ],
  "network": [
    { title: "Wireshark", category: "Network", version: "4.2", downloads: 4100, desc: "Network packet analyzer and forensics tool" },
    { title: "Nmap", category: "Network", version: "7.95", downloads: 3950, desc: "Network discovery and port scanning framework" },
    { title: "Metasploit Framework", category: "Network", version: "6.3", downloads: 3750, desc: "Penetration testing platform with 2500+ exploits" },
    { title: "tcpdump", category: "Network", version: "4.99", downloads: 2340, desc: "Command-line packet capture and analysis" },
    { title: "Zeek (Bro)", category: "Network", version: "6.1", downloads: 1850, desc: "Network security monitor for IDS and threat hunting" },
  ],
  "malware": [
    { title: "Ghidra", category: "Malware", version: "11.1", downloads: 3420, desc: "NSA reverse engineering framework for binary analysis" },
    { title: "Volatility3", category: "Malware", version: "2.5", downloads: 2680, desc: "Memory forensics and malware analysis framework" },
    { title: "Cuckoo Sandbox", category: "Malware", version: "2.0", downloads: 2150, desc: "Automated dynamic malware analysis system" },
    { title: "IDA Pro", category: "Malware", version: "8.3", downloads: 2890, desc: "Interactive disassembler for reverse engineering" },
    { title: "YARA", category: "Malware", version: "4.3", downloads: 2340, desc: "Malware pattern matching and classification tool" },
  ],
  "cloud": [
    { title: "Prowler", category: "Cloud", version: "3.15", downloads: 2650, desc: "AWS, Azure, GCP security assessment framework" },
    { title: "ScoutSuite", category: "Cloud", version: "5.12", downloads: 1980, desc: "Multi-cloud security audit and compliance scanner" },
    { title: "Pacu", category: "Cloud", version: "1.9", downloads: 1540, desc: "AWS exploitation and privilege escalation framework" },
    { title: "CloudMapper", category: "Cloud", version: "2.0", downloads: 1200, desc: "Network topology visualization for AWS environments" },
    { title: "Cartography", category: "Cloud", version: "3.2", downloads: 950, desc: "Neo4j-based AWS asset inventory and attack path analysis" },
  ],
  "ad": [
    { title: "BloodHound", category: "Active-Directory", version: "4.3", downloads: 3520, desc: "Active Directory attack path analysis and visualization" },
    { title: "Mimikatz", category: "Active-Directory", version: "2.2", downloads: 3180, desc: "Credential extraction and Kerberos ticket manipulation" },
    { title: "Impacket", category: "Active-Directory", version: "0.11", downloads: 2890, desc: "Python framework for Windows/Active Directory exploitation" },
    { title: "PingCastle", category: "Active-Directory", version: "3.2", downloads: 2340, desc: "Active Directory security assessment and reporting" },
    { title: "ADExplorer", category: "Active-Directory", version: "1.4", downloads: 1650, desc: "Sysinternals AD visualization and query tool" },
  ],
  "ai": [
    { title: "Ollama", category: "AI", version: "0.1.32", downloads: 1880, desc: "Run local LLMs for prompt injection testing and analysis" },
    { title: "LLaMA", category: "AI", version: "3.0", downloads: 2140, desc: "Large language model for jailbreak and adversarial testing" },
    { title: "GPT4All", category: "AI", version: "2.7", downloads: 1540, desc: "Local LLM inference for security research" },
    { title: "PromptQL", category: "AI", version: "1.0", downloads: 980, desc: "Query language for prompt injection pattern detection" },
    { title: "JailbreakChat", category: "AI", version: "2.1", downloads: 1320, desc: "Prompt injection and jailbreak payload collection" },
  ]
};

// ===========================================
// TOOLS SECTION - ENHANCED RENDERING
// ===========================================

function renderToolsFromDatabase(data) {
  const app = document.getElementById("app");
  app.innerHTML = "";

  if (!data || data.length === 0) {
    app.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:60px 20px;">
        <p style="color:var(--muted); font-size:1.1rem;">No tools found. Try a different search or filter.</p>
      </div>
    `;
    return;
  }

  data.forEach(tool => {
    app.innerHTML += `
      <div class="card">
        <div class="badge">${tool.category}</div>
        <h2>${tool.title}</h2>
        <p style="color:var(--muted);">${tool.desc || `v${tool.version} • ${tool.downloads} downloads`}</p>
        <div style="display:flex; gap:10px; margin-top:16px;">
          <button type="button" class="button-primary" onclick="downloadTool('${tool.title}')">
            📥 Get It
          </button>
          <button type="button" style="background:rgba(88,166,255,.1); color:var(--primary); padding:12px 20px; border-radius:12px; cursor:pointer;">
            ℹ️ Details
          </button>
        </div>
      </div>
    `;
  });
}

function loadToolsPage() {
  // Combine all resources and sort by downloads
  const allTools = [
    ...SECURITY_RESOURCES.web,
    ...SECURITY_RESOURCES.network,
    ...SECURITY_RESOURCES.malware,
    ...SECURITY_RESOURCES.cloud,
    ...SECURITY_RESOURCES.ad,
    ...SECURITY_RESOURCES.ai
  ].sort((a, b) => b.downloads - a.downloads);

  renderToolsFromDatabase(allTools);
}

// ===========================================
// SEARCH & FILTER INTEGRATION
// ===========================================

function setupSearchAndFilter() {
  const searchInput = document.getElementById("search");
  const categorySelect = document.getElementById("category");

  searchInput.addEventListener("input", performSearch);
  categorySelect.addEventListener("change", performFilter);
}

function performSearch(e) {
  const query = e.target.value.toLowerCase();
  const categorySelect = document.getElementById("category");
  const selectedCategory = categorySelect.value;

  let results = [
    ...SECURITY_RESOURCES.web,
    ...SECURITY_RESOURCES.network,
    ...SECURITY_RESOURCES.malware,
    ...SECURITY_RESOURCES.cloud,
    ...SECURITY_RESOURCES.ad,
    ...SECURITY_RESOURCES.ai
  ];

  // Filter by search query
  if (query) {
    results = results.filter(tool =>
      tool.title.toLowerCase().includes(query) ||
      tool.desc.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (selectedCategory !== "all") {
    results = results.filter(tool => tool.category === selectedCategory);
  }

  renderToolsFromDatabase(results);
}

function performFilter(e) {
  const category = e.target.value;
  const searchInput = document.getElementById("search");

  let results = [
    ...SECURITY_RESOURCES.web,
    ...SECURITY_RESOURCES.network,
    ...SECURITY_RESOURCES.malware,
    ...SECURITY_RESOURCES.cloud,
    ...SECURITY_RESOURCES.ad,
    ...SECURITY_RESOURCES.ai
  ];

  if (category !== "all") {
    results = results.filter(tool => tool.category === category);
  }

  // Apply search if active
  const searchQuery = searchInput.value.toLowerCase();
  if (searchQuery) {
    results = results.filter(tool =>
      tool.title.toLowerCase().includes(searchQuery) ||
      tool.desc.toLowerCase().includes(searchQuery)
    );
  }

  renderToolsFromDatabase(results);
}

// ===========================================
// DOWNLOAD HANDLER
// ===========================================

function downloadTool(toolName) {
  alert(`🚀 Download initiated: ${toolName}\n\nLarge tools may be hosted on GitHub, official mirrors, or package managers.`);
  console.log(`Download: ${toolName}`);
}

// ===========================================
// INITIALIZE ON PAGE LOAD
// ===========================================

document.addEventListener("DOMContentLoaded", () => {
  setupSearchAndFilter();
});
