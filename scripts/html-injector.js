/**
 * HTML Layout Injector
 * Dynamically injects the persistent theme switcher, scroll-to-top button,
 * and top navigation bar into the page layout.
 */

(function () {
  const THEMES = [
    { theme: "red", color: "#85182A", mode: "light", label: "Red" },
    { theme: "orange", color: "#BB4D00", mode: "light", label: "Orange" },
    { theme: "yellow", color: "#C9A227", mode: "light", label: "Yellow" },
    { theme: "green", color: "#3A5A40", mode: "light", label: "Green" },
    { theme: "teal", color: "#006064", mode: "light", label: "Teal" },
    { theme: "blue", color: "#1B4965", mode: "light", label: "Blue" },
    { theme: "indigo", color: "#414288", mode: "light", label: "Indigo" },
    { theme: "purple", color: "#532B88", mode: "light", label: "Purple" },
    { theme: "pink", color: "#880E4F", mode: "light", label: "Pink" },
    { theme: "brown", color: "#7F5539", mode: "light", label: "Brown" },
    { theme: "gray", color: "#2D3436", mode: "light", label: "Gray" },
    { theme: "dark", color: "#121212", mode: "dark", label: "Dark Mode" },
  ];

  const NAV_ITEMS = [
    {
      label: "About Your Teacher",
      links: [
        ["/index.html", "The Abrahamic God"],
        ["/pages/pov.html", "My Point of View"],
        ["/pages/life.html", "A Day In My Life"],
        ["/pages/challenge.html", "Challenge Accepted"],
        ["/pages/parents.html", "Find My Birth Parents"],
        ["/pages/criminal.html", "I'm A Criminal Yo"],
        ["/pages/cook.html", "Jesse We Need To Cook"],
        ["/pages/siblings.html", "Let Both Grow Together"],
      ],
    },
    {
      label: "My Spirituality",
      links: [
        ["/pages/theosophy.html", "The Theosophical Society"],
        ["/pages/philosophy.html", "Ancient Philosophy"],
        ["/pages/east.html", "Eastern Religions"],
        ["/pages/west.html", "Western Esotericism"],
        ["/pages/school.html", "Art School"],
        ["/pages/sex.html", "Sacred Sexuality"],
        ["/pages/woman.html", "A Typical Spiritual Woman"],
        ["/pages/kundalini.html", "Kundalini Yoga"],
      ],
    },
    {
      label: "Jewish Mysticism",
      links: [
        ["/pages/kabbalah.html", "The Kabbalistic Tree of Life"],
        ["/pages/fool.html", "The Fool's Journey"],
        ["/pages/alphabet.html", "The Hebrew Alphabet"],
        ["/pages/astrology.html", "Astrology"],
        ["/pages/numerology.html", "Numerology"],
        ["/pages/secret.html", "Secret Societies"],
        ["/pages/temple.html", "The Third Temple"],
        ["/pages/antichrist.html", "The Coming False Messiah"],
      ],
    },
    {
      label: "I Need A Hero",
      links: [
        ["/pages/kingdom.html", "Announcing The Kingdom"],
        ["/pages/nar.html", "New Apostolic Reformation"],
        ["/pages/hermeticism.html", "I'm Just A Messenger"],
        ["/pages/93.html", "Flight In Winter and Sabbath"],
        ["/pages/transhumanism.html", "Transhumanism"],
        ["/pages/gnosticism.html", "The Serpent's Deception"],
        ["/pages/parables.html", "I Speak In Parables"],
        ["/pages/revelation.html", "All Will Be Revealed"],
      ],
    },
    {
      label: "Christianity",
      links: [
        ["/pages/god.html", "God The Father"],
        ["/pages/ask.html", "Ask Seek and Knock"],
        ["/pages/two-become-one.html", "My Quest for Knowledge"],
        ["/pages/sabbath.html", "The Sabbath"],
        ["/pages/holy.html", "Biblical Holy Days"],
        ["/pages/holiday.html", "Worldly Holidays"],
        ["/pages/catholic.html", "Roman Catholicism"],
        ["/pages/wedding.html", "The Marriage of the Lamb"],
      ],
    },
    {
      label: "Mythology",
      links: [
        ["/pages/family.html", "My Church Family"],
        ["/pages/arthur.html", "Arthurian Lore"],
        ["/pages/pagan.html", "Paganism and Witchcraft"],
        ["/pages/christmas.html", "The Christmas Baby"],
        ["/pages/sound-doctrine.html", "Defending My Sanity"],
        ["/pages/ascended-masters.html", "The Ascended Masters"],
        ["/pages/hero.html", "The Hero's Journey"],
        ["/pages/stan.html", "I Made This For You"],
      ],
    },
    {
      label: "Twins",
      links: [
        ["/pages/thomas.html", "Didymus Judas Thomas"],
        ["/pages/twin-1.html", "Twin 1"],
        ["/pages/twin-2.html", "Twin 2"],
        ["/pages/betrayal.html", "I've Been Betrayed"],
        ["/pages/orphan.html", "The Orphan and Her Parents"],
        ["/pages/satire.html", "Satire / Mocking Christianity"],
        ["/pages/rastafari.html", "I'm Not Schizophrenic"],
        ["/pages/upsidedown.html", "Everything Is Upside Down"],
      ],
    },
    {
      label: "Alchemy",
      links: [
        ["/pages/alchemy.html", "Alchemical Symbols"],
        ["/pages/lead-gold.html", "Turning Lead Into Gold"],
        ["/pages/fire-ice.html", "A Collision of Fire and Ice"],
        ["/pages/stone.html", "The Philosopher's Stone"],
        ["/pages/cup.html", "The Elixir of Life / Holy Grail"],
        ["/pages/sword.html", "The Sword in the Stone"],
        ["/pages/watchtower.html", "The Destruction of Reality"],
        ["/pages/ether.html", "They Came From The Ether"],
      ],
    },
    {
      label: "It's A Theory",
      links: [
        ["/pages/dog.html", "God Backwards"],
        ["/pages/exposed.html", "Exposing The Occult"],
        ["/pages/web.html", "The Web of Lies"],
        ["/pages/virgin.html", "A Virgin Sacrifice"],
        ["/pages/moonchild.html", "Stay Wild Moon Child"],
        ["/pages/new-age.html", "The Birth of a New Age"],
        ["/pages/persecution.html", "Christian Persecution"],
        ["/pages/eventually.html", "Eventually Jesus Will Return"],
      ],
    },
      {
      label: "What Is Real?",
      links: [
        ["/pages/friends.html", "Fuck Around and Find Out"],
        ["/pages/christianity.html", "Christianity Is True"],
        ["/pages/atheism.html", "Atheism Is False"],
        ["/pages/citation.html", "Citation"],
      ],
    },
  ];

  function renderThemeOptions() {
    return THEMES.map(
      ({ theme, color, mode, label }) =>
        `<li><button type="button" data-theme="${theme}" data-color="${color}" data-mode="${mode}"><span class="color-dot" style="background:${color};"></span>${label}</button></li>`
    ).join("");
  }

  function renderNavItems() {
    return NAV_ITEMS.map((item) => {
      if (item.href) {
        return `<li><a href="${item.href}">${item.label}</a></li>`;
      }
      const subItems = item.links
        .map(([href, text]) => `<li><a href="${href}">${text}</a></li>`)
        .join("");
      return `<li><a href="#!">${item.label}</a><ul class="nav-dropdown">${subItems}</ul></li>`;
    }).join("");
  }

  function headerHTML() {
    return `
      <div class="theme-switcher-wrapper" id="themeSwitcherWrapper">
        <button id="theme-switch-btn" type="button" aria-label="Toggle Color Theme Selector" aria-expanded="false" aria-controls="themeDropdown">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.21-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zm-5.5 11c-.83 0-1.5-.67-1.5-1.5S5.67 10 6.5 10s1.5.67 1.5 1.5S7.33 13 6.5 13zm3-4C8.67 9 8 8.33 8 7.5S8.67 6 9.5 6s1.5.67 1.5 1.5S10.33 9 9.5 9zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9zm3 4c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
          </svg>
        </button>
        <ul class="theme-dropdown" id="themeDropdown">${renderThemeOptions()}</ul>
      </div>

      <button id="scroll-top-btn" type="button" aria-label="Scroll to top">
        <svg viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" focusable="false">
          <path d="M12 4l-8 8h5v8h6v-8h5z"/>
        </svg>
      </button>

      <div class="navigation">
        <div class="nav-container">
          <nav aria-label="Main navigation">
            <div class="nav-mobile">
              <button id="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-list"><span></span></button>
            </div>
            <ul class="nav-list" id="nav-list">${renderNavItems()}</ul>
          </nav>
        </div>
      </div>
    `;
  }

  function footerHTML() {
    return "";
  }

  function loadLayout() {
    const markup = headerHTML();
    const injectEl = document.querySelector("inject-html");

    if (injectEl) {
      injectEl.innerHTML = markup;
    } else {
      const mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.insertAdjacentHTML("beforebegin", markup);
      } else {
        document.body.insertAdjacentHTML("afterbegin", markup);
      }
    }

    document.dispatchEvent(new CustomEvent("layout:injected"));
  }

  window.loadLayoutByPetraPixel = loadLayout;
  window.headerHTML = headerHTML;
  window.footerHTML = footerHTML;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadLayout, { once: true });
  } else {
    loadLayout();
  }
})();
