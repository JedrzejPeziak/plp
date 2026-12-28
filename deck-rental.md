---
layout: default
title: Deck rental
permalink: /deck-rental/
---

<section class="content-section" aria-labelledby="deck-rental-title">
  <div class="section-heading">
    <p class="section-kicker">{% include localized-text.html key="deck_rental_kicker" %}</p>
    <h1 id="deck-rental-title">{% include localized-text.html key="deck_rental_title" %}</h1>
    <p>{% include localized-text.html key="deck_rental_intro" %}</p>
  </div>

  <div class="deck-rental-grid">
    {% for deck in site.data.deck_rental %}
      {% if deck.image != "" and deck.url != "" %}
        <a class="deck-rental-tile" href="{{ deck.url | escape }}" target="_blank" rel="noopener noreferrer" aria-label="{{ deck.title | escape }}">
          <img src="{{ deck.image | relative_url | escape }}" alt="{{ deck.title | escape }}" loading="lazy">
          <span class="deck-rental-title">{{ deck.title | escape }}</span>
        </a>
      {% elsif deck.title != "" %}
        <div class="deck-rental-tile deck-rental-placeholder" data-language-aria-pl="{{ deck.title | escape }} — link wkrótce" data-language-aria-en="{{ deck.title | escape }} — link coming soon">
          <span>{{ deck.title | escape }}</span>
          <span lang="pl">Link wkrótce</span>
          <span lang="en">Link coming soon</span>
        </div>
      {% else %}
        <div class="deck-rental-tile deck-rental-placeholder" aria-hidden="true"></div>
      {% endif %}
    {% endfor %}
  </div>
</section>
