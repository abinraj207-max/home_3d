import { model2Bungalow as model4Bungalow } from './model2Bungalow.js';
import { model5Room } from './model5Room.js';

export const HOUSE_MODELS = [model4Bungalow, model5Room];

export function getModelById(id) {
  return HOUSE_MODELS.find((m) => m.id === id) || HOUSE_MODELS[0];
}
