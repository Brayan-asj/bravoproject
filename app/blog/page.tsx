import { BlogPosts } from 'app/components/posts'
import Image from 'next/image'
import express from 'public/images/express.jpg'
import stripe from 'public/images/stripe.jpg'

export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Mi Experiencia</h1>
      
      <article className="prose prose-sm max-w-2xl">
        <h2 className="font-semibold text-xl mt-6 mb-4">Universidad Juárez Del Estado De Durango</h2>
        
        <p className="mb-4">
          Desarrollé el backend de una plataforma de pagos utilizando <strong>Express.js</strong> con integración completa de:
        </p>
        
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li><strong>Stripe API</strong> - Pasarela de pago segura</li>
          <li><strong>Webhooks</strong> - Sincronización en tiempo real entre frontend y backend</li>
          <li><strong>JWT</strong> - Autenticación y protección de rutas</li>
          <li><strong>Nodemailer</strong> - Sistema de notificaciones por correo</li>
          <li><strong>SQL Database</strong> - Gestión de datos y transacciones</li>
        </ul>
        
        <div className="grid grid-cols-2 gap-4 my-6">
          <Image
            src={stripe}
            alt="Stripe"
            width={150}
            height={150}
            className="object-contain"
          />
          <Image
            src={express}
            alt="Express.js"
            width={150}
            height={150}
            className="object-contain"
          />
        </div>
        
        <p className="text-sm text-gray-600">
          Implementé soluciones eficientes enfocadas en seguridad, confiabilidad y experiencia del usuario.
        </p>
      </article>
    </section>
  )
}
