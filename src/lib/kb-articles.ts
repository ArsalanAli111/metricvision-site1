
import { ReactElement } from "react";

interface Article {
    slug: string;
    title: string;
    lastUpdated: string;
    content: ReactElement;
    section: string;
}

interface ArticleSection {
    title: string;
    description: string;
    articles: {
        slug: string;
        title: string;
    }[];
}

const articles: Article[] = [
    // Getting Started
    {
        slug: 'creating-your-account',
        title: 'Creating your LangLearn Account',
        lastUpdated: '2024-10-21',
        section: 'Getting Started',
        content: (
            <div>
                <p>Welcome to LangLearn! We&apos;re excited to have you on board. Creating an account is the first step towards your language learning journey. Follow these simple steps to get started:</p>
                <ol>
                    <li>Navigate to the LangLearn homepage and click the &quot;Sign Up&quot; button.</li>
                    <li>Fill in your details, including your name, email address, and a secure password.</li>
                    <li>Verify your email address by clicking the link we send to your inbox.</li>
                    <li>Once verified, you can log in and start exploring your dashboard!</li>
                </ol>
            </div>
        )
    },
    {
        slug: 'navigating-the-dashboard',
        title: 'Navigating the Dashboard',
        lastUpdated: '2024-10-21',
        section: 'Getting Started',
        content: (
             <div>
                <p>Your dashboard is your central hub for all things LangLearn. Here’s a quick overview:</p>
                <ul>
                    <li><strong>Activity:</strong> Tracks your study hours.</li>
                    <li><strong>Recent Courses:</strong> Quickly jump back into your courses.</li>
                    <li><strong>Upcoming Schedule:</strong> See your next lessons at a glance.</li>
                    <li><strong>Leaderboard:</strong> Check your weekly ranking.</li>
                </ul>
                <p>Use the main navigation bar at the top to access Courses, your Schedule, Messages, and more.</p>
            </div>
        )
    },
    {
        slug: 'enrolling-in-a-course',
        title: 'How to Enroll in Your First Course',
        lastUpdated: '2024-10-21',
        section: 'Getting Started',
        content: (
            <div>
                <p>Ready to start learning? Enrolling in a course is easy:</p>
                <ol>
                    <li>Go to the &quot;Courses&quot; page from the main navigation.</li>
                    <li>Browse the available courses. You can use the filters on the right to narrow down your search by language, level, and category.</li>
                    <li>Click on a course you&apos;re interested in to see more details.</li>
                    <li>Click the &quot;Enroll Now&quot; button to add it to your learning plan.</li>
                </ol>
            </div>
        )
    },
    {
        slug: 'setting-up-your-profile',
        title: 'Setting Up Your Profile',
        lastUpdated: '2024-10-21',
        section: 'Getting Started',
        content: (
            <div>
                <p>Personalize your LangLearn experience by setting up your profile:</p>
                <ol>
                    <li>Click on your avatar in the top-right corner and select &quot;Profile&quot;.</li>
                    <li>Here you can change your profile picture, update your name, and manage your email address.</li>
                    <li>A complete profile helps your instructors and fellow learners get to know you better!</li>
                </ol>
            </div>
        )
    },

    // Account Setup & Login
    {
        slug: 'changing-your-password',
        title: 'How to Change Your Password',
        lastUpdated: '2024-10-20',
        section: 'Account Setup & Login',
        content: (
            <div>
                <p>Keeping your account secure is important. To change your password:</p>
                <ol>
                    <li>Go to your &quot;Profile&quot; page.</li>
                    <li>Select the &quot;Password&quot; tab.</li>
                    <li>Enter your current password, then your new password.</li>
                    <li>Confirm your new password and click &quot;Update Password&quot;.</li>
                </ol>
                <p>If you&apos;ve forgotten your password, you can use the &quot;Forgot Password&quot; link on the login page to reset it.</p>
            </div>
        )
    },
     {
        slug: 'enabling-2fa',
        title: 'Enabling Two-Factor Authentication',
        lastUpdated: '2024-10-20',
        section: 'Account Setup & Login',
        content: (
            <div>
                <p>Add an extra layer of security to your account with Two-Factor Authentication (2FA).</p>
                <ol>
                    <li>Go to the &quot;Settings&quot; page and find the &quot;Security&quot; section.</li>
                    <li>Follow the prompts to enable 2FA. You will need an authenticator app on your phone.</li>
                    <li>Scan the QR code with your app and enter the code to verify.</li>
                </ol>
                <p>Now, you&apos;ll be asked for a code from your authenticator app when you log in, making your account much more secure.</p>
            </div>
        )
    },

    // Troubleshooting Common Issues
    {
        slug: 'video-playback-issues',
        title: 'Video Playback Issues',
        lastUpdated: '2024-10-19',
        section: 'Troubleshooting Common Issues',
        content: (
            <div>
                <p>If you&apos;re having trouble with video playback, try these steps:</p>
                <ul>
                    <li>Ensure you have a stable internet connection.</li>
                    <li>Clear your browser&apos;s cache and cookies.</li>
                    <li>Try using a different web browser (we recommend Chrome or Firefox).</li>
                    <li>Disable any browser extensions that might interfere with video content.</li>
                </ul>
                <p>If the problem persists, please contact our support team.</p>
            </div>
        )
    },
];

