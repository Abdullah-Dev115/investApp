import {
  mockArabicDesc,
  mockAttachments,
  mockDetailsLocation,
  mockEnglishDesc,
  mockFundImages,
  mockMembers,
} from '@/mock/fundData';
import { ImageSourcePropType } from 'react-native';
import { create } from 'zustand';
import { formatDate, formatTime } from './utils';

type AttachmentType = string | { uri: string } | number;

type AttachmentsType = {
  title: string;
  files: AttachmentType;
};

type MembersType = {
  name: string;
  role: string;
};

export interface OpportunitiesData {
  opportunityId: string;
  opportunityTitle: string;
  opportunityLocation: string;
  opportunityType: string;
  opportunityImages: ImageSourcePropType[];
  startInvestmentDate: string;
  startInvestmentTime: string;
  opportunityStatus: 'Active' | 'Closed' | 'Completed';
  opportunityPeriod: number;
  expectedReturn: number;
  unitsCount: number;
  unitPrice: number;
  unitsRemaining: number;
  opportunityCurrentAmount: number;
  minimumInvestmentAmount: number;

  englishDescription: string;
  arabicDescription: string;
  opportunityDetailsImages: ImageSourcePropType[];
  opportunityDetailsLocation: string;

  attachments: AttachmentsType[];

  members: MembersType[];
}

export interface OpportunitiesStateProps {
  opportunityId: string;

  opportunityTitle: string;
  opportunityLocation: string;
  opportunityType: string;

  opportunityImages: ImageSourcePropType[] | [];
  startInvestmentDate: string;
  startInvestmentTime: string;
  opportunityStatus: 'Active' | 'Closed' | 'Completed';
  opportunityPeriod: number;
  expectedReturn: number;
  unitsCount: number;
  unitPrice: number;
  unitsRemaining: number;
  opportunityCurrentAmount: number;
  minimumInvestmentAmount: number;

  setOpportunityId: (opportunityId: string) => void;
  setOpportunityTitle: (title: string) => void;
  setOpportunityLocation: (location: string) => void;
  setOpportunityType: (type: string) => void;
  setOpportunityImages: (images: ImageSourcePropType[]) => void;
  setStartInvestmentDate: (date: string) => void;
  setStartInvestmentTime: (time: string) => void;
  setOpportunityStatus: (status: 'Active' | 'Closed' | 'Completed') => void;
  setOpportunityPeriod: (period: number) => void;
  setExpectedReturn: (expectedReturn: number) => void;
  setUnitsCount: (unitsCount: number) => void;
  setUnitPrice: (unitPrice: number) => void;
  setUnitsRemaining: (unitsRemaining: number) => void;
  setOpportunityCurrentAmount: (currentAmount: number) => void;
  setMinimumInvestmentAmount: (minimumInvestmentAmount: number) => void;

  englishDescription: string;
  arabicDescription: string;
  opportunityDetailsImages: ImageSourcePropType[] | [];
  opportunityDetailsLocation: string;

  setEnglishDescription: (englishDescription: string) => void;
  setArabicDescription: (arabicDescription: string) => void;
  setOpportunityDetailsImages: (
    opportunityDetailsImages: ImageSourcePropType[],
  ) => void;
  setOpportunityDetailsLocation: (opportunityDetailsLocation: string) => void;

  attachments: AttachmentsType[];

  setAttachments: (attachments: AttachmentsType[]) => void;

  members: MembersType[];

  setMembers: (members: MembersType[]) => void;

  getOpportunitiesData: () => void;
  getOpportunityById: (opportunityId: string) => OpportunitiesData | null;

  allOpportunitiesData: OpportunitiesData[];
  isLoadingOpportunitiesData: boolean;
  opportunitiesDataErrors: string | null;

  clearAllData: () => void;
}

