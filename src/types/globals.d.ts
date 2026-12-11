export {};

declare global {
  interface SpeechRecognitionEvent extends Event {
    results: SpeechRecognitionResultList;
    resultIndex: number;
  }

  interface SpeechRecognitionErrorEvent extends Event {
    error: string;
    message: string;
  }

  interface SpeechRecognitionResultList {
    length: number;
    [index: number]: SpeechRecognitionResult;
  }

  interface SpeechRecognitionResult {
    isFinal: boolean;
    length: number;
    [index: number]: SpeechRecognitionAlternative;
  }

  interface SpeechRecognitionAlternative {
    transcript: string;
    confidence: number;
  }

  interface PushEvent extends Event {
    // Payload shape is defined by the push provider and parsed at the call site.
    data: unknown;
    notification?: Notification;
    pushSubscription?: PushSubscription;
  }
}

// Minimal ambient shim for the chart primitives we consume. A record of unknown
// props keeps the shim permissive without leaking `any` into consumer inference.
declare module 'recharts' {
  import * as React from 'react';
  export const ResponsiveContainer: React.FC<Record<string, unknown>>;
  export const LineChart: React.FC<Record<string, unknown>>;
  export const BarChart: React.FC<Record<string, unknown>>;
  export const PieChart: React.FC<Record<string, unknown>>;
  export const AreaChart: React.FC<Record<string, unknown>>;
  export const RadarChart: React.FC<Record<string, unknown>>;
  export const ScatterChart: React.FC<Record<string, unknown>>;
  export const RadialBarChart: React.FC<Record<string, unknown>>;
  export const ComposedChart: React.FC<Record<string, unknown>>;
  export const Treemap: React.FC<Record<string, unknown>>;
  export const Sankey: React.FC<Record<string, unknown>>;
  export const Line: React.FC<Record<string, unknown>>;
  export const Bar: React.FC<Record<string, unknown>>;
  export const Area: React.FC<Record<string, unknown>>;
  export const Pie: React.FC<Record<string, unknown>>;
  export const Radar: React.FC<Record<string, unknown>>;
  export const Scatter: React.FC<Record<string, unknown>>;
  export const RadialBar: React.FC<Record<string, unknown>>;
  export const XAxis: React.FC<Record<string, unknown>>;
  export const YAxis: React.FC<Record<string, unknown>>;
  export const ZAxis: React.FC<Record<string, unknown>>;
  export const Tooltip: React.FC<Record<string, unknown>>;
  export const Legend: React.FC<Record<string, unknown>>;
  export const CartesianGrid: React.FC<Record<string, unknown>>;
  export const PolarGrid: React.FC<Record<string, unknown>>;
  export const PolarAngleAxis: React.FC<Record<string, unknown>>;
  export const PolarRadiusAxis: React.FC<Record<string, unknown>>;
  export const ReferenceLine: React.FC<Record<string, unknown>>;
  export const ReferenceArea: React.FC<Record<string, unknown>>;
  export const ReferenceDot: React.FC<Record<string, unknown>>;
  export const Brush: React.FC<Record<string, unknown>>;
  export const Cell: React.FC<Record<string, unknown>>;
  export const Label: React.FC<Record<string, unknown>>;
  export const LabelList: React.FC<Record<string, unknown>>;
}
