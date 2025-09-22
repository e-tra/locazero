
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Contacto() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoServicio: '',
    ubicacion: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const formDataToSend = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d38doecs3ghg1jalfn40', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitMessage('¡Mensaje enviado correctamente! Te contactaremos en breve.');
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          tipoServicio: '',
          ubicacion: '',
          mensaje: ''
        });
      } else {
        setSubmitMessage('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
      }
    } catch (error) {
      setSubmitMessage('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <Link href="/servicios" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Servicios</Link>
            <Link href="/faq" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">FAQ</Link>
            <Link href="/contacto" className="text-[#51b038] font-medium cursor-pointer">Contacto</Link>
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
                Contacta con LocaZero para vaciar tu local en Barcelona
              </h1>
              <p className="text-xl mb-8 text-green-50 max-w-3xl mx-auto">
                Estamos aquí para ayudarte con el vaciado de tu local comercial, oficina o nave industrial. 
                Contacta con nuestro equipo de expertos y recibe un presupuesto personalizado sin compromiso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:609936590" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center">
                  Llamar: 609 93 65 90
                </a>
                <a href="https://wa.me/34609936590" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#51b038] transition-colors text-center">
                  WhatsApp Directo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Múltiples formas de contactar con nosotros
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Elige la forma más cómoda para contactar con nuestro equipo. Estamos disponibles 
              para resolver todas tus dudas sobre el vaciado de espacios en Barcelona.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: 'ri-phone-line',
                title: 'Teléfono Directo',
                info: '609 93 65 90',
                detail: 'Disponible 24/7 para urgencias',
                description: 'Llama directamente para consultas inmediatas'
              },
              {
                icon: 'ri-whatsapp-line',
                title: 'WhatsApp Business',
                info: '609 93 65 90',
                detail: 'Respuesta rápida',
                description: 'Chatea con nosotros por WhatsApp'
              },
              {
                icon: 'ri-mail-line',
                title: 'Email Corporativo',
                info: 'info@locazero.es',
                detail: 'Respuesta en 2-4 horas',
                description: 'Envía consultas detalladas por email'
              },
              {
                icon: 'ri-time-line',
                title: 'Horario de Atención',
                info: 'L-V: 8:00-18:00',
                detail: 'Sábados: 9:00-14:00',
                description: 'Horario de oficina para consultas'
              }
            ].map((contact, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${contact.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{contact.title}</h3>
                <div className="text-lg font-medium text-[#51b038] mb-1">{contact.info}</div>
                <div className="text-sm text-gray-600 mb-2">{contact.detail}</div>
                <div className="text-sm text-gray-500">{contact.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Solicita tu presupuesto gratuito
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Completa este formulario con los detalles de tu proyecto y te contactaremos 
                en menos de 24 horas con un presupuesto personalizado. Todos nuestros 
                presupuestos son gratuitos y sin compromiso.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Respuesta Rápida</h4>
                    <p className="text-gray-600 text-sm">Te contactamos en menos de 24 horas con tu presupuesto personalizado.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Sin Compromiso</h4>
                    <p className="text-gray-600 text-sm">Todos nuestros presupuestos son gratuitos y no te obligan a contratar.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Asesoramiento Profesional</h4>
                    <p className="text-gray-600 text-sm">Nuestros expertos te aconsejan sobre la mejor solución para tu proyecto.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-[#51b038]/10 rounded-lg border border-[#51b038]/20">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-6 h-6 bg-[#51b038] rounded-full flex items-center justify-center">
                    <i className="ri-shield-check-line text-white text-sm"></i>
                  </div>
                  <span className="font-medium text-gray-900">Datos Protegidos</span>
                </div>
                <p className="text-sm text-gray-600">
                  Tus datos están protegidos según la RGPD. Solo los utilizamos para contactarte 
                  sobre tu consulta y nunca los compartimos con terceros.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl">
              <form id="contacto-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent"
                    placeholder="Tu nombre y apellidos"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent"
                      placeholder="600 123 456"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tipoServicio" className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de servicio *
                  </label>
                  <select
                    id="tipoServicio"
                    name="tipoServicio"
                    value={formData.tipoServicio}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent pr-8"
                  >
                    <option value="">Selecciona el tipo de servicio</option>
                    <option value="Vaciado de Local Comercial">Vaciado de Local Comercial</option>
                    <option value="Vaciado de Oficina">Vaciado de Oficina</option>
                    <option value="Vaciado de Nave Industrial">Vaciado de Nave Industrial</option>
                    <option value="Limpieza y Desinfección">Limpieza y Desinfección</option>
                    <option value="Gestión de Mobiliario">Gestión de Mobiliario</option>
                    <option value="Servicio Completo">Servicio Completo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ubicacion" className="block text-sm font-medium text-gray-700 mb-2">
                    Ubicación del proyecto *
                  </label>
                  <input
                    type="text"
                    id="ubicacion"
                    name="ubicacion"
                    value={formData.ubicacion}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent"
                    placeholder="Barcelona, L'Hospitalet, Sabadell..."
                  />
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                    Describe tu proyecto
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#51b038] focus:border-transparent resize-none"
                    placeholder="Cuéntanos detalles sobre el espacio a vaciar, fechas aproximadas, urgencia, etc. (máximo 500 caracteres)"
                  />
                  <div className="text-right text-xs text-gray-500 mt-1">
                    {formData.mensaje.length}/500 caracteres
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#51b038] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#449932] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando...' : 'Solicitar Presupuesto Gratuito'}
                </button>

                {submitMessage && (
                  <div className={`p-4 rounded-lg text-center ${submitMessage.includes('correctamente') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Área de Servicio */}
      <section className="py-20 bg-[#7a806a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Área de servicio en Barcelona y provincia
            </h2>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Ofrecemos nuestros servicios de vaciado en Barcelona capital y toda su área metropolitana. 
              Nuestro equipo se desplaza donde lo necesites.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Zonas de cobertura principal
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  'Barcelona Capital', 'L\'Hospitalet de Llobregat', 'Badalona', 'Sabadell',
                  'Terrassa', 'Santa Coloma de Gramenet', 'Cornellà de Llobregat', 'Sant Boi de Llobregat',
                  'Mataró', 'Granollers', 'Rubí', 'Cerdanyola del Vallès',
                  'Viladecans', 'El Prat de Llobregat', 'Mollet del Vallès', 'Gavà'
                ].map((city, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                    <span className="text-white font-medium text-sm">{city}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-white mb-3">
                  ¿Tu localidad no aparece?
                </h4>
                <p className="text-green-50 mb-4">
                  También trabajamos en otras localidades de la provincia de Barcelona. 
                  Consúltanos sin compromiso para verificar la disponibilidad en tu zona.
                </p>
                <Link href="/contacto" className="bg-white text-[#7a806a] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors cursor-pointer">
                  Consultar Disponibilidad
                </Link>
              </div>
            </div>

            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Barcelona%20metropolitan%20area%20map%20showing%20service%20coverage%20zones%2C%20professional%20service%20territory%20map%20of%20Barcelona%20province%2C%20commercial%20areas%20and%20industrial%20zones%20coverage%20map%20with%20green%20markers&width=600&height=500&seq=contacto-mapa&orientation=landscape"
                alt="Área de servicio en Barcelona y provincia"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Información Adicional */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Información importante antes de contactar
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Para ofrecerte el mejor servicio y un presupuesto más preciso, ten en cuenta 
              esta información útil antes de contactarnos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-ruler-line',
                title: 'Dimensiones del Espacio',
                description: 'Si conoces las dimensiones aproximadas del local, oficina o nave, nos ayudará a calcular mejor el presupuesto. No es obligatorio, pero facilita el proceso.'
              },
              {
                icon: 'ri-calendar-line',
                title: 'Fechas Flexibles',
                description: 'Si tienes flexibilidad en las fechas, podemos ofrecerte mejores precios. Los trabajos programados con antelación suelen tener descuentos especiales.'
              },
              {
                icon: 'ri-truck-line',
                title: 'Acceso para Vehículos',
                description: 'Informa sobre las condiciones de acceso (ascensor, escaleras, parking para camión) para planificar mejor el trabajo y los equipos necesarios.'
              },
              {
                icon: 'ri-recycle-line',
                title: 'Tipo de Residuos',
                description: 'Si hay materiales especiales (químicos, amianto, electrónicos) es importante comunicarlo desde el inicio para cumplir con las normativas específicas.'
              },
              {
                icon: 'ri-time-line',
                title: 'Urgencia del Proyecto',
                description: 'Los trabajos urgentes (menos de 48h) tienen un recargo. Si planificas con tiempo, el precio será más económico y tendrás prioridad en fechas.'
              },
              {
                icon: 'ri-shield-check-line',
                title: 'Documentación Necesaria',
                description: 'Necesitaremos autorización del propietario, acceso al inmueble y, en algunos casos, permisos municipales. Te asesoramos sobre la documentación.'
              }
            ].map((info, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="w-12 h-12 bg-[#51b038] rounded-full flex items-center justify-center mb-4">
                  <i className={`${info.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
                <p className="text-gray-600 leading-relaxed">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mensaje de Confianza */}
      <section className="py-20 bg-[#51b038]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Confía en los expertos en vaciado de Barcelona
          </h2>
          <p className="text-xl text-green-50 mb-8">
            Con más de 15 años de experiencia y más de 500 proyectos completados con éxito, 
            somos tu mejor opción para el vaciado profesional en Barcelona. Contacta ahora 
            y comprueba por qué somos líderes del sector.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:609936590" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Llamar Ahora: 609 93 65 90
            </a>
            <a href="https://wa.me/34609936590" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#51b038] transition-colors">
              WhatsApp Directo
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
              <h4 className="text-white font-semibold mb-4">Ubicación</h4>
              <div className="space-y-2 text-gray-400 mb-4">
                <div className="flex items-start space-x-2">
                  <i className="ri-map-pin-line text-[#51b038] mt-1"></i>
                  <div>
                    <div>Carrer del Torrent de l'Olla, 208</div>
                    <div>08012 Barcelona</div>
                  </div>
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/6TM6JPQkk3bdXr9e7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-[#51b038] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#449932] transition-colors"
              >
                Ver en Google Maps
              </a>
            </div>

            <div className="mt-4">
              <Link href="https://readdy.ai/?origin=logo" className="text-gray-500 text-sm hover:text-gray-400 transition-colors cursor-pointer">
                Made 
                with 
                Readdy
              </Link>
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
