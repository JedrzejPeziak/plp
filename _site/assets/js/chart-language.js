(function () {
  var graph = document.querySelector(".plotly-graph-div");
  if (!graph || !window.Plotly) {
    return;
  }

  var hoverTemplates = graph.data.map(function (trace) {
    return trace.hovertemplate;
  });
  var hoverTexts = graph.data.map(function (trace) {
    return Array.isArray(trace.hovertext) ? trace.hovertext.slice() : null;
  });
  var sourceLayout = JSON.parse(JSON.stringify(graph.layout));

  function localizeHoverText(text, language) {
    if (Array.isArray(text)) {
      return text.map(function (item) {
        return localizeHoverText(item, language);
      });
    }
    if (typeof text !== "string") {
      return text;
    }

    if (language === "en") {
      return text
        .replace(/brak danych/g, "no data")
        .replace(/(\d+) meczów/g, "$1 matches")
        .replace(/(\d+) mecze/g, "$1 matches")
        .replace(/(\d+) mecz/g, "$1 match")
        .replace(/odsetek zwycięstw/g, "win rate");
    }

    return text
      .replace(/no data/g, "brak danych")
      .replace(/(\d+) matches/g, function (match, count) {
        var number = Number(count);
        var lastTwoDigits = number % 100;
        var lastDigit = number % 10;
        var noun = "meczów";
        if (number === 1) {
          noun = "mecz";
        } else if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
          noun = "mecze";
        }
        return number + " " + noun;
      })
      .replace(/win rate/g, "odsetek zwycięstw");
  }

  function localizeLayout(value, language) {
    if (!value || typeof value !== "object") {
      return;
    }

    Object.keys(value).forEach(function (key) {
      if (key === "text" && value[key] === "Win rate %") {
        value[key] = language === "pl" ? "Odsetek zwycięstw %" : "Win rate %";
      } else {
        localizeLayout(value[key], language);
      }
    });
  }

  function setLanguage(language) {
    document.documentElement.lang = language;
    graph.data.forEach(function (trace, index) {
      var hoverTemplate = hoverTemplates[index];
      if (typeof hoverTemplate === "string") {
        trace.hovertemplate = language === "pl"
          ? hoverTemplate.replace(" decks", " talii")
          : hoverTemplate.replace(" talii", " decks");
      }

      if (hoverTexts[index]) {
        trace.hovertext = hoverTexts[index].map(function (text) {
          return localizeHoverText(text, language);
        });
      }
    });

    var layout = JSON.parse(JSON.stringify(sourceLayout));
    localizeLayout(layout, language);
    window.Plotly.react(graph, graph.data, layout, graph._context);
  }

  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin || !event.data) {
      return;
    }
    if (event.data.type === "plp-language-change" && (event.data.language === "pl" || event.data.language === "en")) {
      setLanguage(event.data.language);
    }
  });

  setLanguage("pl");
})();
