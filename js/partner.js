/* ============================================================
   PARTNERS HORIZONTAL MARQUEE
============================================================ */
(function () {
  const marquee = document.getElementById('partnersMarquee');
  if (!marquee) return;

  const logos = [
    { src: 'images/partner/partner-iucn.webp', alt: 'IUCN' },
    { src: 'images/partner/partner-undp.jpg', alt: 'UNDP', large: true },
    { src: 'images/partner/partner-cleanmax.png', alt: 'CleanMax', large: true, xlarge: true },
    { src: 'images/partner/partner-vama.png', alt: 'Vama Sundari Investments' },
    { src: 'images/partner/partner-dbt.png', alt: 'DBT' },
    { src: 'images/partner/partner-4th.png', alt: 'SMS Group', large: true, xlarge: true },
  ];

  function addLogos(items) {
    items.forEach(l => {
      const d = document.createElement('div');
      d.className = 'partner-cell' + (l.large ? ' partner-lg' : '') + (l.xlarge ? ' partner-xl' : '');
      d.innerHTML = `<img src="${l.src}" alt="${l.alt}" class="p-logo">`;
      marquee.appendChild(d);
    });
  }

  addLogos(logos);
  addLogos(logos);
})();