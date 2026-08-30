/**
 * Studio Content Data — Experience & Certifications
 *
 * Each item is displayed on a monitor in the tower. Clicking a monitor opens
 * the global overlay panel with the title, description and date badge.
 *
 * Platforms: 'experience' (jobs) and 'certification' (credentials)
 * `sortDate` is an ISO date used only for ordering (the "On Air" marker);
 * `date` is the human-readable badge shown in the overlay.
 */

export const PLATFORM_CONFIG = {
    experience: {
        color: '#2E7D32',
        accentColor: '#1B5E20',
        icon: '💼',
        label: 'EXPERIENCE',
        shape: 'monitor', // Thin desktop monitor
    },
    certification: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '🏆',
        label: 'CERTIFICATION',
        shape: 'monitor',
    },
};

export const CONTENT_DATA = [
    {
        id: 'biigtech',
        platform: 'experience',
        title: 'BiigTech — Technical & Website Operations Support',
        description: 'Owning day-to-day technical and website operations: content updates, issue triage, verification of fixes and follow-up on digital workflow requirements. Coordinating cross-team fixes with clear documentation, and maintaining structured records that improve traceability of recurring issues.',
        frontTexture: '/textures/studio/screen_biigtech.webp',
        paintedFrontTexture: '/textures/studio/screen_biigtech_painted.webp',
        url: 'https://github.com/javed9265',
        sortDate: '2025-08-01',
        date: 'Aug 2025 – Present · Greater Noida',
    },
    {
        id: 'hcltech',
        platform: 'experience',
        title: 'HCLTech — Analyst',
        description: 'Monitored LAN/WAN performance for 200+ enterprise devices using SolarWinds, Nagios and Checkmk, resolving 15–20 weekly connectivity, VPN and service incidents while maintaining SLA compliance. Conducted root-cause analysis, documented resolutions and trained six new team members on monitoring and escalation workflows.',
        frontTexture: '/textures/studio/screen_hcltech.webp',
        paintedFrontTexture: '/textures/studio/screen_hcltech_painted.webp',
        url: 'https://github.com/javed9265',
        sortDate: '2023-01-01',
        date: 'Jan 2023 – Sep 2024 · India',
    },
    {
        id: 'gcp',
        platform: 'certification',
        title: 'Google Cloud — Professional Machine Learning Engineer',
        description: 'Professional Machine Learning Engineer certification: designing, building and productionizing ML models and pipelines on Google Cloud — including feature engineering, model training, serving, pipeline orchestration and responsible AI practices.',
        frontTexture: '/textures/studio/screen_gcp.webp',
        paintedFrontTexture: '/textures/studio/screen_gcp_painted.webp',
        url: 'https://github.com/javed9265',
        sortDate: '2025-01-01',
        date: 'Google Cloud · Professional',
    },
    {
        id: 'azure',
        platform: 'certification',
        title: 'Microsoft — Azure AI Engineer Associate',
        description: 'Azure AI Engineer Associate certification: building AI solutions on Azure — integrating Azure AI services for language, vision and generative AI, implementing knowledge mining and document intelligence, and deploying responsible AI solutions.',
        frontTexture: '/textures/studio/screen_azure.webp',
        paintedFrontTexture: '/textures/studio/screen_azure_painted.webp',
        url: 'https://github.com/javed9265',
        sortDate: '2025-02-01',
        date: 'Microsoft · Associate',
    },
];

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate))[0];
};
