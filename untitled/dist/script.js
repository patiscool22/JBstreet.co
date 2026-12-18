document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. PRODUCT SIZE SELECTION & STRIPE CHECKOUT ROUTING
     ========================================================================== */
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach((card) => {
    const sizePills = card.querySelectorAll('.size-pill');
    const buyBtn = card.querySelector('.buy-btn');
    const baseCheckoutUrl = buyBtn.getAttribute('data-checkout-base');

    sizePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        // Clear active state from sibling pills
        sizePills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const selectedSize = pill.getAttribute('data-size');

        // Enable button and update label
        buyBtn.textContent = `BUY NOW — SIZE ${selectedSize}`;
        buyBtn.removeAttribute('aria-disabled');

        // Attach selected size as a query parameter to your Stripe Payment Link
        const checkoutUrl = new URL(baseCheckoutUrl);
        checkoutUrl.searchParams.set('size', selectedSize);
        buyBtn.setAttribute('href', checkoutUrl.toString());
        buyBtn.setAttribute('target', '_blank');
        buyBtn.setAttribute('rel', 'noopener');
      });
    });

    // Prevent navigation if no size has been selected yet
    buyBtn.addEventListener('click', (event) => {
      if (buyBtn.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
      }
    });
  });

  /* ==========================================================================
     2. SIZE & FIT GUIDE MODAL
     ========================================================================== */
  const modal = document.getElementById('sizeGuideModal');
  const openModalBtn = document.getElementById('openSizeGuide');
  const closeModalBtn = document.getElementById('closeSizeGuide');

  const openModal = () => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (openModalBtn && closeModalBtn && modal) {
    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);

    // Close when clicking outside the modal dialog
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    // Close when pressing the Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
});
