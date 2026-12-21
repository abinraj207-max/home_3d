import { model1Villa } from './model1Villa.js';
import { model2DarkVilla } from './model2DarkVilla.js';
import { model3Duplex } from './model3Duplex.js';
import { model2Bungalow as model4Bungalow } from './model2Bungalow.js';
import { model5Room } from './model5Room.js';

export const HOUSE_MODELS = [model1Villa, model2DarkVilla, model3Duplex, model4Bungalow, model5Room];

export function getModelById(id) {
  return HOUSE_MODELS.find((m) => m.id === id) || HOUSE_MODELS[0];
}
