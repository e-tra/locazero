
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (cookieConsent) {
      setCookieAccepted(true);
    }

    // Scroll to top button logic
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const acceptCookies = () => {
    setCookieAccepted(true);
    localStorage.setItem('cookieConsent', 'true');
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-6 relative">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#51b038] rounded-full flex items-center justify-center">
              <i className="ri-building-line text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold text-[#51b038]">LocaZero</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-[#51b038] font-medium cursor-pointer">Inicio</Link>
            <Link href="/empresa" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Empresa</Link>
            <Link href="/servicios" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Servicios</Link>
            <Link href="/faq" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">FAQ</Link>
            <Link href="/contacto" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Contacto</Link>
          </nav>
          <button 
            onClick={toggleMobileMenu}
            className="w-6 h-6 flex items-center justify-center md:hidden cursor-pointer"
            aria-label="Abrir menú"
          >
            <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl transition-all duration-300`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 md:hidden z-50">
            <nav className="py-4">
              <Link 
                href="/" 
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-[#51b038] font-medium cursor-pointer border-l-4 border-[#51b038] bg-green-50"
              >
                Inicio
              </Link>
              <Link 
                href="/empresa" 
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-gray-700 hover:text-[#51b038] hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Empresa
              </Link>
              <Link 
                href="/servicios" 
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-gray-700 hover:text-[#51b038] hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Servicios
              </Link>
              <Link 
                href="/faq" 
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-gray-700 hover:text-[#51b038] hover:bg-gray-50 transition-colors cursor-pointer"
              >
                FAQ
              </Link>
              <Link 
                href="/contacto" 
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-gray-700 hover:text-[#51b038] hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Contacto
              </Link>
              <div className="px-6 py-3 border-t border-gray-200 mt-2">
                <a 
                  href="tel:609936590" 
                  className="block bg-[#51b038] text-white px-4 py-2 rounded-lg text-center font-medium mb-2"
                >
                  Llamar: 609 93 65 90
                </a>
                <a 
                  href="https://wa.me/34609936590" 
                  className="block border-2 border-[#51b038] text-[#51b038] px-4 py-2 rounded-lg text-center font-medium"
                >
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#51b038] to-[#7a806a] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`text-white transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Vaciado de locales comerciales en Barcelona
              </h1>
              <p className="text-xl mb-8 text-green-50">
                Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia. 
                Servicio profesional, rápido y con garantía total.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center cursor-pointer">
                  Solicitar presupuesto gratuito
                </Link>
                <a href="https://wa.me/34609936590" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#51b038] transition-colors text-center">
                  WhatsApp: 609 93 65 90
                </a>
              </div>
            </div>
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20commercial%20space%20clearing%20service%20in%20Barcelona%2C%20workers%20emptying%20office%20space%2C%20industrial%20warehouse%20cleaning%2C%20professional%20cleaning%20team%20in%20uniform%20removing%20furniture%20and%20equipment%20from%20commercial%20premises&width=600&height=500&seq=hero-vaciado&orientation=landscape"
                alt="Vaciado de locales comerciales en Barcelona"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Principal */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestros servicios de vaciado en Barcelona
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ofrecemos servicios integrales de vaciado para todo tipo de espacios comerciales e industriales, 
              garantizando un trabajo profesional y respetuoso con el medio ambiente.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-store-2-line',
                title: 'Vaciado de locales comerciales',
                description: 'Vaciamos tiendas, comercios y locales de todo tipo en Barcelona, gestionando mobiliario, estanterías y enseres comerciales con máxima profesionalidad.'
              },
              {
                icon: 'ri-building-4-line',
                title: 'Vaciado de oficinas',
                description: 'Servicio especializado en oficinas, despachos y espacios corporativos. Retiramos mobiliario de oficina, equipos informáticos y documentación.'
              },
              {
                icon: 'ri-factory-line',
                title: 'Vaciado de naves industriales',
                description: 'Vaciado integral de naves industriales, almacenes y espacios logísticos, incluyendo maquinaria pesada y equipos industriales.'
              },
              {
                icon: 'ri-brush-line',
                title: 'Limpieza y desinfección',
                description: 'Limpieza profesional posterior al vaciado, desinfección completa y acondicionamiento del espacio para su nueva utilización.'
              },
              {
                icon: 'ri-truck-line',
                title: 'Gestión y retirada',
                description: 'Gestión completa de mobiliario, maquinaria y enseres, con clasificación y tratamiento adecuado según el tipo de material.'
              },
              {
                icon: 'ri-recycle-line',
                title: 'Transporte a puntos limpios',
                description: 'Recogida y transporte responsable a puntos limpios autorizados, garantizando el cumplimiento de la normativa ambiental.'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-[#51b038] rounded-lg flex items-center justify-center mb-4">
                  <i className={`${service.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/servicios" className="bg-[#51b038] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#449932] transition-colors cursor-pointer">
              Ver todos los servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                ¿Por qué elegir LocaZero para el vaciado de tu local?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: 'ri-time-line',
                    title: 'Rapidez garantizada',
                    description: 'Trabajamos con urgencia para cumplir tus plazos, adaptándonos a tus necesidades temporales.'
                  },
                  {
                    icon: 'ri-shield-check-line',
                    title: 'Servicio asegurado',
                    description: 'Contamos con seguros de responsabilidad civil y garantías completas en todos nuestros trabajos.'
                  },
                  {
                    icon: 'ri-leaf-line',
                    title: 'Compromiso ecológico',
                    description: 'Gestión responsable de residuos con reciclaje y transporte a puntos limpios autorizados.'
                  },
                  {
                    icon: 'ri-money-euro-circle-line',
                    title: 'Precios transparentes',
                    description: 'Presupuestos sin sorpresas, con precios competitivos y sin costes ocultos.'
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0">
                      <i className={`${benefit.icon} text-white text-lg`}></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20cleaning%20team%20in%20Barcelona%20emptying%20commercial%20space%2C%20workers%20in%20uniform%20carrying%20furniture%20and%20equipment%2C%20clean%20organized%20commercial%20space%20clearing%20service%2C%20eco-friendly%20waste%20management&width=600&height=500&seq=benefits-team&orientation=landscape"
                alt="Equipo profesional de vaciado en Barcelona"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Zona de Servicio */}
      <section className="py-20 bg-[#7a806a]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Servimos Barcelona y toda su provincia
          </h2>
          <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
            Nuestro equipo se desplaza por toda Barcelona y su área metropolitana para ofrecerte 
            el mejor servicio de vaciado de locales comerciales, oficinas y naves industriales.
          </p>
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {[
              'Barcelona Capital', 'L\'Hospitalet', 'Badalona', 'Sabadell',
              'Terrassa', 'Santa Coloma', 'Mataró', 'Cornellà', 
              'Sant Boi', 'Granollers', 'Rubí', 'Viladecans'
            ].map((city, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <span className="text-white font-medium">{city}</span>
              </div>
            ))}
          </div>
          <Link href="/contacto" className="bg-white text-[#7a806a] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
            Consultar disponibilidad en tu zona
          </Link>
        </div>
      </section>

      {/* Elementos de Confianza */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              La confianza de nuestros clientes
            </h2>
            <p className="text-lg text-gray-600">
              Miles de locales vaciados con éxito en Barcelona y provincia
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Locales vaciados', icon: 'ri-store-2-line' },
              { number: '15+', label: 'Años de experiencia', icon: 'ri-time-line' },
              { number: '24h', label: 'Respuesta rápida', icon: 'ri-customer-service-line' },
              { number: '100%', label: 'Satisfacción garantizada', icon: 'ri-medal-line' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-white text-xl`}></i>
                </div>
                <div className="text-3xl font-bold text-[#51b038] mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#51b038]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            ¿Necesitas vaciar tu local, oficina o nave industrial?
          </h2>
          <p className="text-xl text-green-50 mb-8">
            Contacta con nosotros y recibe un presupuesto gratuito sin compromiso. 
            Nuestro equipo te asesorará en todo el proceso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Solicitar presupuesto gratuito
            </Link>
            <a href="tel:609936590" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#51b038] transition-colors">
              Llamar: 609 93 65 90
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center">
                  <i className="ri-building-line text-white text-lg"></i>
                </div>
                <span className="text-xl font-bold text-white">LocaZero</span>
              </div>
              <p className="text-gray-400">
                Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Vaciado de locales</li>
                <li>Vaciado de oficinas</li>
                <li>Vaciado de naves</li>
                <li>Limpieza y desinfección</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Barcelona y provincia</li>
                <li>Teléfono: 609 93 65 90</li>
                <li>Email: info@locazero.es</li>
                <li>Horario: L-V 8:00-18:00</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Enlaces</h4>
              <ul className="space-y-2">
                <Link href="/" className="text-gray-400 hover:text-white transition-colors block cursor-pointer">Inicio</Link>
                <Link href="/empresa" className="text-gray-400 hover:text-white transition-colors block cursor-pointer">Empresa</Link>
                <Link href="/servicios" className="text-gray-400 hover:text-white transition-colors block cursor-pointer">Servicios</Link>
                <Link href="/contacto" className="text-gray-400 hover:text-white transition-colors block cursor-pointer">Contacto</Link>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LocaZero. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/34609936590"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors z-50"
        aria-label="Contactar por WhatsApp"
      >
        <i className="ri-whatsapp-line text-2xl"></i>
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-[#51b038] hover:bg-[#449932] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-50"
          aria-label="Volver arriba"
        >
          <i className="ri-arrow-up-line text-xl"></i>
        </button>
      )}

      {/* Cookie Banner */}
      {!cookieAccepted && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              Utilizamos cookies para mejorar tu experiencia en nuestro sitio web. Al continuar navegando, aceptas nuestra política de cookies.
            </p>
            <button
              onClick={acceptCookies}
              className="bg-[#51b038] hover:bg-[#449932] px-6 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            >
              Aceptar cookies
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
