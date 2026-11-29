import type { InvestorDiscoveryRunInputs } from '@/model/investor-discovery';

/** One-line summary of what a run searched for, e.g. "Philadelphia, PA · fintech, ai · seed". */
export const describeRunInputs = (inputs: InvestorDiscoveryRunInputs): string => {
  const place = inputs.location ? [inputs.location.city, inputs.location.state].filter(Boolean).join(', ') : '';
  const scope = place && inputs.scope === 'local_and_national' ? '+ national' : '';
  return [place, scope, inputs.sectors.join(', '), inputs.stages.join(', ')].filter(Boolean).join(' · ') || 'National search';
};
