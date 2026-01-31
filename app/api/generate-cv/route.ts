import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Vérifier que la clé API existe
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: '⚠️ Clé API Groq manquante. Créez un fichier .env.local avec GROQ_API_KEY=votre_clé' },
        { status: 500 }
      )
    }
    
    const prompt = `Tu es un expert en rédaction de CV. Génère un CV professionnel et structuré en français pour les informations suivantes:

Nom: ${data.nom} ${data.prenom}
Email: ${data.email}
Téléphone: ${data.telephone}
Poste recherché: ${data.poste}

EXPÉRIENCE PROFESSIONNELLE:
${data.experience}

COMPÉTENCES:
${data.competences}

FORMATION:
${data.formation}

Consignes:
- Utilise un format professionnel et moderne
- Organise le CV avec des sections claires: Profil, Expérience, Compétences, Formation
- Ajoute un résumé professionnel pertinent
- Sois concis et impactant
- Utilise des puces pour les listes
- Maximum 1 page`

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Erreur API Groq:', response.status, errorData)
      
      return NextResponse.json(
        { error: `❌ Erreur API Groq (${response.status}). Vérifiez votre clé API sur https://console.groq.com` },
        { status: 500 }
      )
    }

    const result = await response.json()
    const cv = result.choices[0].message.content

    return NextResponse.json({ cv })
  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la génération du CV. Vérifiez la console pour plus de détails.' },
      { status: 500 }
    )
  }
}
