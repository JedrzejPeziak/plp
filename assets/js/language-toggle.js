(function () {
  var languageToggle = document.querySelector("[data-language-toggle]");
  if (!languageToggle) {
    return;
  }

  var languageStorageKey = "plp-language";
  var savedLanguage = null;
  try {
    savedLanguage = window.localStorage.getItem(languageStorageKey);
  } catch (error) {
    console.warn("Could not read the saved language preference.", error);
  }
  var currentLanguage = savedLanguage === "en" ? "en" : "pl";
  var chartFrames = document.querySelectorAll("[data-language-chart]");

  function updateLanguageAttributes(language) {
    document.querySelectorAll("[data-language-aria-pl]").forEach(function (element) {
      element.setAttribute("aria-label", element.getAttribute("data-language-aria-" + language));
    });

    document.querySelectorAll("[data-language-title-pl]").forEach(function (element) {
      var title = element.getAttribute("data-language-title-" + language);
      if (element.tagName === "TITLE") {
        element.textContent = title;
      } else {
        element.setAttribute("title", title);
      }
    });

    document.querySelectorAll("[data-language-alt-pl]").forEach(function (element) {
      element.setAttribute("alt", element.getAttribute("data-language-alt-" + language));
    });

    var title = document.querySelector("title");
    if (title) {
      var pageTitle = title.textContent.split(" | ")[0];
      document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(function (element) {
        element.setAttribute("content", pageTitle);
      });
    }

    var description = document.body.getAttribute("data-language-description-" + language);
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function (element) {
      element.setAttribute("content", description);
    });

    var siteName = document.body.getAttribute("data-language-site-name-" + language);
    document.querySelectorAll('meta[property="og:site_name"]').forEach(function (element) {
      element.setAttribute("content", siteName);
    });

    var locale = document.querySelector('meta[property="og:locale"]');
    if (locale) {
      locale.setAttribute("content", language === "pl" ? "pl_PL" : "en_US");
    }
  }

  function notifyCharts(language) {
    chartFrames.forEach(function (frame) {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage(
          { type: "plp-language-change", language: language },
          window.location.origin
        );
      }
    });
  }

  function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    languageToggle.textContent = language === "pl" ? "ENG" : "PL";
    languageToggle.setAttribute("data-language-target", language === "pl" ? "en" : "pl");
    languageToggle.setAttribute("aria-pressed", language === "en" ? "true" : "false");
    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch (error) {
      console.warn("Could not save the language preference.", error);
    }
    updateLanguageAttributes(language);
    notifyCharts(language);
  }

  chartFrames.forEach(function (frame) {
    frame.addEventListener("load", function () {
      notifyCharts(currentLanguage);
    });
  });

  languageToggle.addEventListener("click", function () {
    setLanguage(currentLanguage === "pl" ? "en" : "pl");
  });

  setLanguage(currentLanguage);
})();
