
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FAQ() {
  const [isVisible, setIsVisible] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: '¿Cuánto tiempo tarda el vaciado de un local comercial en Barcelona?',
      answer: 'El tiempo depende del tamaño del local y del volumen de enseres a retirar. Un local pequeño (50-100m²) puede vaciarse en medio día, mientras que espacios más grandes pueden requerir 1-3 días. Realizamos una evaluación previa para proporcionar un cronograma exacto. Nuestro equipo está preparado para trabajar en horarios flexibles, incluyendo fines de semana si es necesario para cumplir con tus plazos.'
    },
    {
      question: '¿Qué incluye el precio del servicio de vaciado?',
      answer: 'Nuestro precio incluye la mano de obra especializada, transporte de los residuos, gestión en puntos limpios autorizados, limpieza básica posterior al vaciado y todos los certificados legales requeridos. También incluimos el seguro de responsabilidad civil durante todo el proceso. Los únicos costes adicionales podrían surgir por servicios extras como limpieza profunda, tratamiento de residuos peligrosos especializados o trabajos fuera del horario normal.'
    },
    {
      question: '¿Necesito estar presente durante el vaciado de mi oficina?',
      answer: 'No es imprescindible que estés presente durante todo el proceso, pero sí recomendamos que alguien autorizado esté disponible al inicio para dar indicaciones específicas y al final para la entrega. Si hay documentación confidencial o elementos de valor, es aconsejable supervisar esa parte del proceso. También podemos coordinar el acceso con administradores de fincas o porteros si tienes las autorizaciones correspondientes.'
    },
    {
      question: '¿Qué pasa con los muebles y enseres que aún están en buen estado?',
      answer: 'Evaluamos todos los enseres y separamos aquellos que están en buen estado para darles una segunda vida. Coordinamos donaciones a organizaciones benéficas, gestionamos la venta a empresas de segunda mano o, si lo prefieres, podemos ayudarte a contactar con compradores interesados. Esta gestión responsable no solo ayuda al medio ambiente, sino que también puede reducir los costes del servicio al generar algún valor de recuperación.'
    },
    {
      question: '¿Trabajáis con naves industriales que tengan maquinaria pesada?',
      answer: 'Sí, tenemos experiencia y equipamiento especializado para el desmontaje y transporte de maquinaria industrial pesada. Contamos con grúas, equipos de elevación y personal técnico especializado en este tipo de trabajos. También gestionamos permisos especiales de transporte cuando es necesario y coordinamos con empresas especializadas en la compra de maquinaria industrial usada. Cada proyecto industrial se planifica individualmente según sus características específicas.'
    },
    {
      question: '¿Ofrecéis servicio de limpieza después del vaciado?',
      answer: 'Sí, incluimos limpieza básica en todos nuestros servicios de vaciado, que consiste en barrido, aspirado y retirada de restos menores. También ofrecemos servicios de limpieza profunda adicionales que incluyen fregado de suelos, limpieza de paredes, desinfección completa y eliminación de olores. Para proyectos que requieren acondicionamiento completo del espacio, trabajamos con empresas de reformas y acondicionamiento que pueden continuar el trabajo donde nosotros lo dejamos.'
    },
    {
      question: '¿Cuál es vuestro horario de trabajo y atendéis urgencias?',
      answer: 'Nuestro horario normal es de lunes a viernes de 8:00 a 18:00 horas, pero ofrecemos flexibilidad horaria según las necesidades del cliente. Para urgencias, disponemos de servicio 24/7 con recargo por horario nocturno o festivo. Entendemos que muchas veces los vaciados deben realizarse fuera del horario comercial para no interferir con la actividad normal del negocio, por lo que nos adaptamos completamente a vuestras necesidades operativas.'
    },
    {
      question: '¿Qué documentación proporcionáis al finalizar el servicio?',
      answer: 'Al finalizar cada proyecto entregamos un paquete completo de documentación que incluye: certificado de gestión de residuos, albaranes de entrega en puntos limpios autorizados, fotografías del antes y después, factura detallada y certificado de finalización del servicio. Si es necesario para trámites administrativos o legales, también podemos proporcionar certificados adicionales de salubridad, informes técnicos específicos o cualquier otra documentación que requieras para cumplir con normativas específicas de tu sector.'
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
            <Link href="/servicios" className="text-gray-700 hover:text-[#51b038] transition-colors cursor-pointer">Servicios</Link>
            <Link href="/faq" className="text-[#51b038] font-medium cursor-pointer">FAQ</Link>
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
                Preguntas frecuentes sobre vaciado en Barcelona
              </h1>
              <p className="text-xl mb-8 text-green-50 max-w-3xl mx-auto">
                Resolvemos todas tus dudas sobre nuestros servicios de vaciado de locales comerciales, 
                oficinas y naves industriales en Barcelona y provincia.
              </p>
              <Link href="/contacto" className="bg-white text-[#51b038] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
                ¿No encuentras tu respuesta? Contáctanos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Respuestas a las preguntas más habituales
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Hemos recopilado las consultas más frecuentes de nuestros clientes para ayudarte 
              a entender mejor nuestros servicios y procesos de trabajo.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg shadow-md">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors rounded-lg"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <div className="w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`ri-${openFAQ === index ? 'subtract' : 'add'}-line text-white text-lg transition-transform duration-200`}></i>
                  </div>
                </button>
                
                {openFAQ === index && (
                  <div className="px-6 pb-4">
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed text-base">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Información Adicional */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Información útil sobre vaciado de locales
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Consejos y datos importantes que debes conocer antes de contratar 
              un servicio de vaciado en Barcelona.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-time-line',
                title: 'Planificación de tiempos',
                description: 'Te recomendamos planificar el vaciado con al menos una semana de antelación. Para proyectos grandes o con fechas límite estrictas, es mejor contactar con 2-3 semanas de margen. Esto permite una mejor coordinación y garantiza disponibilidad en las fechas deseadas.'
              },
              {
                icon: 'ri-file-text-line',
                title: 'Documentación necesaria',
                description: 'Para iniciar el servicio necesitaremos autorización del propietario, identificación del responsable y, en algunos casos, permisos del ayuntamiento. Si hay residuos especiales, requerimos información adicional sobre su naturaleza y cantidad.'
              },
              {
                icon: 'ri-money-euro-circle-line',
                title: 'Formas de pago',
                description: 'Aceptamos pago al contado, transferencia bancaria y financiación para proyectos grandes. Solicitamos un adelanto del 30% para reservar fecha y equipo, y el resto al finalizar el servicio. Todas las facturas incluyen IVA y certificados oficiales.'
              },
              {
                icon: 'ri-shield-check-line',
                title: 'Seguros y garantías',
                description: 'Todos nuestros servicios están cubiertos por seguro de responsabilidad civil. Garantizamos la reposición o reparación de cualquier daño causado durante el trabajo. También ofrecemos garantía de satisfacción del 100% en todos nuestros proyectos.'
              },
              {
                icon: 'ri-leaf-line',
                title: 'Gestión medioambiental',
                description: 'Cumplimos estrictamente con la normativa ambiental catalana. Separamos residuos para reciclaje, gestionamos donaciones de enseres útiles y tratamos residuos peligrosos con empresas especializadas. Proporcionamos certificados de gestión ambiental.'
              },
              {
                icon: 'ri-customer-service-line',
                title: 'Atención al cliente',
                description: 'Nuestro equipo de atención al cliente está disponible de lunes a viernes de 8:00 a 18:00. Para urgencias, disponemos de servicio 24/7. Todas las consultas se responden en menos de 2 horas durante horario laboral.'
              }
            ].map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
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

      {/* Proceso de Presupuesto */}
      <section className="py-20 bg-[#7a806a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl font-bold mb-4">
              ¿Cómo funciona nuestro proceso de presupuesto?
            </h2>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Te explicamos paso a paso cómo elaboramos presupuestos precisos y transparentes 
              para tu proyecto de vaciado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Contacto inicial',
                description: 'Llámanos o escríbenos con los detalles básicos de tu proyecto. Te haremos algunas preguntas iniciales para entender tus necesidades.',
                icon: 'ri-phone-line'
              },
              {
                step: '2',
                title: 'Visita técnica',
                description: 'Programamos una visita gratuita para evaluar el espacio, medir volúmenes y identificar cualquier particularidad del proyecto.',
                icon: 'ri-search-line'
              },
              {
                step: '3',
                title: 'Presupuesto detallado',
                description: 'En 24-48 horas recibirás un presupuesto completo con todos los conceptos detallados y cronograma de trabajo.',
                icon: 'ri-file-text-line'
              },
              {
                step: '4',
                title: 'Confirmación',
                description: 'Una vez aceptado el presupuesto, programamos fecha de inicio y te enviamos toda la documentación necesaria.',
                icon: 'ri-checkbox-circle-line'
              }
            ].map((proceso, index) => (
              <div key={index} className="text-center text-white">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm">
                    <i className={`${proceso.icon} text-white text-2xl`}></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#51b038] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{proceso.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3">{proceso.title}</h3>
                <p className="text-green-50 leading-relaxed">{proceso.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contacto" className="bg-white text-[#7a806a] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Solicitar Presupuesto Gratuito
            </Link>
          </div>
        </div>
      </section>

      {/* Consejos Útiles */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Consejos útiles para el vaciado de tu local
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Recomendaciones de nuestros expertos para preparar y optimizar 
              el proceso de vaciado de tu espacio.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Antes del vaciado</h3>
              <div className="space-y-4">
                {[
                  'Realiza un inventario de objetos de valor o personales que quieras conservar',
                  'Separa documentación importante o confidencial que requiera tratamiento especial',
                  'Informa a vecinos y administración sobre la fecha y horario del vaciado',
                  'Asegúrate de tener acceso libre para nuestro equipo y vehículos',
                  'Retira productos químicos o materiales peligrosos si los hay'
                ].map((consejo, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#51b038] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-gray-700">{consejo}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Durante el proceso</h3>
              <div className="space-y-4">
                {[
                  'Mantén comunicación fluida con nuestro supervisor de obra',
                  'Señala cualquier elemento que tenga valor sentimental o económico',
                  'Supervisa la separación de materiales reciclables si es importante para ti',
                  'Conserva nuestra documentación y certificados para tus registros',
                  'Informa inmediatamente cualquier hallazgo inesperado o problema'
                ].map((consejo, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#7a806a] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-gray-700">{consejo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gray-50 p-8 rounded-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              ¿Necesitas asesoramiento personalizado?
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Nuestros expertos están disponibles para resolver cualquier duda específica sobre tu proyecto. 
              No dudes en contactarnos para recibir asesoramiento profesional gratuito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto" className="bg-[#51b038] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#449932] transition-colors text-center cursor-pointer">
                Contactar Ahora
              </Link>
              <a href="https://wa.me/34609936590" className="border-2 border-[#51b038] text-[#51b038] px-6 py-3 rounded-lg font-medium hover:bg-[#51b038] hover:text-white transition-colors text-center">
                WhatsApp: 609 93 65 90
              </a>
            </div>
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
