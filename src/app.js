const audioLanguages = ["Hindi", "English", "Original Language"];
const qualityOptions = ["720p", "1080p Full HD", "4K Ultra HD"];

const cinemaApi = {
  auth: {
    login: payload => Promise.resolve({ ok: true, flow: "secure-login", payload }),
    signup: payload => Promise.resolve({ ok: true, flow: "secure-signup", payload }),
    requestOtp: mobile => Promise.resolve({ ok: true, flow: "otp-verification", mobile })
  },
  movies: {
    list: () => Promise.resolve(movies),
    search: query => Promise.resolve(movies.filter(movie => movie.title.toLowerCase().includes(query.toLowerCase())))
  },
  subscriptions: {
    createUpiIntent: plan => `upi://pay?pa=7369075866@superyes&pn=Cinema&tn=${encodeURIComponent(plan)}%20Subscription&cu=INR`
  },
  admin: {
    resources: ["movies", "users", "subscriptions", "banners"]
  }
};

const movies = [
  { title: "Crimson Eclipse", industry: "Hollywood", genre: ["Action", "Thriller", "Sci-Fi"], rating: 9.2, progress: 74, year: 2026, cast: "Ava Sterling, Dev Rao, Kenji Mori", director: "Mira Voss", description: "A former space pilot uncovers a silent conspiracy while crossing neon cities, frozen moons, and a collapsing empire." },
  { title: "Mumbai Mirage", industry: "Bollywood", genre: ["Thriller", "Romance"], rating: 8.8, progress: 42, year: 2026, cast: "Riaan Kapoor, Isha Sen", director: "Kabir Anand", description: "A pianist and an investigator collide inside a rain-soaked mystery across the luxurious rooftops of Mumbai." },
  { title: "Rudra Velocity", industry: "Tollywood", genre: ["Action", "Drama"], rating: 9.0, progress: 18, year: 2025, cast: "Arjun Varma, Meera Dutt", director: "S. K. Reddy", description: "A fearless racer returns to his coastal city to dismantle a syndicate that controls every road." },
  { title: "Chennai Nocturne", industry: "Kollywood", genre: ["Horror", "Thriller"], rating: 8.7, progress: 0, year: 2026, cast: "Vikram Adhavan, Nila Raj", director: "Anu Krishnan", description: "A radio host discovers that every midnight call predicts a haunting before it happens." },
  { title: "Seoul Signal", industry: "Korean Cinema", genre: ["Sci-Fi", "Romance"], rating: 8.9, progress: 56, year: 2025, cast: "Ji Han, Min Seo", director: "Park Eun", description: "Two strangers communicate across timelines through a luxury apartment's broken smart mirror." },
  { title: "Sakura Drift", industry: "Japanese Cinema", genre: ["Animation", "Action"], rating: 9.4, progress: 0, year: 2026, cast: "Hana Ito, Ren Sato", director: "Akira Hayashi", description: "A young courier races through floating cities to deliver a message that can stop a war." },
  { title: "Shanghai Oracle", industry: "Chinese Cinema", genre: ["Thriller", "Mystery"], rating: 8.6, progress: 0, year: 2025, cast: "Li Wei, Chen Lin", director: "Zhao Ming", description: "An architect finds prophetic patterns hidden in the skyline of a city that never sleeps." },
  { title: "Andes Aurora", industry: "Worldwide", genre: ["Adventure", "Drama"], rating: 8.5, progress: 33, year: 2024, cast: "Lucia Mar, Mateo Cruz", director: "Elena Rojas", description: "A mountaineer follows luminous storms to find a lost observatory above the clouds." },
  { title: "Velvet Heist", industry: "Hollywood", genre: ["Comedy", "Action"], rating: 8.3, progress: 0, year: 2025, cast: "Noah Vale, Priya Mehta", director: "Julian Cross", description: "A crew of elegant misfits steals back stolen art during the world's most secure gala." },
  { title: "Kolkata Rain", industry: "Bollywood", genre: ["Romance", "Drama"], rating: 8.4, progress: 0, year: 2026, cast: "Aarav Bose, Tara Nair", director: "Nandita Roy", description: "A letterpress artist and a chef rediscover love during a monsoon festival." },
  { title: "Dravidian Star", industry: "South Indian Cinema", genre: ["Sci-Fi", "Action"], rating: 9.1, progress: 21, year: 2026, cast: "Karthik Dev, Sana Rao", director: "Pranav Iyer", description: "A scientist builds a solar engine that turns into the planet's most wanted weapon." },
  { title: "Arctic Lullaby", industry: "Worldwide", genre: ["Horror", "Mystery"], rating: 8.2, progress: 0, year: 2025, cast: "Freya Holt, Omar Nadir", director: "Nora Klein", description: "Researchers at a polar station hear an ancient song under the ice." }
];

const sections = [
  ["Trending Movies", "trending", movie => movie.rating >= 8.8],
  ["Popular Worldwide", "worldwide", movie => ["Worldwide", "Korean Cinema", "Japanese Cinema", "Chinese Cinema"].includes(movie.industry)],
  ["Latest Releases", "latest", movie => movie.year >= 2026],
  ["Top Rated Movies", "top-rated", movie => movie.rating >= 9],
  ["Hollywood Movies", "hollywood", movie => movie.industry === "Hollywood"],
  ["Bollywood Movies", "bollywood", movie => movie.industry === "Bollywood"],
  ["South Indian Movies", "south", movie => ["Tollywood", "Kollywood", "South Indian Cinema"].includes(movie.industry)],
  ["Action · Thriller · Comedy · Sci-Fi · Horror · Romance · Animation", "genres", movie => movie.genre.some(genre => ["Action", "Thriller", "Comedy", "Sci-Fi", "Horror", "Romance", "Animation"].includes(genre))],
  ["Continue Watching", "continue", movie => movie.progress > 0],
  ["Recommended for You", "recommended", movie => movie.rating > 8.4]
];

