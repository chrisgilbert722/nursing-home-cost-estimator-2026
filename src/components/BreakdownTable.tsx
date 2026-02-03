import { NursingHomeCostResult, NursingHomeCostInput } from '../logic/nursingHomeCostCalculations';

interface BreakdownTableProps {
    result: NursingHomeCostResult;
    inputs: NursingHomeCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const roomTypeLabels = {
        'semi-private': 'Semi-private room',
        'private': 'Private room'
    };

    const medicalCareLabels = {
        custodial: 'Basic custodial care',
        skilled: 'Skilled nursing care',
        intensive: 'Intensive medical care'
    };

    const stayLabels = {
        'short-term': 'Short-term (rehab)',
        'long-term': 'Long-term'
    };

    const specializedCareLabels = {
        none: 'None',
        memory: 'Memory care',
        rehab: 'Rehabilitation therapy'
    };

    const paymentLabels = {
        private: 'Private pay',
        'ltc-insurance': 'Long-term care insurance',
        medicaid: 'Medicaid (partial coverage)'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost metro'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Room Type</td>
                        <td style={{ textAlign: 'right' }}>{roomTypeLabels[inputs.roomType]}</td>
                    </tr>
                    <tr>
                        <td>Level of Medical Care</td>
                        <td style={{ textAlign: 'right' }}>{medicalCareLabels[inputs.medicalCare]}</td>
                    </tr>
                    <tr>
                        <td>Length of Stay</td>
                        <td style={{ textAlign: 'right' }}>{stayLabels[inputs.lengthOfStay]}</td>
                    </tr>
                    <tr>
                        <td>Specialized Care</td>
                        <td style={{ textAlign: 'right' }}>{specializedCareLabels[inputs.specializedCare]}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Base Room Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.baseRoomCostLow)} – {formatCurrency(result.baseRoomCostHigh)}</td>
                    </tr>
                    {result.medicalSurchargeHigh > 0 && (
                        <tr>
                            <td>Medical Care Surcharge</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.medicalSurchargeLow)} – {formatCurrency(result.medicalSurchargeHigh)}</td>
                        </tr>
                    )}
                    {result.specializedCareCostHigh > 0 && (
                        <tr>
                            <td>Specialized Care Cost</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.specializedCareCostLow)} – {formatCurrency(result.specializedCareCostHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Monthly Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalMonthlyCostLow)} – {formatCurrency(result.totalMonthlyCostHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Payment Method</td>
                        <td style={{ textAlign: 'right' }}>{paymentLabels[inputs.paymentMethod]}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.outOfPocketHigh <= 8000 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Your Monthly Out-of-Pocket</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            National Averages (Monthly)
                        </td>
                    </tr>
                    <tr>
                        <td>Semi-Private Room</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.nationalAverageSemiPrivate)}</td>
                    </tr>
                    <tr>
                        <td>Private Room</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.nationalAveragePrivate)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
