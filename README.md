# Quantoom

Το Quantoom είναι ένα διαδραστικό εργαστήριο κβαντικής υπολογιστικής για εκπαίδευση, έρευνα και τεχνική διερεύνηση. Επιτρέπει οπτική σύνθεση κυκλωμάτων, βηματική εκτέλεση, επιθεώρηση στη σφαίρα Bloch, προσομοίωση statevector, μετρήσεις και αμφίδρομη εργασία με Qiskit, Cirq και Q#.

Quantoom is an interactive quantum-computing workbench for education, research, and technical exploration. It combines visual circuit composition, step-by-step playback, Bloch-sphere inspection, statevector simulation, measurement, and round-trip Qiskit, Cirq, and Q# workflows.

## Learning workspace / Περιβάλλον μελέτης

The home page now contains 63 bilingual lessons across 8 subjects. Every lesson has a definition, an interactive example, a worked example, a checked numeric exercise, a conceptual exercise with a solution, and prerequisite links. The original circuit workbench is available at `/simulator`.

Η αρχική σελίδα περιλαμβάνει πλέον 63 δίγλωσσα μαθήματα σε 8 θεματικές ενότητες. Κάθε μάθημα έχει ορισμό, διαδραστικό παράδειγμα, λυμένο παράδειγμα, αριθμητική άσκηση με έλεγχο, άσκηση κατανόησης με λύση και συνδέσμους στα προαπαιτούμενα. Το υπάρχον εργαστήριο κυκλωμάτων βρίσκεται στο `/simulator`.

| Route | Content / Περιεχόμενο |
| --- | --- |
| `/` | Subjects and study progress / Ενότητες και πρόοδος μελέτης |
| `/learn/trace` | Editable trace example / Διαδραστικό παράδειγμα ίχνους |
| `/learn/partial-trace` | Select reduced matrix entries to inspect their source sums / Επιλογή στοιχείων ανηγμένου πίνακα και των αντίστοιχων αθροισμάτων |
| `/learn/choi` | Channels, Kraus operators and unnormalized Choi matrices / Κανάλια, τελεστές Kraus και μη κανονικοποιημένοι πίνακες Choi |
| `/glossary` | Searchable bilingual glossary and notation / Δίγλωσσο γλωσσάρι και συμβολισμοί |
| `/simulator` | Existing circuit simulator / Υπάρχων προσομοιωτής κυκλωμάτων |

Language and completed lessons are stored in the current browser. No account or API key is required. Mathematical controls calculate locally. The learning examples use root fidelity, base-2 logarithms, unnormalized Choi matrices, and explicit output/reference ordering. The half-diamond-distance lab is exact for its selected Pauli channels; it is not a general diamond-norm solver. The repetition-code lab demonstrates bit flips, not arbitrary QEC or a qLDPC decoder. Fock truncation displays the omitted probability instead of silently renormalizing it.

Η γλώσσα και η ολοκλήρωση μαθημάτων αποθηκεύονται στον τρέχοντα browser. Δεν απαιτείται λογαριασμός ή κλειδί API. Οι υπολογισμοί γίνονται τοπικά. Χρησιμοποιούνται ριζική πιστότητα, λογάριθμοι βάσης 2, μη κανονικοποιημένοι πίνακες Choi και ρητή σειρά εξόδου/αναφοράς. Το εργαστήριο διαμαντικής απόστασης είναι ακριβές για τα επιλεγμένα κανάλια Pauli, όχι γενικός επιλυτής. Ο κώδικας επανάληψης δείχνει σφάλματα bit, όχι αυθαίρετη διόρθωση QEC ή αποκωδικοποίηση qLDPC. Η αποκοπή Fock εμφανίζει την παραλειπόμενη πιθανότητα.

### Learning development

```bash
npm ci
npm run test:learning
npm run build
npm run dev
```

