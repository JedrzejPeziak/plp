---
layout: default
title: Standings
permalink: /standings/
---

<section class="content-section" aria-labelledby="standings-title">
  <nav class="standings-submenu" aria-label="Sekcje strony standings">
    <a href="#standings-section">Standings</a>
    <a href="#metagame-section">Metagame</a>
    <a href="#matchups-section">Matchups</a>
  </nav>

  <div class="section-heading" id="standings-section">
    <h1 id="standings-title">Standings</h1>
    <p>Current standings and match results.</p>
  </div>
  <div class="spreadsheet-wrapper">
    <iframe
      class="spreadsheet-frame"
      src="https://docs.google.com/spreadsheets/d/1X1UJqFy4SGVP24n0-TZy5Jopr-5poTrR6hhjChRSO_0/preview"
      title="Tabela wyników Poznańskiej Ligi Paupera"
      loading="lazy"
      allowfullscreen>
    </iframe>
  </div>

  <br>

  <div class="section-heading" id="metagame-section">
    <h1>Metagame</h1>
    <p>Covers meetup #1 and #2 of current season</p>
    <p>Date of update - 28/12/2026</p>
  </div>
  <div class="chart-wrapper">
    <iframe
      class="chart-frame"
      src="{{ '/assets/images/meta.html' | relative_url }}"
      title="Interaktywny wykres metagame"
      loading="lazy"
      scrolling="yes"
      allowfullscreen>
    </iframe>
  </div>

  <div class="section-heading matchups-heading" id="matchups-section">
    <h1 id="matchups-title">Matchups</h1>
    <p>Covers meetup #1 and #2 of current season</p>
    <p>Date of update - 28/12/2026</p>
  </div>
  <div class="matchups-wrapper">
    <iframe
      class="matchups-frame"
      src="{{ '/assets/images/matchups.html' | relative_url }}"
      title="Interaktywna tabela matchupów"
      loading="lazy"
      scrolling="yes"
      allowfullscreen>
    </iframe>
  </div>
</section>

<style>
  .spreadsheet-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    padding-top: 56.25%; /* 16:9 aspect ratio */
  }

  .spreadsheet-frame {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  .chart-heading {
    margin-top: 48px;
  }

  .chart-wrapper {
    width: min(950px, calc(100vw - 40px));
    margin-left: 50%;
    transform: translateX(-50%);
    overflow: hidden;
    border: 1px solid var(--line);
    background: var(--white);
  }

  .chart-frame {
    display: block;
    width: 950px;
    height: 700px;
    transform-origin: top left;
    overflow: hidden;
    border: 0;
  }

  .matchups-heading {
    margin-top: 48px;
  }

  .matchups-wrapper {
    width: min(1000px, calc(100vw - 40px));
    margin-left: 50%;
    transform: translateX(-50%);
    overflow: hidden;
    border: 1px solid var(--line);
    background: var(--white);
  }

  .matchups-frame {
    display: block;
    width: 1000px;
    height: 900px;
    transform-origin: top left;
    overflow: hidden;
    border: 0;
  }

  @media (max-width: 640px) {
    .chart-heading {
      margin-top: 36px;
    }

    .chart-frame {
      height: 700px;
    }

    .matchups-heading {
      margin-top: 36px;
    }

    .matchups-frame {
      height: 900px;
    }
  }

  .standings-submenu {
    position: sticky;
    top: 12px;
    z-index: 20;
    display: flex;
    width: 100%;
    gap: 8px;
    margin: 0 0 32px;
    padding: 8px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 4px 16px rgba(21, 53, 84, 0.08);
  }

  .standings-submenu a {
    flex: 1;
    padding: 11px 12px;
    text-align: center;
    color: var(--ink);
    background: var(--paper);
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
  }

  .standings-submenu a:hover,
  .standings-submenu a:focus-visible {
    color: var(--ink);
    background: var(--yellow);
  }

  #standings-section,
  #metagame-section,
  #matchups-section {
    scroll-margin-top: 84px;
  }
</style>

<script>
  (() => {
    const charts = [
      { wrapper: document.querySelector(".chart-wrapper"), frame: document.querySelector(".chart-frame"), width: 950, height: 700 },
      { wrapper: document.querySelector(".matchups-wrapper"), frame: document.querySelector(".matchups-frame"), width: 1000, height: 900 }
    ];

    function scaleCharts() {
      for (const chart of charts) {
        const scale = Math.min(1, chart.wrapper.clientWidth / chart.width);
        chart.frame.style.transform = `scale(${scale})`;
        chart.wrapper.style.height = `${chart.height * scale + 2}px`;
      }
    }

    window.addEventListener("resize", scaleCharts);
    scaleCharts();
  })();
</script>