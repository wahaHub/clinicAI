export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface MetricCardProps {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  description: string;
}
