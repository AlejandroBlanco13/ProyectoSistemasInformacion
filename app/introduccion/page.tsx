"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, BookOpen, Target, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Introduccion() {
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
              <span className="font-medium">Introducción</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
              Introducción a la Estandarización
            </h1>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Content Cards */}
          <div className="space-y-8">
            {/* First Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-900">Fundamentos de la Estandarización</h2>
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    La estandarización de procesos e inventarios es un concepto fundamental en la gestión empresarial, 
                    esta tiene como objetivo mejorar la eficiencia operativa con ayuda de herramientas como investigación 
                    de operaciones, ya que esta garantiza calidad y optimización de los recursos disponibles. A través 
                    de la implementación de normativas y metodologías las empresas pueden llegar a cumplir sus objetivos 
                    deseados, reduciendo costos y manteniendo estándares de calidad. En esta investigación abordaremos 
                    temas principales tales como las metodologías para la estandarización de procesos, incluyendo ISO, 
                    Lean Manufacturing, Six Sigma, ITIL, COBIT y PMBOK.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Second Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-900">Metodologías Clave</h2>
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Además, se analizarán las metodologías Lean Manufacturing y Six Sigma, dos enfoques fundamentales 
                    en la mejora continua y la reducción de errores perjudiciales. Lean Manufacturing tiene como objetivo 
                    maximizar el valor para el cliente mediante la eliminación de todo tipo de desperdicio, por otro lado, 
                    Six Sigma se enfoca en reducir la variabilidad de los procesos. Estas metodologías han demostrado 
                    ser muy efectivas en la optimización de procesos y en la calidad de producción.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Third Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-900">Impacto Organizacional</h2>
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    A lo largo de esta investigación, exploramos cómo cada una de estas metodologías contribuye a la 
                    mejora de los procesos dentro de las organizaciones, desde la gestión de la calidad hasta la 
                    optimización de recursos. Además, se discutirá cómo estas metodologías se relacionan y cómo el 
                    uso adecuado de ellas puede contribuir a transformar una empresa, volviéndola más competitiva y 
                    eficiente en un mercado global cada vez más exigente.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-blue-600 to-slate-800 text-white hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-semibold mb-6 text-center">Conclusión</h2>
                  <p className="text-lg text-blue-100 leading-relaxed text-center">
                    Finalmente, se concluirá que la estandarización de procesos e inventarios, a través del uso de 
                    estas metodologías, no solo mejora la eficiencia operativa, sino que también ayuda a las empresas 
                    a posicionarse de manera estratégica para afrontar desafíos del entorno empresarial.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                  Volver al Inicio
                  <ArrowLeft className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                Explorar Metodologías
              </Button>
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
