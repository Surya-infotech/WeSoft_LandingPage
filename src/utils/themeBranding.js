function applyCssThemeColors(primary, secondary) {
  const root = document.documentElement;
  if (primary) root.style.setProperty('--primary-color', primary);
  if (secondary) root.style.setProperty('--secondary-color', secondary);
}

function setMetaThemeColor(hex) {
  if (!hex) return;
  const ensure = (name) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', hex);
  };
  ensure('theme-color');
  ensure('msapplication-TileColor');
}

/**
 * Applies default primary/secondary colors on first paint.
 * Uses static brand colors: #6200EA and #A78BFA.
 */
export function applyCachedThemeColorsFromStorage() {
  applyCssThemeColors('#6200EA', '#A78BFA');
  setMetaThemeColor('#6200EA');
  return { primary: '#6200EA', secondary: '#A78BFA' };
}
