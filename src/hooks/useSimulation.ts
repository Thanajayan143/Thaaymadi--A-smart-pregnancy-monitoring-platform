import { useSyncExternalStore } from 'react';
import { demoStore } from '@/lib/simulation';
export function useSimulation(){return useSyncExternalStore(demoStore.subscribe,demoStore.getSnapshot,demoStore.getSnapshot);}
