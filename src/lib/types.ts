export type ConversionDirection = 'html-to' | 'to-html';

export type ConversionCategory =
  | 'Documents'
  | 'Images'
  | 'Video & animation'
  | 'Other'
  | 'Images & graphics'
  | 'Code & data';

export type SettingType = 'select' | 'number' | 'range' | 'checkbox' | 'text' | 'color';

export interface SettingOption {
  label: string;
  value: string;
}

export interface ConversionSetting {
  key: string;
  label: string;
  type: SettingType;
  defaultValue: string | number | boolean;
  options?: SettingOption[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  help?: string;
}

export interface ConverterDefinition {
  slug: string;
  name: string;
  shortName: string;
  direction: ConversionDirection;
  category: ConversionCategory;
  sourceLabel: string;
  targetLabel: string;
  sourceExtensions: string[];
  targetExtension: string;
  targetMime: string;
  accept: string;
  description: string;
  capabilityNote: string;
  previewMode: 'html' | 'image' | 'video' | 'text' | 'none';
  popular?: boolean;
  supportsZip?: boolean;
  supportsPause?: boolean;
  supportsCancel?: boolean;
  settings: ConversionSetting[];
  related: string[];
}

export interface ProgressUpdate {
  percent: number | null;
  label: string;
  detail?: string;
}

export interface ConversionControl {
  signal: AbortSignal;
  waitIfPaused: () => Promise<void>;
  isPaused: () => boolean;
}

export interface ConversionResult {
  blob: Blob;
  filename: string;
  mimeType: string;
  textPreview?: string;
  htmlPreview?: string;
  warnings?: string[];
  meta?: Record<string, string | number>;
}

export interface ProjectAsset {
  path: string;
  normalizedPath: string;
  mimeType: string;
  bytes: Uint8Array;
}

export interface ProjectBundle {
  kind: 'single-html' | 'zip' | 'other';
  entryPath: string;
  entryHtml: string;
  inlinedHtml: string;
  assets: Map<string, ProjectAsset>;
  fileCount: number;
  totalBytes: number;
  warnings: string[];
  blobUrls: string[];
  revokeBlobUrls: () => void;
}
