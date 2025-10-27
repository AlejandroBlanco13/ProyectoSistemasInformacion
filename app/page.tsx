"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Target,
  Shield,
  Zap,
  Search,
  FileText,
  Users,
  LineChart,
  ArrowRight,
} from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Home() {
  const benefits = [
    {
      icon: CheckCircle2,
      title: "Reducción de errores operativos",
      description: "Minimiza fallos mediante procesos claros y documentados",
    },
    {
      icon: BarChart3,
      title: "Mejora en el control de inventarios",
      description: "Visibilidad total y gestión eficiente de recursos",
    },
    {
      icon: TrendingUp,
      title: "Aumento de la productividad",
      description: "Optimiza tiempos y maximiza el rendimiento del equipo",
    },
    {
      icon: Target,
      title: "Optimización de recursos",
      description: "Aprovecha al máximo cada recurso disponible",
    },
    {
      icon: Shield,
      title: "Estandarización de reportes",
      description: "Métricas consistentes para mejor toma de decisiones",
    },
    {
      icon: Zap,
      title: "Mejora continua y trazabilidad",
      description: "Seguimiento detallado y evolución constante",
    },
  ]

  const stages = [
    {
      icon: Search,
      title: "Diagnóstico y análisis",
      description: "Evaluación profunda de procesos actuales e identificación de oportunidades",
    },
    {
      icon: FileText,
      title: "Diseño de procesos estándar",
      description: "Creación de procedimientos optimizados y documentación detallada",
    },
    {
      icon: Users,
      title: "Implementación y capacitación",
      description: "Despliegue de nuevos procesos y formación del equipo",
    },
    {
      icon: LineChart,
      title: "Monitoreo y mejora continua",
      description: "Seguimiento de KPIs y ajustes para optimización constante",
    },
  ]

  const impacts = [
    {
      title: "Disminución de costos",
      description: "Reducción significativa de gastos operativos y desperdicios",
    },
    {
      title: "Mayor eficiencia operativa",
      description: "Procesos más ágiles y tiempos de respuesta optimizados",
    },
    {
      title: "Toma de decisiones basada en datos",
      description: "Información precisa y oportuna para decisiones estratégicas",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-slate-800 text-white">
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern-logistics-warehouse.jpg')] opacity-20 bg-cover bg-center bg-no-repeat" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Estandarización de Procesos e Inventarios
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto text-balance">
              Optimiza la eficiencia operativa mediante la organización, control y mejora continua
            </p>
            <Link href="/introduccion">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 text-lg px-8 py-6 h-auto">
                Conoce más
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">¿Qué es la estandarización?</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              La estandarización de procesos e inventarios es una metodología estratégica que establece procedimientos
              uniformes y controlados para optimizar la gestión operativa de una organización.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              A través de la implementación de sistemas estructurados, se logra mayor control, trazabilidad y eficiencia
              en todas las operaciones, permitiendo a las empresas alcanzar niveles superiores de productividad y
              calidad.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <img
                src="/productivity-dashboard-inventory-control-illustrat.jpg"
                alt="Productividad y control de inventarios"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Beneficios Clave</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Transforma tu organización con ventajas tangibles y medibles
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <benefit.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                    <p className="text-slate-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Objetivos Button Section */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Conoce nuestros Objetivos
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Descubre las metas específicas y generales que guían nuestra metodología de estandarización
            </p>
            <Link href="/objetivos">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 h-auto">
                Ver Objetivos Específicos y Generales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Process Stages */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Etapas del Proceso</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Un camino estructurado hacia la excelencia operacional
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />

            <div className="space-y-12">
              {stages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 lg:text-right">
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className={`flex items-start gap-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <stage.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className={index % 2 === 0 ? "lg:text-right" : ""}>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">{stage.title}</h3>
                            <p className="text-slate-600">{stage.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden lg:block relative z-10">
                    <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Impact */}
      <section className="bg-gradient-to-br from-blue-600 to-slate-800 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Impacto Organizacional</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">Resultados tangibles que transforman tu negocio</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-colors duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 text-white">{impact.title}</h3>
                    <p className="text-blue-100">{impact.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <div className="inline-block">
              <img
                src="/workflow-process-diagram-optimization.jpg"
                alt="Flujo de trabajo optimizado"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 text-balance">
              Estandarizar es el primer paso hacia la excelencia operacional
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Comienza tu transformación hoy y lleva tu organización al siguiente nivel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                Iniciar Proyecto
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                Solicitar Presentación
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            © 2025 Estandarización de Procesos e Inventarios. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
