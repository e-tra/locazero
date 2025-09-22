
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Empresa() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
            <Link href="/empresa" className="text-[#51b038] font-medium cursor-pointer">Empresa</Link>
            <Link href="/servicios" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Servicios</Link>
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
                Empresa líder en vaciado de locales en Barcelona
              </h1>
              <p className="text-xl mb-8 text-green-50 max-w-3xl mx-auto">
                Con más de 15 años de experiencia, somos la empresa de referencia en vaciado de locales comerciales, 
                oficinas y naves industriales en Barcelona y toda su provincia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nuestra historia: 15 años transformando espacios
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                LocaZero nació en 2009 como respuesta a la creciente necesidad de servicios profesionales de vaciado 
                en Barcelona. Desde nuestros inicios, hemos mantenido un compromiso inquebrantable con la calidad, 
                la puntualidad y el respeto por el medio ambiente.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Lo que comenzó como una pequeña empresa familiar especializada en vaciado de locales comerciales, 
                se ha convertido en la referencia del sector en Barcelona y su área metropolitana. Hemos crecido 
                gracias a la confianza de nuestros clientes y a nuestro enfoque en ofrecer soluciones integrales.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Hoy, tras más de 500 proyectos completados con éxito, continuamos innovando en nuestros métodos 
                y ampliando nuestros servicios para adaptarnos a las necesidades cambiantes del mercado barcelonés.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#51b038] mb-2">2009</div>
                  <div className="text-gray-600">Fundación</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#51b038] mb-2">500+</div>
                  <div className="text-gray-600">Proyectos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#51b038] mb-2">15+</div>
                  <div className="text-gray-600">Años</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=historical%20evolution%20of%20commercial%20space%20clearing%20company%20in%20Barcelona%2C%20before%20and%20after%20commercial%20space%20renovation%2C%20professional%20cleaning%20team%20development%20over%20years%2C%20modern%20warehouse%20facility%20in%20Barcelona&width=600&height=500&seq=empresa-historia&orientation=landscape"
                alt="Historia de LocaZero en Barcelona"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestros valores empresariales
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Los principios que guían nuestro trabajo diario y nos han convertido en líderes 
              del sector del vaciado en Barcelona.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'ri-shield-check-line',
                title: 'Profesionalidad',
                description: 'Cada proyecto se ejecuta con los más altos estándares de calidad y profesionalismo, garantizando resultados excepcionales.'
              },
              {
                icon: 'ri-leaf-line',
                title: 'Sostenibilidad',
                description: 'Comprometidos con el medio ambiente, gestionamos residuos de forma responsable y promovemos el reciclaje en todos nuestros servicios.'
              },
              {
                icon: 'ri-time-line',
                title: 'Puntualidad',
                description: 'Cumplimos religiosamente con los plazos acordados, entendiendo que el tiempo es crucial en proyectos comerciales e industriales.'
              },
              {
                icon: 'ri-heart-line',
                title: 'Transparencia',
                description: 'Ofrecemos presupuestos claros sin costes ocultos y mantenemos una comunicación abierta durante todo el proceso.'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className={`${value.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misión */}
      <section className="py-20 bg-[#7a806a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20mission%20statement%20visualization%20for%20Barcelona%20commercial%20cleaning%20company%2C%20team%20working%20on%20large%20industrial%20space%20clearing%20project%2C%20modern%20equipment%20and%20eco-friendly%20waste%20management%2C%20Barcelona%20cityscape%20background&width=600&height=500&seq=empresa-mision&orientation=landscape"
                alt="Misión de LocaZero"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-6">
                Nuestra misión y visión
              </h2>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-green-200">Misión</h3>
                <p className="text-lg leading-relaxed text-green-50">
                  Facilitar la transformación de espacios comerciales e industriales en Barcelona mediante servicios 
                  integrales de vaciado, contribuyendo al desarrollo empresarial de nuestra ciudad con soluciones 
                  eficientes, sostenibles y de máxima calidad.
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-green-200">Visión</h3>
                <p className="text-lg leading-relaxed text-green-50">
                  Ser la empresa de referencia en servicios de vaciado en Cataluña, reconocida por nuestra 
                  innovación, compromiso ambiental y excelencia en el servicio al cliente, expandiendo 
                  nuestra presencia a toda la región.
                </p>
              </div>

              <Link href="/contacto" className="bg-white text-[#7a806a] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
                Conoce Nuestros Servicios
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestro equipo profesional
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Un equipo altamente cualificado y experimentado que garantiza la excelencia 
              en cada proyecto de vaciado en Barcelona.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Profesionales especializados
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Nuestro equipo está formado por profesionales con amplia experiencia en el sector del vaciado 
                y la gestión de residuos. Cada miembro ha sido seleccionado por su competencia técnica, 
                su compromiso con la calidad y su capacidad para trabajar bajo presión.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Todos nuestros trabajadores están debidamente formados en prevención de riesgos laborales, 
                manejo de maquinaria especializada y normativas de gestión de residuos. Además, reciben 
                formación continua para mantenerse actualizados con las últimas técnicas y regulaciones del sector.
              </p>
              
              <div className="space-y-4">
                {[
                  'Técnicos especializados en vaciado industrial',
                  'Operarios certificados en gestión de residuos',
                  'Conductores profesionales con licencias específicas',
                  'Supervisores con más de 10 años de experiencia'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-[#51b038] rounded-full flex items-center justify-center">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20cleaning%20team%20group%20photo%20in%20Barcelona%2C%20uniformed%20workers%20with%20safety%20equipment%2C%20diverse%20team%20of%20specialists%20in%20commercial%20space%20clearing%2C%20modern%20industrial%20background%20with%20Barcelona%20architecture&width=600&height=500&seq=empresa-equipo&orientation=landscape"
                alt="Equipo profesional de LocaZero"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Enfoque profesional en cada proyecto
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-search-line text-white text-xl"></i>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Evaluación inicial</h4>
                <p className="text-gray-600">Análisis detallado del espacio y planificación personalizada del proyecto.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-tools-line text-white text-xl"></i>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Ejecución experta</h4>
                <p className="text-gray-600">Aplicación de técnicas profesionales con equipamiento de última generación.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-checkbox-circle-line text-white text-xl"></i>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Control de calidad</h4>
                <p className="text-gray-600">Supervisión continua y verificación final para garantizar la excelencia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=experience%20showcase%20of%2015%20years%20in%20commercial%20space%20clearing%20in%20Barcelona%2C%20timeline%20of%20successful%20projects%2C%20industrial%20warehouse%20transformation%2C%20professional%20achievements%20in%20waste%20management&width=600&height=500&seq=empresa-experiencia&orientation=landscape"
                alt="15 años de experiencia en Barcelona"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                15 años de experiencia avalan nuestro trabajo
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Durante década y media hemos perfeccionado nuestras técnicas y procesos, acumulando una 
                experiencia invaluable en el vaciado de todo tipo de espacios comerciales e industriales 
                en Barcelona y su área metropolitana.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Hemos trabajado con empresas de todos los sectores: desde pequeños comercios familiares 
                hasta grandes corporaciones multinacionales, adaptando siempre nuestro servicio a las 
                necesidades específicas de cada cliente y proyecto.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-[#51b038] mb-2">500+</div>
                  <div className="text-gray-600">Locales Vaciados</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-[#51b038] mb-2">100%</div>
                  <div className="text-gray-600">Proyectos Completados</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-[#51b038] mb-2">24h</div>
                  <div className="text-gray-600">Tiempo de Respuesta</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-[#51b038] mb-2">98%</div>
                  <div className="text-gray-600">Satisfacción Cliente</div>
                </div>
              </div>

              <Link href="/servicios" className="bg-[#51b038] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#449932] transition-colors cursor-pointer">
                Descubre Nuestros Servicios
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Garantías */}
      <section className="py-20 bg-[#51b038]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Garantías que nos respaldan
            </h2>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Trabajamos con total transparencia y ofrecemos garantías sólidas que demuestran 
              nuestro compromiso con la excelencia en cada proyecto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-shield-check-line',
                title: 'Seguro de responsabilidad civil',
                description: 'Contamos con póliza de seguro que cubre cualquier eventualidad durante el desarrollo de nuestros servicios.'
              },
              {
                icon: 'ri-file-text-line',
                title: 'Licencias y certificaciones',
                description: 'Poseemos todas las licencias necesarias para operar como gestores de residuos autorizados en Cataluña.'
              },
              {
                icon: 'ri-recycle-line',
                title: 'Certificado de gestión ambiental',
                description: 'Garantizamos el tratamiento responsable de residuos conforme a la normativa ambiental europea.'
              },
              {
                icon: 'ri-money-euro-circle-line',
                title: 'Presupuestos sin sorpresas',
                description: 'Comprometidos con la transparencia, nuestros presupuestos no incluyen costes ocultos adicionales.'
              },
              {
                icon: 'ri-time-line',
                title: 'Cumplimiento de plazos',
                description: 'Garantizamos el cumplimiento de los plazos acordados o compensamos por los retrasos injustificados.'
              },
              {
                icon: 'ri-customer-service-line',
                title: 'Atención post-servicio',
                description: 'Ofrecemos seguimiento y soporte técnico incluso después de finalizar el proyecto principal.'
              }
            ].map((guarantee, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-white">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <i className={`${guarantee.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-lg font-semibold mb-3">{guarantee.title}</h3>
                <p className="text-green-50 leading-relaxed">{guarantee.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Solicita Tu Presupuesto Garantizado
            </Link>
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
