---
layout: default
title: Home
---

<section class="hero" aria-labelledby="hero-title">
  <div class="hero-copy">
    <p class="eyebrow">{% include localized-text.html key="home_kicker" %}</p>
    <h1 id="hero-title">{% include localized-text.html key="league_name" %}</h1>
    <p>{% include localized-text.html key="home_intro" %}</p>
    <p>{% include localized-text.html key="home_meeting" %}</p>
    <div class="hero-actions">
      <a class="button" href="{{ '/schedule/' | relative_url }}">{% include localized-text.html key="home_schedule_link" %} <span aria-hidden="true">→</span></a>
      <a class="text-link" href="{{ '/information/' | relative_url }}">{% include localized-text.html key="home_information_link" %}</a>
    </div>
  </div>
</section>