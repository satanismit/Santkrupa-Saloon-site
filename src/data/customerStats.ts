import type { CustomerStatsState } from '../types/salon';

export const INITIAL_CUSTOMER_STATS: CustomerStatsState = {
  todayCount: 24,
  yesterdayCount: 31,
  weeklyData: [
    { day: 'Monday', shortDay: 'Mon', customers: 18 },
    { day: 'Tuesday', shortDay: 'Tue', customers: 25 },
    { day: 'Wednesday', shortDay: 'Wed', customers: 20 },
    { day: 'Thursday', shortDay: 'Thu', customers: 32 },
    { day: 'Friday', shortDay: 'Fri', customers: 38 },
    { day: 'Saturday', shortDay: 'Sat', customers: 55 },
    { day: 'Sunday', shortDay: 'Sun', customers: 42 },
  ],
  monthlyCount: 912,
  historicalRecords: [
    {
      id: 'rec-1',
      date: 'Yesterday',
      day: 'Saturday',
      customers: 55,
      peakHour: '5:00 PM – 7:30 PM',
      peakStatus: 'HOUSEFULL',
    },
    {
      id: 'rec-2',
      date: '2 days ago',
      day: 'Friday',
      customers: 38,
      peakHour: '6:00 PM – 8:00 PM',
      peakStatus: 'MEDIUM',
    },
    {
      id: 'rec-3',
      date: '3 days ago',
      day: 'Thursday',
      customers: 32,
      peakHour: '4:30 PM – 6:30 PM',
      peakStatus: 'MEDIUM',
    },
    {
      id: 'rec-4',
      date: '4 days ago',
      day: 'Wednesday',
      customers: 20,
      peakHour: '1:00 PM – 2:30 PM',
      peakStatus: 'LOW',
    },
    {
      id: 'rec-5',
      date: '5 days ago',
      day: 'Tuesday',
      customers: 25,
      peakHour: '5:30 PM – 7:00 PM',
      peakStatus: 'LOW',
    },
  ],
};
