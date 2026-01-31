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
    
    const prompt = `Tu es un expert en rédaction de lettres de motivation. Génère une lettre de motivation professionnelle et convaincante en français pour les informations suivantes:

Candidat: ${data.nom} ${data.prenom}
Poste: ${data.poste}
Entreprise: ${data.entreprise}

EXPÉRIENCE:
${data.experience}

COMPÉTENCES:
${data.competences}

FORMATION:
${data.formation}

MOTIVATION:
${data.motivation}

Consignes:
- Utilise un format de lettre professionnel avec en-tête et formule de politesse
- Structure en 3-4 paragraphes
- Paragraphe 1: Présentation et objet de la candidature
- Paragraphe 2: Expériences et compétences pertinentes
- Paragraphe 3: Motivation et adéquation avec l'entreprise
- Paragraphe 4: Formule de clôture
- Ton professionnel mais authentique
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
    const lettre = result.choices[0].message.content

    return NextResponse.json({ lettre })
  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la génération de la lettre. Vérifiez la console pour plus de détails.' },
      { status: 500 }
    )
  }
}
