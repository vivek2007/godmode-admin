'use client';

// @third-party
import { mutate as globalMutate } from 'swr';

let boundMutate: typeof globalMutate;

export function setMutateContext(mutate: typeof globalMutate) {
  boundMutate = mutate;
}

/***************************  MUTATE - CONTEXT  ***************************/

export function getMutateContext(): typeof globalMutate {
  if (!boundMutate) throw new Error('mutate is not set');
  return boundMutate;
}
