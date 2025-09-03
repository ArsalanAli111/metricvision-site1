import { MetadataRoute } from 'next';

const instructorsData = [
    { id: 'maria-garcia' },
    { id: 'jean-dupont' },
    { id: 'klaus-mueller' },
    { id: 'yuki-tanaka' },
    { id: 'giulia-rossi' },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = 'https://metricvision-lms.com';

    const instructorUrls = instructorsData.map(instructor => ({
        url: `${siteUrl}/instructors/${instructor.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));
    
    const staticUrls = [
        { url: siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
        { url: `${siteUrl}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
        { url: `${siteUrl}/login`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.1 },
        { url: `${siteUrl}/signup`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.1 },

        // About
        { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/about/career`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/about/corporate`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/about/events`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: `${siteUrl}/about/in-the-news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: `${siteUrl}/about/what-we-do`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

        // Community
        { url: `${siteUrl}/community/documentation`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/community/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/community/licensing`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/community/release-notes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },

        // Legal
        { url: `${siteUrl}/legal/cookie-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/legal/disclaimer`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/legal/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/legal/refund-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/legal/terms-of-sale`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${siteUrl}/legal/terms-of-service`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },

        // Partners
        { url: `${siteUrl}/partners/associate`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/partners/become-a-partner`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/partners/directory`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: `${siteUrl}/partners/elite`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/partners/oem`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/partners/premium`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },

        // Resources
        { url: `${siteUrl}/resources/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: `${siteUrl}/resources/brand-assets`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.4 },
        { url: `${siteUrl}/resources/clients`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/resources/code`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/resources/compare`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/resources/downloads`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/resources/forum`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
        { url: `${siteUrl}/resources/learn`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/resources/mobile-app`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/resources/support`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/resources/videos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },

        // Services
        { url: `${siteUrl}/services/consulting`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/services/implementation`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/services/integration`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/services/training`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

        // Solutions
        { url: `${siteUrl}/solutions/achievements`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/solutions/academic-advising-high`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/academic-advising-momentum`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/admissions-enrollment`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/boot-camps`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/college-management`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/faith-based-schools`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/g2-high-performer`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/highschool-management`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/k-12-schools`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/music-schools`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/preschool-institutions`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/university-management`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/solutions/vocational-schools`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    ];

    return [...staticUrls, ...instructorUrls];
}
