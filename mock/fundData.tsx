import {
  fund,
  fund2,
  fund22,
  fund3,
  fund32,
  fund4,
  fund42,
  fund5,
  fund52,
  fundLocation,
  fundLocation2,
} from '@/constants/images';
import { ImageSourcePropType } from 'react-native';

type AttachmentType = string | { uri: string } | number;

interface AttachmentsType {
  title: string;
  files: AttachmentType;
}

interface MembersType {
  name: string;
  role: string;
}

export interface FundData {
  id: string;

  opportunityTitle: string;
  opportunityLocation: string;
  opportunityType: string;
  opportunityImages: ImageSourcePropType[];
  startInvestmentDate: string;
  startInvestmentTime: string;
  opportunityStatus: string;
  opportunityPeriod: number;
  expectedReturn: number;
  unitsCount: number;
  unitPrice: number;
  opportunityCurrentAmount: number;
  minimumInvestmentAmount: number;

  englishDescription: string;
  arabicDescription: string;
  opportunityDetailsImages: ImageSourcePropType[];
  opportunityDetailsLocation: string;

  attachments: AttachmentsType[];

  members: MembersType[];
}

export const mockFundsData: FundData[] = [
  {
    // === Fund 1: Al-Arabi Sharia Fund ===
    id: 'fund-1',
    opportunityTitle: 'Al-Arabi Sharia Fund',
    opportunityLocation: 'Riyadh',
    opportunityType: 'Closed-End Fund',
    opportunityImages: [fund, fundLocation, fundLocation2],
    startInvestmentDate: '2024-03-15',
    startInvestmentTime: '09:00 AM',
    opportunityStatus: 'Active',
    opportunityPeriod: 12,
    expectedReturn: 15.5,
    unitsCount: 1000,
    unitPrice: 1000,
    opportunityCurrentAmount: 300000,
    minimumInvestmentAmount: 10000,

    englishDescription:
      'Al-Arabi Sharia Fund is a closed-end equity fund that invests in Sharia-compliant stocks. The fund focuses on high-growth companies in the Saudi market with strong fundamentals and ethical business practices. Our investment strategy emphasizes long-term value creation while adhering to Islamic finance principles.',
    arabicDescription:
      'صندوق العربي الشرعي هو صندوق أسهم مغلق يستثمر في الأسهم المتوافقة مع الشريعة الإسلامية. يركز الصندوق على الشركات عالية النمو في السوق السعودي ذات الأسس القوية والممارسات التجارية الأخلاقية. تؤكد استراتيجيتنا الاستثمارية على خلق القيمة طويلة المدى مع الالتزام بمبادئ التمويل الإسلامي.',
    opportunityDetailsImages: [fund, fundLocation, fundLocation2],
    opportunityDetailsLocation: 'King Fahd Road, Riyadh, Saudi Arabia',

    attachments: [
      {
        title: 'Fund Prospectus',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Annual Report 2023',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Sharia Compliance Certificate',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Investment Strategy Document',
        files: require('@/assets/PDF.pdf'),
      },
    ],

    members: [
      {
        name: 'Ahmed Al-Rashid',
        role: 'Fund Manager',
      },
      {
        name: 'Dr. Fatima Al-Zahra',
        role: 'Sharia Advisor',
      },
      {
        name: 'Mohammad Al-Saud',
        role: 'Investment Analyst',
      },
      {
        name: 'Sarah Al-Qasimi',
        role: 'Risk Manager',
      },
    ],
  },

  {
    // === Fund 2: Tech Growth Fund ===
    id: 'fund-2',
    opportunityTitle: 'Saudi Tech Growth Fund',
    opportunityLocation: 'Jeddah',
    opportunityType: 'Open-End Fund',
    opportunityImages: [fundLocation, fund, fundLocation2],
    startInvestmentDate: '2024-04-01',
    startInvestmentTime: '10:30 AM',
    opportunityStatus: 'Active',
    opportunityPeriod: 18,
    expectedReturn: 22.0,
    unitsCount: 750,
    unitPrice: 1500,
    opportunityCurrentAmount: 562500,
    minimumInvestmentAmount: 15000,

    englishDescription:
      'Saudi Tech Growth Fund focuses on emerging technology companies in the Kingdom. We invest in startups and scale-ups in fintech, healthtech, edtech, and e-commerce sectors. The fund aims to support the Vision 2030 digital transformation goals while generating superior returns for investors.',
    arabicDescription:
      'يركز صندوق النمو التقني السعودي على شركات التكنولوجيا الناشئة في المملكة. نستثمر في الشركات الناشئة والشركات سريعة النمو في قطاعات التكنولوجيا المالية والصحية والتعليمية والتجارة الإلكترونية. يهدف الصندوق إلى دعم أهداف التحول الرقمي لرؤية 2030 مع تحقيق عائدات متفوقة للمستثمرين.',
    opportunityDetailsImages: [fundLocation, fund, fundLocation2],
    opportunityDetailsLocation: 'Tahlia Street, Jeddah, Saudi Arabia',

    attachments: [
      {
        title: 'Technology Sector Analysis',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Portfolio Companies Overview',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Vision 2030 Alignment Report',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Due Diligence Framework',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'ESG Investment Policy',
        files: require('@/assets/PDF.pdf'),
      },
    ],

    members: [
      {
        name: 'Khalid Al-Mansouri',
        role: 'Senior Fund Manager',
      },
      {
        name: 'Nora Al-Harbi',
        role: 'Technology Investment Specialist',
      },
      {
        name: 'Omar Al-Dosari',
        role: 'Venture Capital Analyst',
      },
      {
        name: 'Layla Al-Otaibi',
        role: 'Portfolio Manager',
      },
      {
        name: 'Faisal Al-Ghamdi',
        role: 'Technical Due Diligence Lead',
      },
    ],
  },

  {
    // === Fund 3: Real Estate Income Fund ===
    id: 'fund-3',
    opportunityTitle: 'Premium Real Estate Income Fund',
    opportunityLocation: 'Dammam',
    opportunityType: 'Closed-End Fund',
    opportunityImages: [fundLocation2, fundLocation, fund],
    startInvestmentDate: '2024-02-20',
    startInvestmentTime: '11:00 AM',
    opportunityStatus: 'Closed',
    opportunityPeriod: 24,
    expectedReturn: 12.8,
    unitsCount: 2000,
    unitPrice: 800,
    opportunityCurrentAmount: 1600000,
    minimumInvestmentAmount: 8000,

    englishDescription:
      'Premium Real Estate Income Fund invests in high-quality commercial and residential properties across major Saudi cities. The fund focuses on income-generating assets with strong rental yields and capital appreciation potential. Our portfolio includes office buildings, retail centers, and premium residential developments.',
    arabicDescription:
      'يستثمر صندوق الدخل العقاري المتميز في العقارات التجارية والسكنية عالية الجودة في المدن السعودية الرئيسية. يركز الصندوق على الأصول المدرة للدخل مع عائدات إيجارية قوية وإمكانية نمو رأس المال. تشمل محفظتنا المباني المكتبية ومراكز التسوق والمشاريع السكنية المتميزة.',
    opportunityDetailsImages: [fundLocation2, fundLocation, fund],
    opportunityDetailsLocation:
      'Prince Mohammed Bin Fahd Road, Dammam, Saudi Arabia',

    // Attachments
    attachments: [
      {
        title: 'Property Portfolio Report',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Market Analysis Q4 2023',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Rental Income Projections',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Property Valuation Reports',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Construction Progress Updates',
        files: require('@/assets/PDF.pdf'),
      },
      {
        title: 'Legal Documentation',
        files: require('@/assets/PDF.pdf'),
      },
    ],

    // Members
    members: [
      {
        name: 'Abdullah Al-Mutairi',
        role: 'Real Estate Fund Manager',
      },
      {
        name: 'Maha Al-Shahrani',
        role: 'Property Investment Analyst',
      },
      {
        name: 'Saud Al-Ajmi',
        role: 'Asset Manager',
      },
      {
        name: 'Reem Al-Fayez',
        role: 'Property Valuation Specialist',
      },
      {
        name: 'Tariq Al-Balawi',
        role: 'Construction Project Manager',
      },
      {
        name: 'Hala Al-Thubaiti',
        role: 'Legal Affairs Specialist',
      },
    ],
  },
];

