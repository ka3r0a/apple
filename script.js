document.addEventListener('DOMContentLoaded', () => {
  // Enhanced Preloader functionality
  const preloader = document.getElementById('preloader');
  const loadingProgress = document.getElementById('loadingProgress');
  const loadingPercentage = document.getElementById('loadingPercentage');
  let progress = 0;
  
  // Simulate loading progress with variable speed
  const loadingInterval = setInterval(() => {
    // Slow down as we approach 100%
    const increment = Math.max(0.5, (100 - progress) / 15);
    progress += increment;
    
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadingInterval);
      
      // Wait a bit after reaching 100% before hiding preloader
      setTimeout(() => {
        preloader.classList.add('fade-out');
        
        // Enable scrolling on body after preloader is gone
        setTimeout(() => {
          document.body.style.overflow = 'auto';
          // Initialize animations after preloader is gone
          animateOnScroll();
        }, 800);
      }, 1000);
    }
    
    loadingProgress.style.width = `${progress}%`;
    loadingPercentage.textContent = Math.round(progress);
  }, 100);
  
  // Disable scrolling while preloader is active
  document.body.style.overflow = 'hidden';

  // Mobile menu functionality
  const menuButton = document.getElementById('menuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  
  menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (event) => {
    if (mobileMenu.classList.contains('open') && 
        !mobileMenu.contains(event.target) && 
        !menuButton.contains(event.target)) {
      mobileMenu.classList.remove('open');
    }
  });

  // Navigation functionality
  const sections = ['hero', 'history', 'products', 'innovation'];
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  
  // Scroll to section when clicking nav links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const section = link.getAttribute('data-section');
      const element = document.getElementById(section);
      
      if (element) {
        const headerHeight = 64; // Header height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        mobileMenu.classList.remove('open');
      }
    });
  });

  // Highlight active section in navigation
  const setActiveSection = () => {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (!element) return;
      
      const elementTop = element.offsetTop;
      const elementBottom = elementTop + element.offsetHeight;
      
      if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
        // Update desktop nav
        document.querySelectorAll('.nav-link').forEach(link => {
          if (link.getAttribute('data-section') === section) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
        
        // Update mobile nav
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
          if (link.getAttribute('data-section') === section) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  // Scroll to products section when clicking the CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      const section = ctaButton.getAttribute('data-section');
      const element = document.getElementById(section);
      
      if (element) {
        const headerHeight = 64;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  }

  // Animate elements when they come into view
  const animateOnScroll = () => {
    const elements = [
      ...document.querySelectorAll('.section-header'),
      ...document.querySelectorAll('.history-image'),
      ...document.querySelectorAll('.timeline-item'),
      ...document.querySelectorAll('.product-card'),
      ...document.querySelectorAll('.innovation-text'),
      ...document.querySelectorAll('.innovation-image-container')
    ];
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight * 0.85) {
        element.classList.add('visible');
      }
    });
  };

  // Add delay to timeline items
  document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.2}s`;
  });

  // Add delay to product cards
  document.querySelectorAll('.product-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });

  // Initialize active section
  setActiveSection();

  // Update on scroll
  window.addEventListener('scroll', () => {
    setActiveSection();
    animateOnScroll();
  });

  // Hero parallax effect
  const heroBackground = document.querySelector('.hero-background');
  const heroContent = document.querySelector('.hero-content');
  
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const heroHeight = document.querySelector('.hero-section').offsetHeight;
    
    if (scrollPosition <= heroHeight) {
      const opacity = 1 - (scrollPosition / heroHeight) * 0.8;
      const scale = 1 - (scrollPosition / heroHeight) * 0.1;
      const translateY = scrollPosition * 0.3;
      
      heroBackground.style.opacity = opacity * 0.7;
      heroBackground.style.transform = `translateY(${translateY}px)`;
      heroContent.style.transform = `scale(${scale})`;
      heroContent.style.opacity = opacity;
    }
  });

  // 3D Product Detail Box functionality
  const productDetailOverlay = document.getElementById('productDetailOverlay');
  const productDetailContent = document.getElementById('productDetailContent');
  const productDetailClose = document.getElementById('productDetailClose');
  const productCards = document.querySelectorAll('.product-card');
  
  // Product details data
  const productDetails = {
    iphone: {
      title: 'iPhone',
      subtitle: 'The ultimate iPhone',
      icon: 'https://www.apple.com/v/home/be/images/logos/iphone-14-pro/logo__dcojfwkzna2q_large.png',
      image: 'https://www.apple.com/newsroom/images/2023/09/apple-debuts-iphone-15-and-iphone-15-plus/article/Apple-iPhone-15-lineup-hero-230912_Full-Bleed-Image.jpg.large.jpg',
      description: 'iPhone is a line of smartphones designed and marketed by Apple Inc. These devices use Apple\'s iOS mobile operating system. The first-generation iPhone was announced by then-Apple CEO Steve Jobs on January 9, 2007. Since then, Apple has annually released new iPhone models and iOS updates.',
      features: [
        {
          title: 'A17 Pro Chip',
          text: 'The fastest chip ever in iPhone with a 6-core CPU, 6-core GPU, and 16-core Neural Engine.'
        },
        {
          title: 'Pro Camera System',
          text: '48MP Main camera with advanced computational photography for incredible detail and color.'
        },
        {
          title: 'Super Retina XDR Display',
          text: 'Always-On display with ProMotion technology for adaptive refresh rates up to 120Hz.'
        },
        {
          title: 'Titanium Design',
          text: 'Aerospace-grade titanium design that\'s both strong and lightweight.'
        }
      ]
    },
    mac: {
      title: 'Mac',
      subtitle: 'Supercharged by Apple Silicon',
      icon: 'https://www.apple.com/v/home/be/images/logos/macbook-air/logo__dcojfwkzna2q_large.png',
      image: 'https://www.apple.com/v/mac/home/br/images/overview/hero/macbook_air_15__f5djm2ixmqii_large.jpg',
      description: 'Mac is a family of personal computers designed, manufactured, and sold by Apple Inc. since January 1984. The original Macintosh was the first mass-market personal computer featuring a graphical user interface, built-in screen, and mouse. Apple sells Mac computers in various form factors including the MacBook Air, MacBook Pro, iMac, Mac mini, and Mac Studio.',
      features: [
        {
          title: 'Apple Silicon',
          text: 'Custom-designed M-series chips deliver incredible performance with industry-leading power efficiency.'
        },
        {
          title: 'macOS',
          text: 'The world\'s most advanced desktop operating system, designed to work perfectly with Apple hardware.'
        },
        {
          title: 'Stunning Displays',
          text: 'Liquid Retina and Liquid Retina XDR displays deliver incredible color accuracy and brightness.'
        },
        {
          title: 'All-Day Battery Life',
          text: 'Up to 18 hours of battery life lets you work all day without needing to recharge.'
        }
      ]
    },
    ipad: {
      title: 'iPad',
      subtitle: 'Lovable. Drawable. Magical.',
      icon: 'https://www.apple.com/v/home/be/images/logos/ipad/logo__dcojfwkzna2q_large.png',
      image: 'https://www.apple.com/v/ipad/home/cd/images/overview/hero/ipad_pro_hero__bh3eq6sqfjw2_large.jpg',
      description: 'iPad is a line of tablet computers designed, developed and marketed by Apple Inc., which run the iOS and iPadOS mobile operating systems. The first iPad was released on April 3, 2010. The user interface is built around the device\'s multi-touch screen, including a virtual keyboard. All iPads can connect via Wi-Fi; some models also have cellular connectivity.',
      features: [
        {
          title: 'M2 Chip',
          text: 'Desktop-class performance in a thin and light design for demanding creative workflows.'
        },
        {
          title: 'Liquid Retina XDR Display',
          text: 'Extreme dynamic range with 1000 nits of full-screen brightness and 1600 nits peak.'
        },
        {
          title: 'Apple Pencil',
          text: 'Pixel-perfect precision and imperceptible lag make Apple Pencil the ultimate tool for creatives.'
        },
        {
          title: 'iPadOS',
          text: 'Designed specifically for iPad with powerful features and intuitive multitasking capabilities.'
        }
      ]
    },
    watch: {
      title: 'Apple Watch',
      subtitle: 'A healthy leap ahead',
      icon: 'https://www.apple.com/v/home/be/images/logos/watch-series-9/logo__dcojfwkzna2q_large.png',
      image: 'https://www.apple.com/newsroom/images/product/watch/standard/Apple-Watch-Series-9-hero-230912_Full-Bleed-Image.jpg.large.jpg',
      description: 'Apple Watch is a line of smartwatches produced by Apple Inc. It incorporates fitness tracking, health-oriented capabilities, and wireless telecommunication, and integrates with iOS and other Apple products and services. The Apple Watch was released on April 24, 2015, and quickly became the best-selling wearable device.',
      features: [
        {
          title: 'Advanced Health Sensors',
          text: 'Measure your blood oxygen, take an ECG, and track temperature changes for insights into your menstrual cycle.'
        },
        {
          title: 'Fitness Tracking',
          text: 'Track your daily activity, workouts, and trends in the Fitness app on iPhone.'
        },
        {
          title: 'Always-On Retina Display',
          text: 'The bright Always-On Retina display is easy to read, even when your wrist is down.'
        },
        {
          title: 'Crash Detection',
          text: 'Advanced sensors can detect a severe car crash and automatically call emergency services.'
        }
      ]
    },
    airpods: {
      title: 'AirPods',
      subtitle: 'Magical connection',
      icon: 'https://www.apple.com/v/airpods/shared/compare/d/images/compare/icon_airpods_pro__c9umvyn83geu_large.png',
      image: 'https://www.apple.com/v/airpods/shared/compare/d/images/overview/airpods_pro_light__ets5a19rt3au_large.jpg',
      description: 'AirPods are wireless Bluetooth earbuds designed by Apple Inc. They were first announced on September 7, 2016, alongside the iPhone 7. Within two years, they became Apple\'s most popular accessory. AirPods are designed to automatically sync with Apple devices, using Apple\'s proprietary chip for improved connectivity.',
      features: [
        {
          title: 'Active Noise Cancellation',
          text: 'Blocks outside noise, so you can immerse yourself in music, podcasts, or calls.'
        },
        {
          title: 'Adaptive Transparency',
          text: 'Lets outside sounds in while reducing loud environmental noise.'
        },
        {
          title: 'Personalized Spatial Audio',
          text: 'Sound moves around you as if you\'re in the room with the artist or actor.'
        },
        {
          title: 'H2 Chip',
          text: 'The Apple-designed H2 chip delivers more processing power while using less energy.'
        }
      ]
    },
    vision: {
      title: 'Apple Vision Pro',
      subtitle: 'Welcome to spatial computing',
      icon: 'https://www.apple.com/v/apple-vision-pro/a/images/overview/hero/apple_vision_pro_logo__ux94yix23r6y_large.png',
      image: 'https://www.apple.com/newsroom/images/product/apple-vision-pro/standard/Apple-WWDC23-Vision-Pro-hero-230605_Full-Bleed-Image.jpg.large.jpg',
      description: 'Apple Vision Pro is a spatial computer that seamlessly blends digital content with your physical space. It creates an infinite canvas for apps that scales beyond traditional displays, transforming how you use the apps you love. Featuring visionOS, the world\'s first spatial operating system, Vision Pro lets you interact with digital content as if it\'s physically present in your space.',
      features: [
        {
          title: 'Spatial Computing',
          text: 'Interact with digital content as if it\'s physically present in your space.'
        },
        {
          title: 'Ultra-High-Resolution Display System',
          text: 'Features micro-OLED technology with 23 million pixels, delivering stunning clarity.'
        },
        {
          title: 'Eye Tracking',
          text: 'Look at an app to select it, tap your fingers to open it, and scroll by moving your wrist.'
        },
        {
          title: 'Spatial Audio',
          text: 'Creates an immersive sound experience that matches the visual environment.'
        }
      ]
    }
  };
  
  // Open product detail box
  productCards.forEach(card => {
    const learnMoreButton = card.querySelector('.learn-more-button');
    
    learnMoreButton.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent card click event
      openProductDetail(card.getAttribute('data-product'));
    });
    
    card.addEventListener('click', () => {
      openProductDetail(card.getAttribute('data-product'));
    });
  });
  
  // Close product detail box
  productDetailClose.addEventListener('click', () => {
    closeProductDetail();
  });
  
  // Close when clicking outside the box
  productDetailOverlay.addEventListener('click', (e) => {
    if (e.target === productDetailOverlay) {
      closeProductDetail();
    }
  });
  
  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productDetailOverlay.classList.contains('active')) {
      closeProductDetail();
    }
  });
  
  // Open product detail function
  function openProductDetail(productId) {
    const product = productDetails[productId];
    if (!product) return;
    
    // Create product detail content
    productDetailContent.innerHTML = `
      <div class="product-detail-header">
        <div class="product-detail-icon" style="background-image: url('${product.icon}')"></div>
        <div>
          <h2 class="product-detail-title">${product.title}</h2>
          <p class="product-detail-subtitle">${product.subtitle}</p>
        </div>
      </div>
      
      <img src="${product.image}" alt="${product.title}" class="product-detail-image">
      
      <div class="product-detail-section">
        <h3 class="product-detail-section-title">Overview</h3>
        <p class="product-detail-text">${product.description}</p>
      </div>
      
      <div class="product-detail-section">
        <h3 class="product-detail-section-title">Key Features</h3>
        <div class="product-detail-features">
          ${product.features.map(feature => `
            <div class="product-detail-feature">
              <h4 class="product-detail-feature-title">${feature.title}</h4>
              <p class="product-detail-feature-text">${feature.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
      
      <a href="#" class="product-detail-cta">Learn more on apple.com</a>
    `;
    
    // Show overlay
    productDetailOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    // Add animation class after a small delay
    setTimeout(() => {
      productDetailOverlay.querySelector('.product-detail-container').classList.add('active');
    }, 10);
  }
  
  // Close product detail function
  function closeProductDetail() {
    const detailContainer = productDetailOverlay.querySelector('.product-detail-container');
    detailContainer.style.transform = 'scale(0.9) rotateX(10deg)';
    detailContainer.style.opacity = '0';
    
    setTimeout(() => {
      productDetailOverlay.classList.remove('active');
      document.body.style.overflow = 'auto'; // Re-enable scrolling
    }, 300);
  }
});