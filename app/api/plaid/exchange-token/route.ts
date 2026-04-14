import { NextResponse } from 'next/server';
import { plaidClient } from '@/lib/plaid';

export async function POST(request: Request) {
  try {
    const { public_token } = await request.json();

    const response = await plaidClient.itemPublicTokenExchange({
      public_token,
    });

    return NextResponse.json({
      access_token: response.data.access_token,
      item_id: response.data.item_id,
    });
  } catch (error) {
    console.error('Plaid exchange token error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de l\'échange du token' },
      { status: 500 }
    );
  }
}
