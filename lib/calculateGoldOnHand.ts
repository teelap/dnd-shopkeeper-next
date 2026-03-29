const MERCHANT_GOLD: Record<string, { average: number; delta: number }> = {
  'Street Vendor':        { average: 60,    delta: 10   },
  'Small Shopkeeper':     { average: 300,   delta: 50   },
  'Successful Merchant':  { average: 1000,  delta: 200  },
  'Wealthy Merchant':     { average: 5000,  delta: 1000 },
  'High Merchant':        { average: 15000, delta: 3000 },
}

export function calculateGoldOnHand(merchantType: string): number {
  const config = MERCHANT_GOLD[merchantType] ?? MERCHANT_GOLD['Small Shopkeeper']
  return config.average + (Math.random() * config.delta * 2 - config.delta)
}
