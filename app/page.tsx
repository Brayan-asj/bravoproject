import { BlogPosts } from 'app/components/posts'
import Image from 'next/image' 
import graduacion from 'public/images/graduacion.png' 

export default function Page() {
  return (
    <section className="max-w-3xl mx-auto py-8 px-4">
      <div className="flex items-center gap-6 mb-8">
        <div className="flex-shrink-0">
          {/* Reemplaza la ruta por tu foto de graduado */}
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700 shadow-sm bg-gray-100">
            <Image
              src={graduacion}
              alt="Foto de graduado"
              width={112}
              height={112}
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-semibold tracking-tighter">Brayan Solórzano</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Ingeniero en desarrollo de software especializado en backend.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <p className="mb-0 text-gray-700 dark:text-gray-300">
            {`Me dedico a diseñar e implementar servicios y APIs robustas, escalables y seguras, con énfasis en rendimiento y mantenibilidad.`}
          </p>

          <p className="mb-0 text-gray-700 dark:text-gray-300">
            {`Cuento con experiencia en Java, JavaScript y TypeScript, y uso Node.js para construir servicios en tiempo real y procesos asíncronos. Trabajo habitualmente con bases de datos relacionales y NoSQL, colas de mensajería y arquitecturas de microservicios.`}
          </p>

          <p className="mb-0 text-gray-700 dark:text-gray-300">
            {`Aplico buenas prácticas de ingeniería: diseño limpio, pruebas automatizadas, integración continua y observabilidad (logging, métricas y trazabilidad). Mi objetivo es entregar soluciones mantenibles que resuelvan problemas reales del negocio.`}
          </p>
        </div>

        <aside className="md:col-span-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-lg p-4">
          <h3 className="text-sm font-medium mb-3">Herramientas y tecnologías</h3>

          <ul className="flex flex-wrap gap-2">
            {[
              'Node.js',
              'TypeScript',
              'Java',
              'PostgreSQL',
              'MongoDB',
              'Redis',
              'Docker',
              'Kafka',
              'REST',
              'GraphQL',
              'Jest',
              'CI/CD'
            ].map((tech) => (
              <li
                key={tech}
                className="px-3 py-1 text-sm bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-full"
              >
                {tech}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
