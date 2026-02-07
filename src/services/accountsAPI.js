/**
 * Mock API Service for Social Media Accounts
 *
 * Simulates asynchronous data fetching with mock data and network latency.
 */

/**
 * Mock account data representing different social media platforms
 */
const mockAccounts = [
  {
    id: "1",
    platformName: "Twitter",
    followersCount: 15420,
    engagementRate: 3.8,
    postsCount: 342,
  },
  {
    id: "2",
    platformName: "Instagram",
    followersCount: 28900,
    engagementRate: 5.2,
    postsCount: 156,
  },
  {
    id: "3",
    platformName: "LinkedIn",
    followersCount: 8750,
    engagementRate: 2.1,
    postsCount: 89,
  },
  {
    id: "4",
    platformName: "Facebook",
    followersCount: 42300,
    engagementRate: 4.5,
    postsCount: 278,
  },
  {
    id: "5",
    platformName: "TikTok",
    followersCount: 67800,
    engagementRate: 8.9,
    postsCount: 124,
  },
];

/**
 * Fetch all social media accounts
 * Simulates network request with random delay between 500-1000ms
 *
 * @returns {Promise<Array>} Promise that resolves to array of account objects
 */
export function fetchAccounts() {
  return new Promise((resolve) => {
    // Simulate network latency with random delay between 500-1000ms
    const delay = Math.floor(Math.random() * 500) + 500;

    setTimeout(() => {
      // Return a copy of mock data to prevent external mutations
      resolve([...mockAccounts]);
    }, delay);
  });
}
