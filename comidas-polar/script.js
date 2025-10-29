document.getElementById('whatsapp-btn').addEventListener('click', () => {
  const phoneNumber = '+34607041551';
  const message = '¡Hola! Quisiera hacer un pedido desde Comidas Polar.';
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
});