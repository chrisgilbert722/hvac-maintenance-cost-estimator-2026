import { HvacMaintenanceResult } from '../logic/hvacMaintenanceCalculations';

interface BreakdownTableProps {
    result: HvacMaintenanceResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Per-Visit Cost</td>
                        <td>{formatCurrency(result.perVisitLow)}</td>
                        <td>{formatCurrency(result.perVisitHigh)}</td>
                    </tr>
                    <tr>
                        <td>Number of Visits</td>
                        <td colSpan={2} style={{ textAlign: 'center' }}>{result.visitCount} per year</td>
                    </tr>
                    {result.planDiscount > 0 && (
                        <tr>
                            <td>Plan Discount Savings</td>
                            <td colSpan={2} style={{ textAlign: 'center', color: 'green' }}>~{formatCurrency(result.planDiscount)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Annual Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>
                Typical Services Included
            </h3>
            <ul style={{ paddingLeft: 'var(--space-6)', color: 'var(--color-text-light)' }}>
                {result.servicesIncluded.map((service, index) => (
                    <li key={index} style={{ marginBottom: 'var(--space-2)' }}>{service}</li>
                ))}
            </ul>
        </div>
    );
}
