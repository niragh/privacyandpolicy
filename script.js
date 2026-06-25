/* script.js */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const themeToggle = document.getElementById('theme-toggle');
  const printButton = document.getElementById('print-button');
  const searchInput = document.getElementById('policy-search');
  const searchSummary = document.getElementById('search-summary');
  const matchCountSpan = document.getElementById('match-count');
  const logoNav = document.getElementById('logo-nav');
  const tocLinks = document.querySelectorAll('.toc-link');
  const policySections = document.querySelectorAll('.policy-section');

  // Cache original HTML content of sections for search highlighting resets
  const sectionContentCache = {};
  policySections.forEach(section => {
    sectionContentCache[section.id] = section.innerHTML;
  });

  // --- 1. Theme Configuration ---
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // --- 2. Print / PDF Export ---
  printButton.addEventListener('click', () => {
    window.print();
  });

  // --- 3. Scroll Spy (Active TOC Links) ---
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section is in middle viewport
    threshold: 0
  };

  const observerCallback = (entries) => {
    // Only update if search query is empty (as search hides some sections)
    if (searchInput.value.trim() !== '') return;

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  policySections.forEach(section => observer.observe(section));

  // --- 4. Interactive Search Engine ---
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (query === '') {
      // Clear Search
      searchSummary.style.display = 'none';
      policySections.forEach(section => {
        section.classList.remove('hidden', 'highlight');
        section.innerHTML = sectionContentCache[section.id];
      });
      // Re-observe since DOM changed
      policySections.forEach(section => observer.observe(section));
      return;
    }

    let matchesFound = 0;

    policySections.forEach(section => {
      // Get pure text from the cached original content
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = sectionContentCache[section.id];
      const textContent = tempDiv.textContent.toLowerCase();

      if (textContent.includes(query)) {
        matchesFound++;
        section.classList.remove('hidden');
        section.classList.add('highlight');
        
        // Highlight terms in HTML
        highlightTerms(section, query);
      } else {
        section.classList.add('hidden');
        section.classList.remove('highlight');
      }
    });

    matchCountSpan.textContent = matchesFound;
    searchSummary.style.display = 'block';
  });

  // Helper function to safely highlight text inside elements without corrupting SVGs/tags
  function highlightTerms(section, query) {
    // Reset to base content first
    section.innerHTML = sectionContentCache[section.id];
    
    // We walk down text nodes to avoid destroying HTML markup/SVG structures
    const walker = document.createTreeWalker(
      section,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // Skip highlighting within scripts, styles, or code elements
          const parent = node.parentNode;
          if (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.classList.contains('clause-icon')) {
            return NodeFilter.FILTER_REJECT;
          }
          return node.textContent.toLowerCase().includes(query)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
        }
      }
    );

    const nodesToReplace = [];
    while (walker.nextNode()) {
      nodesToReplace.push(walker.currentNode);
    }

    nodesToReplace.forEach(node => {
      const text = node.textContent;
      const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
      
      const newSpan = document.createElement('span');
      newSpan.innerHTML = text.replace(regex, '<span class="highlight-text">$1</span>');
      
      node.parentNode.replaceChild(newSpan, node);
    });
  }

  // Regex utility
  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // --- 5. Custom Navigation Clicks ---
  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        // Clear search if click occurs on TOC link
        if (searchInput.value.trim() !== '') {
          searchInput.value = '';
          searchInput.dispatchEvent(new Event('input'));
        }

        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Set active link explicitly
        tocLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  logoNav.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
