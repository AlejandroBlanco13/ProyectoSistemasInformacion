"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, CheckCircle, Target, TrendingUp, Shield, Users, Globe, ArrowRight, Lightbulb, BarChart3, Zap } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Conclusiones() {
  const hallazgosPrincipales = [
    {
      icon: Shield,
      title: "Normas ISO",
      description: "Las normas ISO brindan información relevante sobre cómo alcanzar los niveles de calidad requeridos y ayudan a comprender su funcionamiento en distintas áreas de aplicación.",
      impact: "Vital importancia para empresas que buscan mejorar sus estándares y conseguir reputación"
    },
    {
      icon: TrendingUp,
      title: "Lean Manufacturing y Six Sigma",
      description: "Enfatizan en la optimización de recursos, eliminación de desperdicios y reducción de variabilidad.",
      impact: "Herramientas fundamentales en la eficacia de múltiples sectores productivos"
    },
    {
      icon: Globe,
      title: "ITIL y COBIT",
      description: "Ofrecen marcos estructurados que fortalecen la gobernanza y la alineación estratégica de TI con objetivos empresariales.",
      impact: "Aseguran uso responsable y eficiente de recursos tecnológicos"
    },
    {
      icon: Target,
      title: "PMBOK",
      description: "Desarrollado por PMI, establece las bases metodológicas para la dirección de proyectos.",
      impact: "Aporta herramientas para planificar, ejecutar y controlar iniciativas con éxito"
    }
  ]

  const beneficiosOrganizacionales = [
    {
      icon: BarChart3,
      title: "Mejora del Desempeño",
      description: "El uso correcto de estos marcos y metodologías permite que las organizaciones mejoren su desempeño y puedan escalar en los mercados."
    },
    {
      icon: Users,
      title: "Valor Sostenible",
      description: "Las empresas generan valor sostenible dentro de sí mismas y consolidan una cultura que siempre busque la mejora continua."
    },
    {
      icon: Lightbulb,
      title: "Filosofía de Gestión",
      description: "No se trata solo de obtener certificaciones, sino de adoptar una filosofía de gestión basada en la eficiencia."
    },
    {
      icon: CheckCircle,
      title: "Competitividad",
      description: "Las empresas se convierten en entidades más competitivas y orientadas al cliente."
    }
  ]

  const resultadosFinales = [
    {
      title: "Capacidad de Respuesta",
      description: "Las organizaciones adoptan habilidades que les permiten responder efectivamente a las necesidades del mercado actual."
    },
    {
      title: "Fortaleza Organizacional",
      description: "Este enfoque fortalece la confianza, la transparencia y la escalabilidad en la gestión empresarial."
    },
    {
      title: "Transformación Cultural",
      description: "Se consolida una cultura organizacional orientada a la mejora continua y la excelencia operativa."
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
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Conclusiones</span>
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
              Conclusiones
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
              Síntesis de hallazgos y resultados de la investigación sobre estandarización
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
                <h2 className="text-2xl font-semibold mb-6 text-center">Resumen Ejecutivo</h2>
                <p className="text-lg text-blue-100 leading-relaxed text-center">
                  A lo largo de esta investigación se ha evidenciado la importancia de la estandarización de procesos 
                  y la gestión de la información como pilares fundamentales para las organizaciones de todo el mundo. 
                  Las metodologías analizadas demuestran ser herramientas esenciales para alcanzar la excelencia operativa 
                  y la competitividad empresarial.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Hallazgos Principales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Hallazgos Principales</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Principales descubrimientos sobre las metodologías de estandarización
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {hallazgosPrincipales.map((hallazgo, index) => (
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
                          <hallazgo.icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">{hallazgo.title}</h3>
                          <p className="text-slate-600 leading-relaxed mb-3">{hallazgo.description}</p>
                          <div className="bg-blue-50 rounded-lg p-3">
                            <span className="text-sm font-medium text-blue-800">{hallazgo.impact}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Beneficios Organizacionales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Beneficios Organizacionales</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Impacto positivo del uso correcto de marcos y metodologías
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {beneficiosOrganizacionales.map((beneficio, index) => (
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
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <beneficio.icon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">{beneficio.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{beneficio.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Filosofía de Gestión */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-green-600 to-blue-600 text-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold mb-6">Filosofía de Gestión</h2>
                  <p className="text-lg text-green-100 leading-relaxed max-w-4xl mx-auto">
                    El uso correcto de estos marcos y metodologías permite que las organizaciones puedan mejorar su 
                    desempeño, favoreciendo que las empresas puedan escalar en los mercados y que dentro de sí mismas 
                    generen un valor sostenible. Además, permite que consoliden una cultura que siempre busque una 
                    mejora continua. Viéndolo desde ese punto, no se trata de obtener solo las certificaciones, 
                    sino de adoptar la filosofía de gestión basada en la eficiencia.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Resultados Finales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Resultados Finales</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Transformación organizacional a través de la estandarización
              </p>
            </div>

            <div className="space-y-6">
              {resultadosFinales.map((resultado, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Zap className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-slate-900 mb-2">{resultado.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{resultado.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Conclusión Final */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-slate-800 to-blue-900 text-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold mb-6">Conclusión Final</h2>
                  <p className="text-lg text-slate-200 leading-relaxed max-w-4xl mx-auto">
                    En conclusión, la aplicación de estas normativas y metodologías convierte a las empresas en 
                    entidades más competitivas y orientadas al cliente, adoptando habilidades que les permiten ser 
                    capaces de responder a las necesidades del mercado actual. Por lo tanto, este enfoque fortalece 
                    la confianza, la transparencia y la escalabilidad en la gestión empresarial.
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
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                  Volver al Inicio
                  <ArrowLeft className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/marco-teorico">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                  Ver Marco Teórico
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
