export interface NursingHomeCostInput {
    roomType: 'semi-private' | 'private';
    medicalCare: 'custodial' | 'skilled' | 'intensive';
    lengthOfStay: 'short-term' | 'long-term';
    specializedCare: 'none' | 'memory' | 'rehab';
    paymentMethod: 'private' | 'ltc-insurance' | 'medicaid';
    region: 'low' | 'average' | 'high';
}

export interface NursingHomeCostResult {
    baseRoomCostLow: number;
    baseRoomCostHigh: number;
    medicalSurchargeLow: number;
    medicalSurchargeHigh: number;
    specializedCareCostLow: number;
    specializedCareCostHigh: number;
    totalMonthlyCostLow: number;
    totalMonthlyCostHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    nationalAverageSemiPrivate: number;
    nationalAveragePrivate: number;
}

export const defaultValues: NursingHomeCostInput = {
    roomType: 'semi-private',
    medicalCare: 'skilled',
    lengthOfStay: 'long-term',
    specializedCare: 'none',
    paymentMethod: 'private',
    region: 'average'
};

export function calculateNursingHomeCost(input: NursingHomeCostInput): NursingHomeCostResult {
    // Base room costs
    const baseRoomCosts = {
        'semi-private': { low: 6500, high: 8500 },
        'private': { low: 8500, high: 11500 }
    };

    // Medical care surcharges
    const medicalSurcharges = {
        custodial: { low: 0, high: 0 },
        skilled: { low: 1500, high: 3000 },
        intensive: { low: 3000, high: 6000 }
    };

    // Specialized care costs
    const specializedCareCosts = {
        none: { low: 0, high: 0 },
        memory: { low: 1500, high: 3500 },
        rehab: { low: 1000, high: 2500 }
    };

    // Length of stay multipliers
    const stayMultipliers = {
        'short-term': 0.9,
        'long-term': 1.0
    };

    // Payment method adjustments
    const paymentAdjustments = {
        private: 1.0,
        'ltc-insurance': 0.85,
        medicaid: 0.70
    };

    // Regional multipliers
    const regionMultipliers = {
        low: 0.90,
        average: 1.0,
        high: 1.35
    };

    const regionMultiplier = regionMultipliers[input.region];
    const stayMultiplier = stayMultipliers[input.lengthOfStay];
    const paymentMultiplier = paymentAdjustments[input.paymentMethod];

    // Calculate base room cost
    const baseRoomCostLow = baseRoomCosts[input.roomType].low * regionMultiplier;
    const baseRoomCostHigh = baseRoomCosts[input.roomType].high * regionMultiplier;

    // Calculate medical surcharge
    const medicalSurchargeLow = medicalSurcharges[input.medicalCare].low * regionMultiplier;
    const medicalSurchargeHigh = medicalSurcharges[input.medicalCare].high * regionMultiplier;

    // Calculate specialized care cost
    const specializedCareCostLow = specializedCareCosts[input.specializedCare].low * regionMultiplier;
    const specializedCareCostHigh = specializedCareCosts[input.specializedCare].high * regionMultiplier;

    // Calculate total before adjustments
    const subtotalLow = baseRoomCostLow + medicalSurchargeLow + specializedCareCostLow;
    const subtotalHigh = baseRoomCostHigh + medicalSurchargeHigh + specializedCareCostHigh;

    // Apply stay multiplier
    const totalMonthlyCostLow = subtotalLow * stayMultiplier;
    const totalMonthlyCostHigh = subtotalHigh * stayMultiplier;

    // Calculate out-of-pocket based on payment method
    const outOfPocketLow = totalMonthlyCostLow * paymentMultiplier;
    const outOfPocketHigh = totalMonthlyCostHigh * paymentMultiplier;

    // National averages
    const nationalAverageSemiPrivate = 8000;
    const nationalAveragePrivate = 9500;

    return {
        baseRoomCostLow: Math.round(baseRoomCostLow),
        baseRoomCostHigh: Math.round(baseRoomCostHigh),
        medicalSurchargeLow: Math.round(medicalSurchargeLow),
        medicalSurchargeHigh: Math.round(medicalSurchargeHigh),
        specializedCareCostLow: Math.round(specializedCareCostLow),
        specializedCareCostHigh: Math.round(specializedCareCostHigh),
        totalMonthlyCostLow: Math.round(totalMonthlyCostLow),
        totalMonthlyCostHigh: Math.round(totalMonthlyCostHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        nationalAverageSemiPrivate,
        nationalAveragePrivate
    };
}
