import { foundationLessons } from './lessons';
import { quantumLessons } from './quantum-lessons';
import { informationLessons } from './information-lessons';
const computingOrder=['pauli','gates','measurements-stabilizers','error-correction','bosonic'];
const computingLessons=computingOrder.map(id=>informationLessons.find(l=>l.id===id)!);
export const lessons = [...foundationLessons, ...quantumLessons, ...informationLessons.filter(l=>l.group!=='computing'), ...computingLessons];
export { groups } from './learning-types';
export const getLesson = (id: string) => lessons.find(lesson => lesson.id === id);
export const sources = [
  { title: 'John Watrous · The Theory of Quantum Information', url: 'https://cs.uwaterloo.ca/~watrous/TQI/', en: 'Mathematical preliminaries; states, channels, distances and entropy. Chapters 1–3, 5–6.', el: 'Μαθηματικά προαπαιτούμενα, καταστάσεις, κανάλια, αποστάσεις και εντροπία. Κεφάλαια 1–3, 5–6.' },
  { title: 'IBM Quantum Learning · General formulation of quantum information', url: 'https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information', en: 'Density matrices, measurements, channels, purifications and root fidelity.', el: 'Πίνακες πυκνότητας, μετρήσεις, κανάλια, καθαροποιήσεις και ριζική πιστότητα.' },
  { title: 'IBM Quantum Learning · Foundations of quantum error correction', url: 'https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction', en: 'Repetition codes, stabilizers and syndrome measurements.', el: 'Κώδικες επανάληψης, σταθεροποιητές και μετρήσεις συνδρόμου.' },
];
