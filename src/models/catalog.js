export const HOUSE_MODELS = [
  {
    id: 'arch-36x42',
    code: 'Model 01',
    name: 'Modern Tropical Home',
    category: 'duplex',
    floorsLabel: 'G + 1 + Rooftop',
    plotSize: "36' × 42'",
    builtUp: '~2,250 sq.ft',
    bedsBaths: '3 BHK',
    tagline:
      'Architecturally connected G+1 villa with Tamil Nadu pergola sun-shading, 3-step + 90° left L-staircase, 3000K interiors & rooftop water tank.',
    highlights: [
      "Master 17'×16' with private 8'×16' attached bath + 11'×13' Bed 2 + 28'×15' Living Hall",
      '3-step straight + quarter-turn landing + 90° LEFT dark granite staircase with LEDs',
      '1F Connected Upper Hall, 1F Bedroom, 18-blade Balcony Pergola & spacious Open Terrace',
      'Concealed rear rooftop tank on RCC stand, 3ft parapet, compound toggle & 36 room views'
    ]
  }
];

export function getModelById(id) {
  return HOUSE_MODELS.find((m) => m.id === id) || HOUSE_MODELS[0];
}
