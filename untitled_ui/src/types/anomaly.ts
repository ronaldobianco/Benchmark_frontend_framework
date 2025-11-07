export interface AnomalyData {
  id: string;
  title: string;
  timestamp: string;
  location: string;
  type: string;
  status: 'new' | 'in_progress' | 'validated' | 'closed';
  dailyImpact: {
    value: number;
    unit: string;
  };
  totalImpact: {
    value: number;
    unit: string;
  };
  aboveBaseline: {
    value: number;
    unit: string;
  };
  aiInsight: {
    title: string;
    description: string;
    confidence: string;
  };
  chartData: ChartDataPoint[];
  activities: Activity[];
}

export interface ChartDataPoint {
  date: string;
  measured: number;
  expected: number;
  anomaly?: boolean;
}

export interface Activity {
  id: string;
  type: 'comment' | 'status_change' | 'assignment';
  user: string;
  timestamp: string;
  content: string;
  badges?: string[];
}

export interface ManagementData {
  status: string;
  responsible: string | null;
  rootCause: string | null;
}

