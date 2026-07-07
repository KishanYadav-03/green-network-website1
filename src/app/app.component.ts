import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: string;
  name: string;
  category: 'headsets' | 'voice' | 'av' | 'infrastructure';
  image: string;
  description: string;
  features: string[];
  specs: { [key: string]: string };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Green Network';

  // Navigation State
  mobileMenuOpen = false;
  activeSection = 'home';

  // Hero Slider State
  activeSlide = 0;
  private slideInterval: any;
  heroSlides = [
    {
      title: 'The Virtual Era is Here',
      subtitle: 'Total Solutions in Enterprise Communications',
      description: 'Pioneering custom audio-visual integration, smart office automation, and unified communications for India’s top enterprises.',
      image: 'boardroom_hero.png',
      cta: 'Explore Solutions',
      link: 'solutions'
    },
    {
      title: 'Premium Sound. Zero Distractions.',
      subtitle: 'Professional Noise-Cancelling Headsets',
      description: 'Engineered for high-volume call centers and smart offices. Crystal clear voice transmission with all-day acoustic comfort.',
      image: 'headset_hero.png',
      cta: 'View Headsets',
      link: 'products'
    },
    {
      title: 'Intelligent Boardroom Spaces',
      subtitle: 'Audio & Video Integration Solutions',
      description: 'Empower virtual collaboration with high-definition multi-point video, smart displays, and auto-tracking cameras.',
      image: 'boardroom_av_hero.png',
      cta: 'View AV Solutions',
      link: 'products'
    }
  ];

  // Core Solutions
  solutions = [
    {
      id: 'voice',
      title: 'Voice Communications',
      subtitle: 'IP PBX & Unified Communications',
      description: 'Advanced VoIP, digital & SIP call systems that streamline internal and external corporate communications under one reliable roof.',
      icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      points: ['Avaya & NEC SIP Servers', 'Hospitality Voice Systems', 'Call Center Hub setups', 'PRI & GSM Gateways']
    },
    {
      id: 'av',
      title: 'AV & Boardroom Integration',
      subtitle: 'Smart Video Collaboration',
      description: 'Transform traditional conference spaces into interactive multimedia hubs with crisp acoustics, multi-screens, and unified controls.',
      icon: 'M15 10l5-5v14l-5-5H4V10h11z',
      points: ['Full-HD Video Conferencing', 'LFD & Interactive Video Walls', 'Laser Projection Systems', 'Smart Digital Signage']
    },
    {
      id: 'network',
      title: 'Network Infrastructure',
      subtitle: 'Structured Cabling & Hardware',
      description: 'High-speed data pathways and robust physical layers tailored for uninterrupted data throughput and cloud-ready operations.',
      icon: 'M4 4h16v12H4V4zm4 16h8M12 16v4',
      points: ['Structured Copper & Fiber', 'Enterprise Cisco Switching', 'Data Center Racks & Layouts', 'Power Backup (UPS) Systems']
    },
    {
      id: 'security',
      title: 'Security & Wireless',
      subtitle: 'CCTV Surveillance & Wireless Wi-Fi',
      description: 'Intelligent security cameras coupled with seamless campus-wide corporate Wi-Fi connectivity for secure and mobile workforces.',
      icon: 'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 008 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 8a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z',
      points: ['IP Cameras & AI Analytics', 'Access Control Systems', 'High-Density Wi-Fi Zones', 'UTM Firewall Security']
    }
  ];

  // Alliances List
  alliances = [
    { name: 'AVAYA', logoText: 'AVAYA' },
    { name: 'NEC', logoText: 'NEC' },
    { name: 'POLYCOM', logoText: 'POLYCOM' },
    { name: 'VOIX', logoText: 'VOIX' },
    { name: 'CISCO', logoText: 'CISCO' },
    { name: 'HONEYWELL', logoText: 'HONEYWELL' }
  ];

  // Product List
  products: Product[] = [
    {
      id: 'voix910',
      name: 'Voix910 Monaural Headset',
      category: 'headsets',
      image: 'https://green-network.in/wp-content/uploads/2017/05/Voix910-Monaural-Noise-Cancelling-Headset.jpg',
      description: 'Designed for intensive call center and office use, featuring a highly-sensitive noise-cancelling microphone and featherweight durability.',
      features: ['Ultra noise-cancelling microphone', 'Wideband audio frequency response', 'Acoustic shock protection', 'Adjustable headband and soft ear cushion'],
      specs: { 'Microphone Type': 'Uni-directional', 'Speaker Size': '28mm', 'Frequency Range': '100Hz - 10kHz', 'Cable Connection': 'Quick Disconnect (QD)', 'Weight': '52g' }
    },
    {
      id: 'voix940',
      name: 'Voix940 Pro Headset',
      category: 'headsets',
      image: 'https://green-network.in/wp-content/uploads/2017/05/Voix940-Pro-Wideband-Noise-Cancelling-Headset.jpg',
      description: 'Elite-class wideband binaural headset providing stereophonic audio and superior background noise isolation for premium clarity.',
      features: ['Dual-ear stereophonic audio', 'Premium wideband sound quality', 'Reinforced Kevlar cable', 'Flexible microphone boom rotation (300°)'],
      specs: { 'Microphone Type': 'Ultra Noise-Cancelling', 'Speaker Size': '36mm', 'Frequency Range': '50Hz - 15kHz', 'Cable Connection': 'Kevlar QD Cable', 'Weight': '78g' }
    },
    {
      id: 'voix930',
      name: 'Voix930 Pro Monaural',
      category: 'headsets',
      image: 'https://green-network.in/wp-content/uploads/2017/05/Voix930-Pro-Wideband-Noise-Cancelling-Monaural-Headset2.jpg',
      description: 'Professional monaural headset combining maximum day-long comfort with robust design, optimized for VoIP and Unified Communications.',
      features: ['Optimized for UC and VoIP', 'Lightweight ergonomic build', 'High-durability metal joint headband', 'SafeSound acoustic protection'],
      specs: { 'Microphone Type': 'Wideband noise-suppressing', 'Speaker Size': '32mm', 'Frequency Range': '80Hz - 12kHz', 'Cable Connection': 'Quick Disconnect (QD)', 'Weight': '60g' }
    },
    {
      id: 'voix920',
      name: 'Voix920 Binaural Headset',
      category: 'headsets',
      image: 'https://green-network.in/wp-content/uploads/2017/05/Voix920-Binaural-Noise-Cancelling-Headset-31.jpg',
      description: 'Robust two-ear headset delivering high-definition sound and noise cancelation, perfect for loud call center hubs.',
      features: ['Binaural noise-cancellation', 'Heavy-duty contact point materials', 'All-day soft leatherette cushions', 'Quick Disconnect (QD) connectivity'],
      specs: { 'Microphone Type': 'Directional noise-cancelling', 'Speaker Size': '30mm', 'Frequency Range': '100Hz - 10kHz', 'Cable Connection': 'QD Cable', 'Weight': '74g' }
    },
    {
      id: 'avaya-voice',
      name: 'Avaya Unified Voice Server',
      category: 'voice',
      image: 'https://green-network.in/wp-content/uploads/2017/12/ipbx.jpg',
      description: 'High-performance IP voice communication platform driving streamlined call flow and collaboration for multi-office enterprises.',
      features: ['Up to 3,000 extension scale', 'Integrated messaging & voicemail', 'Multi-location networking support', 'Advanced call routing analytics'],
      specs: { 'Deployment': 'On-Premises / Virtualized VM', 'Supported Protocols': 'SIP, H.323, IP', 'Max Active Calls': '500 concurrent', 'Chassis': '1U Rack-mount' }
    },
    {
      id: 'polycom-av',
      name: 'Polycom Room Video System',
      category: 'av',
      image: 'https://green-network.in/wp-content/uploads/2017/12/AV-Integration-2.jpg',
      description: 'Professional-grade boardroom video system driving high-fidelity collaboration across hybrid and modern meeting spaces.',
      features: ['Full HD 1080p60 camera capture', 'Dual display monitor outputs', 'Acoustic Fence voice isolation', 'Smart camera auto-framing technology'],
      specs: { 'Resolution': '1080p60 HD', 'Camera Zoom': '12x Optical Zoom', 'Audio Inputs': 'Polycom Table Mic array support', 'Network': 'IP (SIP / H.323)' }
    },
    {
      id: 'cisco-switch',
      name: 'Cisco Enterprise Switches',
      category: 'infrastructure',
      image: 'https://green-network.in/wp-content/uploads/2017/12/home-banner.jpg',
      description: 'High-density managed enterprise switch offering secure, resilient, and simplified network expansion for modern operations.',
      features: ['Layer 2 & Layer 3 switching support', 'Full Power over Ethernet (PoE+) capabilities', 'Advanced network security encryption', 'Cloud-ready management tools'],
      specs: { 'Ports': '24 or 48 Gigabit Ethernet', 'Uplinks': '4x 10G SFP+ ports', 'Stacking': 'Up to 160 Gbps bandwidth', 'Power': 'Dual redundant supplies' }
    }
  ];

  // Product Filter State
  selectedCategory: 'all' | 'headsets' | 'voice' | 'av' | 'infrastructure' = 'all';
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;

  // Office Configurator State
  configOfficeSize: 'small' | 'medium' | 'large' = 'medium';
  configNeeds = {
    headsets: true,
    voice: true,
    av: false,
    cabling: true,
    security: false
  };
  configResult: {
    recommendedModels: string[];
    specs: string[];
    priceRange: string;
  } | null = null;

  // Multi-step Quote Form State
  currentFormStep = 1;
  formData = {
    name: '',
    email: '',
    phone: '',
    company: '',
    solutions: {
      voice: false,
      av: false,
      networking: false,
      security: false
    },
    message: ''
  };
  isSubmitting = false;
  isSubmitted = false;

  ngOnInit() {
    this.filteredProducts = [...this.products];
    this.calculateConfig();
    this.startSlideShow();
  }

  ngOnDestroy() {
    this.stopSlideShow();
  }

  // Mobile Menu Methods
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  // Smooth Scroll and Navigation Highlight
  scrollToSection(sectionId: string) {
    this.activeSection = sectionId;
    this.closeMobileMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Slide Show Methods
  startSlideShow() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 6000);
  }

  stopSlideShow() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  setSlide(index: number) {
    this.activeSlide = index;
  }

  nextSlide() {
    this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
  }

  prevSlide() {
    this.activeSlide = (this.activeSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  // Product Filtering
  setFilter(category: 'all' | 'headsets' | 'voice' | 'av' | 'infrastructure') {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(p => p.category === category);
    }
  }

  openProductDetail(product: Product) {
    this.selectedProduct = product;
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  closeProductDetail() {
    this.selectedProduct = null;
    document.body.style.overflow = ''; // Unlock background scroll
  }

  // Office Configurator Calculations
  selectOfficeSize(size: 'small' | 'medium' | 'large') {
    this.configOfficeSize = size;
    this.calculateConfig();
  }

  toggleNeed(need: 'headsets' | 'voice' | 'av' | 'cabling' | 'security') {
    this.configNeeds[need] = !this.configNeeds[need];
    this.calculateConfig();
  }

  calculateConfig() {
    let models: string[] = [];
    let specs: string[] = [];
    let minPrice = 0;
    let maxPrice = 0;

    const multiplier = this.configOfficeSize === 'small' ? 1 : this.configOfficeSize === 'medium' ? 3 : 8;
    const sizeLabel = this.configOfficeSize === 'small' ? '1-15' : this.configOfficeSize === 'medium' ? '16-50' : '50+';

    if (this.configNeeds.headsets) {
      models.push(this.configOfficeSize === 'large' ? 'Voix940 Pro (Binaural)' : 'Voix910 Monaural');
      specs.push(`Noise-cancelling headsets for ${sizeLabel} agents`);
      minPrice += 1200 * multiplier;
      maxPrice += 2500 * multiplier;
    }

    if (this.configNeeds.voice) {
      models.push('Avaya Unified Communications Hub');
      specs.push(`Enterprise IP PBX Server configured for ${sizeLabel} active extensions`);
      minPrice += 15000 * multiplier;
      maxPrice += 30000 * multiplier;
    }

    if (this.configNeeds.av) {
      models.push('Polycom RealPresence Group 500');
      specs.push('Smart camera and audio array for boardrooms');
      minPrice += 45000;
      maxPrice += 90000;
    }

    if (this.configNeeds.cabling) {
      models.push('Cisco Catalyst L3 Smart Switches');
      specs.push(`Structured copper/fiber backbone with ${this.configOfficeSize === 'small' ? '24' : '48'} ports switches`);
      minPrice += 8000 * multiplier;
      maxPrice += 18000 * multiplier;
    }

    if (this.configNeeds.security) {
      models.push('AI IP Dome Cameras & UTM Firewall');
      specs.push(`24/7 video monitoring and network edge security for ${sizeLabel} workstation nodes`);
      minPrice += 10000 * multiplier;
      maxPrice += 22000 * multiplier;
    }

    // Default configuration if nothing is chosen
    if (models.length === 0) {
      this.configResult = {
        recommendedModels: ['Custom Consultative Setup Required'],
        specs: ['Select needs above to compile configuration.'],
        priceRange: '₹0'
      };
      return;
    }

    // Formatting INR pricing
    const formattedMin = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(minPrice);
    const formattedMax = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(maxPrice);

    this.configResult = {
      recommendedModels: models,
      specs: specs,
      priceRange: `${formattedMin} - ${formattedMax}`
    };
  }

  // Quote Form Steps
  setFormStep(step: number) {
    this.currentFormStep = step;
  }

  nextFormStep() {
    if (this.currentFormStep < 3) {
      this.currentFormStep++;
    }
  }

  prevFormStep() {
    if (this.currentFormStep > 1) {
      this.currentFormStep--;
    }
  }

  submitQuote() {
    this.isSubmitting = true;
    
    // Simulate server side delay
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSubmitted = true;
    }, 1800);
  }

  resetQuoteForm() {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      company: '',
      solutions: {
        voice: false,
        av: false,
        networking: false,
        security: false
      },
      message: ''
    };
    this.currentFormStep = 1;
    this.isSubmitted = false;
  }
}
