import { AnomalyData } from '../types/anomaly';

export const mockAnomalyData: AnomalyData & {
  breadcrumbs: Array<{ label: string; href?: string }>;
  badges: Array<{ icon: string; label: string }>;
  currentDate: string;
} = {
  id: 'ANO-001',
  title: '10/05/2025 - 15:47',
  timestamp: '10/05/2025 - 15:47',
  location: 'Antwerp Tower',
  type: 'Electricity',
  status: 'new',
  breadcrumbs: [
    { label: 'Antwerp Tower' },
    { label: 'Anomalies' },
    { label: '10/05/2025 - 15:47' },
  ],
  badges: [
    { icon: '⚡', label: 'Electricity' },
    { icon: '📟', label: 'Meter_VDC_0812348_84092384' },
    { icon: '🏠', label: 'Antwerp Tower' },
  ],
  currentDate: '02/08/2023 - 15h47',
  dailyImpact: {
    value: 35,
    unit: 'EUR/420 kWh',
  },
  totalImpact: {
    value: 2800,
    unit: 'EUR/9,600 kWh',
  },
  aboveBaseline: {
    value: 5,
    unit: '%',
  },
  aiInsight: {
    title: 'High Energy Consumption During Off-Hours',
    description:
      'Electricity usage rises by 5 kW during closing hours, both on weekdays and Sundays, showing that automated load reduction controls are (partially) malfunctioning or need tuning during unoccupied periods.',
    confidence: 'Enersee content is AI-generated. Verify accuracy before decisions.',
  },
  chartData: generateChartData(),
  activities: [
    {
      id: '1',
      type: 'status_change',
      user: 'Enersee Intelligence',
      timestamp: '10/05/2025 - 15:47',
      content: 'New anomaly detected and alert created',
      badges: ['Anomaly created', 'New'],
    },
  ],
};

function generateChartData() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = [];
  
  for (let i = 0; i < months.length; i++) {
    const baseExpected = 150 + Math.sin(i / 2) * 30;
    for (let day = 1; day <= 30; day++) {
      const expected = baseExpected + Math.random() * 20;
      let measured = expected + (Math.random() - 0.5) * 40;
      
      // Create anomaly in October
      const anomaly = i === 9 && day > 20;
      if (anomaly) {
        measured = expected * 1.5 + Math.random() * 50;
      }
      
      data.push({
        date: `${months[i]} ${day}`,
        measured: Math.round(measured),
        expected: Math.round(expected),
        anomaly,
      });
    }
  }
  
  return data;
}

