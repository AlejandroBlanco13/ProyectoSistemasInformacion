"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Target, CheckCircle, BookOpen, Lightbulb, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Objetivos() {
  const objetivosEspecificos = [
    {
      icon: BookOpen,
      title: "Identificar normativas internacionales",
      description: "Identificar las normativas internacionales de estandarización de procesos, como ISO 9001, ISO 14001, ISO 27001, Lean Manufacturing, Six Sigma, ITL, COBIT, PMBOK y sus aplicaciones en la mejora de procesos."
    },
    {
      icon: Lightbulb,
      title: "Describir complementariedad de metodologías",
      description: "Describir cómo las metodologías Lean Manufacturing y Six Sigma se complementan en la mejora de procesos, con el objetivo de eliminar desperdicios y la reducción de variabilidad."
    },
    {
      icon: BarChart3,
      title: "Analizar diferencias entre normativas ISO",
      description: "Analizar las diferencias entre las normativas ISO y además evaluar cómo contribuyen a la gestión de calidad y la seguridad de la información dentro de una organización."
    },
    {
      icon: CheckCircle,
      title: "Evaluar efectividad de COBIT",
      description: "Evaluar la efectividad de la implementación de COBIT en el campo de TI en una organización, tomando en cuenta sus beneficios y posibles limitaciones en el contexto empresarial."
    },
    {
      icon: Target,
      title: "Desarrollar plan de implementación ITIL",
      description: "Desarrollar un plan de implementación de ITIL en una organización de servicios de TI, integrando las mejores prácticas de gestión de servicios para optimizar la infraestructura tecnológica."
    }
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
              <Target className="h-5 w-5" />
              <span className="font-medium">Objetivos</span>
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
              Objetivos Específicos y Generales
            </h1>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Objetivo General */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-blue-600 to-slate-800 text-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold text-white">Objetivo General</h2>
                </div>
                <p className="text-lg text-blue-100 leading-relaxed">
                  Evaluar el impacto de las metodologías de estandarización de procesos (ISO, Lean Manufacturing, Six Sigma. Etc.) 
                  en la optimización de procesos y recursos para la eficiencia operativa en empresas, y como esta favorecen al 
                  crecimiento operativo de las organizaciones.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Objetivos Específicos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Objetivos Específicos</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Metas detalladas que guían nuestra investigación y análisis
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {objetivosEspecificos.map((objetivo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <objetivo.icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-3">{objetivo.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{objetivo.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Metodologías Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <Card className="bg-slate-50 border-2 border-slate-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-6 text-center">
                  Metodologías a Analizar
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "ISO 9001", "ISO 14001", "ISO 27001", "Lean Manufacturing",
                    "Six Sigma", "ITIL", "COBIT", "PMBOK"
                  ].map((metodologia, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <span className="text-sm font-medium text-slate-700">{metodologia}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                  Volver al Inicio
                  <ArrowLeft className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/introduccion">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                  Ver Introducción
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