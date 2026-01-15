import { useState } from 'react'

export default function App() {
  const [comida, setComida] = useState('')
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  const analisarAlimento = async () => {
    if (!comida) return

    setLoading(true)
    setErro('')
    setResultado(null)

    try {
      // Faz a chamada para o nosso Backend Python
      const response = await fetch('http://localhost:8000/analisar-alimento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome_comida: comida })
      })

      if (!response.ok) throw new Error('Erro ao conectar com a IA')

      const data = await response.json()
      setResultado(data)
      
    } catch (err) {
      setErro('Falha ao analisar. Verifique se o Python está rodando.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-8">
      
      {/* Cabeçalho */}
      <h1 className="text-4xl font-bold text-green-400 mb-2">Calories IA 🍎</h1>
      <p className="text-slate-400 mb-8">Descubra os macros do seu alimento com IA</p>

      {/* Área de Input */}
      <div className="w-full max-w-md flex gap-2 mb-8">
        <input 
          type="text" 
          placeholder="Ex: 1 banana prata, Prato de arroz e feijão..." 
          className="flex-1 p-3 rounded bg-slate-800 border border-slate-700 focus:border-green-500 outline-none text-white"
          value={comida}
          onChange={(e) => setComida(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && analisarAlimento()}
        />
        <button 
          onClick={analisarAlimento}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded font-bold disabled:opacity-50 transition"
        >
          {loading ? '...' : 'Analisar'}
        </button>
      </div>

      {/* Exibição de Erro */}
      {erro && <p className="text-red-400 mb-4">{erro}</p>}

      {/* Card de Resultado */}
      {resultado && (
        <div className="w-full max-w-md bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
          <h2 className="text-2xl font-bold mb-1 capitalize">{resultado.alimento}</h2>
          <p className="text-sm text-slate-400 mb-4">Porção: {resultado.porcao_ref}</p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-slate-700 p-3 rounded text-center">
              <span className="block text-2xl font-bold text-yellow-400">{resultado.calorias}</span>
              <span className="text-xs uppercase text-slate-300">Calorias</span>
            </div>
            <div className="bg-slate-700 p-3 rounded text-center">
              <span className="block text-2xl font-bold text-blue-400">{resultado.proteinas_g}g</span>
              <span className="text-xs uppercase text-slate-300">Proteína</span>
            </div>
            <div className="bg-slate-700 p-3 rounded text-center">
              <span className="block text-2xl font-bold text-orange-400">{resultado.carboidratos_g}g</span>
              <span className="text-xs uppercase text-slate-300">Carbo</span>
            </div>
            <div className="bg-slate-700 p-3 rounded text-center">
              <span className="block text-2xl font-bold text-red-400">{resultado.gorduras_g}g</span>
              <span className="text-xs uppercase text-slate-300">Gordura</span>
            </div>
          </div>

          <div className="bg-slate-900/50 p-4 rounded border border-slate-700 text-sm text-slate-300 italic">
            "{resultado.resumo}"
          </div>
        </div>
      )}
    </div>
  )
}