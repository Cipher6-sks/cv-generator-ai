'use client'

import { useState } from 'react'
import { FileText, Mail, Download, Sparkles } from 'lucide-react'

export default function Home() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    poste: '',
    experience: '',
    competences: '',
    formation: '',
    entreprise: '',
    motivation: ''
  })

  const [generatedCV, setGeneratedCV] = useState('')
  const [generatedLettre, setGeneratedLettre] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'cv' | 'lettre'>('cv')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generateCV = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/generate-cv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const data = await response.json()
      setGeneratedCV(data.cv)
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la génération du CV')
    }
    setLoading(false)
  }

  const generateLettre = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/generate-lettre', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const data = await response.json()
      setGeneratedLettre(data.lettre)
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la génération de la lettre')
    }
    setLoading(false)
  }

  const exportToPDF = async () => {
    // Import dynamique pour éviter les erreurs SSR
    const jsPDF = (await import('jspdf')).default
    const html2canvas = (await import('html2canvas')).default
    
    const element = document.getElementById('preview-content')
    if (!element) return

    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    
    const pdf = new jsPDF('p', 'mm', 'a4')
    const imgWidth = 210
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
    pdf.save(activeTab === 'cv' ? 'cv.pdf' : 'lettre-motivation.pdf')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
            <Sparkles className="text-blue-500" size={48} />
            CV & Lettre IA
          </h1>
          <p className="text-xl text-gray-600">
            L'intelligence artificielle au service de votre carrière
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Vos informations</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="nom"
                  placeholder="Nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <input
                  type="text"
                  name="prenom"
                  placeholder="Prénom"
                  value={formData.prenom}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <input
                type="tel"
                name="telephone"
                placeholder="Téléphone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <input
                type="text"
                name="poste"
                placeholder="Poste recherché"
                value={formData.poste}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <textarea
                name="experience"
                placeholder="Expérience professionnelle (décrivez vos expériences principales)"
                value={formData.experience}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />

              <textarea
                name="competences"
                placeholder="Compétences (séparées par des virgules)"
                value={formData.competences}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />

              <textarea
                name="formation"
                placeholder="Formation / Diplômes"
                value={formData.formation}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />

              <input
                type="text"
                name="entreprise"
                placeholder="Entreprise ciblée (pour la lettre)"
                value={formData.entreprise}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <textarea
                name="motivation"
                placeholder="Pourquoi ce poste vous intéresse ? (pour la lettre)"
                value={formData.motivation}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />
            </div>

            {/* Boutons de génération */}
            <div className="mt-6 flex gap-4">
              <button
                onClick={generateCV}
                disabled={loading}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FileText size={20} />
                {loading ? 'Génération...' : 'Générer CV'}
              </button>
              <button
                onClick={generateLettre}
                disabled={loading}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                {loading ? 'Génération...' : 'Générer Lettre'}
              </button>
            </div>
          </div>

          {/* Prévisualisation */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Prévisualisation</h2>
              {(generatedCV || generatedLettre) && (
                <button
                  onClick={exportToPDF}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Download size={20} />
                  Exporter PDF
                </button>
              )}
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('cv')}
                className={`pb-3 px-4 font-semibold transition-colors ${
                  activeTab === 'cv'
                    ? 'text-blue-500 border-b-2 border-blue-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                CV
              </button>
              <button
                onClick={() => setActiveTab('lettre')}
                className={`pb-3 px-4 font-semibold transition-colors ${
                  activeTab === 'lettre'
                    ? 'text-purple-500 border-b-2 border-purple-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Lettre de Motivation
              </button>
            </div>

            {/* Contenu de prévisualisation */}
            <div 
              id="preview-content"
              className="bg-gray-50 rounded-lg p-6 min-h-[500px] max-h-[600px] overflow-y-auto"
            >
              {activeTab === 'cv' && generatedCV ? (
                <div className="whitespace-pre-wrap text-gray-800">{generatedCV}</div>
              ) : activeTab === 'lettre' && generatedLettre ? (
                <div className="whitespace-pre-wrap text-gray-800">{generatedLettre}</div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <div className="text-center">
                    <p className="text-lg mb-2">Aucun contenu généré</p>
                    <p className="text-sm">Remplissez le formulaire et cliquez sur "Générer"</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
