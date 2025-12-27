export type Theme = 'neon' | 'corporate';

export interface SequenceState {
  elapsed: number;
  phase: 'intro' | 'demo' | 'customization' | 'outro';
  theme: Theme;
}