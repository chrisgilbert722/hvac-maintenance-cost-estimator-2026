export interface HvacMaintenanceInput {
    systemType: 'centralAc' | 'furnace' | 'heatPump' | 'miniSplit';
    planType: 'oneTime' | 'annual' | 'biannual';
    homeSize: 'small' | 'medium' | 'large';
    systemAge: 'new' | 'mid' | 'old';
    region: 'low' | 'average' | 'high';
}

export interface HvacMaintenanceResult {
    totalLow: number;
    totalHigh: number;
    perVisitLow: number;
    perVisitHigh: number;
    visitCount: number;
    planDiscount: number;
    servicesIncluded: string[];
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    centralAc: { low: 90, high: 180 },
    furnace: { low: 80, high: 160 },
    heatPump: { low: 120, high: 220 },
    miniSplit: { low: 100, high: 200 }
};

const PLAN_MULTIPLIERS: Record<string, { multiplier: number; visits: number }> = {
    oneTime: { multiplier: 1.0, visits: 1 },
    annual: { multiplier: 0.95, visits: 1 },
    biannual: { multiplier: 1.75, visits: 2 }
};

const HOME_SIZE_ADJUSTMENTS: Record<string, number> = {
    small: -0.10,
    medium: 0,
    large: 0.15
};

const SYSTEM_AGE_ADJUSTMENTS: Record<string, number> = {
    new: -0.05,
    mid: 0,
    old: 0.20
};

const REGION_MULTIPLIERS: Record<string, number> = {
    low: 0.85,
    average: 1.0,
    high: 1.25
};

const SERVICES_BY_SYSTEM: Record<string, string[]> = {
    centralAc: [
        'Refrigerant level check',
        'Condenser coil cleaning',
        'Air filter replacement',
        'Thermostat calibration',
        'Electrical connection inspection',
        'Condensate drain cleaning'
    ],
    furnace: [
        'Heat exchanger inspection',
        'Burner cleaning',
        'Air filter replacement',
        'Thermostat calibration',
        'Blower motor inspection',
        'Gas connection check'
    ],
    heatPump: [
        'Refrigerant level check',
        'Coil cleaning (indoor & outdoor)',
        'Defrost cycle test',
        'Reversing valve inspection',
        'Air filter replacement',
        'Electrical connection inspection'
    ],
    miniSplit: [
        'Refrigerant level check',
        'Indoor unit coil cleaning',
        'Outdoor unit cleaning',
        'Air filter cleaning',
        'Drain line inspection',
        'Remote/thermostat check'
    ]
};

export function calculateHvacMaintenanceCost(input: HvacMaintenanceInput): HvacMaintenanceResult {
    const baseCost = BASE_COSTS[input.systemType];
    const planInfo = PLAN_MULTIPLIERS[input.planType];
    const homeSizeAdj = HOME_SIZE_ADJUSTMENTS[input.homeSize];
    const ageAdj = SYSTEM_AGE_ADJUSTMENTS[input.systemAge];
    const regionMult = REGION_MULTIPLIERS[input.region];

    // Calculate per-visit cost with adjustments
    let perVisitLow = baseCost.low * (1 + homeSizeAdj) * (1 + ageAdj) * regionMult;
    let perVisitHigh = baseCost.high * (1 + homeSizeAdj) * (1 + ageAdj) * regionMult;

    // Apply plan multiplier to get total
    let totalLow = perVisitLow * planInfo.multiplier;
    let totalHigh = perVisitHigh * planInfo.multiplier;

    // For biannual, the multiplier accounts for 2 visits at a discount
    // Per-visit for display should be the discounted per-visit rate
    if (input.planType === 'biannual') {
        perVisitLow = totalLow / 2;
        perVisitHigh = totalHigh / 2;
    }

    // Calculate plan discount (savings vs paying one-time rate twice for biannual)
    let planDiscount = 0;
    if (input.planType === 'annual') {
        const oneTimeLow = baseCost.low * (1 + homeSizeAdj) * (1 + ageAdj) * regionMult;
        planDiscount = Math.round(oneTimeLow * 0.05);
    } else if (input.planType === 'biannual') {
        const oneTimeLow = baseCost.low * (1 + homeSizeAdj) * (1 + ageAdj) * regionMult;
        planDiscount = Math.round(oneTimeLow * 2 * 0.125); // 12.5% savings vs 2 one-time visits
    }

    return {
        totalLow: Math.round(totalLow),
        totalHigh: Math.round(totalHigh),
        perVisitLow: Math.round(perVisitLow),
        perVisitHigh: Math.round(perVisitHigh),
        visitCount: planInfo.visits,
        planDiscount,
        servicesIncluded: SERVICES_BY_SYSTEM[input.systemType]
    };
}

export const defaultValues: HvacMaintenanceInput = {
    systemType: 'centralAc',
    planType: 'annual',
    homeSize: 'medium',
    systemAge: 'mid',
    region: 'average'
};
