import { useMemo } from 'react';
import { TECH_RAW } from '../data/technologies';
import { enrichTechnology } from '../utils/scoring';

export function useTechnologies() {
  return useMemo(() => TECH_RAW.map(enrichTechnology), []);
}
