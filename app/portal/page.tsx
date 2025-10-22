'use client'

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black mb-2">
            <span className="gradient-primary text-gradient">Portal de Cliente</span>
          </h1>
          <p className="text-gray-600">Accede a tu cuenta para rastrear tus envíos</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full gradient-primary text-white py-3 rounded-xl font-bold hover:shadow-glow-orange transition-all"
            >
              Iniciar Sesión
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-primary hover:underline">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600 mb-4">
              ¿No tienes cuenta?
            </p>
            <a href="/" className="text-primary hover:underline font-semibold">
              Solicita tu primer envío →
            </a>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a href="/" className="text-gray-600 hover:text-primary transition-colors">
            ← Volver al inicio
          </a>
        </div>
      </div>
    </div>
  )
}
