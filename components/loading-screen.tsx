"use client"

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center z-50">
      <style>{`
        @keyframes spin-scale {
          0% {
            transform: rotate(0deg) scale(0.5);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: rotate(360deg) scale(1.2);
            opacity: 0.8;
          }
        }
        
        .logo-spin {
          animation: spin-scale 3s ease-in-out infinite;
        }
      `}</style>

      <div className="flex flex-col items-center gap-6">
        <div className="logo-spin">
          <img src="/logo.png" alt="Skill-Link Loading" className="w-24 h-24 drop-shadow-lg" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Skill-Link</h2>
          <p className="text-blue-500 text-sm">Loading your community...</p>
        </div>
      </div>
    </div>
  )
}
