const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('open', open);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
    });
  });

}

const serviceData = [
  {
    kicker: 'ESTRATÉGIA E POSICIONAMENTO',
    title: 'Uma direção clara para a sua marca.',
    description: 'Organizamos mensagem, público e diferenciais para definir como sua marca deve se apresentar.',
    image: 'assets/images/direcao-estudio.webp',
    alt: 'Estação de trabalho com referências visuais e estudos de cores'
  },
  {
    kicker: 'SOCIAL MEDIA E CONTEÚDO',
    title: 'Conteúdo com direção e unidade.',
    description: 'Planejamento e criação de peças para redes sociais, com direção visual e unidade de comunicação.',
    video: 'assets/videos/social-media.mp4',
    alt: 'Apresentação em movimento de conteúdo para redes sociais'
  },
  {
    kicker: 'CAMPANHAS E ANÚNCIOS',
    title: 'Campanhas alinhadas ao negócio.',
    description: 'Conceito, criativos e estrutura de campanhas alinhados aos objetivos do negócio.',
    image: 'assets/images/campanha-imoveis.webp',
    alt: 'Peças de campanha imobiliária sobre a compra do primeiro imóvel e a venda de uma casa'
  },
  {
    kicker: 'SITES E EXPERIÊNCIAS DIGITAIS',
    title: 'Presença profissional para apresentar sua empresa.',
    description: 'Sites profissionais e landing pages para apresentar empresas, fortalecer sua presença digital e transformar visitantes em oportunidades de contato.',
    video: 'assets/videos/jiujitsu-site.mp4',
    alt: 'Vídeo de site institucional de Jiu-Jitsu'
  },
  {
    kicker: 'E-COMMERCE, AGENDAMENTOS E CATÁLOGOS',
    title: 'Plataformas comerciais feitas para a jornada do cliente.',
    description: 'Desenvolvemos experiências digitais para vender produtos, apresentar catálogos, receber pedidos e organizar horários e reservas.',
    image: 'assets/images/adsos-estilo-atemporal.png',
    alt: 'Loja digital ADSOS com peças de moda em apresentação editorial',
    fullImage: true
  },
  {
    kicker: 'VÍDEO E MOTION DESIGN',
    title: 'Ideias apresentadas em movimento.',
    description: 'Edição, animação e direção visual para apresentar ideias, produtos e serviços com ritmo e personalidade.',
    video: 'assets/videos/montagem-cenas.mp4',
    alt: 'Montagem de cenas em motion'
  },
  {
    kicker: 'COBERTURA AO VIVO E EVENTOS',
    title: 'Cobertura em tempo real.',
    description: 'Cobertura esportiva ao vivo, registros de bastidores e edição rápida para publicar o melhor do evento enquanto ele acontece.',
    video: 'assets/videos/forum-esporte.mp4',
    alt: 'Cobertura ao vivo de evento esportivo'
  }
];

const serviceButtons = document.querySelectorAll('.service-item');
const serviceImage = document.getElementById('service-image');
const serviceVideo = document.getElementById('service-video');
const serviceTypeArt = document.getElementById('service-type-art');
const serviceArt = document.getElementById('service-art');
let serviceAutoRotation = null;
let serviceUserSelected = false;

const activateService = index => {
  const button = serviceButtons[index];
  if (!button) return;
  button.click();
};

const stopServiceAutoRotation = () => {
  serviceUserSelected = true;
  if (serviceAutoRotation) {
    clearInterval(serviceAutoRotation);
    serviceAutoRotation = null;
  }
};

