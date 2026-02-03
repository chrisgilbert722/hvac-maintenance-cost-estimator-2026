import { HvacMaintenanceInput } from '../logic/hvacMaintenanceCalculations';

interface InputCardProps {
    values: HvacMaintenanceInput;
    onChange: (values: HvacMaintenanceInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const handleChange = (field: keyof HvacMaintenanceInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="systemType">HVAC System Type</label>
                <select
                    id="systemType"
                    value={values.systemType}
                    onChange={(e) => handleChange('systemType', e.target.value)}
                >
                    <option value="centralAc">Central AC</option>
                    <option value="furnace">Furnace</option>
                    <option value="heatPump">Heat Pump</option>
                    <option value="miniSplit">Mini-Split</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="planType">Maintenance Plan Type</label>
                <select
                    id="planType"
                    value={values.planType}
                    onChange={(e) => handleChange('planType', e.target.value)}
                >
                    <option value="oneTime">One-Time Tune-Up</option>
                    <option value="annual">Annual Plan (1 visit)</option>
                    <option value="biannual">Bi-Annual Plan (2 visits)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="homeSize">Home Size</label>
                <select
                    id="homeSize"
                    value={values.homeSize}
                    onChange={(e) => handleChange('homeSize', e.target.value)}
                >
                    <option value="small">&lt; 1,500 sq ft</option>
                    <option value="medium">1,500 – 2,500 sq ft</option>
                    <option value="large">2,500+ sq ft</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="systemAge">System Age</label>
                <select
                    id="systemAge"
                    value={values.systemAge}
                    onChange={(e) => handleChange('systemAge', e.target.value)}
                >
                    <option value="new">&lt; 5 years</option>
                    <option value="mid">5 – 10 years</option>
                    <option value="old">10+ years</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Region</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>
        </div>
    );
}
