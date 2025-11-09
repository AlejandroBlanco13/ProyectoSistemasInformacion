"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  BookOpen,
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

      {/* Video Section */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Presentación del Proyecto
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Descubre más sobre nuestra metodología de estandarización a través de este video explicativo
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/mRvV0abd4Xo"
                    title="Estandarización de Procesos e Inventarios - Presentación del Proyecto"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Navigation Buttons Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Explora Nuestro Proyecto
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Descubre los fundamentos teóricos, objetivos y metodologías de nuestra propuesta
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Marco Teórico Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                <CardContent className="p-6 text-center flex flex-col flex-grow">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Marco Teórico</h3>
                  <p className="text-slate-600 mb-6 flex-grow">
                    Fundamentos teóricos y metodologías que sustentan la estandarización de procesos
                  </p>
                  <Link href="/marco-teorico">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Explorar Marco Teórico
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Objetivos Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                <CardContent className="p-6 text-center flex flex-col flex-grow">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Objetivos</h3>
                  <p className="text-slate-600 mb-6 flex-grow">
                    Metas específicas y generales que guían nuestra metodología de estandarización
            </p>
            <Link href="/objetivos">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      Ver Objetivos
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Introducción Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                <CardContent className="p-6 text-center flex flex-col flex-grow">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Introducción</h3>
                  <p className="text-slate-600 mb-6 flex-grow">
                    Conceptos fundamentales y metodologías clave de la estandarización
                  </p>
                  <Link href="/introduccion">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                      Ver Introducción
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Conclusiones Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                <CardContent className="p-6 text-center flex flex-col flex-grow">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Conclusiones</h3>
                  <p className="text-slate-600 mb-6 flex-grow">
                    Síntesis de hallazgos y resultados de la investigación sobre estandarización
                  </p>
                  <Link href="/conclusiones">
                    <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                      Ver Conclusiones
                      <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
                </CardContent>
              </Card>
          </motion.div>
          </div>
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
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-colors duration-300 h-full">
                  <CardContent className="p-6 h-full flex flex-col">
                    <h3 className="text-2xl font-semibold mb-3 text-white">{impact.title}</h3>
                    <p className="text-blue-100 flex-grow">{impact.description}</p>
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

      {/* Desarrollo del Proyecto - Tabs Section */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Desarrollo del Proyecto</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Fundamentos teóricos y metodologías que sustentan nuestra propuesta de estandarización
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Tabs defaultValue="normativas" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-3 mb-8">
                <TabsTrigger value="normativas" className="text-sm">Normativas ISO</TabsTrigger>
                <TabsTrigger value="organismos" className="text-sm">Organismos</TabsTrigger>
                <TabsTrigger value="normas" className="text-sm">Principales Normas</TabsTrigger>
                <TabsTrigger value="lean" className="text-sm">Lean Manufacturing</TabsTrigger>
                <TabsTrigger value="sixsigma" className="text-sm">Six Sigma</TabsTrigger>
                <TabsTrigger value="itil" className="text-sm">ITIL</TabsTrigger>
              </TabsList>

              <TabsContent value="normativas" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Normativas Internacionales de Estandarización de Procesos</h3>
                  <div className="space-y-4 text-slate-700">
                    <p>
                      La estandarización consiste en unificar características, procedimientos y métodos para asegurar que las actividades empresariales sigan criterios uniformes y eficientes.
                    </p>
                    <p>
                      Se busca documentar procesos, definir responsabilidades y mantener el orden operativo, con el fin de agregar valor y mejorar continuamente dentro de las organizaciones.
                    </p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="organismos" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Organismos Internacionales de Normalización</h3>
                  <div className="space-y-4 text-slate-700">
                    <p>
                      El documento destaca a la <strong>ISO (International Organization for Standardization)</strong> como el principal referente mundial.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Fundación:</h4>
                        <p>1947, tras la Segunda Guerra Mundial.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Propósito:</h4>
                        <p>Crear normas internacionales que aseguren calidad, seguridad y eficiencia.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Proceso de creación:</h4>
                        <p>Involucra comités técnicos, consenso internacional y revisión periódica cada 5 años.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Cobertura actual:</h4>
                        <p>Más de 25,000 normas aplicables a diferentes industrias.</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="normas" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Principales Normas ISO</h3>
                  <div className="space-y-6 text-slate-700">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-2">ISO 9001 (Calidad)</h4>
                          <p>Mejora la satisfacción del cliente y promueve la mejora continua.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-2">ISO 14001 (Medio ambiente)</h4>
                          <p>Ayuda a reducir la contaminación y fomenta la sostenibilidad.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-2">ISO 45001 / OHSAS 18001 (Seguridad y salud)</h4>
                          <p>Promueven ambientes laborales seguros y gestión de riesgos.</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-2">ISO 27001 (Seguridad de la información)</h4>
                          <p>Protege la confidencialidad, integridad y disponibilidad de los datos.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-2">ISO 50001 (Eficiencia energética)</h4>
                          <p>Impulsa un uso responsable y eficiente de la energía.</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-2">Beneficios:</h4>
                      <p>Eficiencia operativa, calidad, cumplimiento legal y reputación internacional.</p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-2">Desafíos:</h4>
                      <p>Costos iniciales altos, carga administrativa y tiempo prolongado de implementación.</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-2">Caso de éxito:</h4>
                      <p>Toyota, al aplicar la ISO 14001, logró reducir emisiones, consumo de energía y residuos industriales.</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="lean" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Lean Manufacturing</h3>
                  <div className="space-y-6 text-slate-700">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Origen:</h4>
                      <p>Inspirado en el sistema de producción de Toyota, desarrollado tras la Segunda Guerra Mundial.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Filosofía:</h4>
                      <p>"Hacer más con menos" eliminando desperdicios y mejorando el flujo de trabajo.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Principios clave:</h4>
                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <h5 className="font-medium text-slate-900 mb-1">Just in Time:</h5>
                          <p className="text-sm">Producir solo lo necesario, cuando se necesita.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-slate-900 mb-1">Valor y desperdicio:</h5>
                          <p className="text-sm">Identificar actividades que no agregan valor.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-slate-900 mb-1">Flexibilidad:</h5>
                          <p className="text-sm">Adaptarse rápidamente al mercado.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-slate-900 mb-1">Kaizen:</h5>
                          <p className="text-sm">Mejora continua con participación de todos los empleados.</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Herramientas:</h4>
                      <p>TQM, JIT, Kaizen, TOC, KPI y Kanban.</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-2">Beneficios:</h4>
                      <p>Reducción de costos, aumento de calidad y mayor satisfacción del cliente.</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="sixsigma" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Six Sigma</h3>
                  <div className="space-y-6 text-slate-700">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Origen:</h4>
                      <p>Creado en 1986 por Bill Smith en Motorola.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Objetivo:</h4>
                      <p>Reducir la variabilidad y defectos en los procesos mediante análisis estadístico.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Metodología DMAIC:</h4>
                      <div className="grid md:grid-cols-5 gap-4 mt-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">Definir</h5>
                          <p className="text-sm">el problema</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">Medir</h5>
                          <p className="text-sm">datos del proceso</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">Analizar</h5>
                          <p className="text-sm">causas raíz</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">Mejorar</h5>
                          <p className="text-sm">procesos</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">Controlar</h5>
                          <p className="text-sm">resultados</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Roles (niveles de certificación):</h4>
                      <p>White, Yellow, Green, Black y Master Black Belt.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Enfoque:</h4>
                      <p>Centrado en el cliente, control de calidad y toma de decisiones basadas en datos.</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="itil" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">ITIL (Information Technology Infrastructure Library)</h3>
                  <div className="space-y-6 text-slate-700">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Origen:</h4>
                      <p>Creado en los años 80 por el gobierno del Reino Unido.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Propósito:</h4>
                      <p>Gestionar los servicios de TI mediante buenas prácticas que alineen la tecnología con los objetivos del negocio.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Evolución:</h4>
                      <div className="space-y-3 mt-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">ITIL v1:</h5>
                          <p className="text-sm">Operación básica de TI.</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">ITIL v2:</h5>
                          <p className="text-sm">Simplificación y organización de la biblioteca.</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">ITIL v3:</h5>
                          <p className="text-sm">Introducción del ciclo de vida del servicio.</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h5 className="font-medium text-slate-900 mb-1">ITIL v4:</h5>
                          <p className="text-sm">Integración de metodologías ágiles, DevOps y Lean IT.</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Estructura del ciclo de vida:</h4>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                        <div className="p-3 bg-green-50 rounded-lg text-center">
                          <h5 className="font-medium text-slate-900 mb-1">Estrategia</h5>
                          <p className="text-sm">del servicio</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg text-center">
                          <h5 className="font-medium text-slate-900 mb-1">Diseño</h5>
                          <p className="text-sm">del servicio</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg text-center">
                          <h5 className="font-medium text-slate-900 mb-1">Transición</h5>
                          <p className="text-sm">del servicio</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg text-center">
                          <h5 className="font-medium text-slate-900 mb-1">Operación</h5>
                          <p className="text-sm">del servicio</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg text-center md:col-span-2 lg:col-span-1">
                          <h5 className="font-medium text-slate-900 mb-1">Mejora continua</h5>
                          <p className="text-sm">del servicio</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-2">Beneficio clave:</h4>
                      <p>Crear valor constante, eficiencia en la gestión y adaptación a los cambios tecnológicos.</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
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
