export interface ScenarioEvent {
  type: 'encounter' | 'transition';
  id: string;
  position: { x: number; y: number; z: number };
}

export interface ScenarioPort {
  load(sceneId: string): Promise<void>;
  onEvent(listener: (event: ScenarioEvent) => void): () => void;
}
