const SUPABASE_URL = "https://wiqippxsrgllmflwvkgi.supabase.co";
const SUPABASE_KEY = "sb_publishable_0rSi161fp6qiAo7tSz_Ysw_LNHbXPt2";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const grid = document.querySelector("#nominationGrid");

async function loadNominations() {
  grid.innerHTML = "<p>Загрузка номинаций...</p>";

  const { data: nominations, error } = await db
    .from("nominations")
    .select("id, slug, title, sort_order")
    .eq("is_active", true)
    .order("sort_order");

  if (error) {
    grid.innerHTML = "<p>Не удалось загрузить номинации.</p>";
    console.error(error);
    return;
  }

  grid.innerHTML = nominations.map((item, index) => `
    <article class="nomination-card ${
      item.slug === "king" || item.slug === "queen" ? "featured" : ""
    }">
      <span class="card-number">
        ${String(index + 1).padStart(2, "0")} / CATEGORY
      </span>
      <span class="card-symbol">✦</span>
      <h3>${escapeHTML(item.title)}</h3>
      <div class="candidate-list" id="candidates-${item.id}">
        Загрузка участников...
      </div>
    </article>
  `).join("");

  for (const item of nominations) {
    await loadCandidates(item.id);
  }
}

async function loadCandidates(nominationId) {
  const container = document.querySelector(
    `#candidates-${nominationId}`
  );

  const { data, error } = await db
    .from("candidates")
    .select("id, display_name, photo_url")
    .eq("nomination_id", nominationId)
    .eq("is_active", true)
    .order("sort_order");

  if (error) {
    container.textContent = "Не удалось загрузить участников.";
    console.error(error);
    return;
  }

  container.innerHTML = data.map(candidate => `
    <div class="candidate">
      ${
        candidate.photo_url
          ? `<img src="${escapeHTML(candidate.photo_url)}"
                  alt=""
                  class="candidate-photo">`
          : ""
      }
      <span>${escapeHTML(candidate.display_name)}</span>
    </div>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

loadNominations();