import { NursingHomeCostResult } from '../logic/nursingHomeCostCalculations';

interface ResultsPanelProps {
    result: NursingHomeCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.outOfPocketHigh <= 8000 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Monthly Out-of-Pocket Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}
            </div>
            <div className="hero-label">your estimated monthly nursing home cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.totalMonthlyCostLow)} – {formatCurrency(result.totalMonthlyCostHigh)}</div>
                    <div className="stat-label">Total Monthly Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.baseRoomCostLow)} – {formatCurrency(result.baseRoomCostHigh)}</div>
                    <div className="stat-label">Base Room Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.medicalSurchargeLow)} – {formatCurrency(result.medicalSurchargeHigh)}</div>
                    <div className="stat-label">Medical Surcharge</div>
                </div>
            </div>
        </div>
    );
}
