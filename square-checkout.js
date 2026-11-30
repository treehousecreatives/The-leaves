document.querySelectorAll('[data-square-checkout], [data-square-booking]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const width = Math.min(560, window.innerWidth);
    const height = Math.min(820, Math.round(window.innerHeight * .9));
    const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
    const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
    let checkout;
    try {
      checkout = window.open(link.href, link.hasAttribute('data-square-booking') ? 'treehouseSquareBooking' : 'treehouseSquareCheckout',
        `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`);
    } catch {
      return;
    }
    // Keep the ordinary link working if the browser blocks the popup.
    if (checkout) {
      event.preventDefault();
      checkout.opener = null;
      checkout.focus();
    }
  });
});
