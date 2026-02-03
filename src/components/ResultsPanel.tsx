import { HvacMaintenanceResult } from '../logic/hvacMaintenanceCalculations';

interface ResultsPanelProps {
    result: HvacMaintenanceResult;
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

    return (
        <div className="card" style={{ background: 'var(--color-accent)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Annual Maintenance Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                    {result.visitCount} visit{result.visitCount > 1 ? 's' : ''} per year • {formatCurrency(result.perVisitLow)}–{formatCurrency(result.perVisitHigh)} per visit
                </p>
            </div>
        </div>
    );
}
