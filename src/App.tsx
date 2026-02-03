import { useState } from 'react';
import { HvacMaintenanceInput, calculateHvacMaintenanceCost, defaultValues } from './logic/hvacMaintenanceCalculations';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import AdContainer from './components/AdContainer';

export default function App() {
    const [values, setValues] = useState<HvacMaintenanceInput>(defaultValues);
    const result = calculateHvacMaintenanceCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
