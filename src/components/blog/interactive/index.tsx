import type { ComponentType } from 'react';
import ConsentJourneySimulator from './ConsentJourneySimulator';
import CrossDomainConsentChecklist from './CrossDomainConsentChecklist';
import ClickIdTroubleshooter from './ClickIdTroubleshooter';

// A post embeds one of these with a fenced block whose body is the registry key:
//   ```interactive
//   consent-journey
//   ```
// Unknown keys render nothing, so a typo never breaks the page.
export const INTERACTIVE_COMPONENTS: Record<string, ComponentType> = {
  'consent-journey': ConsentJourneySimulator,
  'cross-domain-consent-checklist': CrossDomainConsentChecklist,
  'click-id-troubleshooter': ClickIdTroubleshooter,
};
