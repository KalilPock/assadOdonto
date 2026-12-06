document.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  const el = target.closest<HTMLElement>('[data-wa-cta],[data-maps-cta]');
  if (!el) return;

  const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  w.dataLayer = w.dataLayer || [];

  let utms: Record<string, string> = {};
  try {
    utms = JSON.parse(sessionStorage.getItem('assad_attribution') || '{}');
  } catch {
    utms = {};
  }

  const isWa = el.hasAttribute('data-wa-cta');
  w.dataLayer.push({
    event: isWa ? el.dataset.event : 'click_google_maps',
    conversion_category: isWa ? 'lead_whatsapp' : 'engagement_local',
    specialty: el.dataset.specialty ?? 'home',
    cta_location: el.dataset.ctaLocation,
    cta_id: el.dataset.ctaId,
    event_id:
      (isWa ? 'wa_' : 'maps_') + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
    page_path: location.pathname,
    ...utms,
  });
});
