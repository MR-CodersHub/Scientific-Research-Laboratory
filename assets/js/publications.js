/**
 * LabSphere Publications Archive Controller
 * Preserves all actual LabSphere publication records with live category filtering,
 * keyword search, and an academic abstract reader modal.
 */
(function () {
  const PUBLICATIONS = [
    {
      id: 'chemical-analysis-modern-research',
      featured: true,
      title: 'Understanding the Role of Chemical Analysis in Modern Scientific Research',
      category: 'Chemical Analysis',
      readingTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=1200&q=80',
      excerpt:
        'Chemical analysis provides a structured way to examine the composition and properties of substances. Explore how analytical investigation contributes to scientific understanding and laboratory evaluation.'
    },
    {
      id: 'chemical-composition-analysis',
      featured: false,
      title: 'Understanding Chemical Composition Through Laboratory Analysis',
      category: 'Chemical Analysis',
      readingTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Explore the importance of examining chemical composition and how analytical approaches contribute to understanding the properties of different substances.'
    },
    {
      id: 'material-characterization',
      featured: false,
      title: 'Why Material Characterization Matters in Scientific Investigation',
      category: 'Material Science',
      readingTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Understand how studying material characteristics and physical properties supports research and material evaluation.'
    },
    {
      id: 'water-quality-assessment',
      featured: false,
      title: 'Understanding Water Quality Through Environmental Assessment',
      category: 'Environmental Research',
      readingTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Explore the role of water sample examination in environmental research and scientific evaluation.'
    },
    {
      id: 'sample-preparation',
      featured: false,
      title: 'From Sample Preparation to Meaningful Laboratory Observations',
      category: 'Laboratory Insights',
      readingTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1583912267550-d974311a9a6e?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Discover why sample preparation and systematic examination are important parts of laboratory investigation.'
    },
    {
      id: 'analytical-methods-research',
      featured: false,
      title: 'The Importance of Analytical Methods in Research',
      category: 'Scientific Research',
      readingTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Explore how structured analytical approaches help researchers investigate scientific questions and interpret observations.'
    },
    {
      id: 'physical-properties-materials',
      featured: false,
      title: 'Exploring the Physical Properties of Materials',
      category: 'Material Science',
      readingTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1581093806997-124204d9fa9d?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Learn about the role of physical property evaluation in understanding material characteristics and performance.'
    },
    {
      id: 'soil-sample-examination',
      featured: false,
      title: 'Why Soil Sample Examination Matters in Environmental Studies',
      category: 'Environmental Research',
      readingTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Understand how soil sample evaluation contributes to environmental investigations and research.'
    },
    {
      id: 'laboratory-equipment-investigation',
      featured: false,
      title: 'How Laboratory Equipment Supports Scientific Investigation',
      category: 'Laboratory Insights',
      readingTime: '5 min read',
      image: 'https://health.uconn.edu/flow-cytometry/wp-content/uploads/sites/123/2024/01/BD-FACSymphony-S6-Cell-Sorter.jpg',
      excerpt:
        'Explore how specialized laboratory instruments contribute to sample examination and analytical activities.'
    }
  ];

  function openReaderModal(pub) {
    if (!pub || typeof bootstrap === 'undefined') return;
    const modalEl = document.getElementById('lsPubReaderModal');
    if (!modalEl) return;

    document.getElementById('lsPubModalCat').textContent = pub.category;
    document.getElementById('lsPubModalTime').textContent = pub.readingTime;
    document.getElementById('lsPubModalTitle').textContent = pub.title;
    document.getElementById('lsPubModalExcerpt').textContent = pub.excerpt;
    const imgEl = document.getElementById('lsPubModalImg');
    imgEl.src = pub.image;
    imgEl.alt = pub.title;

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function initPublicationsArchive() {
    const grid = document.getElementById('pubArchiveGrid');
    const emptyState = document.getElementById('pubEmptyState');
    const searchInput = document.getElementById('pubSearchInput');
    const clearBtn = document.getElementById('pubClearFilters');
    const emptyResetBtn = document.getElementById('pubEmptyReset');
    const catButtons = document.querySelectorAll('[data-pub-cat]');
    if (!grid) return;

    const archiveItems = PUBLICATIONS.filter((p) => !p.featured);
    let activeCategory = 'All Publications';
    let query = '';

    // Bind featured publication reader button
    const featuredBtn = document.getElementById('pubFeaturedReadBtn');
    const featuredItem = PUBLICATIONS.find((p) => p.featured);
    if (featuredBtn && featuredItem) {
      featuredBtn.addEventListener('click', () => openReaderModal(featuredItem));
    }

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = archiveItems.filter((item) => {
        const catMatch = activeCategory === 'All Publications' || item.category === activeCategory;
        if (!catMatch) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q)
        );
      });

      grid.innerHTML = '';

      if (!filtered.length) {
        if (emptyState) emptyState.classList.remove('d-none');
        return;
      }

      if (emptyState) emptyState.classList.add('d-none');

      filtered.forEach((pub, idx) => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';

        const card = document.createElement('article');
        card.className = 'ls-journal-card';
        card.style.animationDelay = `${idx * 60}ms`;

        card.innerHTML = `
          <div class="ls-journal-thumb">
            <img src="${pub.image}" alt="${pub.title}">
          </div>
          <div class="ls-journal-body">
            <div class="ls-pub-meta">
              <span class="ls-pub-badge">${pub.category}</span>
              <span class="ls-pub-readtime">${pub.readingTime}</span>
            </div>
            <h3>${pub.title}</h3>
            <p>${pub.excerpt}</p>
            <button type="button" class="ls-editorial-link border-0 bg-transparent p-0" data-read-id="${pub.id}">
              <span>Read Publication</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        `;

        card.querySelector('[data-read-id]').addEventListener('click', () => openReaderModal(pub));
        col.appendChild(card);
        grid.appendChild(col);
      });
    }

    function setCategory(cat) {
      activeCategory = cat;
      catButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.pubCat === cat));
      render();
    }

    function resetAll() {
      query = '';
      if (searchInput) searchInput.value = '';
      setCategory('All Publications');
    }

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.pubCat));
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value;
        render();
      });
    }

    if (clearBtn) clearBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    render();
  }

  document.addEventListener('DOMContentLoaded', initPublicationsArchive);
})();