Curriculum data lives in `lib/lessons.ts`, `lib/quantum-lessons.ts` and `lib/information-lessons.ts`. Each validated block has 14 lines and paired English/Greek content. `lib/learning-math.ts` contains the small complex-matrix engine; `components/learning/Labs.tsx` contains the interactive experiments. Curriculum tests validate translations, mathematical rendering and prerequisite cycles as well as numerical identities and physical edge cases.

References: [Watrous, The Theory of Quantum Information](https://cs.uwaterloo.ca/~watrous/TQI/) and [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information). The supplied fundamentals notes determined the lesson coverage; explanations, examples and exercises are original teaching content.

## Ελληνικά

### Τι προσφέρει

- Register σχεδίασης από 1 έως 1.200 qubits.
- Ακριβής τοπική προσομοίωση statevector έως 16 qubits.
- Πύλες H, X, Y, Z, S, T, RX, RY, RZ, CX, CZ, CP, SWAP, CCX/Toffoli και CSWAP/Fredkin.
- Οπτικό κύκλωμα με control/target συνδέσεις και measurements σε κάθε wire.
- Media player με αναπαραγωγή, παύση, προηγούμενο/επόμενο βήμα, timeline και ταχύτητες 0.5×–4×.
- Διαδραστική σφαίρα Bloch, συντεταγμένες x/y/z, καθαρότητα και μαθηματική παραμετροποίηση.
- Statevector, ακριβείς πιθανότητες και histogram μετρήσεων πολλαπλών shots.
- Αυτόματη παραγωγή κώδικα Qiskit, Cirq και Q#, λήψη αρχείου και υποστηριζόμενη αντίστροφη εισαγωγή κώδικα στο κύκλωμα.
- Έτοιμα πειράματα Bell, GHZ, Grover, Toffoli, Quantum Teleportation και Shor για N=15, a=2.

### Γιατί υπάρχουν δύο όρια qubits

Η σχεδίαση και η παραγωγή κώδικα φτάνουν τα 1.200 qubits, ώστε να καλύπτουν registers στην κλίμακα σύγχρονου hardware. Η ακριβής statevector προσομοίωση αυξάνεται ως `2^n`: στα 16 qubits αποθηκεύονται 65.536 πλάτη, ενώ στα 50 θα απαιτούνταν πάνω από ένα τετράκις εκατομμύριο πλάτη. Γι’ αυτό, πάνω από 16 qubits το Quantoom μεταβαίνει σε **Λειτουργία σχεδίασης** και απενεργοποιεί Bloch/statevector/measurement simulation χωρίς να περιορίζει το κύκλωμα ή τον κώδικα.

### Εγκατάσταση και τοπική εκτέλεση

Απαιτείται Node.js 20.9 ή νεότερο· προτείνεται Node.js 22 LTS.

```bash
git clone https://github.com/mgerogiannis/quantoom.git
cd quantoom
npm install
npm run dev
```

Άνοιξε το [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

### Πλήρης οδηγός χρήσης

1. **Μέγεθος register:** Γράψε αριθμό 1–1.200. Έως 16 qubits εμφανίζεται `Ακριβής προσομοίωση`. Πάνω από 16 εμφανίζεται `Λειτουργία σχεδίασης`.
2. **Προσθήκη πύλης:** Επίλεξε πύλη από τη βιβλιοθήκη, δήλωσε αριθμούς target/control qubits και, για RX/RY/RZ/CP, διάλεξε γωνία. Πάτησε `Προσθήκη πύλης`.
3. **Μεγάλα registers:** Το κύκλωμα εμφανίζει παράθυρο 20 wires. Χρησιμοποίησε τα `← q` και `q →` για τις επόμενες ομάδες qubits.
4. **Αναπαραγωγή:** Πάτησε ▶ για αυτόματη βηματική εκτέλεση. Ρύθμισε 0.5×, 1×, 2× ή 4×, μετακίνησε το timeline ή χρησιμοποίησε προηγούμενο/επόμενο βήμα.
5. **Επιθεώρηση qubit:** Πάτησε το όνομα ενός wire ή ένα tab `qN`. Η σφαίρα Bloch δείχνει τη μειωμένη κατάσταση αυτού του qubit. Σύρε τη σφαίρα για περιστροφή.
6. **Μετρήσεις:** Τα meter symbols στο τέλος των wires δηλώνουν μέτρηση στην υπολογιστική βάση. Διάλεξε shots και πάτησε `Προσομοίωση και μέτρηση`.
7. **Κώδικας:** Επίλεξε Qiskit, Cirq ή Q#. Ο κώδικας ενημερώνεται αυτόματα με το κύκλωμα. Μπορείς να επεξεργαστείς υποστηριζόμενες εντολές και να πατήσεις `Εφαρμογή κώδικα → κύκλωμα`.
8. **Λήψη:** Πάτησε `Λήψη` για αρχείο `.py` ή `.qs`, έτοιμο να προσαρμοστεί στο αντίστοιχο SDK.
9. **Διαγραφή πύλης:** Πάτησε πάνω στο σύμβολο μιας πύλης στο κύκλωμα.

### Προτεινόμενα πειράματα

#### 1. Superposition ενός qubit

Δημιούργησε register 1 qubit, καθάρισε το κύκλωμα και πρόσθεσε H στο q0. Η σφαίρα μετακινείται από τον βόρειο πόλο στον άξονα x. Με 1.024 shots αναμένονται περίπου 50% `0` και 50% `1`.

#### 2. Bell state και διεμπλοκή

Φόρτωσε `Bell state` και πάτησε Play. Η H δημιουργεί superposition και η CX συσχετίζει τα δύο qubits. Οι μετρήσεις πρέπει να δίνουν μόνο `00` και `11`, περίπου 50/50. Η καθαρότητα κάθε μεμονωμένου qubit πέφτει, επειδή η συνολική κατάσταση είναι διεμπλεγμένη.

#### 3. GHZ state

Φόρτωσε `GHZ state`. Μετά τις H και δύο CX, οι κυρίαρχες εκβάσεις είναι `000` και `111`. Δοκίμασε 100 και 10.000 shots για να δεις πώς μειώνεται ο στατιστικός θόρυβος.

#### 4. Grover search

Φόρτωσε `Grover search`. Παρακολούθησε το oracle και το diffusion βήμα-βήμα. Το histogram δείχνει την ενίσχυση της σημειωμένης κατάστασης σε σχέση με τις υπόλοιπες.

#### 5. Toffoli ως αναστρέψιμη AND

Φόρτωσε `Toffoli logic`. Τα q0 και q1 τίθενται σε `1` και η CCX αναστρέφει το q2 μόνο επειδή και τα δύο controls είναι ενεργά. Άλλαξε ή αφαίρεσε ένα X για να επιβεβαιώσεις τον πίνακα αλήθειας.

#### 6. Quantum teleportation

Φόρτωσε `Quantum teleportation`. Το demo παρουσιάζει τον κβαντικό πυρήνα προετοιμασίας, διεμπλοκής και μετασχηματισμού βάσης. Η πλήρης τηλεμεταφορά απαιτεί ενδιάμεσες μετρήσεις, δύο classical bits και feed-forward διορθώσεις X/Z, τα οποία αποτελούν επόμενο βήμα της πλατφόρμας.

#### 7. Shor για N=15, a=2

Φόρτωσε `Shor N=15`. Τα πρώτα qubits λειτουργούν ως counting register και τα υπόλοιπα ως work register. Το κύκλωμα δείχνει compiled controlled modular operations με Fredkin gates και αντίστροφο QFT με CP gates. Οι φάσεις χρησιμοποιούνται για την εκτίμηση της περιόδου `r`. Στον πλήρη αλγόριθμο, η κλασική μετεπεξεργασία υπολογίζει `gcd(a^(r/2) ± 1, N)` και ανακτά τους παράγοντες 3 και 5. Πρόκειται για εκπαιδευτική, μεταγλωττισμένη περίπτωση N=15 και όχι γενικό compiler αυθαίρετου N.

### Εκτέλεση του παραγόμενου Qiskit κώδικα

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install qiskit qiskit-aer
python quantoom-circuit.py
```

## English

### Features

- Circuit-authoring registers from 1 to 1,200 qubits.
- Exact local statevector simulation up to 16 qubits.
- H, X, Y, Z, S, T, RX, RY, RZ, CX, CZ, CP, SWAP, CCX/Toffoli, and CSWAP/Fredkin gates.
- Visual control/target wiring and terminal measurement meters on every qubit.
- Media-style execution with play, pause, previous/next, timeline scrubbing, and 0.5×–4× speed.
- Interactive Bloch sphere, x/y/z coordinates, reduced-state purity, and mathematical parametrization.
- Statevector probabilities and sampled measurement histograms.
- Synchronized Qiskit, Cirq, and Q# generation, source download, and supported code-to-circuit import.
- Bell, GHZ, Grover, Toffoli, Quantum Teleportation, and compiled Shor N=15 experiments.

### Register and simulation limits

Circuit design and code generation support up to 1,200 qubits. Exact statevector simulation scales as `2^n`, so the browser simulator is intentionally limited to 16 qubits. Larger registers enter **Design mode**: circuit composition and code generation continue, while statevector, Bloch, and local measurement panels are disabled with a clear explanation.

### Install and run locally

Node.js 20.9+ is required; Node.js 22 LTS is recommended.

```bash
git clone https://github.com/mgerogiannis/quantoom.git
cd quantoom
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

### How to use Quantoom

1. Enter a register size between 1 and 1,200.
2. Select a gate, assign target/control indices, choose an angle where applicable, and add it.
3. For large registers, navigate the circuit in 20-qubit windows.
4. Use Play or the timeline to inspect state evolution operation by operation.
5. Select a wire to inspect its reduced state on the Bloch sphere.
6. Choose a shot count and run measurement simulation for registers up to 16 qubits.
7. Switch between Qiskit, Cirq, and Q#. Edit supported calls and apply them back to the visual circuit.
8. Download the generated `.py` or `.qs` source.
9. Click a visual gate to remove it.

### Experiment checklist

- **Single-qubit superposition:** H on q0 should produce approximately 50% `0`, 50% `1`.
- **Bell state:** expect correlated `00`/`11` outcomes and mixed reduced single-qubit states.
- **GHZ:** expect primarily `000`/`111`; compare sampling noise across shot counts.
- **Grover:** step through oracle and diffusion to inspect marked-state amplification.
- **Toffoli:** verify that the target flips only when both controls equal 1.
- **Teleportation:** inspect the circuit core; classical feed-forward is not yet modeled.
- **Shor N=15:** inspect counting/work registers, compiled controlled modular operations, inverse QFT, and the classical period-to-factor reasoning. This is an educational compiled case, not a general arbitrary-N implementation.

### Run downloaded Qiskit code

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install qiskit qiskit-aer
python quantoom-circuit.py
```

## Development and production safety

Pull requests are checked with a production Next.js build. `CODEOWNERS` assigns ownership to `@mgerogiannis`. Repository rules should require a pull request, one code-owner approval, and the `build` status check before `main` can change. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Current scope and roadmap

Quantoom is an educational browser simulator, not a substitute for validated hardware execution. Near-term production work includes mid-circuit measurements, classical feed-forward, noise models, density-matrix/tensor-network backends, OpenQASM 3, hardware-provider jobs, authentication and private enterprise workspaces.

## License

No open-source license has been granted yet. All rights are reserved by the repository owner.