const contentSections = document.querySelector("#contentSections");
const resultBox = document.querySelector("#searchResults");
const searchInput = document.querySelector("#searchInput");
const detail = document.querySelector("#movie-detail");

function gradientFor(index) {
  const gradients = [
    "linear-gradient(135deg, #631017, #0d0d13 56%, #b9b9c5)",
    "linear-gradient(135deg, #2a0709, #12121f 48%, #742fff)",
    "linear-gradient(135deg, #500c15, #141414 52%, #d7d7df)",
    "linear-gradient(135deg, #071419, #551018 55%, #ff344d)",
    "linear-gradient(135deg, #141414, #22101a 52%, #00e5ff)",
    "linear-gradient(135deg, #21070c, #080808 54%, #ffbd59)"
  ];
  return gradients[index % gradients.length];
}

function movieCard(movie, index) {
  return `<article class="movie-card spotlight" style="--poster:${gradientFor(index)}" data-open-detail="${movie.title}" tabindex="0">
    <div class="movie-card__poster">
      <span class="movie-card__quality">${qualityOptions[2]}</span>
      <button aria-label="Add ${movie.title} to favorites">♡</button>
      ${movie.progress ? `<div class="progress"><span style="width:${movie.progress}%"></span></div>` : ""}
    </div>
    <div class="movie-card__body">
      <strong>${movie.title}</strong>
      <span>${movie.industry} · ${movie.year}</span>
      <small>★ ${movie.rating} · ${movie.genre.slice(0, 2).join(" / ")}</small>
    </div>
  </article>`;
}

function renderSections() {
  contentSections.innerHTML = sections.map(([title, id, filter]) => {
    const picked = movies.filter(filter);
    return `<section class="rail" id="${id}" aria-labelledby="${id}Title">
      <div class="section-head">
        <div><p class="eyebrow">Cinema collection</p><h2 id="${id}Title">${title}</h2></div>
        <button class="btn btn--glass">View All</button>
      </div>
      <div class="rail__scroller">${picked.map(movieCard).join("")}</div>
    </section>`;
  }).join("");
}

function openDetail(title) {
  const movie = movies.find(item => item.title === title) || movies[0];
  document.querySelector("#detailTitle").textContent = movie.title;
  document.querySelector("#detailRating").textContent = movie.rating;
  document.querySelector("#detailDescription").textContent = movie.description;
  document.querySelector("#detailCast").textContent = movie.cast;
  document.querySelector("#detailDirector").textContent = movie.director;
  document.querySelector("#detailTags").innerHTML = [...movie.genre, movie.industry, ...audioLanguages].map(tag => `<span>${tag}</span>`).join("");
  document.querySelector("#detailPoster").style.background = gradientFor(movies.indexOf(movie));
  detail.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderSearch(query = "") {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    resultBox.innerHTML = "";
    resultBox.classList.remove("active");
    return;
  }
  const results = movies.filter(movie => `${movie.title} ${movie.industry} ${movie.genre.join(" ")} ${movie.cast}`.toLowerCase().includes(normalized)).slice(0, 6);
  resultBox.innerHTML = results.length ? results.map(movie => `<button data-open-detail="${movie.title}"><strong>${movie.title}</strong><span>${movie.industry} · ★ ${movie.rating}</span></button>`).join("") : `<p>No movie found. Try Hollywood, Bollywood, Korean, Action, Romance.</p>`;
  resultBox.classList.add("active");
}

function setupInteractions() {
  document.body.addEventListener("click", event => {
    const detailTarget = event.target.closest("[data-open-detail]");
    if (detailTarget) openDetail(detailTarget.dataset.openDetail);

    const authTarget = event.target.closest("[data-auth]");
    if (authTarget) openAuth(authTarget.dataset.auth);

    const paymentTarget = event.target.closest("[data-pay]");
    if (paymentTarget) {
      const plan = paymentTarget.dataset.pay;
      document.querySelector("#upiLink").href = cinemaApi.subscriptions.createUpiIntent(plan);
      document.querySelector("#payment").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  searchInput.addEventListener("input", event => renderSearch(event.target.value));
  document.querySelectorAll(".spotlight").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });
  document.querySelector("#themeToggle").addEventListener("click", () => document.documentElement.classList.toggle("light"));
  document.querySelectorAll("[data-tab]").forEach(tab => tab.addEventListener("click", () => switchAuth(tab.dataset.tab)));
  window.addEventListener("load", () => setTimeout(() => document.querySelector("#loader").classList.add("hidden"), 450));
}

function openAuth(mode) {
  document.querySelector("#authDialog").showModal();
  switchAuth(mode);
}

function switchAuth(mode) {
  const titles = { login: "Welcome back", signup: "Create your Cinema account", forgot: "Reset your password", otp: "Verify OTP" };
  document.querySelector("#authTitle").textContent = titles[mode] || titles.login;
  document.querySelectorAll("[data-tab]").forEach(tab => tab.classList.toggle("active", tab.dataset.tab === mode));
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js").catch(() => undefined);
}

renderSections();
setupInteractions();
openDetail("Crimson Eclipse");
