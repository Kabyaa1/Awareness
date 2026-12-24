import type { ModuleRouteSpec } from '../types/domain';

/** Declarative catalog of upcoming platform module routes wired as Phase 1 shells. */
export const MODULE_ROUTES: readonly ModuleRouteSpec[] = [
  { id: 'articles', path: '/articles', phaseNumber: 2, indexLabel: '01' },
  { id: 'posters', path: '/posters', phaseNumber: 3, indexLabel: '02' },
  { id: 'discussions', path: '/discussions', phaseNumber: 4, indexLabel: '03' },
  { id: 'report', path: '/report', phaseNumber: 5, indexLabel: '04' },
  { id: 'campaigns', path: '/campaigns', phaseNumber: 6, indexLabel: '05' },
];
