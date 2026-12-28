---
layout: default
title: Deck rental
permalink: /deck-rental/
---

<section class="content-section" aria-labelledby="deck-rental-title">
  <div class="section-heading">
    <p class="section-kicker">Deck rental</p>
    <h1 id="deck-rental-title">Deck rental</h1>
    <p>Choose a deck to view its details.</p>
  </div>

  <div class="deck-rental-grid">
    {% for deck in site.data.deck_rental %}
      {% if deck.image != "" and deck.url != "" %}
        <a class="deck-rental-tile" href="{{ deck.url | escape }}" target="_blank" rel="noopener noreferrer" aria-label="{{ deck.title | escape }}">
          <img src="{{ deck.image | relative_url | escape }}" alt="{{ deck.title | escape }}" loading="lazy">
          <span class="deck-rental-title">{{ deck.title | escape }}</span>
        </a>
      {% elsif deck.title != "" %}
        <div class="deck-rental-tile deck-rental-placeholder" aria-label="{{ deck.title | escape }} — link wkrótce">
          <span>{{ deck.title | escape }}</span>
          <span>Link wkrótce</span>
        </div>
      {% else %}
        <div class="deck-rental-tile deck-rental-placeholder" aria-hidden="true"></div>
      {% endif %}
    {% endfor %}
  </div>
</section>
