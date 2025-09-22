
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Servicios() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const servicios = [
    {
      icon: 'ri-store-2-line',
      title: 'Vaciado de Locales Comerciales',
      description: 'Servicio integral especializado en el vaciado completo de tiendas, comercios, restaurantes y todo tipo de establecimientos comerciales en Barcelona y provincia.',
      details: [
        'Retirada de mobiliario comercial y estanterías',
        'Desmontaje de instalaciones específicas',
        'Gestión de productos y mercancías residuales',
        'Limpieza posterior y acondicionamiento',
        'Certificado de gestión de residuos'
      ],
      image: 'https://readdy.ai/api/search-image?query=commercial%20store%20space%20clearing%20in%20Barcelona%2C%20workers%20removing%20retail%20furniture%20and%20fixtures%2C%20empty%20commercial%20space%20after%20clearing%20service%2C%20professional%20cleaning%20team%20in%20uniform&width=500&height=300&seq=servicio-comercial&orientation=landscape'
    },
    {
      icon: 'ri-building-4-line',
      title: 'Vaciado de Oficinas',
      description: 'Especialistas en vaciado de oficinas, despachos profesionales y espacios corporativos, con especial atención a la documentación confidencial y equipos informáticos.',
      details: [
        'Retirada segura de mobiliario de oficina',
        'Gestión confidencial de documentación',
        'Desmontaje de equipos informáticos',
        'Separación y reciclaje de materiales',
        'Servicio de destrucción de documentos'
      ],
      image: 'https://readdy.ai/api/search-image?query=office%20space%20clearing%20in%20Barcelona%2C%20professional%20workers%20emptying%20corporate%20office%2C%20desk%20furniture%20removal%2C%20computer%20equipment%20handling%2C%20clean%20modern%20office%20space&width=500&height=300&seq=servicio-oficina&orientation=landscape'
    },
    {
      icon: 'ri-factory-line',
      title: 'Vaciado de Naves Industriales',
      description: 'Servicio especializado en el vaciado de naves industriales, almacenes y centros logísticos, incluyendo maquinaria pesada y equipos industriales complejos.',
      details: [
        'Desmontaje de maquinaria industrial',
        'Retirada de equipos pesados con grúa',
        'Gestión de materiales peligrosos',
        'Limpieza industrial profunda',
        'Certificaciones ambientales específicas'
      ],
      image: 'https://readdy.ai/api/search-image?query=industrial%20warehouse%20clearing%20in%20Barcelona%2C%20heavy%20machinery%20removal%20from%20industrial%20space%2C%20professional%20workers%20with%20cranes%20and%20equipment%2C%20large%20empty%20industrial%20facility&width=500&height=300&seq=servicio-nave&orientation=landscape'
    },
    {
      icon: 'ri-brush-line',
      title: 'Limpieza y Desinfección Posterior',
      description: 'Servicio complementario de limpieza profunda y desinfección tras el vaciado, dejando el espacio completamente acondicionado para su nueva utilización.',
      details: [
        'Limpieza profunda de suelos y paredes',
        'Desinfección completa del espacio',
        'Eliminación de olores residuales',
        'Tratamiento de manchas y residuos',
        'Certificado de salubridad'
      ],
      image: 'https://readdy.ai/api/search-image?query=professional%20deep%20cleaning%20and%20disinfection%20service%20in%20Barcelona%2C%20workers%20cleaning%20empty%20commercial%20space%2C%20industrial%20cleaning%20equipment%2C%20sanitization%20process%20in%20cleared%20facility&width=500&height=300&seq=servicio-limpieza&orientation=landscape'
    },
    {
      icon: 'ri-truck-line',
      title: 'Gestión y Retirada de Mobiliario',
      description: 'Servicio integral de gestión, clasificación y retirada de mobiliario, maquinaria y enseres, con posibilidad de valoración para segunda mano o donación.',
      details: [
        'Clasificación y valoración de enseres',
        'Gestión de mobiliario reutilizable',
        'Coordinación de donaciones benéficas',
        'Transporte especializado',
        'Documentación completa del proceso'
      ],
      image: 'https://readdy.ai/api/search-image?query=furniture%20removal%20and%20management%20service%20in%20Barcelona%2C%20workers%20loading%20furniture%20onto%20truck%2C%20organized%20furniture%20sorting%20and%20classification%2C%20professional%20moving%20equipment&width=500&height=300&seq=servicio-mobiliario&orientation=landscape'
    },
    {
      icon: 'ri-recycle-line',
      title: 'Transporte a Puntos Limpios Autorizados',
      description: 'Recogida responsable y transporte de residuos a puntos limpios autorizados, garantizando el cumplimiento de toda la normativa ambiental vigente.',
      details: [
        'Separación selectiva de residuos',
        'Transporte a puntos limpios certificados',
        'Gestión de residuos peligrosos',
        'Certificados de entrega y tratamiento',
        'Cumplimiento normativa ambiental'
      ],
      image: 'https://readdy.ai/api/search-image?query=waste%20transport%20to%20authorized%20clean%20points%20in%20Barcelona%2C%20eco-friendly%20waste%20management%20truck%2C%20recycling%20facility%2C%20sorted%20waste%20materials%20for%20environmental%20processing&width=500&height=300&seq=servicio-reciclaje&orientation=landscape'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#51b038] rounded-full flex items-center justify-center">
              <i className="ri-building-line text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold text-[#51b038]">LocaZero</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Inicio</Link>
            <Link href="/empresa" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Empresa</Link>
            <Link href="/servicios" className="text-[#51b038] font-medium cursor-pointer">Servicios</Link>
            <Link href="/faq" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">FAQ</Link>
            <Link href="/contacto" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Contacto</Link>
          </nav>
          <div className="w-6 h-6 flex items-center justify-center md:hidden">
            <i className="ri-menu-line text-xl cursor-pointer"></i>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#51b038] to-[#7a806a] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center text-white">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Servicios integrales de vaciado en Barcelona
              </h1>
              <p className="text-xl mb-8 text-green-50 max-w-3xl mx-auto">
                Ofrecemos soluciones completas para el vaciado de locales comerciales, oficinas y naves industriales 
                en Barcelona y toda su provincia, con garantía de calidad y compromiso ambiental.
              </p>
              <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
                Solicitar Presupuesto Personalizado
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Detallados */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestros servicios especializados
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Cada servicio está diseñado para cubrir las necesidades específicas de diferentes tipos de espacios, 
              garantizando siempre la máxima profesionalidad y eficiencia.
            </p>
          </div>

          <div className="space-y-16">
            {servicios.map((servicio, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-[#51b038] rounded-full flex items-center justify-center">
                      <i className={`${servicio.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{servicio.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {servicio.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">¿Qué incluye este servicio?</h4>
                    <ul className="space-y-3">
                      {servicio.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <i className="ri-check-line text-white text-sm"></i>
                          </div>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contacto" className="bg-[#51b038] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#449932] transition-colors cursor-pointer">
                    Solicitar Este Servicio
                  </Link>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <img 
                    src={servicio.image}
                    alt={servicio.title}
                    className="w-full h-auto rounded-lg shadow-xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso de Trabajo */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestro proceso de trabajo
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Metodología probada que garantiza eficiencia, seguridad y satisfacción del cliente 
              en cada proyecto de vaciado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Evaluación Inicial',
                description: 'Visitamos el espacio, evaluamos el volumen de trabajo y identificamos necesidades específicas del proyecto.',
                icon: 'ri-search-line'
              },
              {
                step: '02',
                title: 'Presupuesto Detallado',
                description: 'Elaboramos un presupuesto transparente con todos los conceptos incluidos y plazos de ejecución.',
                icon: 'ri-file-text-line'
              },
              {
                step: '03',
                title: 'Planificación y Ejecución',
                description: 'Organizamos los recursos necesarios y ejecutamos el trabajo con máxima eficiencia y seguridad.',
                icon: 'ri-tools-line'
              },
              {
                step: '04',
                title: 'Finalización y Entrega',
                description: 'Completamos la limpieza final, entregamos certificados y garantizamos la satisfacción total.',
                icon: 'ri-checkbox-circle-line'
              }
            ].map((proceso, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-lg shadow-lg">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-[#51b038] rounded-full flex items-center justify-center mx-auto">
                    <i className={`${proceso.icon} text-white text-2xl`}></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#7a806a] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{proceso.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{proceso.title}</h3>
                <p className="text-gray-600 leading-relaxed">{proceso.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios Adicionales */}
      <section className="py-20 bg-[#7a806a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Beneficios adicionales de nuestros servicios
            </h2>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Más allá del vaciado básico, ofrecemos valor añadido que marca la diferencia 
              en cada proyecto que realizamos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-time-line',
                title: 'Disponibilidad Inmediata',
                description: 'Capacidad de respuesta en menos de 24 horas para proyectos urgentes, adaptándonos a tus necesidades temporales.'
              },
              {
                icon: 'ri-shield-check-line',
                title: 'Seguro Completo',
                description: 'Todos nuestros servicios están cubiertos por seguros de responsabilidad civil y garantías de satisfacción.'
              },
              {
                icon: 'ri-leaf-line',
                title: 'Compromiso Ecológico',
                description: 'Gestión responsable de residuos con reciclaje prioritario y donación de enseres en buen estado.'
              },
              {
                icon: 'ri-money-euro-circle-line',
                title: 'Precios Competitivos',
                description: 'Tarifas transparentes y competitivas sin costes ocultos, con posibilidad de financiación en proyectos grandes.'
              },
              {
                icon: 'ri-customer-service-line',
                title: 'Atención Personalizada',
                description: 'Servicio de atención al cliente dedicado con seguimiento personalizado durante todo el proyecto.'
              },
              {
                icon: 'ri-certificate-line',
                title: 'Certificaciones Oficiales',
                description: 'Entregamos toda la documentación oficial requerida para cumplir con normativas legales y administrativas.'
              }
            ].map((beneficio, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-white">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <i className={`${beneficio.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-lg font-semibold mb-3">{beneficio.title}</h3>
                <p className="text-green-50 leading-relaxed">{beneficio.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contacto" className="bg-white text-[#7a806a] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Descubre Todos Nuestros Beneficios
            </Link>
          </div>
        </div>
      </section>

      {/* Sectores que Atendemos */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sectores que atendemos en Barcelona
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Nuestra experiencia abarca múltiples sectores empresariales, adaptando nuestros servicios 
              a las particularidades de cada industria.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'ri-shopping-bag-line', sector: 'Retail y Comercio' },
              { icon: 'ri-restaurant-line', sector: 'Hostelería' },
              { icon: 'ri-briefcase-line', sector: 'Oficinas Corporativas' },
              { icon: 'ri-hospital-line', sector: 'Centros Sanitarios' },
              { icon: 'ri-school-line', sector: 'Centros Educativos' },
              { icon: 'ri-car-line', sector: 'Talleres y Garajes' },
              { icon: 'ri-building-line', sector: 'Inmobiliarias' },
              { icon: 'ri-palette-line', sector: 'Estudios y Talleres' }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className={`${item.icon} text-white text-xl`}></i>
                </div>
                <span className="font-medium text-gray-900">{item.sector}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              ¿Tu sector no aparece en la lista? No te preocupes, tenemos experiencia en múltiples industrias.
            </p>
            <Link href="/contacto" className="bg-[#51b038] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#449932] transition-colors cursor-pointer">
              Consulta tu Caso Específico
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#51b038]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            ¿Listo para contratar nuestros servicios?
          </h2>
          <p className="text-xl text-green-50 mb-8">
            Contacta con nosotros para recibir un presupuesto personalizado y sin compromiso. 
            Te asesoraremos sobre el mejor servicio para tu proyecto específico.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Solicitar Presupuesto Gratuito
            </Link>
            <a href="https://wa.me/34609936590" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#51b038] transition-colors">
              WhatsApp: 609 93 65 90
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
                <li>Vaciado de Locales</li>
                <li>Vaciado de Oficinas</li>
                <li>Vaciado de Naves</li>
                <li>Limpieza y Desinfección</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Barcelona y Provincia</li>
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
    </div>
  );
}