export const useOppertunitiesStore = create<OpportunitiesStateProps>(
  (set, get) => ({
    opportunityId: '',
    opportunityTitle: '',
    opportunityLocation: '',
    opportunityType: '',
    opportunityImages: [],
    startInvestmentDate: '',
    startInvestmentTime: '',
    opportunityStatus: 'Active',
    opportunityPeriod: 0,
    expectedReturn: 0,
    unitsCount: 0,
    unitPrice: 0,
    unitsRemaining: 0,
    opportunityCurrentAmount: 0,
    minimumInvestmentAmount: 0,

    setOpportunityId: (opportunityId: string) => set({ opportunityId }),
    setOpportunityTitle: (opportunityTitle: string) =>
      set({ opportunityTitle }),
    setOpportunityLocation: (opportunityLocation: string) =>
      set({ opportunityLocation }),
    setOpportunityType: (opportunityType: string) => set({ opportunityType }),
    setOpportunityImages: (opportunityImages: ImageSourcePropType[]) =>
      set({ opportunityImages }),
    setStartInvestmentDate: (startInvestmentDate: string) =>
      set({ startInvestmentDate }),
    setStartInvestmentTime: (startInvestmentTime: string) =>
      set({ startInvestmentTime }),
    setOpportunityStatus: (
      opportunityStatus: 'Active' | 'Closed' | 'Completed',
    ) => set({ opportunityStatus }),
    setOpportunityPeriod: (opportunityPeriod: number) =>
      set({ opportunityPeriod }),
    setExpectedReturn: (expectedReturn: number) => set({ expectedReturn }),
    setUnitsCount: (unitsCount: number) => set({ unitsCount }),
    setUnitPrice: (unitPrice: number) => set({ unitPrice }),
    setUnitsRemaining: (unitsRemaining: number) => set({ unitsRemaining }),
    setOpportunityCurrentAmount: (opportunityCurrentAmount: number) =>
      set({ opportunityCurrentAmount }),
    setMinimumInvestmentAmount: (minimumInvestmentAmount: number) =>
      set({ minimumInvestmentAmount }),

    englishDescription: '',
    arabicDescription: '',
    opportunityDetailsImages: [],
    opportunityDetailsLocation: '',

    setEnglishDescription: (englishDescription: string) =>
      set({ englishDescription }),
    setArabicDescription: (arabicDescription: string) =>
      set({ arabicDescription }),
    setOpportunityDetailsImages: (
      opportunityDetailsImages: ImageSourcePropType[],
    ) => set({ opportunityDetailsImages }),
    setOpportunityDetailsLocation: (opportunityDetailsLocation: string) =>
      set({ opportunityDetailsLocation }),

    attachments: [],

    setAttachments: (attachments: AttachmentsType[]) => set({ attachments }),

    members: [],

    setMembers: (members: MembersType[]) => set({ members }),

    allOpportunitiesData: [],
    isLoadingOpportunitiesData: false,
    opportunitiesDataErrors: null,

    getOpportunitiesData: async () => {
      set({
        isLoadingOpportunitiesData: true,
        opportunitiesDataErrors: null,
      });

      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_INVESTMENT_MICROSERVICE_URL}/v1/projects`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          },
        );

        const data = await response.json();

        const projects = Array.isArray(data) ? data : [data];

        if (response.ok) {
          const mappedProjects = projects.map((project: any) => {
            const randomImageArray =
              mockFundImages[Math.floor(Math.random() * mockFundImages.length)];

            return {
              opportunityId: project.id.toString() || '1',
              opportunityTitle: project.name || 'test',
              opportunityStatus: project.status || 'Active',
              opportunityCurrentAmount: project.currentAmount || 1000,
              unitsRemaining: project.unitsRemaining || 0,
              unitsCount: project.totalUnits || 100,
              unitPrice: project.unitPrice || 10,

              // mock data
              opportunityLocation: 'Riyadh',
              opportunityType: 'Closed Fund',
              opportunityImages: randomImageArray,
              startInvestmentDate: formatDate(project.createdAt),
              startInvestmentTime: formatTime(project.createdAt),
              opportunityPeriod: [18, 12, 24, 32][
                Math.floor(Math.random() * 4)
              ],
              expectedReturn: [18, 10, 23, 15][Math.floor(Math.random() * 4)],
              minimumInvestmentAmount: project.unitPrice || 10,
              englishDescription: mockEnglishDesc,
              arabicDescription: mockArabicDesc,
              opportunityDetailsImages: randomImageArray,
              opportunityDetailsLocation: mockDetailsLocation,
              attachments: mockAttachments,
              members: mockMembers,
            };
          });

          set({
            allOpportunitiesData: mappedProjects,
            isLoadingOpportunitiesData: false,
            opportunitiesDataErrors: null,
          });

          return true;
        } else {
          console.log('Backend response not ok:', response.status);
          set({
            allOpportunitiesData: [],
            isLoadingOpportunitiesData: false,
            opportunitiesDataErrors: `Server error: ${response.status}`,
          });
          return false;
        }
      } catch (error) {
        console.log('Fetching Projects Error: ', error);
        set({
          allOpportunitiesData: [],
          isLoadingOpportunitiesData: false,
          opportunitiesDataErrors: 'Network error occurred',
        });
        return false;
      }
    },

    getOpportunityById: (opportunityId: string) => {
      set({
        isLoadingOpportunitiesData: true,
        opportunitiesDataErrors: null,
      });

      const { allOpportunitiesData } = get();

      set({
        isLoadingOpportunitiesData: false,
        opportunitiesDataErrors: null,
      });

      return (
        allOpportunitiesData.find(opp => opp.opportunityId === opportunityId) ||
        null
      );
    },

    clearAllData: () => {
      set({
        opportunityId: '',
        opportunityTitle: '',
        opportunityLocation: '',
        opportunityType: '',
        opportunityImages: [],
        startInvestmentDate: '',
        startInvestmentTime: '',
        opportunityStatus: 'Active',
        opportunityPeriod: 0,
        expectedReturn: 0,
        unitsCount: 0,
        unitPrice: 0,
        unitsRemaining: 0,
        opportunityCurrentAmount: 0,
        minimumInvestmentAmount: 0,
        englishDescription: '',
        arabicDescription: '',
        opportunityDetailsImages: [],
        opportunityDetailsLocation: '',
        attachments: [],
        members: [],
        allOpportunitiesData: [],
        isLoadingOpportunitiesData: false,
        opportunitiesDataErrors: null,
      });
    },
  }),
);

export default useOppertunitiesStore;
