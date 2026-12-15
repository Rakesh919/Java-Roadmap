(() => {
  "use strict";

  const STORAGE_KEY = "javaPrep.v2";
  const LEGACY_KEY = "javaTrackV1";
  const CONFIDENCE = new Set(["L", "M", "H"]);
  const LEVELS = ["Rookie", "Coder", "Builder", "Engineer", "Senior-ready", "Interview ready"];
  const CATEGORY_ICONS = ["☕", "🌱", "🧬", "🗄️", "⚡", "🐳", "📨", "🧩", "🔐", "🛠️", "🚀"];
  const byId = (id) => document.getElementById(id);

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.JAVA_PREP_DATA;
    const app = byId("app");
    const errorPanel = byId("app-error");
    const knownTopics = [];
    const topicsById = new Map();
    const rowsById = new Map();
    const notice = byId("app-notice");

    const showError = (message) => {
      byId("error-message").textContent = message;
      errorPanel.hidden = false;
      app.hidden = true;
      byId("category-nav").hidden = true;
      document.querySelector(".tracker-tools").hidden = true;
      byId("empty-state").hidden = true;
    };

    if (!Array.isArray(data) || data.length === 0) {
      showError("The topic data file is missing or invalid. Please reload the page.");
      return;
    }

    data.forEach((category, categoryIndex) => {
      if (!Array.isArray(category) || !Array.isArray(category[1])) {
        showError("The topic data is incomplete. Please reload the page.");
        return;
      }
      category[1].forEach((group, groupIndex) => {
        if (!Array.isArray(group) || typeof group[1] !== "string") {
          showError("The topic data is incomplete. Please reload the page.");
          return;
        }
        group[1].split("|").forEach((title, topicIndex) => {
          const id = `${categoryIndex}-${groupIndex}-${topicIndex}`;
          const topic = {
            id,
            title,
            categoryIndex,
            categoryName: category[0],
            groupIndex,
            groupName: group[0],
            isNew: category[0].startsWith("NEW:")
          };
          knownTopics.push(topic);
          topicsById.set(id, topic);
        });
      });
    });
    if (errorPanel.hidden === false) return;

    const validDate = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
    const cleanProgress = (saved) => {
      const progress = {};
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) return progress;
      Object.entries(saved).forEach(([id, value]) => {
        if (!topicsById.has(id) || !Array.isArray(value) || value.length < 2) return;
        const confidence = CONFIDENCE.has(value[1]) ? value[1] : "";
        const done = value[0] === true || value[0] === 1;
        if (done || confidence) progress[id] = [done, confidence];
      });
      return progress;
    };
    const readSavedState = () => {
      let stored;
      try {
        stored = localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        console.warn("Could not read saved tracker progress.", error);
        notice.hidden = false;
        notice.textContent = "Saved progress could not be read; the tracker is using safe defaults.";
      }
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.version === 2 && parsed.progress &&
              typeof parsed.progress === "object" && !Array.isArray(parsed.progress)) {
            return {
              progress: cleanProgress(parsed.progress),
              activityDays: Array.isArray(parsed.activityDays)
                ? [...new Set(parsed.activityDays.filter(validDate))].slice(-60)
                : []
            };
          }
        } catch (error) {
          console.warn("Could not parse saved tracker progress.", error);
          notice.hidden = false;
          notice.textContent = "Saved progress was corrupted; the tracker is recovering from the previous save.";
        }
      }
      try {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
          try {
            const parsedLegacy = JSON.parse(legacy);
            return { progress: cleanProgress(parsedLegacy), activityDays: [] };
          } catch (error) {
            console.warn("Could not migrate legacy tracker progress.", error);
            notice.hidden = false;
            notice.textContent = "Older saved progress was unreadable; the tracker is using safe defaults.";
          }
        }
      } catch (error) {
        console.warn("Could not access legacy tracker progress.", error);
        notice.hidden = false;
        notice.textContent = "Saved progress could not be accessed; the tracker is using safe defaults.";
      }
      return { progress: {}, activityDays: [] };
    };

    const savedState = readSavedState();
    const state = {
      progress: savedState.progress,
      activityDays: savedState.activityDays,
      category: -1,
      filter: "all",
      search: "",
      allExpanded: true,
      stats: null
    };
    const progressValue = (id) => state.progress[id] || [false, ""];
    const categoryDetails = (index) => app.querySelector(`details[data-category="${index}"]`);

    const escapeHTML = (value) => value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
    const rowMarkup = (topic) => `
      <div class="topic-row" data-id="${topic.id}">
        <label class="topic-check" for="check-${topic.id}">
          <input id="check-${topic.id}" type="checkbox" aria-label="Mark ${escapeHTML(topic.title)} done">
          <span class="custom-check" aria-hidden="true"></span>
          <span class="topic-title">${escapeHTML(topic.title)}</span>
          ${topic.isNew ? '<span class="new-badge">NEW</span>' : ""}
        </label>
        <div class="confidence-control" role="group" aria-label="Confidence for ${escapeHTML(topic.title)}">
          <button type="button" data-confidence="L" aria-label="Low confidence" aria-pressed="false">Low</button>
          <button type="button" data-confidence="M" aria-label="Medium confidence" aria-pressed="false">Med</button>
          <button type="button" data-confidence="H" aria-label="High confidence" aria-pressed="false">High</button>
        </div>
      </div>`;
    const categoryMarkup = data.map((category, categoryIndex) => {
      const groupsMarkup = category[1].map((group, groupIndex) => {
        const rowsMarkup = group[1].split("|").map((title, topicIndex) =>
          rowMarkup(topicsById.get(`${categoryIndex}-${groupIndex}-${topicIndex}`))
        ).join("");
        return `<section class="topic-group"><h3>${escapeHTML(group[0])}</h3>${rowsMarkup}</section>`;
      }).join("");
      return `<details class="category-card" data-category="${categoryIndex}" open>
        <summary aria-expanded="true">
          <span class="category-chevron" aria-hidden="true">›</span>
          <span class="category-title">${escapeHTML(category[0])}</span>
          <span class="category-count"></span>
          <span class="category-progress" aria-hidden="true"><i></i></span>
        </summary>
        <div class="category-body">${groupsMarkup}</div>
      </details>`;
    }).join("");
    app.innerHTML = `${categoryMarkup}`;
    knownTopics.forEach((topic) => {
      rowsById.set(topic.id, app.querySelector(`.topic-row[data-id="${topic.id}"]`));
    });

    byId("heat-grid").innerHTML = knownTopics.map((topic) =>
      `<button class="heat-cell" type="button" data-topic="${topic.id}" title="${escapeHTML(topic.title)}" aria-label="${escapeHTML(topic.title)}: pending"></button>`
    ).join("");
    byId("category-nav").innerHTML = `<button type="button" class="category-chip on" data-category="-1" aria-pressed="true">
      <b aria-hidden="true">✦</b><span>All topics</span><em>${knownTopics.length}</em>
    </button>` + data.map((category, index) => `
      <button type="button" class="category-chip" data-category="${index}" aria-pressed="false">
        <b aria-hidden="true">${CATEGORY_ICONS[index] || "•"}</b>
        <span>${escapeHTML(category[0].replace(/ \(\d+%\)/, ""))}</span>
        <em></em>
      </button>`).join("");

    const persist = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          version: 2,
          progress: state.progress,
          activityDays: state.activityDays
        }));
      } catch (error) {
        console.warn("Could not save tracker progress.", error);
        notice.hidden = false;
        notice.textContent = "Progress could not be saved in this browser. Check your storage settings.";
      }
    };
    persist();

    const todayKey = () => {
      const date = new Date();
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    };
    const calculateStats = () => {
      let done = 0;
      let xp = 0;
      const confidence = { L: 0, M: 0, H: 0 };
      knownTopics.forEach((topic) => {
        const [isDone, rating] = progressValue(topic.id);
        if (isDone) {
          done += 1;
          xp += 10 + (rating === "M" ? 5 : rating === "H" ? 10 : 0);
        }
        if (rating) confidence[rating] += 1;
      });
      const levelIndex = Math.min(LEVELS.length - 1, Math.floor(xp / 500));
      const levelStart = levelIndex * 500;
      const levelEnd = levelIndex === LEVELS.length - 1 ? knownTopics.length * 20 : levelStart + 500;
      const nextTopic = knownTopics.find((topic) => !progressValue(topic.id)[0]);
      const daySet = new Set(state.activityDays);
      let streak = 0;
      const cursor = new Date();
      if (!daySet.has(todayKey())) cursor.setDate(cursor.getDate() - 1);
      while (streak < 60) {
        const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
        if (!daySet.has(key)) break;
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      return {
        total: knownTopics.length,
        done,
        xp,
        confidence,
        levelIndex,
        levelStart,
        levelEnd,
        nextTopic,
        streak,
        percent: knownTopics.length ? done / knownTopics.length * 100 : 0
      };
    };
    const highlight = (element, text, query) => {
      if (!query) {
        element.textContent = text;
        return;
      }
      const lower = text.toLocaleLowerCase();
      const term = query.toLocaleLowerCase();
      const index = lower.indexOf(term);
      if (index < 0) {
        element.textContent = text;
        return;
      }
      element.innerHTML = `${escapeHTML(text.slice(0, index))}<mark>${escapeHTML(text.slice(index, index + query.length))}</mark>${escapeHTML(text.slice(index + query.length))}`;
    };
    const updateCategoryCounts = (stats) => {
      data.forEach((category, categoryIndex) => {
        const topics = knownTopics.filter((topic) => topic.categoryIndex === categoryIndex);
        const done = topics.filter((topic) => progressValue(topic.id)[0]).length;
        const detail = categoryDetails(categoryIndex);
        detail.querySelector(".category-count").textContent = `${done}/${topics.length}`;
        detail.querySelector(".category-progress i").style.width = `${topics.length ? done / topics.length * 100 : 0}%`;
        const chip = byId("category-nav").querySelector(`[data-category="${categoryIndex}"]`);
        chip.querySelector("em").textContent = `${done}/${topics.length}`;
      });
    };
    const render = () => {
      const stats = calculateStats();
      state.stats = stats;
      const percentage = stats.percent > 0 && stats.percent < 1
        ? `${stats.percent.toFixed(1)}%`
        : `${Math.round(stats.percent)}%`;
      byId("progress-summary").textContent = `${stats.done}/${stats.total} done · ${percentage}`;
      const levelPercent = stats.levelEnd > stats.levelStart
        ? Math.min(100, (stats.xp - stats.levelStart) / (stats.levelEnd - stats.levelStart) * 100)
        : 100;
      byId("level-badge").textContent = `LVL ${stats.levelIndex + 1} · ${LEVELS[stats.levelIndex]}`;
      byId("xp-label").textContent = `${stats.xp} XP · ${stats.levelEnd - stats.xp} to next level`;
      byId("xp-bar").style.width = `${levelPercent}%`;
      const xpTrack = document.querySelector(".xp-track");
      xpTrack.setAttribute("aria-valuenow", String(Math.round(levelPercent)));
      byId("next-quest").innerHTML = stats.nextTopic
        ? `Next quest <span aria-hidden="true">→</span> <strong>${escapeHTML(stats.nextTopic.title)}</strong>`
        : "Next quest: all topics complete. Incredible work!";
      byId("stats").innerHTML = `
        <div class="stat-card"><span>Done</span><strong>${stats.done}<small>/${stats.total}</small></strong></div>
        <div class="stat-card"><span>Low confidence</span><strong class="status-low">${stats.confidence.L}</strong></div>
        <div class="stat-card"><span>Medium confidence</span><strong class="status-mid">${stats.confidence.M}</strong></div>
        <div class="stat-card"><span>High confidence</span><strong class="status-high">${stats.confidence.H}</strong></div>
        <div class="stat-card"><span>Streak</span><strong>${stats.streak}<small> day${stats.streak === 1 ? "" : "s"}</small></strong></div>`;

      const focus = knownTopics.filter((topic) => !progressValue(topic.id)[0]).slice(0, 3);
      byId("focus-list").innerHTML = focus.length
        ? focus.map((topic, index) => `<button type="button" class="focus-topic" data-topic="${topic.id}"><span>${index + 1}</span>${escapeHTML(topic.title)}</button>`).join("")
        : '<p class="focus-complete">Everything is checked off. Time to celebrate.</p>';

      knownTopics.forEach((topic) => {
        const row = rowsById.get(topic.id);
        const [done, rating] = progressValue(topic.id);
        row.querySelector('input[type="checkbox"]').checked = done;
        row.classList.toggle("is-done", done);
        row.classList.toggle("confidence-low", rating === "L");
        row.classList.toggle("confidence-medium", rating === "M");
        row.classList.toggle("confidence-high", rating === "H");
        row.querySelectorAll("[data-confidence]").forEach((button) => {
          const active = rating === button.dataset.confidence;
          button.classList.toggle("selected", active);
          button.setAttribute("aria-pressed", String(active));
        });
        highlight(row.querySelector(".topic-title"), topic.title, state.search);
        const heatCell = byId("heat-grid").querySelector(`[data-topic="${topic.id}"]`);
        const status = done ? "done" : rating === "L" ? "low confidence" : rating === "M" ? "medium confidence" : rating === "H" ? "high confidence" : "pending";
        heatCell.className = `heat-cell${done && !rating ? " is-done" : ""}${rating ? ` confidence-${rating}` : ""}`;
        heatCell.setAttribute("aria-label", `${topic.title}: ${status}`);
      });

      let visibleCount = 0;
      data.forEach((category, categoryIndex) => {
        const detail = categoryDetails(categoryIndex);
        let categoryVisible = false;
        detail.querySelectorAll(".topic-group").forEach((group) => {
          let groupVisible = false;
          group.querySelectorAll(".topic-row").forEach((row) => {
            const topic = topicsById.get(row.dataset.id);
            const [done, rating] = progressValue(topic.id);
            const categoryMatch = state.category < 0 || state.category === topic.categoryIndex;
            const searchMatch = !state.search || topic.title.toLocaleLowerCase().includes(state.search.toLocaleLowerCase());
            const filterMatch = state.filter === "all" ||
              (state.filter === "todo" && !done) ||
              (state.filter === "done" && done) ||
              (state.filter === "low" && rating === "L");
            const visible = categoryMatch && searchMatch && filterMatch;
            row.hidden = !visible;
            if (visible) {
              groupVisible = true;
              visibleCount += 1;
            }
          });
          group.hidden = !groupVisible;
          categoryVisible ||= groupVisible;
        });
        detail.hidden = !categoryVisible;
      });
      byId("empty-state").hidden = visibleCount > 0;
      byId("category-nav").querySelectorAll(".category-chip").forEach((chip) => {
        const active = Number(chip.dataset.category) === state.category;
        chip.classList.toggle("on", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-filter]").forEach((button) => {
        const active = button.dataset.filter === state.filter;
        button.classList.toggle("on", active);
        button.setAttribute("aria-pressed", String(active));
      });
      updateCategoryCounts(stats);
    };

    const jumpToTopic = (id) => {
      const topic = topicsById.get(id);
      if (!topic) return;
      state.category = topic.categoryIndex;
      state.filter = "all";
      state.search = "";
      byId("search-input").value = "";
      render();
      const detail = categoryDetails(topic.categoryIndex);
      detail.open = true;
      detail.querySelector("summary").setAttribute("aria-expanded", "true");
      const row = rowsById.get(id);
      row.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      row.classList.add("topic-highlight");
      row.querySelector("input").focus({ preventScroll: true });
      window.setTimeout(() => row.classList.remove("topic-highlight"), 1800);
    };

    byId("category-nav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      state.category = Number(button.dataset.category);
      if (state.category >= 0) {
        const detail = categoryDetails(state.category);
        detail.open = true;
      }
      render();
    });
    byId("app").addEventListener("change", (event) => {
      const checkbox = event.target.closest('input[type="checkbox"]');
      if (!checkbox) return;
      const row = checkbox.closest(".topic-row");
      const [wasDone, rating] = progressValue(row.dataset.id);
      const nowDone = checkbox.checked;
      state.progress[row.dataset.id] = [nowDone, rating];
      if (nowDone && !wasDone) {
        state.activityDays = [...new Set([...state.activityDays, todayKey()])].slice(-60);
      }
      persist();
      render();
    });
    byId("app").addEventListener("click", (event) => {
      const button = event.target.closest("[data-confidence]");
      if (!button) return;
      const row = button.closest(".topic-row");
      const [done, current] = progressValue(row.dataset.id);
      const rating = current === button.dataset.confidence ? "" : button.dataset.confidence;
      if (done || rating) state.progress[row.dataset.id] = [done, rating];
      else delete state.progress[row.dataset.id];
      persist();
      render();
    });
    byId("app").addEventListener("toggle", (event) => {
      if (event.target.matches("details[data-category]")) {
        event.target.querySelector("summary").setAttribute("aria-expanded", String(event.target.open));
        state.allExpanded = [...app.querySelectorAll("details[data-category]")].every((detail) => detail.open);
        byId("expand-button").textContent = state.allExpanded ? "Collapse all" : "Expand all";
        byId("expand-button").setAttribute("aria-label", state.allExpanded ? "Collapse all categories" : "Expand all categories");
      }
    }, true);
    const closeTimers = new WeakMap();
    byId("app").addEventListener("click", (event) => {
      const summary = event.target.closest("details[data-category] > summary");
      if (!summary) return;
      const detail = summary.parentElement;
      if (!detail.open) return;
      event.preventDefault();
      window.clearTimeout(closeTimers.get(detail));
      detail.classList.add("is-closing");
      closeTimers.set(detail, window.setTimeout(() => {
        detail.open = false;
        detail.classList.remove("is-closing");
        summary.setAttribute("aria-expanded", "false");
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200));
    });
    byId("heat-grid").addEventListener("click", (event) => {
      const cell = event.target.closest("[data-topic]");
      if (cell) jumpToTopic(cell.dataset.topic);
    });
    byId("focus-list").addEventListener("click", (event) => {
      const button = event.target.closest("[data-topic]");
      if (button) jumpToTopic(button.dataset.topic);
    });
    byId("continue-button").addEventListener("click", () => {
      const next = knownTopics.find((topic) => !progressValue(topic.id)[0]);
      if (next) jumpToTopic(next.id);
    });
    let searchTimer;
    byId("search-input").addEventListener("input", (event) => {
      window.clearTimeout(searchTimer);
      const value = event.target.value;
      searchTimer = window.setTimeout(() => {
        state.search = value.trim();
        render();
      }, 120);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        byId("search-input").focus();
      }
    });
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        render();
      });
    });
    byId("clear-filters").addEventListener("click", () => {
      state.category = -1;
      state.filter = "all";
      state.search = "";
      byId("search-input").value = "";
      render();
    });

    byId("expand-button").addEventListener("click", () => {
      state.allExpanded = !state.allExpanded;
      app.querySelectorAll("details[data-category]").forEach((detail) => {
        detail.open = state.allExpanded;
        detail.querySelector("summary").setAttribute("aria-expanded", String(state.allExpanded));
      });
      byId("expand-button").textContent = state.allExpanded ? "Collapse all" : "Expand all";
      byId("expand-button").setAttribute("aria-label", state.allExpanded ? "Collapse all categories" : "Expand all categories");
    });
    byId("reset-button").addEventListener("click", () => {
      if (!window.confirm("Reset all topic ticks, confidence ratings, and streak history? This cannot be undone.")) return;
      state.progress = {};
      state.activityDays = [];
      persist();
      render();
      notice.hidden = false;
      notice.textContent = "Tracker progress has been reset.";
    });
    byId("export-button").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({
        version: 2,
        progress: state.progress,
        activityDays: state.activityDays
      }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "java-prep-progress.json";
      link.click();
      URL.revokeObjectURL(url);
      notice.hidden = false;
      notice.textContent = "Progress exported as java-prep-progress.json.";
    });
    byId("import-button").addEventListener("click", () => byId("import-file").click());
    byId("import-file").addEventListener("change", async (event) => {
      const [file] = event.target.files;
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || parsed.version !== 2 || !parsed.progress ||
            typeof parsed.progress !== "object" || Array.isArray(parsed.progress)) {
          throw new Error("This file is not a supported Java Prep progress export.");
        }
        state.progress = cleanProgress(parsed.progress);
        state.activityDays = Array.isArray(parsed.activityDays)
          ? [...new Set(parsed.activityDays.filter(validDate))].slice(-60)
          : [];
        persist();
        render();
        notice.hidden = false;
        notice.textContent = "Progress imported successfully.";
      } catch (error) {
        console.warn("Could not import tracker progress.", error);
        notice.hidden = false;
        notice.textContent = `Import failed: ${error.message}`;
      } finally {
        event.target.value = "";
      }
    });

    render();
  });
})();
