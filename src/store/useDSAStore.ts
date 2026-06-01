import { create } from 'zustand';

export type DSAModule = 'array' | 'stack' | 'queue' | 'linkedlist' | 'tree' | 'graph' | null;

interface InfoPanelState {
  title: string;
  description: string;
  timeComplexity?: string;
  spaceComplexity?: string;
}

interface DSAStore {
  activeModule: DSAModule;
  setActiveModule: (module: DSAModule) => void;
  
  infoPanel: InfoPanelState;
  setInfoPanel: (info: InfoPanelState) => void;
  
  playbackSpeed: number;
  setPlaybackSpeed: (speed: number) => void;
}

export const useDSAStore = create<DSAStore>((set) => ({
  activeModule: null,
  setActiveModule: (module) => set({ activeModule: module }),
  
  infoPanel: {
    title: 'Welcome to DSAverse',
    description: 'Select a data structure from the sidebar to start learning.',
  },
  setInfoPanel: (info) => set({ infoPanel: info }),
  
  playbackSpeed: 1,
  setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
}));
