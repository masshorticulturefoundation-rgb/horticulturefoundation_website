
import type { Project } from '@/types';

/**
 * Centralized typed project records.
 * Verified project information is maintained here.
 */
export const projects: Project[] = [
  {
    id: 'jasmine-cultivation-development',
    slug: 'jasmine-cultivation-development',

    title: 'Integrated Floriculture Cultivation Development Project',

    description:
      'An integrated Hybrid Bush Jasmine (Gundumalli Jasmine) cultivation initiative across Palakkad District by Mass Horticulture Foundation, designed to create additional income opportunities for homemakers and local households through planting material support, practical cultivation training, regular field monitoring, organised flower collection and direct marketing assistance.',

    image:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798690837/Gemini_Generated_Image_1.png',

    overviewImage:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798690837/Gemini_Generated_Image_2.png',

    activitiesImage:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798703104/Gemini_Generated_Image_edcdef16dbcbf4ec.png',

    supportImage:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798703339/Gemini_Generated_Image.png',

    // Add Cloudinary URL here for the Income, Costs and Profit cover image
    incomeImage: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798778915/income.png',

    isPublished: true,
    featured: true,

    tag: 'Bush Jasmine',
    category: 'Floriculture Development',
    crop: 'Hybrid Bush Jasmine',

    targetBeneficiaries:
      'Homemakers, women and interested local households with suitable land for jasmine cultivation.',

    location: 'Across Palakkad District, Kerala',

    // PROJECT OVERVIEW
    overview: [
      'The Integrated Floriculture Cultivation Development Project is an initiative of Mass Horticulture Foundation that promotes household-level Hybrid Bush Jasmine cultivation as an additional source of income for homemakers and local families.',

      'The project focuses on organised jasmine cultivation by providing selected participants with rooted jasmine cuttings, practical planting instructions, cultivation training and ongoing technical guidance.',

      'The initiative is designed to make floriculture accessible to households with limited land. Participants can cultivate jasmine on approximately 5 cents of land and manage daily flower harvesting alongside their regular household activities.',

      'Beyond cultivation, the project establishes an organised procurement and marketing arrangement. Jasmine buds collected from participating households are brought to local collection centres, transported to a central depot and marketed at the Coimbatore flower market.',

      'Through cultivation support, field-level assistance and direct marketing arrangements, the project aims to improve household income and encourage greater participation of women in floriculture.',
    ],

    // PROJECT SNAPSHOT (Overview section)
    snapshot: {
      heading: 'Jasmine Cultivation at a Glance',
      summary:
        'A simple household project to grow Hybrid Bush Jasmine on a small plot, with 200 plants with grow bags, practical training, field guidance, and organised marketing help.',
      highlights: [
        {
          label: 'Land Required',
          value: '5 cents',
          iconName: 'maximize',
        },
        {
          label: 'Planting Materials',
          value: '200 plants with grow bags',
          iconName: 'sprout',
        },
        {
          label: 'Target Participants',
          value: 'Local households and homemakers',
          iconName: 'users',
        },
        {
          label: 'Organisation Support',
          value: 'Training, technical guidance and marketing assistance',
          iconName: 'handshake',
        },
      ],
      blocks: [
        {
          question: 'What Is This Project?',
          answer:
            'A household-level Hybrid Bush Jasmine project helping local families grow flowers on a small plot of land.',
          iconName: 'info',
        },
        {
          question: 'Why Grow Jasmine?',
          answer:
            'It makes productive use of small land and lets families manage daily harvesting alongside regular household activities.',
          iconName: 'flower',
        },
        {
          question: 'Who Can Join?',
          answer:
            'Homemakers, women, and interested local households in the project area with around 5 cents of suitable land.',
          iconName: 'users',
        },
        {
          question: 'What Support Will You Get?',
          answer:
            'Rooted cuttings, planting and care training, ongoing field coordinator guidance, and collection and marketing support.',
          iconName: 'handshake',
        },
      ],
      processHeading: 'How Does It Work?',
      steps: [
        {
          title: 'Registration',
          description: 'Interested local households sign up to join the project.',
        },
        {
          title: 'Receive Plants and Guidance',
          description: 'Get rooted jasmine cuttings and practical planting training.',
        },
        {
          title: 'Grow and Maintain',
          description: 'Care for the plants with regular field coordinator support.',
        },
        {
          title: 'Harvest and Sell',
          description: 'Bring daily buds to collection centres for marketing.',
        },
      ],
    },

    // PROJECT OBJECTIVES
    objectives: [
      'Promote small-scale Hybrid Bush Jasmine cultivation among local households.',
      'Create additional income opportunities for homemakers and women.',
      'Make productive use of small areas of available land.',
      'Provide quality rooted jasmine planting materials to participating households.',
      'Improve practical knowledge of jasmine planting, maintenance and harvesting.',
      'Provide continuous technical guidance through field coordinators.',
      'Establish an organised daily collection system for harvested jasmine buds.',
      'Connect participating cultivators with established flower markets.',
      'Reduce dependence on intermediaries through direct marketing arrangements.',
      'Support the economic stability and self-reliance of participating families.',
    ],

    // CULTIVATION AND PROJECT IMPLEMENTATION
    activities: [
      'Participant registration through the organisation or its appointed field coordinators.',
      'Verification of the proposed cultivation land for suitability.',
      'Distribution of 200 rooted Gundumalli jasmine plants with grow bags to eligible registered participants.',
      'Providing instructions and practical training on land preparation and planting methods.',
      'Guidance on plant care, maintenance and cultivation practices.',
      'Weekly field visits by coordinators to inspect plant growth and provide technical assistance.',
      'Monitoring plant development and identifying cultivation-related difficulties.',
      'Providing replacement plants free of charge in cases of plant loss due to unavoidable reasons, subject to project terms.',
      'Guidance on annual pruning and proper plant management.',
      'Supporting daily harvesting of jasmine flower buds.',
      'Arranging local collection facilities for harvested jasmine buds.',
      'Weighing and recording the harvested quantity and prevailing daily market price.',
      'Maintaining member-wise collection and payment records through passbooks.',
      'Transporting collected jasmine buds to the central collection depot.',
      'Coordinating the transportation and direct marketing of jasmine buds at the Coimbatore flower market.',
    ],

    // SUPPORT PROVIDED TO PARTICIPANTS
    beneficiarySupport: [
      '200 rooted Gundumalli jasmine plants with grow bags per registered participant.',
      'Cultivation eligibility assessment and initial land inspection.',
      'Planting instructions and practical cultivation training.',
      'Technical guidance on plant maintenance and growth.',
      'Weekly field-level monitoring by appointed coordinators.',
      'Assistance with cultivation-related problems.',
      'Replacement planting material for qualifying plant losses, subject to project terms.',
      'Guidance on flower harvesting and plant pruning.',
      'Access to organised local jasmine collection depots.',
      'Daily weighing and recording of collected flower buds.',
      'Individual passbook for recording flower collection and payment details.',
      'Weekly payment arrangement for harvested jasmine buds.',
      'Procurement and marketing assistance through the organisation.',
    ],

    // EXPECTED OUTCOMES
    expectedOutcomes: [
      'Increased adoption of household-level Hybrid Bush Jasmine cultivation.',
      'Additional income opportunities for participating homemakers.',
      'Better utilisation of small areas of available land.',
      'Improved practical knowledge and skills in floriculture.',
      'Greater participation of women in income-generating agricultural activities.',
      'Organised flower collection and marketing facilities for participating cultivators.',
      'Improved access to established jasmine markets.',
      'Stronger economic stability and self-reliance among participating households.',
      'Development of a coordinated cultivation, procurement and marketing network.',
    ],

    gallery: [
      
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798690837/Gemini_Generated_Image_1.png',
    ],

    // COMPLETE BROCHURE-BASED STRUCTURED DATA (Mass Horticulture Foundation)
    brochure: {
      projectIdentity: {
        projectName:
          'Comprehensive Horticulture Development – Hybrid Bush Jasmine Cultivation Project',
        theme:
          'Promoting household-level hybrid bush jasmine cultivation as an income-generating floriculture activity, with organised cultivation guidance, flower collection and marketing support.',
        crop: 'Hybrid Bush Jasmine (Gundumalli)',
        approachSteps: [
          'Register with the project.',
          'Receive the specified planting materials and project guidance.',
          'Prepare the land and establish the plants.',
          'Maintain the plants and follow cultivation advice.',
          'Harvest the jasmine buds.',
          'Take the harvested flowers through the project’s collection and marketing arrangement.',
          'Receive payment according to the applicable purchase and payment terms.',
        ],
      },

      organisation: {
        name: 'Mass Horticulture Foundation',
        addressLines: [
          'Mass Horticulture Foundation',
          'Arogyamatha Junction, Kottathara',
          'Attappadi, Kottathara P.O.',
          'Palakkad District, Kerala – 678581',
        ],
        fullAddress:
          'Arogyamatha Junction, Kottathara, Attappadi, Kottathara P.O., PIN 678581, Palakkad District, Kerala.',
        phone: '8848276479',
        landline: '04922 223156',
        coordinatorRoleLabel: 'Chief Project Coordinator (Mass Horticulture Foundation)',
      },

      overview: {
        heading: 'About This Project',
        summary:
          'An organised household-level Hybrid Bush Jasmine cultivation initiative serving families across Palakkad District — helping households use a manageable plot of land for flower cultivation with guidance, collection, and marketing support.',
        paragraphs: [
          'This initiative particularly welcomes homemakers and local households, while also supporting farmers and interested individuals who can undertake cultivation.',
          'Participants follow a structured path from registration and planting material support through land preparation, plant maintenance, bud harvesting, local collection, marketing assistance, and scheduled payment.',
        ],
      },

      highlights: [
        {
          label: 'Land Required',
          value: '5 cents',
          note: 'Standard model plot',
          iconName: 'ruler',
        },
        {
          label: 'Plants & Grow Bags',
          value: '200 plants',
          note: 'Hybrid bush jasmine with grow bags',
          iconName: 'sprout',
        },
        {
          label: 'Registration Fee',
          value: '₹200',
          note: 'Confirm fee terms with Mass Horticulture Foundation',
          iconName: 'indian-rupee',
        },
        {
          label: 'First Flowering',
          value: '~3 months',
          note: 'Estimated timeline',
          iconName: 'calendar',
        },
        {
          label: 'Daily Work',
          value: '~1 hour/day',
          note: 'Approximate daily care',
          iconName: 'clock',
        },
        {
          label: 'Field Monitoring',
          value: 'Weekly visits',
          note: 'Project coordinator support',
          iconName: 'map-pin',
        },
      ],

      whyJasmine: {
        heading: 'Why Grow Jasmine?',
        intro:
          'Jasmine is an important commercial flower crop with regular cultural and religious demand across households, temples, weddings, and markets.',
        points: [
          'Demand can rise during festivals, auspicious occasions, wedding seasons, and other periods of increased flower use.',
          'Presents an opportunity for households to make productive use of available land and earn additional income from flower production.',
          'Suitable for households with a manageable plot of land who can give regular attention to plant care and flower harvesting.',
        ],
        explanation:
          'Actual production and income depend on plant variety, plant age, climate, soil, water, maintenance, labour, and market conditions.',
      },

      uses: {
        heading: 'How Jasmine Is Used',
        items: [
          {
            label: 'Making flower garlands and strings',
            iconName: 'flower',
          },
          {
            label: 'Hair decoration and personal adornment',
            iconName: 'sparkles',
          },
          {
            label: 'Religious offerings, worship and ceremonial use',
            iconName: 'flame',
          },
          {
            label: 'Weddings, festivals and family functions',
            iconName: 'heart',
          },
          {
            label: 'Flower decoration and traditional cultural occasions',
            iconName: 'sun',
          },
          {
            label: 'Supplying fresh flowers to flower markets and traders',
            iconName: 'store',
          },
        ],
      },

      marketDemand: {
        heading: 'Market Demand and Flower Prices',
        priceRange: '₹800 – ₹3,000 / kg',
        priceLabel: 'Indicative Market Price Range',
        priceExplanation:
          'The ₹800–₹3,000 per kg range is shared as an indicative market reference — not as a fixed current purchase price or guaranteed rate. Actual prices change by date, quality, supply, demand, location, and market conditions.',
        occasionsHeading: 'Key Seasonal & Festival Demand Periods',
        occasions: [
          'Sabarimala season',
          'Onam',
          'Vishu',
          'Festival periods in Tamil Nadu',
          'Weddings, religious & cultural occasions',
        ],
        unverifiedMarketFigureReference:
          'The brochure appears to refer to a large market opportunity or market value in the range of ₹30–40 crore. Exact wording, geographical coverage, period and meaning cannot be confidently verified from the photograph and must be verified with Mass Horticulture Foundation before public presentation as a confirmed figure.',
      },

      landRequirements: {
        heading: 'Land and Plants You Need',
        landArea: '5 cents',
        plantCount: '200 plants with grow bags',
        summary:
          'The land should be suitable for jasmine cultivation with access to water and adequate sunlight. Confirm soil suitability, drainage, layout, and plant spacing with the project’s field coordinator before planting.',
        checklist: [
          'Suitable plot of land (approximately 5 cents for the standard model).',
          'Reliable access to water for regular irrigation.',
          'Adequate sunlight throughout the day.',
          'Proper drainage and plot layout confirmed with the field coordinator.',
        ],
      },

      registration: {
        heading: 'How to Get Started',
        amount: '₹200',
        amountNote:
          'Registration fee. Please confirm whether it is a one-time fee and whether any other charges apply.',
        description:
          'Interested households or farmers can contact Mass Horticulture Foundation, understand the project requirements, confirm that their land and water facilities are suitable, and complete the registration process.',
        steps: [
          'Contact Mass Horticulture Foundation to ask about current project availability and terms.',
          'Review land, sunlight, and water requirements for the 5-cent plot model.',
          'Confirm eligibility, documents, and applicable registration details.',
          'Complete registration (₹200 fee) to begin participation.',
        ],
      },

      organisationSupport: {
        heading: 'How Mass Horticulture Foundation Supports You',
        intro:
          'Mass Horticulture Foundation outlines structured support for participating growers — from planting materials and guidance through field monitoring and marketing.',
        items: [
          {
            title: 'Planting Material Support',
            description:
              'Provides 200 Hybrid Bush Jasmine plants with grow bags for the 5-cent cultivation model (confirm supply terms and cost directly with Mass Horticulture Foundation).',
            iconName: 'sprout',
          },
          {
            title: 'Training and Technical Guidance',
            description:
              'Practical guidance for participants on establishing and maintaining bush jasmine cultivation.',
            iconName: 'book-open',
          },
          {
            title: 'Weekly Field Monitoring',
            description:
              'Regular field-level monitoring by project coordinators, including weekly farm visits.',
            iconName: 'eye',
          },
          {
            title: 'Initial Plant Replacement',
            description:
              'Refers to replacement support for plants lost during the initial establishment period (confirm eligibility, limits, and time period).',
            iconName: 'refresh',
          },
          {
            title: 'Ongoing Cultivation Advice',
            description:
              'Guidance on watering, weeding, pruning, plant care, and reporting weak or damaged plants.',
            iconName: 'wrench',
          },
          {
            title: 'Marketing and Procurement',
            description:
              'An organised arrangement through which harvested jasmine buds are collected and marketed.',
            iconName: 'store',
          },
        ],
      },

      farmerResponsibilities: {
        heading: 'What the Farmer Needs to Provide',
        intro:
          'Participating households should be prepared to contribute suitable land, water, and regular day-to-day care.',
        items: [
          'Provide the required suitable land.',
          'Ensure reliable access to water.',
          'Prepare the plot as advised by field coordinators.',
          'Plant and maintain the jasmine plants according to the guidance.',
          'Give regular attention to watering, weeding, and plant care.',
          'Harvest jasmine buds at the appropriate stage and time.',
          'Follow the project’s flower collection and quality procedures.',
          'Coordinate with the local collection point or project representative.',
        ],
        costAllocationNote:
          'Please confirm directly with Mass Horticulture Foundation who bears the costs for land preparation, water, fertiliser, labour, harvesting, packing, and transport.',
      },

      cultivationStages: {
        heading: 'How to Grow and Care for Jasmine',
        intro:
          'A simple step-by-step cultivation overview. Exact technical quantities and schedules should be confirmed with Mass Horticulture Foundation’s field team.',
        stages: [
          {
            code: 'A',
            title: 'Before Planting',
            steps: [
              'Select a suitable plot.',
              'Check soil, drainage and sunlight.',
              'Arrange water availability.',
              'Prepare the land and planting pits according to the project’s technical instructions.',
            ],
          },
          {
            code: 'B',
            title: 'Planting',
            steps: [
              'Use the planting materials supplied or approved by the project.',
              'Follow the recommended spacing and planting method.',
              'Water the plants after planting as advised.',
            ],
          },
          {
            code: 'C',
            title: 'Regular Maintenance',
            steps: [
              'Water according to soil and weather conditions.',
              'Keep the plot free from excessive weeds.',
              'Apply manure and fertiliser only according to technical advice.',
              'Monitor plants for pests, diseases and nutrient problems.',
              'Prune or train plants when advised.',
              'Report weak or damaged plants to the field coordinator.',
            ],
          },
          {
            code: 'D',
            title: 'Flowering and Harvesting',
            steps: [
              'Harvest buds at the correct stage as instructed.',
              'Handle flowers carefully to protect freshness and quality.',
              'Follow the collection centre’s timing and quality requirements.',
            ],
          },
        ],
        technicalNote:
          'Note: Exact fertiliser quantities, irrigation schedules, pruning dates, and pest-control prescriptions are not listed here. Follow instructions confirmed by Mass Horticulture Foundation’s technical team.',
      },

      harvesting: {
        heading: 'When and How to Harvest',
        summary:
          'Jasmine flowers are generally harvested as buds at the appropriate stage, commonly during the cooler part of the day, handled gently, and delivered promptly to maintain freshness.',
        dailyWorkNote: 'Approximately 1 hour of daily work under standard plot care.',
        firstFloweringNote:
          'First flowering may begin after approximately 3 months, depending on growing conditions.',
        points: [
          'Harvest buds carefully at the recommended stage.',
          'Handle flowers gently to protect freshness and market quality.',
          'Confirm daily collection timings and cut-off times with the local centre.',
          'Confirm whether the one-hour daily estimate includes watering and maintenance.',
        ],
      },

      marketingAndPayment: {
        collectionHeading: 'Local Flower Collection',
        collectionDescription:
          'The project refers to organised local collection arrangements / collection centres where harvested jasmine buds are collected from participating growers.',
        marketingHeading: 'Where Your Flowers Go',
        marketingDescription:
          'Mass Horticulture Foundation supports the marketing of harvested jasmine flowers for participating growers.',
        marketRouteReference:
          'Market route references Coimbatore and surrounding flower markets (confirm current destination directly with Mass Horticulture Foundation).',
        paymentHeading: 'How Payments Work',
        paymentDescription:
          'Participating growers receive payment for flowers supplied according to the applicable purchase and payment terms.',
        paymentCycleReference:
          'Weekly payment cycle is outlined (confirm exact schedule, method, and any deductions with Mass Horticulture Foundation).',
        processSteps: [
          {
            title: 'Harvest',
            description: 'The farmer harvests fresh jasmine buds at the right stage.',
          },
          {
            title: 'Collection Point',
            description: 'Flowers are taken to or collected via the designated centre.',
          },
          {
            title: 'Weigh & Record',
            description: 'The harvested quantity is weighed and recorded.',
          },
          {
            title: 'Rate Communicated',
            description: 'The applicable purchase rate is communicated clearly.',
          },
          {
            title: 'Payment',
            description: 'Grower receives payment as per the agreed weekly schedule.',
          },
        ],
      },

      income: {
        heading: 'Income, Costs and Profit',
        dailyObjectiveValue: '₹1,000 / day',
        dailyObjectiveNote:
          'Project daily income objective for participating homemakers. This is a stated target — NOT a guaranteed net profit.',
        priceRangeValue: '₹800 – ₹3,000 / kg',
        priceRangeNote:
          'Indicative market price range — NOT a guaranteed daily purchase price. Actual rates vary by season, quality, supply, and demand.',
        formulas: [
          {
            label: 'Gross Revenue',
            formula: 'Quantity sold (kg) × Actual purchase price per kg',
          },
          {
            label: 'Net Profit',
            formula: 'Gross revenue − All cultivation and selling expenses',
          },
        ],
        expensesHeading: 'Possible Expenses to Consider',
        expenses: [
          'Land preparation',
          'Water and irrigation',
          'Manure and fertiliser',
          'Plant protection',
          'Labour for maintenance and harvesting',
          'Packing and transport',
          'Replacement plants or inputs not covered by the organisation',
          'Any project or collection charges',
        ],
        examplesHeading: 'Illustrative Gross Sales Examples (1 kg only)',
        examplesDisclaimer:
          'These examples are NOT production forecasts and do not indicate how many kilograms a 5-cent plot will produce. Actual profit depends on realistic yield, purchase terms, and expenses.',
        examples: [
          {
            quantity: '1 kg',
            rate: '₹800 / kg',
            grossSales: '₹800',
          },
          {
            quantity: '1 kg',
            rate: '₹1,000 / kg',
            grossSales: '₹1,000',
          },
          {
            quantity: '1 kg',
            rate: '₹3,000 / kg',
            grossSales: '₹3,000',
          },
        ],
      },

      beneficiaries: {
        heading: 'Who Can Join?',
        intro:
          'Designed especially for homemakers and households across Palakkad District, while welcoming others with suitable land and interest in floriculture.',
        groups: [
          {
            title: 'Homemakers',
            description:
              'People using available household land for an additional income-generating activity.',
          },
          {
            title: 'Small Farmers',
            description:
              'Farmers looking to add a floriculture crop alongside existing agricultural work.',
          },
          {
            title: 'Families with Unused Land',
            description:
              'Households with a suitable small plot and reliable access to water.',
          },
          {
            title: 'Aspiring Floriculturists',
            description:
              'Those wishing to begin flower cultivation with organised guidance and marketing support.',
          },
          {
            title: 'Women Seeking Additional Income',
            description:
              'A key focus group for flexible, household-level floriculture opportunities.',
          },
          {
            title: 'Existing Growers',
            description:
              'Growers who already understand cultivation and seek organised collection and marketing.',
          },
        ],
        eligibilityNote:
          'Participation suitability depends on land, water, time, local project availability, and Mass Horticulture Foundation’s eligibility requirements.',
      },

      benefitsAndObjectives: {
        heading: 'Benefits for Families and Farmers',
        items: [
          'Encouraging household-level jasmine cultivation.',
          'Creating additional income opportunities for homemakers and families.',
          'Promoting floriculture and horticultural development.',
          'Making productive use of available land.',
          'Providing planting materials and cultivation guidance.',
          'Supporting growers through field-level monitoring.',
          'Connecting growers with flower collection and marketing.',
          'Helping participants access a structured route to sell harvested flowers.',
          'Supporting economic activity and self-reliance among participating households.',
        ],
      },

      faqs: [
        {
          question: 'How much land and how many plants are required?',
          answer:
            'The standard model specifies a 5-cent plot with 200 Hybrid Bush Jasmine plants supplied with grow bags. Please confirm spacing, layout, and minimum plot size with Mass Horticulture Foundation before planting.',
        },
        {
          question: 'What is the ₹200 registration fee?',
          answer:
            'The registration fee listed is ₹200. Confirm directly with Mass Horticulture Foundation whether this is a one-time fee, whether it is refundable, and whether any additional charges apply.',
        },
        {
          question: 'Are the 200 jasmine plants with grow bags free of cost?',
          answer:
            'The project outlines support for 200 plants with grow bags. Please verify directly with Mass Horticulture Foundation whether they are free, subsidised, or included in the registration fee.',
        },
        {
          question: 'Is ₹1,000 per day guaranteed profit?',
          answer:
            'No. ₹1,000 per day is stated as a project objective for participating homemakers — not a guaranteed net profit. Actual earnings depend on yield, flower quality, actual purchase rates, and all cultivation expenses.',
        },
        {
          question: 'Is ₹800–₹3,000 per kg a fixed purchase price?',
          answer:
            'No. That range is an indicative market price reference. Real flower prices fluctuate daily by season, festival demand, supply, quality, and market location.',
        },
        {
          question: 'When can flowering start and how much daily time is needed?',
          answer:
            'First flowering may start after approximately three months, with around one hour of daily care under standard conditions. Actual timing and labour depend on climate, soil, and maintenance.',
        },
        {
          question: 'How are flowers collected, marketed, and paid for?',
          answer:
            'The project outlines local collection centres, marketing support referencing the Coimbatore market route, weighing and recording, and a weekly payment arrangement. Confirm current purchase terms, deductions, and payment method with Mass Horticulture Foundation.',
        },
      ],

      disclaimer: {
        heading: 'Important Notice & Disclaimer',
        text: 'Project participation, planting material, technical support, flower procurement, market prices and payment arrangements are subject to the terms confirmed by Mass Horticulture Foundation. Flower prices and production vary according to season, quality, supply, demand and cultivation conditions. Income examples are estimates only and are not guaranteed returns.',
      },

      // INTERNAL ONLY — DO NOT RENDER ON THE PUBLIC WEBSITE
      internalVerificationNotes: [
        '1. Confirm whether ₹200 is the one-time, complete registration fee and whether it is refundable.',
        '2. Confirm whether the 200 jasmine plants with grow bags are supplied free of cost, subsidised, or included in registration.',
        '3. Confirm whether 5 cents is the minimum required area or standard model plot, and whether paths/drainage are included.',
        '4. Confirm recommended plant spacing and layout for 200 plants with grow bags.',
        '5. Confirm whether Mass Horticulture Foundation provides fertiliser, organic manure, or irrigation/drip equipment.',
        '6. Confirm who bears land preparation, labour, harvesting, packing, and transport expenses.',
        '7. Confirm exact plant replacement policy (eligibility, time limit, maximum count).',
        '8. Confirm expected time from planting to first commercial harvest (under what conditions ~3 months applies).',
        '9. Confirm realistic yield per day / month / season from 200 plants and harvest days per month.',
        '10. Confirm whether the ~1 hour daily work estimate includes watering, maintenance, and harvesting.',
        '11. Confirm whether ₹1,000/day means gross sales or net income, and whether it is an objective or estimate.',
        '12. Confirm source and time period for the ₹800–₹3,000/kg price range.',
        '13. Verify exact wording, geographical coverage, period, and meaning of the ₹30–40 crore market reference.',
        '14. Confirm whether Mass Horticulture Foundation buys all flowers harvested by participants or subject to demand/quality.',
        '15. Confirm how the farmer’s purchase price is fixed (daily market rate vs pre-agreed) and any quality grades/deductions.',
        '16. Confirm collection centre locations, daily operating hours, and cut-off times.',
        '17. Confirm who pays for transport and packing.',
        '18. Confirm exact payment cycle and payment method (e.g. weekly bank/cash/passbook).',
        '19. Confirm whether Coimbatore is the current marketing destination.',
        '20. Confirm the exact government-affiliation disclaimer text from the final brochure page.',
        '21. Confirm exact project block/panchayat coverage across Palakkad District, documents needed, tenant eligibility, participant limits, and registration status.',
        '22. Confirm the Chief Project Coordinator’s exact name and designation from the red contact panel.',
      ],
    },
  },
];
