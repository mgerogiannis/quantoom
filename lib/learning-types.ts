export type Locale = 'el' | 'en';
export type Text = { en: string; el: string };
export const bi = (en: string, el: string): Text => ({ en, el });
export type Lab = 'complex' | 'vector' | 'matrix' | 'state' | 'tensor' | 'measurement' | 'channel' | 'distance' | 'entropy' | 'diamond' | 'gates' | 'qec' | 'bosonic';
export type Lesson = {
  id: string; group: string; title: Text; definition: Text; intuition: Text;
  formula: string; lab: Lab; prerequisites: string[];
  example: Text; steps: Text[];
  exercise: { question: Text; answer: number; explanation: Text; tolerance?: number };
  reflection: Text; solution: Text; caution: Text;
};
export const groups = [
  { id: 'complex', title: bi('Complex numbers', 'Μιγαδικοί αριθμοί'), symbol: 'ℂ', description: bi('Coordinates, conjugation and phase.', 'Συντεταγμένες, συζυγής και φάση.') },
  { id: 'linear', title: bi('Linear algebra', 'Γραμμική άλγεβρα'), symbol: 'A', description: bi('Vectors, matrices and linear operators.', 'Διανύσματα, πίνακες και γραμμικοί τελεστές.') },
  { id: 'states', title: bi('Quantum states', 'Κβαντικές καταστάσεις'), symbol: 'ρ', description: bi('Hilbert spaces, composite systems and entanglement.', 'Χώροι Hilbert, σύνθετα συστήματα και διεμπλοκή.') },
  { id: 'measurements', title: bi('Measurements', 'Μετρήσεις'), symbol: 'M', description: bi('Observables, probabilities and POVMs.', 'Παρατηρήσιμα μεγέθη, πιθανότητες και POVM.') },
  { id: 'channels', title: bi('Quantum channels', 'Κβαντικά κανάλια'), symbol: 'ℰ', description: bi('Evolution, noise and channel representations.', 'Εξέλιξη, θόρυβος και αναπαραστάσεις καναλιών.') },
  { id: 'distances', title: bi('Norms and distances', 'Νόρμες και αποστάσεις'), symbol: 'δ', description: bi('Compare operators, states and channels.', 'Σύγκριση τελεστών, καταστάσεων και καναλιών.') },
  { id: 'entropy', title: bi('Information and entropy', 'Πληροφορία και εντροπία'), symbol: 'H', description: bi('Uncertainty, correlations and relative entropy.', 'Αβεβαιότητα, συσχετίσεις και σχετική εντροπία.') },
  { id: 'computing', title: bi('Gates and error correction', 'Πύλες και διόρθωση σφαλμάτων'), symbol: 'X', description: bi('Pauli operators, gates, syndromes and bosonic spaces.', 'Τελεστές Pauli, πύλες, σύνδρομα και μποζονικοί χώροι.') },
];
