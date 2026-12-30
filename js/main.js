(() => {
  const FEATURED = [
    {
      name: "etsy_checkout_redesign_ab_test",
      title: "Etsy Checkout A/B Test",
      category: "analytics",
      description:
        "Audited a messy checkout experiment on 42k users: bot and duplicate-event cleaning, SRM checks, bootstrap CIs, and power analysis. Conversion lift was real, but residual SRM blocked launch.",
      language: "Python",
      tags: ["A/B Testing", "SRM", "Bootstrap", "Statsmodels"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/etsy_checkout_redesign_ab_test",
    },
    {
      name: "credit-risk-pd-scorecard",
      title: "Credit Risk PD Scorecard",
      category: "risk",
      description:
        "WOE/IV logistic PD scorecard on 8,000 loans (AUC 0.767, KS 0.404), matched to an XGBoost champion within 0.002 AUC, then calibrated and used to cut expected loss with approval cutoffs.",
      language: "Python",
      tags: ["Credit Risk", "WOE/IV", "XGBoost", "Calibration"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/credit-risk-pd-scorecard",
    },
    {
      name: "doordash_delivery_time_prediction",
      title: "DoorDash Delivery ETA",
      category: "analytics",
      description:
        "Leakage-safe delivery-time model on 12,000 orders. Gradient boosting cut MAE to 6.64 minutes; a 3-minute dispatch buffer lifted on-time rate from 58.9% to 75.3%.",
      language: "Jupyter Notebook",
      tags: ["Regression", "SHAP", "Operations", "Python"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/doordash_delivery_time_prediction",
    },
    {
      name: "ups_parcel_volume_forecasting",
      title: "UPS Parcel Volume Forecast",
      category: "analytics",
      description:
        "Hub-level parcel forecasting with weekly and holiday seasonality (Holt-Winters, SARIMAX), converted into a minimum-cost December staffing plan with linear programming.",
      language: "Jupyter Notebook",
      tags: ["Time Series", "SARIMAX", "PuLP", "Forecasting"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/ups_parcel_volume_forecasting",
    },
    {
      name: "aml-suspicious-activity-detection",
      title: "AML Suspicious Activity Detection",
      category: "risk",
      description:
        "SAR triage on 6k synthetic accounts. IsolationForest plus GBDT ranking reached precision@50 of 0.80 and cut rule-based reviews about 56% at a capacity frontier.",
      language: "Python",
      tags: ["AML", "GBDT", "IsolationForest", "Precision@k"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/aml-suspicious-activity-detection",
    },
    {
      name: "hospital-bed-capacity",
      title: "Hospital Bed Capacity",
      category: "analytics",
      description:
        "Length-of-stay and occupancy forecasting, bottleneck ranking, and a linear program for staffed beds, surge, overtime, and weekend discharge teams across a 14-day peak window.",
      language: "Jupyter Notebook",
      tags: ["Healthcare Ops", "Forecasting", "Linear Programming"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/hospital-bed-capacity",
    },
    {
      name: "VisionInspect-AI",
      title: "VisionInspect-AI",
      category: "ml",
      description:
        "Industrial computer-vision inspection across four surface classes. A five-model CNN tournament crowned ResNet50 at 98.61% accuracy, shipped as an interactive Streamlit app.",
      language: "Jupyter Notebook",
      tags: ["Computer Vision", "ResNet50", "Streamlit", "TensorFlow"],
      stars: 1,
      html_url: "https://github.com/workkrishnpatel/VisionInspect-AI",
    },
    {
      name: "research-intelligence-platform",
      title: "Research Intelligence Platform",
      category: "ai",
      description:
        "arXiv research intelligence with hybrid dense+sparse RAG, citation-grounded Q&A, literature reviews, and a groundedness evaluation harness.",
      language: "Python",
      tags: ["RAG", "FAISS", "LangChain", "Ollama"],
      stars: 1,
      html_url: "https://github.com/workkrishnpatel/research-intelligence-platform",
    },
  ];

  const BLURBS = {
    "airline-otp-turnaround":
      "Hub-and-spoke OTP diagnosis with delay-cost modeling, arrival-delay forecasts, and a 90-day buffer plus recovery plan.",
    "manufacturing-quality-cost":
      "Plant scrap-cost analysis with Pareto ranking, defect-risk modeling, and a quality-budget optimization for inspection spend.",
    "telecom-churn-save-program":
      "Telecom retention program: churn-risk ranking, CLV versus save-offer cost, and a budgeted offer mix.",
    "retail-promo-effectiveness":
      "Promo lift, price elasticity, and cannibalization, then a trade-budget mix that funds incremental margin.",
    "bank-stress-testing-loss-forecast":
      "Macro credit-loss forecasts under baseline and adverse paths, converted into an optimized provision and capital buffer plan.",
    "loan-default-early-warning":
      "Early delinquency cohorts, interpretable roll-risk modeling, and a collections budget allocated to cure offers.",
    "card-transaction-fraud-detection":
      "Imbalanced card-fraud ranking with velocity features, PR AUC, SHAP, and a cost-optimal alert threshold.",
    peloton_customer_churn_analysis:
      "Cohort retention, interpretable churn modeling, and ROI-based save offers under a fixed retention budget.",
    duolingo_learner_personas_clustering:
      "K-means learner personas with elbow, silhouette, and Davies-Bouldin checks, then product playbooks by segment.",
    "automl-agent":
      "Autonomous AutoML agent that selects, trains, tunes, and explains models with LangChain tool calling and Groq.",
    "autonomous-eda-agent":
      "Discovery-driven EDA agent that profiles, cleans, and visualizes datasets without a fixed pipeline.",
    "legal-risk-rag":
      "CUAD contract-risk classifier with TF-IDF features and retrieval-augmented clause Q&A.",
    "demand-forecast-rag":
      "Rossmann demand forecasting with lag features and XGBoost, plus RAG over distribution policy documents.",
    "log-anomaly-detection":
      "HDFS log anomaly detection with RNN, LSTM, and GRU; the champion LSTM reached a 99.95% F1-score.",
    "attrition-rag-explainer":
      "Attrition models logged as structured reports, then explained through LangChain, FAISS, and Groq RAG.",
  };

  const EXCLUDE = new Set([
    "workkrishnpatel",
    "AI-resume-editor-",
    "workkrishnpatel.github.io",
    "workkrishnpatel.github.io-",
  ]);

  const typedPhrases = [
    "Mathematical Modeling",
    "Machine Learning",
    "Data Analytics",
    "Statistical Computing",
    "Experiment Design",
  ];

  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const typedEl = document.getElementById("typed-text");
  const featuredRoot = document.getElementById("featured-projects");
  const liveRoot = document.getElementById("live-projects");
  const statusEl = document.getElementById("projects-status");
  const copyBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");
  const skillLangs = document.getElementById("skill-languages");
  const filterRoot = document.getElementById("project-filters");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const EMAIL = "work.krishnpatel@gmail.com";
  let activeFilter = "all";

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function startTyping() {
    if (!typedEl) return;
    if (reduceMotion.matches) {
      typedEl.textContent = typedPhrases.join(" · ");
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const phrase = typedPhrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
        setTimeout(tick, 70);
      } else {
        charIndex -= 1;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % typedPhrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      }
    };
    tick();
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function starIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 5.88 6.5.95-4.7 4.58 1.11 6.47L12 17.77l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.95L12 2.5z"/></svg>`;
  }

  function cleanDescription(text) {
    if (!text) return "";
    return String(text)
      .replace(/\s*Author:.*$/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function projectCard(repo, { curated = false } = {}) {
    const tags = curated ? repo.tags || [] : [repo.language].filter(Boolean);
    const desc =
      cleanDescription(repo.description) ||
      BLURBS[repo.name] ||
      "Public repository from my GitHub. Open the project for notebooks, code, and results.";
    const stars = repo.stargazers_count ?? repo.stars ?? 0;
    const title = repo.title || repo.name;
    const category = repo.category ? ` data-category="${escapeHtml(repo.category)}"` : "";

    return `
      <article class="glass-panel project-card"${category}>
        <div class="project-top">
          <h3 class="project-title">${escapeHtml(title)}</h3>
          <span class="project-stars">${starIcon()} ${stars}</span>
        </div>
        <p class="project-desc">${escapeHtml(desc)}</p>
        <ul class="project-tags">
          ${tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}
        </ul>
        <a class="project-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
          View on GitHub →
        </a>
      </article>
    `;
  }

  function renderFeatured() {
    if (!featuredRoot) return;
    const items =
      activeFilter === "all"
        ? FEATURED
        : FEATURED.filter((repo) => repo.category === activeFilter);
    if (!items.length) {
      featuredRoot.innerHTML = `<p class="projects-empty glass-panel">No featured projects in this filter.</p>`;
      return;
    }
    featuredRoot.innerHTML = items
      .map((repo) => projectCard(repo, { curated: true }))
      .join("");
  }

  function setStatus(text, kind) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.remove("ok", "err");
    if (kind) statusEl.classList.add(kind);
  }

  async function fetchRepos(perPage) {
    const res = await fetch(
      `https://api.github.com/users/workkrishnpatel/repos?sort=updated&per_page=${perPage}`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return res.json();
  }

  async function loadLiveRepos() {
    if (!liveRoot) return;
    liveRoot.innerHTML = Array.from({ length: 4 })
      .map(() => `<div class="glass-panel skeleton" aria-hidden="true"></div>`)
      .join("");
    setStatus("Syncing...");

    try {
      let repos;
      try {
        repos = await fetchRepos(100);
      } catch (primaryError) {
        repos = await fetchRepos(6);
        console.warn(primaryError);
      }

      const featuredNames = new Set(FEATURED.map((r) => r.name));
      const filtered = repos.filter(
        (r) => !r.fork && !EXCLUDE.has(r.name) && !featuredNames.has(r.name)
      );

      const languages = new Set();
      repos.forEach((r) => {
        if (r.language) languages.add(r.language);
      });
      mergeLanguageSkills(languages);

      const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
      FEATURED.forEach((item) => {
        if (byName[item.name]) {
          item.stars = byName[item.name].stargazers_count;
        }
      });
      renderFeatured();

      const display = (
        filtered.length
          ? filtered
          : repos.filter((r) => !r.fork && !EXCLUDE.has(r.name))
      ).slice(0, 8);

      if (!display.length) {
        liveRoot.innerHTML = `<p class="projects-empty glass-panel">No additional public repositories right now. Featured work above is the latest.</p>`;
        setStatus("Live", "ok");
        return;
      }

      liveRoot.innerHTML = display.map((repo) => projectCard(repo)).join("");
      setStatus("Live", "ok");
    } catch (err) {
      console.warn(err);
      liveRoot.innerHTML = `<p class="projects-error glass-panel">Couldn't reach the GitHub API right now. Featured projects above remain available offline.</p>`;
      setStatus("Offline fallback", "err");
    }
  }

  function mergeLanguageSkills(languages) {
    if (!skillLangs || !languages.size) return;
    const existing = new Set(
      [...skillLangs.querySelectorAll("li")].map((li) => li.textContent.trim())
    );
    languages.forEach((lang) => {
      if (!existing.has(lang)) {
        const li = document.createElement("li");
        li.textContent = lang;
        skillLangs.appendChild(li);
      }
    });
  }

  if (filterRoot) {
    filterRoot.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      activeFilter = button.dataset.filter;
      filterRoot.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.toggle("active", chip === button);
      });
      renderFeatured();
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Email copied to clipboard");
      } catch {
        const area = document.createElement("textarea");
        area.value = EMAIL;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
        showToast("Email copied to clipboard");
      }
    });
  }

  renderFeatured();
  startTyping();
  loadLiveRepos();
})();