serviceButtons.forEach(button => {
  button.addEventListener('click', event => {
    if (event.isTrusted) stopServiceAutoRotation();
    const index = Number(button.dataset.service);
    const data = serviceData[index];
    if (!data) return;

    serviceButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    document.getElementById('service-kicker').textContent = data.kicker;
    document.getElementById('service-title').textContent = data.title;
    document.getElementById('service-description').textContent = data.description;
    document.querySelector('.feature-index').textContent = `0${index + 1} — 07`;

    if (data.video) {
      serviceTypeArt.hidden = true;
      serviceImage.hidden = true;
      serviceImage.removeAttribute('src');
      serviceVideo.hidden = false;
      serviceVideo.setAttribute('aria-label', data.alt);
      serviceVideo.src = data.video;
      serviceVideo.load();
      serviceArt.dataset.mode = 'video';
      serviceArt.dataset.layout = 'default';
      serviceArt.style.removeProperty('--full-image');
    } else if (data.image) {
      serviceTypeArt.hidden = true;
      serviceImage.hidden = true;
      serviceVideo.hidden = true;
      serviceVideo.pause();
      serviceVideo.removeAttribute('src');
      serviceImage.alt = data.alt;
      serviceImage.classList.remove('is-loaded');
      serviceImage.onload = () => {
        serviceImage.hidden = false;
        serviceImage.classList.add('is-loaded');
      };
      serviceImage.onerror = () => {
        serviceImage.hidden = true;
        throw new Error(`Não foi possível carregar a imagem: ${data.image}`);
      };
      serviceImage.src = data.image;
      serviceArt.dataset.mode = 'image';
      serviceArt.dataset.layout = data.fullImage ? 'full' : 'default';
      if (data.fullImage) {
        serviceArt.style.setProperty('--full-image', `url("${data.image}")`);
      } else {
        serviceArt.style.removeProperty('--full-image');
      }
    } else {
      serviceImage.hidden = true;
      serviceImage.removeAttribute('src');
      serviceVideo.hidden = true;
      serviceVideo.pause();
      serviceVideo.removeAttribute('src');
      serviceArt.dataset.layout = 'default';
      serviceArt.style.removeProperty('--full-image');
      serviceTypeArt.hidden = false;
      serviceTypeArt.classList.toggle('video-art', index === 5);
      serviceTypeArt.innerHTML = index === 5
        ? '<span class="type-art-label">REPRESENTAÇÃO DA ÁREA DE ATUAÇÃO</span><strong>vídeo<br>+ motion</strong><span class="type-art-rule"></span>'
        : '<span class="type-art-label">DIREÇÃO ESTRATÉGICA</span><strong>público<br>mensagem<br>posicionamento</strong><span class="type-art-rule"></span>';
      serviceArt.dataset.mode = 'type';
    }
  });
});

let serviceIndex = 0;
serviceAutoRotation = setInterval(() => {
  if (serviceUserSelected) return;
  serviceIndex = (serviceIndex + 1) % serviceButtons.length;
  activateService(serviceIndex);
}, 7000);

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const servicesCarousel = document.querySelector('.services-carousel');
if (servicesCarousel) {
  const viewport = servicesCarousel.querySelector('.carousel-viewport');
  const slides = [...servicesCarousel.querySelectorAll('.service-showcase-card')];
  const previous = servicesCarousel.querySelector('.carousel-prev');
  const next = servicesCarousel.querySelector('.carousel-next');
  let currentIndex = 0;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerMoved = false;

  const updateControls = index => {
    currentIndex = index;
    previous.disabled = false;
    next.disabled = false;
    slides.forEach((slide, slideIndex) => {
      slide.classList.remove('is-active', 'is-prev', 'is-next', 'is-hidden-prev', 'is-hidden-next');
      slide.setAttribute('aria-hidden', slideIndex === currentIndex ? 'false' : 'true');

      if (slideIndex === currentIndex) {
        slide.classList.add('is-active');
        slide.setAttribute('tabindex', '0');
      } else {
        slide.removeAttribute('tabindex');
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        const nextIndex = (currentIndex + 1) % slides.length;
        if (slideIndex === prevIndex) slide.classList.add('is-prev');
        else if (slideIndex === nextIndex) slide.classList.add('is-next');
        else slide.classList.add(slideIndex < currentIndex ? 'is-hidden-prev' : 'is-hidden-next');
      }
    });
  };

  const goToSlide = index => {
    const targetIndex = (index + slides.length) % slides.length;
    updateControls(targetIndex);
  };

  previous.addEventListener('click', () => goToSlide(currentIndex - 1));
  next.addEventListener('click', () => goToSlide(currentIndex + 1));
  slides.forEach((slide, index) => {
    slide.addEventListener('click', event => {
      if (index !== currentIndex && !event.target.closest('a')) goToSlide(index);
    });
  });
  viewport.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    }
  });
  viewport.addEventListener('pointerdown', event => {
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
    pointerMoved = false;
  });
  viewport.addEventListener('pointerup', event => {
    const deltaX = event.clientX - pointerStartX;
    const deltaY = event.clientY - pointerStartY;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      pointerMoved = true;
      goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
    }
  });
  updateControls(0);
}