export const knowledgeBaseSections: ArticleSection[] = [
  {
    title: 'Getting Started',
    description: 'Step-by-step guides to get you up and running.',
    articles: articles.filter(a => a.section === 'Getting Started').map(a => ({ slug: a.slug, title: a.title })),
  },
  {
    title: 'Account Setup & Login',
    description: 'Manage your account and security settings.',
    articles: [
        { slug: 'changing-your-password', title: 'How to Change Your Password' },
        { slug: 'enabling-2fa', title: 'Enabling Two-Factor Authentication' },
        { slug: '#', title: 'What to Do if You Can\'t Log In' },
        { slug: '#', title: 'Updating Your Email Address' },
    ],
  },
  {
    title: 'Troubleshooting Common Issues',
    description: 'Find solutions to frequent problems.',
    articles: [
      { slug: 'video-playback-issues', title: 'Video Playback Issues' },
      { slug: '#', title: 'Problems with Lesson Scheduling' },
      { slug: '#', title: 'Fixing Notification Errors' },
      { slug: '#', title: 'Resolving Payment Failures' },
    ],
  },
  {
    title: 'Feature Guides',
    description: 'Learn how to use all of our features.',
    articles: [
      { slug: '#', title: 'Using the Messaging System' },
      { slug: '#', title: 'Tracking Your Progress with Charts' },
      { slug: '#', title: 'How the Leaderboard Works' },
      { slug: '#', title: 'Downloading Course Certificates' },
    ],
  },
];

export const faqSections = [
  {
    value: 'getting-started',
    title: 'Getting Started',
    subtopics: [
      { title: 'Creating your LangLearn Account', slug: 'creating-your-account' },
      { title: 'Navigating the Dashboard', slug: 'navigating-the-dashboard' },
      { title: 'How to Enroll in Your First Course', slug: 'enrolling-in-a-course' },
    ],
  },
  {
    value: 'account',
    title: 'Account',
    subtopics: [
      { title: 'How to Change Your Password', slug: 'changing-your-password' },
      { title: 'Enabling Two-Factor Authentication', slug: 'enabling-2fa' },
    ],
  },
   {
    value: 'troubleshooting',
    title: 'Troubleshooting',
    subtopics: [
      { title: 'Video Playback Issues', slug: 'video-playback-issues' },
    ],
  },
]


export function getArticle(slug: string): Article | undefined {
    return articles.find(article => article.slug === slug);
}

export function getRelatedArticles(slug: string): { slug: string, title: string }[] {
    const currentArticle = getArticle(slug);
    if (!currentArticle) return [];
    
    return articles
        .filter(article => article.section === currentArticle.section && article.slug !== slug)
        .slice(0, 5)
        .map(a => ({ slug: a.slug, title: a.title }));
}
