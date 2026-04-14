import { NextRequest, NextResponse } from 'next/server';

const hostUrl= process.env.API_BASE_URL || 'http://localhost:5000/api/v1';

export async function GET(request: NextRequest) {
    try {
        // Récupérer tous les années
        const response = await fetch(`${hostUrl}/annees`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des années');
        }
        const annees = await response.json();

        if (!annees) {
            return NextResponse.json(
                { success: false, error: 'Aucune année trouvée' },
                { status: 404 }
            );
        }

        return NextResponse.json(annees, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la récupération' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { annee } = body;

        if (!annee) {
            return NextResponse.json(
                { success: false, error: 'Année requise' },
                { status: 400 }
            );
        }

        const newAnnee = { id: 4, annee, label: annee.toString() };

        return NextResponse.json(
            { success: true, data: newAnnee },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la création' },
            { status: 500 }
        );
    }
}