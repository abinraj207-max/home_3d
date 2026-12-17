import { model1Villa } from './model1Villa.js';
import { model2Bungalow } from './model2Bungalow.js';
import { model3Duplex } from './model3Duplex.js';

export const HOUSE_MODELS = [model1Villa, model2Bungalow, model3Duplex];

export function getModelById(id) {
  return HOUSE_MODELS.find((m) => m.id === id) || HOUSE_MODELS[0];
}
