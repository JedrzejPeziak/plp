---
layout: default
title: History
permalink: /history/
---

<section class="content-section" aria-labelledby="history-title">
  <div class="section-heading">
    <p class="section-kicker">{% include localized-text.html key="history_kicker" %}</p>
    <h1 id="history-title">{% include localized-text.html key="history_title" %}</h1>
    <p>{% include localized-text.html key="history_intro" %}</p>
  </div>
  {%- assign seasons = site.seasons -%}
  {%- if seasons -%}
  <ol class="season-timeline" data-language-aria-pl="{{ site.data.translations.pl.season_list_aria | escape }}" data-language-aria-en="{{ site.data.translations.en.season_list_aria | escape }}">
    {%- assign seasons = seasons | sort: "order" | reverse -%}
    {%- for season in seasons %}
    <li class="season-timeline-item{% if season.current %} is-current{% endif %}">
      <a class="season-card" href="{% if season.current %}{{ '/standings/' | relative_url }}{% else %}{{ season.url | relative_url }}{% endif %}"{% if season.current %} aria-current="true"{% endif %}>
{% assign season_translation = site.data.translations.seasons[season.name] %}
        <span class="season-card-period"><span lang="pl">{{ season_translation.pl | escape }} {{ season.year }}</span><span lang="en">{{ season_translation.en | escape }} {{ season.year }}</span></span>
        {%- if season.current %}
        <span class="season-card-badge">{% include localized-text.html key="current_season_badge" %}</span>
        {%- else %}
        <span class="season-card-link">{% include localized-text.html key="view_archive" %} <span aria-hidden="true">→</span></span>
        {%- endif %}
      </a>
    </li>
    {%- endfor %}
  </ol>
  {%- else %}
  <p class="empty-state">{% include localized-text.html key="season_archives_unavailable" %}</p>
  {%- endif %}
</section>
