export type Capability = 'ready' | 'download-required' | 'unsupported' | 'disabled' | 'error';

export interface ProviderInfo {
  id: string;
  version: string;
  mode: 'local' | 'remote';
  license: string;
}

export interface TranslationRequest {
  text: string;
  source: string;
  target: string;
  requestId: string;
}

export interface TranslationResult extends Omit<TranslationRequest, 'text'> {
  text: string;
  provider: ProviderInfo;
  pivot?: string;
  machine: true;
}

export interface TranslationProvider {
  info: ProviderInfo;
  availability(source: string, target: string): Promise<Capability>;
  prepare(source: string, target: string, signal: AbortSignal, onProgress: (done: number, total?: number) => void): Promise<void>;
  translate(request: TranslationRequest, signal: AbortSignal): Promise<TranslationResult>;
  dispose(): Promise<void>;
}