export const getFundData = (id: string): FundData | null => {
  return mockFundsData.find(fund => fund.id === id) || null;
};

export const getAllFundsData = (): FundData[] => {
  return mockFundsData;
};

export const mockCoverImages = [fund, fund2, fund3];
export const mockImages = [fund, fundLocation, fundLocation2];

export const mockFundImages = [
  [fund, fundLocation, fundLocation2],

  [fund2, fund22],

  [fund3, fund32],

  [fund4, fund42, fundLocation2],

  [fund5, fund52, fundLocation2],
];

// export const mockFundImages = [
//   {
//     id: 'fund-1',
//     images: [fund, fundLocation, fundLocation2],
//   },
//   {
//     id: 'fund-2',
//     images: [fund2, fund22],
//   },
//   {
//     id: 'fund-3',
//     images: [fund3, fund32],
//   },
// ];

export const mockEnglishDesc =
  'Premium Real Estate Income Fund invests in high-quality commercial and residential properties across major Saudi cities. The fund focuses on income-generating assets with strong rental yields and capital appreciation potential. Our portfolio includes office buildings, retail centers, and premium residential developments.';

export const mockArabicDesc =
  'يستثمر صندوق الدخل العقاري المتميز في العقارات التجارية والسكنية عالية الجودة في المدن السعودية الرئيسية. يركز الصندوق على الأصول المدرة للدخل مع عائدات إيجارية قوية وإمكانية نمو رأس المال. تشمل محفظتنا المباني المكتبية ومراكز التسوق والمشاريع السكنية المتميزة.';

export const mockDetailsLocation = 'King Fahd Road, Riyadh, Saudi Arabia';

export const mockAttachments = [
  {
    title: 'Property Portfolio Report',
    files: require('@/assets/PDF.pdf'),
  },
  {
    title: 'Market Analysis Q4 2023',
    files: require('@/assets/PDF.pdf'),
  },
  {
    title: 'Rental Income Projections',
    files: require('@/assets/PDF.pdf'),
  },
  {
    title: 'Property Valuation Reports',
    files: require('@/assets/PDF.pdf'),
  },
  {
    title: 'Construction Progress Updates',
    files: require('@/assets/PDF.pdf'),
  },
  {
    title: 'Legal Documentation',
    files: require('@/assets/PDF.pdf'),
  },
];

export const mockMembers = [
  {
    name: 'Abdullah Al-Mutairi',
    role: 'Real Estate Fund Manager',
  },
  {
    name: 'Maha Al-Shahrani',
    role: 'Property Investment Analyst',
  },
  {
    name: 'Saud Al-Ajmi',
    role: 'Asset Manager',
  },
  {
    name: 'Reem Al-Fayez',
    role: 'Property Valuation Specialist',
  },
  {
    name: 'Tariq Al-Balawi',
    role: 'Construction Project Manager',
  },
  {
    name: 'Hala Al-Thubaiti',
    role: 'Legal Affairs Specialist',
  },
];
