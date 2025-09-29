
  const images = [
    'assets/images/Lp1.png',
    'assets/images/Lp2.png',
    'assets/images/Lp3.png',
    'assets/images/Lp4.png'
  ];

  let current = 0;
  const hero = document.querySelector('.hero');

  function changeBackground() {
    current = (current + 1) % images.length;
    hero.style.backgroundImage = `url('${images[current]}')`;
  }

  // Initial background
  hero.style.backgroundImage = `url('${images[0]}')`;

  // Change every 70s (10s fade + 60s visible)
  setInterval(changeBackground, 66000);

