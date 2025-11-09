"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, BookOpen, Target, TrendingUp, Shield, Zap, Users, BarChart3, Lightbulb, CheckCircle, Globe, Cpu, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function MarcoTeorico() {
  const conceptosFundamentales = [
    {
      icon: BookOpen,
      title: "Definición de Estandarización",
      description: "Según Lluen-Joel (2011), la estandarización unifica procedimientos para asegurar uniformidad en las operaciones. Se apoya en manuales y mapas de procesos que definen responsabilidades y estándares de calidad.",
      highlight: "Unificación de procedimientos"
    },
    {
      icon: Globe,
      title: "Organización Internacional ISO",
      description: "La ISO, creada en 1947, promueve más de 25,000 normas que regulan calidad, seguridad y eficiencia. Estas normas fortalecen la reputación y el cumplimiento legal.",
      highlight: "25,000+ normas internacionales"
    },
    {
      icon: Shield,
      title: "Normas ISO Principales",
      description: "ISO 9001 (calidad), ISO 14001 (medio ambiente), ISO 45001 (seguridad y salud), ISO 27001 (seguridad de la información), ISO 50001 (eficiencia energética).",
      highlight: "5 normas fundamentales"
    }
  ]

  const metodologiasMejora = [
    {
      icon: TrendingUp,
      title: "Lean Manufacturing",
      description: "Busca eliminar desperdicios y generar valor mediante herramientas como Just in Time, Kanban y KPI.",
      tools: ["Just in Time", "Kanban", "KPI", "Kaizen"]
    },
    {
      icon: BarChart3,
      title: "Six Sigma",
      description: "Reduce variabilidad y defectos con el método DMAIC (Definir, Medir, Analizar, Mejorar y Controlar).",
      tools: ["DMAIC", "Análisis estadístico", "Control de calidad"]
    },
    {
      icon: Cpu,
      title: "ITIL",
      description: "Marco de gestión de servicios de TI alineado con objetivos empresariales, integrado con enfoques ágiles y DevOps.",
      tools: ["Gestión de servicios", "DevOps", "Metodologías ágiles"]
    }
  ]

  const teoriasComplementarias = [
    {
      icon: CheckCircle,
      title: "Mejora Continua",
      description: "Modelo PDCA para la revisión y optimización constante de procesos (Deming, Juran, Ishikawa).",
      authors: "Deming, Juran, Ishikawa"
    },
    {
      icon: BarChart3,
      title: "Investigación de Operaciones",
      description: "Usa modelos matemáticos para optimizar recursos e inventarios (Hillier y Lieberman).",
      authors: "Hillier y Lieberman"
    },
    {
      icon: Users,
      title: "Gestión del Conocimiento",
      description: "Documenta y comparte prácticas efectivas (Nonaka y Takeuchi).",
      authors: "Nonaka y Takeuchi"
    },
    {
      icon: Shield,
      title: "Gestión de la Calidad Total",
      description: "Integra la calidad en todos los niveles de la empresa (Juran, Feigenbaum, Crosby).",
      authors: "Juran, Feigenbaum, Crosby"
    }
  ]

  const aplicacionesInventarios = [
    {
      title: "Equilibrio Oferta-Demanda",
      description: "La estandarización de inventarios asegura el equilibrio entre oferta y demanda, estableciendo políticas de existencias y reposición (Chase et al., 2017)."
    },
    {
      title: "Gestión por Procesos",
      description: "La gestión por procesos (Hammer y Champy) ayuda a visualizar la organización como un sistema interconectado."
    },
    {
      title: "Pensamiento Sistémico",
      description: "El pensamiento sistémico (Senge) promueve eficiencia global al entender las interconexiones organizacionales."
    }
  ]

  const innovacionDigitalizacion = [
    {
      icon: Cpu,
      title: "Industria 4.0",
      description: "Con la Industria 4.0, la estandarización incorpora tecnologías como IoT, análisis de datos y automatización, permitiendo trazabilidad y reducción de errores (Kagermann et al., 2013)."
    },
    {
      icon: BarChart3,
      title: "Tecnologías Emergentes",
      description: "IoT, análisis de datos y automatización permiten trazabilidad completa y reducción significativa de errores operativos."
    }
  ]

  const otrosEnfoques = [
    { name: "Kaizen (Imai)", description: "Mejora continua mediante participación colectiva" },
    { name: "Gestión del cambio (Kotter)", description: "Facilita la adopción de nuevos procesos" },
    { name: "Benchmarking (Camp)", description: "Compara con líderes del sector para mejorar el desempeño" },
    { name: "Ventaja competitiva (Porter)", description: "La estandarización reduce costos y mejora calidad" },
    { name: "Productividad (Sink y Tuttle)", description: "Relación entre resultados y recursos usados" },
    { name: "Planeación estratégica (Mintzberg)", description: "La estandarización apoya la ejecución de estrategias" },
    { name: "Auditoría y control interno (Arens et al.)", description: "Aseguran cumplimiento y retroalimentan la mejora" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Button>
            </Link>
            <div className="flex items-center gap-2 text-slate-600">
              <BookOpen className="h-5 w-5" />
              <span className="font-medium">Marco Teórico</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
              Marco Teórico
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
              Estandarización de Procesos e Inventarios
            </p>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-blue-600 to-slate-800 text-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-6 text-center">Introducción</h2>
                <p className="text-lg text-blue-100 leading-relaxed text-center">
                  La estandarización de procesos e inventarios es clave en la gestión empresarial moderna, 
                  pues permite mejorar la eficiencia, calidad, productividad y competitividad. Mediante 
                  metodologías y normas internacionales como ISO, Lean Manufacturing, Six Sigma e ITIL, 
                  las organizaciones optimizan recursos, reducen errores y fomentan la mejora continua.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Conceptos Fundamentales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">1. Conceptos y Fundamentos</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Bases teóricas que sustentan la estandarización de procesos
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {conceptosFundamentales.map((concepto, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <concepto.icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900">{concepto.title}</h3>
                      </div>
                      <p className="text-slate-600 leading-relaxed mb-4">{concepto.description}</p>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <span className="text-sm font-medium text-blue-800">{concepto.highlight}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Metodologías de Mejora */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">2. Metodologías de Mejora</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Enfoques sistemáticos para optimizar procesos organizacionales
              </p>
            </div>

            <div className="space-y-6">
              {metodologiasMejora.map((metodologia, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <metodologia.icon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-slate-900 mb-2">{metodologia.title}</h3>
                          <p className="text-slate-600 leading-relaxed mb-4">{metodologia.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {metodologia.tools.map((tool, toolIndex) => (
                              <span
                                key={toolIndex}
                                className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Teorías Complementarias */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">3. Teorías Complementarias</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Fundamentos teóricos que enriquecen la estandarización
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {teoriasComplementarias.map((teoria, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <teoria.icon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">{teoria.title}</h3>
                          <p className="text-slate-600 leading-relaxed mb-3">{teoria.description}</p>
                          <div className="bg-purple-50 rounded-lg p-3">
                            <span className="text-sm font-medium text-purple-800">{teoria.authors}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Aplicaciones en Inventarios */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">4. Aplicaciones en Inventarios y Procesos</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Implementación práctica de la estandarización
              </p>
            </div>

            <div className="space-y-6">
              {aplicacionesInventarios.map((aplicacion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{aplicacion.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{aplicacion.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Innovación y Digitalización */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">5. Innovación y Digitalización</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                El futuro de la estandarización con tecnologías emergentes
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {innovacionDigitalizacion.map((innovacion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <innovacion.icon className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">{innovacion.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{innovacion.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Otros Enfoques */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">6. Otros Enfoques Relevantes</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Metodologías adicionales que complementan la estandarización
              </p>
            </div>

            <Card className="bg-slate-50 border-2 border-slate-200">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {otrosEnfoques.map((enfoque, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <h4 className="font-semibold text-slate-900 mb-2">{enfoque.name}</h4>
                      <p className="text-sm text-slate-600">{enfoque.description}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Caso de Éxito */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-green-600 to-blue-600 text-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold mb-6">Caso de Éxito: Toyota</h2>
                  <p className="text-lg text-green-100 leading-relaxed max-w-3xl mx-auto">
                    Toyota, al implementar la ISO 14001, mejoró significativamente su sostenibilidad ambiental, 
                    reduciendo emisiones, consumo de energía y residuos industriales, demostrando el impacto 
                    positivo de la estandarización en la eficiencia operativa y responsabilidad corporativa.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                  Volver al Inicio
                  <ArrowLeft className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/objetivos">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                  Ver Objetivos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            © 2025 Estandarización de Procesos e Inventarios. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
