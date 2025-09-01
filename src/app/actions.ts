'use server';

import { generateInsights, type GenerateInsightsInput } from '@/ai/flows/generate-insights-from-data';

// Mock data to simulate real dashboard data
const dashboardData = {
  kpis: {
    totalRevenue: { value: 45231.89, change: '+20.1%' },
    subscriptions: { value: 2350, change: '+180.1%' },
    sales: { value: 12234, change: '+19%' },
    activeNow: { value: 573, change: '+201' },
  },
  overviewChart: [
    { name: 'Jan', total: 1100 }, { name: 'Feb', total: 2300 },
    { name: 'Mar', total: 1800 }, { name: 'Apr', total: 3200 },
    { name: 'May', total: 2800 }, { name: 'Jun', total: 4100 },
    { name: 'Jul', total: 4500 }, { name: 'Aug', total: 4300 },
    { name: 'Sep', total: 5000 }, { name: 'Oct', total: 4800 },
    { name: 'Nov', total: 5200 }, { name: 'Dec', total: 5500 },
  ],
  revenueChart: [
    { name: 'Jan', revenue: 4500 }, { name: 'Feb', revenue: 5200 },
    { name: 'Mar', revenue: 6100 }, { name: 'Apr', revenue: 5800 },
    { name: 'May', revenue: 7300 }, { name: 'Jun', revenue: 8000 },
    { name: 'Jul', revenue: 7800 }, { name: 'Aug', revenue: 9000 },
    { name: 'Sep', revenue: 8500 }, { name: 'Oct', revenue: 9500 },
    { name: 'Nov', revenue: 10200 }, { name: 'Dec', revenue: 11000 },
  ],
};

const kpiDescriptions = `
- Total Revenue: The total amount of money generated from all sales.
- Subscriptions: The number of new customers who have subscribed to a service.
- Sales: The total number of individual sales transactions.
- Active Now: The number of users currently active on the platform.
- Overview Chart: Shows total sales figures for each month over the past year.
- Revenue Chart: Shows monthly revenue breakdown.
`;

export async function getAiInsight(
  prevState: { insight: string; error: string },
  formData: FormData
): Promise<{ insight: string; error: string }> {
  const userQuestion = formData.get('question') as string;

  if (!userQuestion || userQuestion.trim().length === 0) {
    return { insight: '', error: 'Please enter a question.' };
  }

  try {
    const input: GenerateInsightsInput = {
      dashboardData: JSON.stringify(dashboardData),
      kpiDescriptions,
      userQuestion,
    };

    const result = await generateInsights(input);

    if (result && result.insights) {
      return { insight: result.insights, error: '' };
    } else {
      return { insight: '', error: 'Failed to generate insights. The AI model did not return a valid response.' };
    }
  } catch (error) {
    console.error('Error generating AI insights:', error);
    return { insight: '', error: 'An unexpected error occurred while generating insights. Please try again later.' };
  }
}
