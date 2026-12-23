---
layout: default
title: History
permalink: /history/
---

<section class="content-section" aria-labelledby="history-title">
  <div class="section-heading">
    <p class="section-kicker">League Archive</p>
    <h1 id="history-title">League History</h1>
    <p>Select a season to view its archive. Details will be added to each season page.</p>
  </div>
  {%- assign seasons = site.seasons -%}
  {%- if seasons -%}
  <ol class="season-timeline" aria-label="League seasons">
    {%- assign seasons = seasons | sort: "order" | reverse -%}
    {%- for season in seasons %}
    <li class="season-timeline-item{% if season.current %} is-current{% endif %}">
      <a class="season-card" href="{% if season.current %}{{ '/standings/' | relative_url }}{% else %}{{ season.url | relative_url }}{% endif %}"{% if season.current %} aria-current="true"{% endif %}>
        <span class="season-card-period">{{ season.name }} {{ season.year }}</span>
        {%- if season.current %}
        <span class="season-card-badge">Current season</span>
        {%- else %}
        <span class="season-card-link">View archive <span aria-hidden="true">→</span></span>
        {%- endif %}
      </a>
    </li>
    {%- endfor %}
  </ol>
  {%- else %}
  <p class="empty-state">Season archives are temporarily unavailable. Please try again shortly.</p>
  {%- endif %}
</section>
