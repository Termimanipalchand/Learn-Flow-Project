import { Suspense } from 'react';
import ResultsContent from './ResultsContent';

export default function Results() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}