
'use server';
/**
 * @fileOverview A flow for fetching admin dashboard statistics.
 *
 * - getDashboardStats - A function that returns key statistics for the admin dashboard.
 * - DashboardStat - The type for an individual statistic object.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const DashboardStatSchema = z.object({
  title: z.string().describe('The title of the statistic (e.g., "Total Users").'),
  value: z.string().describe('The current value of the statistic (e.g., "1,250").'),
  icon: z.string().describe('The name of the lucide-react icon to display.'),
  change: z.string().describe('The change from the previous period (e.g., "+12.5%").'),
});

export type DashboardStat = z.infer<typeof DashboardStatSchema>;

const DashboardStatsOutputSchema = z.array(DashboardStatSchema);

export async function getDashboardStats(): Promise<DashboardStat[]> {
    return getDashboardStatsFlow();
}

const getDashboardStatsFlow = ai.defineFlow(
  {
    name: 'getDashboardStatsFlow',
    outputSchema: DashboardStatsOutputSchema,
  },
  async (): Promise<DashboardStat[]> => {
    // In a real application, you would fetch this data from your database.
    // For now, we are returning mock data that looks realistic.
    
    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate fetching data and calculating changes.
    const totalUsers = 1250;
    const prevTotalUsers = 1111;
    const userChange = (((totalUsers - prevTotalUsers) / prevTotalUsers) * 100).toFixed(1);

    return [
      {
        title: 'Total Users',
        value: totalUsers.toLocaleString(),
        icon: 'Users',
        change: `+${userChange}% from last month`,
      },
      {
        title: 'Active Courses',
        value: '48',
        icon: 'BookOpen',
        change: '+5 this month',
      },
      {
        title: 'Upcoming Events',
        value: '12',
        icon: 'Calendar',
        change: 'Next: Spanish B2',
      },
      {
        title: 'Support Queries',
        value: '6',
        icon: 'MessageSquare',
        change: '+3 new',
      },
    ];
  }
);
