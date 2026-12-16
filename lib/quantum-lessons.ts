import { parseLessons } from './lessons';
export const quantumLessons = parseLessons(String.raw`
@hilbert|states|vector|basis,inner-product
Hilbert spaces ~ Χώροι Hilbert
A Hilbert space is a complete inner-product space. In finite dimensions, $\mathbb C^d$ with the standard inner product is the model used here. ~ Ένας χώρος Hilbert είναι πλήρης χώρος εσωτερικού γινομένου. Σε πεπερασμένη διάσταση χρησιμοποιούμε εδώ το $\mathbb C^d$ με το συνηθισμένο εσωτερικό γινόμενο.
The inner product supplies lengths, angles and orthogonality. Completeness ensures convergent Cauchy sequences have limits inside the space. ~ Το εσωτερικό γινόμενο δίνει μήκη, γωνίες και ορθογωνιότητα. Η πληρότητα εξασφαλίζει ότι οι ακολουθίες Cauchy έχουν όριο μέσα στον χώρο.
\mathcal H_A\cong\mathbb C^{d_A},\qquad\dim\mathcal H_A=d_A
Describe a single qubit. ~ Περιέγραψε ένα qubit.
Its Hilbert space is $\mathbb C^2$, with basis $|0\rangle,|1\rangle$. ~ Ο χώρος Hilbert του είναι το $\mathbb C^2$, με βάση $|0\rangle,|1\rangle$.
A ket has two complex coordinates, despite the Bloch representation using three real coordinates for a normalized state modulo global phase. ~ Ένα ket έχει δύο μιγαδικές συντεταγμένες, ενώ η αναπαράσταση Bloch χρησιμοποιεί τρεις πραγματικές για κανονικοποιημένη κατάσταση modulo καθολική φάση.
What is the Hilbert-space dimension of two qubits? ~ Ποια είναι η διάσταση του χώρου Hilbert δύο qubits;
4
Tensor-product dimensions multiply: $2\cdot2=4$. ~ Οι διαστάσεις στο τανυστικό γινόμενο πολλαπλασιάζονται: $2\cdot2=4$.
Is Hilbert-space dimension the number of spatial dimensions? ~ Είναι η διάσταση Hilbert ο αριθμός χωρικών διαστάσεων;
No. It counts independent state amplitudes, not directions in physical space. ~ Όχι. Μετρά ανεξάρτητα πλάτη κατάστασης, όχι κατευθύνσεις στον φυσικό χώρο.
The real-plane drawing illustrates inner-product geometry only. It is not the full complex Hilbert space of a qubit. ~ Το πραγματικό επίπεδο δείχνει μόνο τη γεωμετρία εσωτερικού γινομένου. Δεν είναι ο πλήρης μιγαδικός χώρος Hilbert ενός qubit.

@dirac|states|state|adjoint,inner-product
Bra, ket and outer product ~ Bra, ket και εξωτερικό γινόμενο
A ket is a column vector, its bra is its adjoint, and an outer product forms an operator. ~ Ένα ket είναι διάνυσμα στήλης, το bra του είναι ο συζυγής ανάστροφός του και το εξωτερικό γινόμενο δίνει τελεστή.
Inner products produce numbers. Outer products produce matrices that act on other vectors. ~ Τα εσωτερικά γινόμενα δίνουν αριθμούς. Τα εξωτερικά γινόμενα δίνουν πίνακες που δρουν σε άλλα διανύσματα.
\langle\psi|=(|\psi\rangle)^\dagger,\qquad(|\psi\rangle\langle\phi|)_{ij}=\psi_i\bar\phi_j
Take $|\psi\rangle=(1,i)^T/\sqrt2$. ~ Πάρε $|\psi\rangle=(1,i)^T/\sqrt2$.
The bra is $(1,-i)/\sqrt2$, and $\langle\psi|\psi\rangle=1$. ~ Το bra είναι $(1,-i)/\sqrt2$ και $\langle\psi|\psi\rangle=1$.
The outer product is $\frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$. ~ Το εξωτερικό γινόμενο είναι $\frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$.
How many entries are in $|\psi\rangle\langle\psi|$ for a two-component ket? ~ Πόσα στοιχεία έχει το $|\psi\rangle\langle\psi|$ για ket δύο συνιστωσών;
4
The result is a $2\times2$ matrix. ~ Το αποτέλεσμα είναι πίνακας $2\times2$.
Why must the bra conjugate the ket? ~ Γιατί το bra πρέπει να συζυγεί το ket;
Without conjugation, the inner product of $(1,i)$ with itself would vanish instead of giving a positive squared norm. ~ Χωρίς συζυγία, το γινόμενο του $(1,i)$ με τον εαυτό του θα μηδενιζόταν αντί να δίνει θετικό τετράγωνο νόρμας.
$\langle\psi|\phi\rangle$ and $|\psi\rangle\langle\phi|$ have different types and dimensions. ~ Τα $\langle\psi|\phi\rangle$ και $|\psi\rangle\langle\phi|$ έχουν διαφορετικό τύπο και διαστάσεις.

@tensor-product|states|tensor|matrices,hilbert
Tensor product ~ Τανυστικό γινόμενο
Independent systems combine by a tensor product, multiplying their Hilbert-space dimensions. For matrices it is the Kronecker product. ~ Τα ανεξάρτητα συστήματα συνδυάζονται με τανυστικό γινόμενο που πολλαπλασιάζει τις διαστάσεις Hilbert. Για πίνακες είναι το γινόμενο Kronecker.
Each amplitude of the first vector multiplies the whole second vector. The resulting coordinates label pairs of basis states. ~ Κάθε πλάτος του πρώτου διανύσματος πολλαπλασιάζει ολόκληρο το δεύτερο. Οι νέες συντεταγμένες αντιστοιχούν σε ζεύγη καταστάσεων βάσης.
\begin{pmatrix}a\\b\end{pmatrix}\otimes\begin{pmatrix}c\\d\end{pmatrix}=\begin{pmatrix}ac\\ad\\bc\\bd\end{pmatrix}
Combine $|+\rangle$ with $|0\rangle$. ~ Συνδύασε το $|+\rangle$ με το $|0\rangle$.
Use $|+\rangle=(1,1)^T/\sqrt2$ and $|0\rangle=(1,0)^T$. ~ Χρησιμοποίησε $|+\rangle=(1,1)^T/\sqrt2$ και $|0\rangle=(1,0)^T$.
The result is $(1,0,1,0)^T/\sqrt2$, in order $00,01,10,11$. ~ Το αποτέλεσμα είναι $(1,0,1,0)^T/\sqrt2$, με σειρά $00,01,10,11$.
What is the dimension of $\mathbb C^2\otimes\mathbb C^3$? ~ Ποια είναι η διάσταση του $\mathbb C^2\otimes\mathbb C^3$;
6
$2\cdot3=6$. ~ $2\cdot3=6$.
Can every joint ket be written as one tensor product? ~ Γράφεται κάθε σύνθετο ket ως ένα τανυστικό γινόμενο;
No. Entangled pure states require a sum of product kets. ~ Όχι. Οι διεμπλεγμένες καθαρές καταστάσεις απαιτούν άθροισμα γινομένων ket.
The learning labs use the explicit order $|A B\rangle$: $00,01,10,11$. Framework conventions may differ. ~ Τα εργαστήρια χρησιμοποιούν τη σειρά $|A B\rangle$: $00,01,10,11$. Τα frameworks μπορεί να έχουν άλλη σύμβαση.

@pure-states|states|state|normalization,dirac,euler
Pure states and superposition ~ Καθαρές καταστάσεις και υπέρθεση
A pure state is represented by a normalized ket up to a global phase, or equivalently by a rank-one density matrix. ~ Μια καθαρή κατάσταση παριστάνεται από κανονικοποιημένο ket έως καθολική φάση ή ισοδύναμα από πίνακα πυκνότητας βαθμού ένα.
Changing relative phase can change interference even when computational-basis probabilities stay fixed. ~ Η αλλαγή σχετικής φάσης μπορεί να αλλάξει τη συμβολή, ακόμη και όταν οι πιθανότητες στην υπολογιστική βάση μένουν ίδιες.
|\psi\rangle=\cos(\theta/2)|0\rangle+e^{i\phi}\sin(\theta/2)|1\rangle
Compare $|+\rangle$ and $|-\rangle$. ~ Σύγκρινε τα $|+\rangle$ και $|-\rangle$.
Both give probabilities $(1/2,1/2)$ when measured in the Z basis. ~ Και τα δύο δίνουν πιθανότητες $(1/2,1/2)$ σε μέτρηση στη βάση Z.
In the X basis they give different deterministic outcomes because their relative phases differ. ~ Στη βάση X δίνουν διαφορετικά βέβαια αποτελέσματα επειδή διαφέρουν οι σχετικές φάσεις τους.
What is $\operatorname{tr}(\rho^2)$ for a normalized pure state? ~ Πόσο είναι το $\operatorname{tr}(\rho^2)$ για κανονικοποιημένη καθαρή κατάσταση;
1
$\rho^2=\rho$ and $\operatorname{tr}\rho=1$. ~ $\rho^2=\rho$ και $\operatorname{tr}\rho=1$.
Is superposition the same as a classical mixture? ~ Είναι η υπέρθεση ίδια με ένα κλασικό μείγμα;
No. A superposition retains relative phase and off-diagonal coherence in the chosen basis; a mixture need not. ~ Όχι. Η υπέρθεση διατηρεί σχετική φάση και εξωδιαγώνια συνοχή στην επιλεγμένη βάση. Ένα μείγμα δεν την έχει αναγκαστικά.
Purity is basis-independent. Being a superposition refers to a particular basis. ~ Η καθαρότητα δεν εξαρτάται από τη βάση. Η υπέρθεση αναφέρεται σε συγκεκριμένη βάση.

@density-matrices|states|state|positive,trace,dirac
Density matrices and mixtures ~ Πίνακες πυκνότητας και μείγματα
A density matrix is positive semidefinite with trace one. It describes pure and mixed quantum states. ~ Ένας πίνακας πυκνότητας είναι θετικά ημιορισμένος με ίχνος ένα. Περιγράφει καθαρές και μεικτές κβαντικές καταστάσεις.
The diagonal gives basis probabilities; off-diagonal entries describe coherence in that basis. A preparation ensemble averages outer products. ~ Η διαγώνιος δίνει πιθανότητες βάσης. Τα εξωδιαγώνια στοιχεία περιγράφουν συνοχή στη συγκεκριμένη βάση. Ένα σύνολο παρασκευών δίνει μέσο όρο εξωτερικών γινομένων.
\rho=\sum_j p_j|\psi_j\rangle\langle\psi_j|,\quad p_j\ge0,\quad\sum_jp_j=1
Mix $|0\rangle$ and $|1\rangle$ equally. ~ Ανάμειξε ισόποσα τα $|0\rangle$ και $|1\rangle$.
$\rho=\frac12|0\rangle\langle0|+\frac12|1\rangle\langle1|=I/2$. ~ $\rho=\frac12|0\rangle\langle0|+\frac12|1\rangle\langle1|=I/2$.
$\operatorname{tr}(\rho^2)=1/2$, so the state is mixed. ~ $\operatorname{tr}(\rho^2)=1/2$, άρα η κατάσταση είναι μεικτή.
What is the purity of $\operatorname{diag}(0.8,0.2)$? ~ Ποια είναι η καθαρότητα του $\operatorname{diag}(0.8,0.2)$;
0.68
$0.8^2+0.2^2=0.68$. ~ $0.8^2+0.2^2=0.68$.
Is the ensemble decomposition unique? ~ Είναι μοναδική η ανάλυση σε σύνολο παρασκευών;
No. $I/2$ is also the equal mixture of $|+\rangle$ and $|-\rangle$. The density matrix is the operational state. ~ Όχι. Το $I/2$ είναι επίσης ισόποσο μείγμα των $|+\rangle$ και $|-\rangle$. Ο πίνακας πυκνότητας είναι η λειτουργική περιγραφή της κατάστασης.
For dimension $d$, purity ranges from $1/d$ to 1. ~ Σε διάσταση $d$, η καθαρότητα κυμαίνεται από $1/d$ έως 1.

@bloch|states|state|density-matrices
Bloch sphere and Bloch ball ~ Σφαίρα και μπάλα Bloch
Every qubit state has a real Bloch vector of length at most one. Surface points are pure; interior points are mixed. ~ Κάθε κατάσταση qubit έχει πραγματικό διάνυσμα Bloch μήκους έως ένα. Τα σημεία της επιφάνειας είναι καθαρά και τα εσωτερικά μεικτά.
The radius measures purity through a quadratic relation. It is not itself the purity. ~ Η ακτίνα συνδέεται με την καθαρότητα μέσω τετραγωνικής σχέσης. Δεν είναι η ίδια η καθαρότητα.
\rho=\frac{I+r_xX+r_yY+r_zZ}{2},\qquad\operatorname{tr}(\rho^2)=\frac{1+|r|^2}{2}
Place the maximally mixed qubit. ~ Τοποθέτησε το μέγιστα μεικτό qubit.
$\rho=I/2$ has Bloch vector $(0,0,0)$. ~ Ο $\rho=I/2$ έχει διάνυσμα Bloch $(0,0,0)$.
It is at the center, with purity $1/2$. ~ Βρίσκεται στο κέντρο, με καθαρότητα $1/2$.
What is the purity for Bloch radius $0.6$? ~ Ποια είναι η καθαρότητα για ακτίνα Bloch $0.6$;
0.68
$(1+0.6^2)/2=0.68$. ~ $(1+0.6^2)/2=0.68$.
Can the Bloch ball represent an arbitrary two-qubit state? ~ Μπορεί η μπάλα Bloch να παραστήσει αυθαίρετη κατάσταση δύο qubits;
No. This three-coordinate representation is specific to one qubit. Reduced states of individual qubits can each be plotted. ~ Όχι. Η αναπαράσταση με τρεις συντεταγμένες αφορά ένα qubit. Μπορούμε να σχεδιάσουμε χωριστά τις ανηγμένες καταστάσεις του καθενός.
The camera projection is a drawing in 2D; it does not change the physical state. ~ Η προβολή της κάμερας είναι σχέδιο σε 2D. Δεν αλλάζει τη φυσική κατάσταση.

@partial-trace|states|tensor|tensor-product,density-matrices,trace
Partial trace and reduced states ~ Μερικό ίχνος και ανηγμένες καταστάσεις
The partial trace over B gives the unique state on A reproducing all local A measurement statistics. ~ Το μερικό ίχνος ως προς B δίνει τη μοναδική κατάσταση στο A που αναπαράγει όλες τις τοπικές στατιστικές μετρήσεων στο A.
Sum entries whose B indices agree. This discards access to B, not selected rows or outcomes. ~ Άθροισε στοιχεία με ίδιους δείκτες B. Έτσι χάνεται η πρόσβαση στο B, χωρίς επιλογή γραμμών ή αποτελεσμάτων.
(\rho_A)_{a,a'}=\sum_b(\rho_{AB})_{ab,a'b}
Reduce $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$. ~ Βρες την ανηγμένη κατάσταση του $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$.
The joint density matrix has four entries equal to $1/2$: at $(00,00),(00,11),(11,00),(11,11)$. ~ Ο σύνθετος πίνακας έχει τέσσερα στοιχεία $1/2$: στις θέσεις $(00,00),(00,11),(11,00),(11,11)$.
Matching B indices retains the two diagonal contributions, giving $\rho_A=I/2$. ~ Η ταύτιση των δεικτών B κρατά τις δύο διαγώνιες συνεισφορές και δίνει $\rho_A=I/2$.
What is the purity of the reduced A state of this Bell pair? ~ Ποια είναι η καθαρότητα της ανηγμένης κατάστασης A αυτού του ζεύγους Bell;
0.5
The reduced state is $I/2$, so $\operatorname{tr}(I/4)=1/2$. ~ Η ανηγμένη κατάσταση είναι $I/2$, άρα $\operatorname{tr}(I/4)=1/2$.
Is tracing out B equivalent to measuring B and selecting one outcome? ~ Ισοδυναμεί το μερικό ίχνος ως προς B με μέτρηση του B και επιλογή ενός αποτελέσματος;
No. Selecting an outcome is conditioning. Ignoring all B outcomes after a local trace-preserving operation leaves the same A reduced state. ~ Όχι. Η επιλογή αποτελέσματος είναι συνθήκευση. Η αγνόηση όλων των αποτελεσμάτων του B μετά από τοπική πράξη που διατηρεί το ίχνος αφήνει ίδια την ανηγμένη κατάσταση A.
The reduced state can be mixed even when the joint state is pure. ~ Η ανηγμένη κατάσταση μπορεί να είναι μεικτή, ακόμη και αν η σύνθετη είναι καθαρή.

@entanglement|states|tensor|tensor-product,partial-trace
Entanglement and separability ~ Διεμπλοκή και διαχωρισιμότητα
A bipartite state is separable if it is a convex mixture of product states. Otherwise it is entangled. ~ Μια διμερής κατάσταση είναι διαχωρίσιμη αν είναι κυρτό μείγμα γινομένων καταστάσεων. Διαφορετικά είναι διεμπλεγμένη.
Correlations alone do not prove entanglement. Compare a coherent Bell pair with a classical mixture of $00$ and $11$. ~ Οι συσχετίσεις μόνες δεν αποδεικνύουν διεμπλοκή. Σύγκρινε ένα σύμφωνο ζεύγος Bell με ένα κλασικό μείγμα των $00$ και $11$.
\rho_{AB}\text{ separable}\iff\rho_{AB}=\sum_jp_j\rho_A^{(j)}\otimes\rho_B^{(j)}
Compare Bell and classical correlated states. ~ Σύγκρινε την κατάσταση Bell με την κλασικά συσχετισμένη.
Both have local state $I/2$ and Z outcomes $00$ or $11$ equally often. ~ Και οι δύο έχουν τοπική κατάσταση $I/2$ και δίνουν ισόποσα $00$ ή $11$ στη βάση Z.
Only the Bell state has the $00,11$ off-diagonal coherence and is pure and entangled. ~ Μόνο η Bell έχει την εξωδιαγώνια συνοχή $00,11$ και είναι καθαρή και διεμπλεγμένη.
What is the rank of the pure Bell density matrix? ~ Ποιος είναι ο βαθμός του καθαρού πίνακα πυκνότητας Bell;
1
Every pure-state density matrix has rank one, including entangled states. ~ Κάθε καθαρός πίνακας πυκνότητας έχει βαθμό ένα, ακόμη και όταν η κατάσταση είναι διεμπλεγμένη.
Does a mixed local state prove entanglement for mixed joint states? ~ Αποδεικνύει μια μεικτή τοπική κατάσταση διεμπλοκή για μεικτή σύνθετη κατάσταση;
No. This criterion works for pure bipartite joint states. A classical correlated mixture is a counterexample for mixed joint states. ~ Όχι. Αυτό το κριτήριο ισχύει για καθαρές διμερείς σύνθετες καταστάσεις. Ένα κλασικά συσχετισμένο μείγμα είναι αντιπαράδειγμα για μεικτές σύνθετες καταστάσεις.
Entanglement does not allow controllable faster-than-light signaling. ~ Η διεμπλοκή δεν επιτρέπει ελεγχόμενη μετάδοση πληροφορίας ταχύτερα από το φως.

@schmidt|states|tensor|spectral,tensor-product,entanglement
Schmidt decomposition ~ Ανάλυση Schmidt
Every pure bipartite ket admits a sum of paired orthonormal local vectors with nonnegative Schmidt coefficients. ~ Κάθε καθαρό διμερές ket γράφεται ως άθροισμα ζευγών τοπικών ορθοκανονικών διανυσμάτων με μη αρνητικούς συντελεστές Schmidt.
The squared coefficients are the nonzero eigenvalues of both reduced states. Count them to obtain Schmidt rank. ~ Τα τετράγωνα των συντελεστών είναι οι μη μηδενικές ιδιοτιμές και των δύο ανηγμένων καταστάσεων. Ο αριθμός τους είναι ο βαθμός Schmidt.
|\psi\rangle=\sum_j\sqrt{p_j}|a_j\rangle|b_j\rangle,\qquad\sum_jp_j=1
Use $\sqrt{0.8}|00\rangle+\sqrt{0.2}|11\rangle$. ~ Χρησιμοποίησε $\sqrt{0.8}|00\rangle+\sqrt{0.2}|11\rangle$.
The Schmidt coefficients are $\sqrt{0.8},\sqrt{0.2}$. ~ Οι συντελεστές Schmidt είναι $\sqrt{0.8},\sqrt{0.2}$.
Both reduced states are $\operatorname{diag}(0.8,0.2)$ and have rank two. ~ Και οι δύο ανηγμένες καταστάσεις είναι $\operatorname{diag}(0.8,0.2)$ και έχουν βαθμό δύο.
What is the Schmidt rank of $|0\rangle\otimes|+\rangle$? ~ Ποιος είναι ο βαθμός Schmidt του $|0\rangle\otimes|+\rangle$;
1
It is a single product ket. ~ Είναι ένα μόνο γινόμενο ket.
How does Schmidt decomposition relate to SVD? ~ Πώς σχετίζεται η ανάλυση Schmidt με την SVD;
Arrange amplitudes as a matrix with A and B indices. Its singular values are the Schmidt coefficients. ~ Τοποθέτησε τα πλάτη σε πίνακα με δείκτες A και B. Οι ιδιάζουσες τιμές του είναι οι συντελεστές Schmidt.
The rank of a pure joint density matrix is one; its Schmidt rank can exceed one. ~ Ο βαθμός καθαρού σύνθετου πίνακα πυκνότητας είναι ένα. Ο βαθμός Schmidt μπορεί να είναι μεγαλύτερος.

@purification|states|tensor|schmidt,density-matrices,isometries
Purification ~ Καθαροποίηση
A purification of $\rho_A$ is a pure state on a larger system AB whose partial trace over B equals $\rho_A$. ~ Καθαροποίηση του $\rho_A$ είναι καθαρή κατάσταση σε μεγαλύτερο σύστημα AB με μερικό ίχνος ως προς B ίσο με $\rho_A$.
Turn a mixture into the local view of a larger pure system. The auxiliary system records the spectral labels coherently. ~ Δες ένα μείγμα ως τοπική όψη μεγαλύτερου καθαρού συστήματος. Το βοηθητικό σύστημα καταγράφει σύμφωνα τους φασματικούς δείκτες.
\rho_A=\sum_jp_j|a_j\rangle\langle a_j|\quad\Rightarrow\quad|\psi\rangle_{AB}=\sum_j\sqrt{p_j}|a_j\rangle|j\rangle_B
Purify $\operatorname{diag}(0.7,0.3)$. ~ Καθαροποίησε το $\operatorname{diag}(0.7,0.3)$.
Choose $|\psi\rangle=\sqrt{0.7}|00\rangle+\sqrt{0.3}|11\rangle$. ~ Διάλεξε $|\psi\rangle=\sqrt{0.7}|00\rangle+\sqrt{0.3}|11\rangle$.
Tracing B removes cross terms and returns the original diagonal state. ~ Το μερικό ίχνος ως προς B αφαιρεί τους μικτούς όρους και δίνει την αρχική διαγώνια κατάσταση.
What is the minimum auxiliary dimension for a rank-3 state? ~ Ποια είναι η ελάχιστη βοηθητική διάσταση για κατάσταση βαθμού 3;
3
The auxiliary dimension must be at least the rank of the state. ~ Η βοηθητική διάσταση πρέπει να είναι τουλάχιστον ίση με τον βαθμό της κατάστασης.
Is purification unique? ~ Είναι μοναδική η καθαροποίηση;
No. Purifications are related by an isometry on suitable purifying spaces, or a partial isometry on their supports. Equal-sized auxiliary spaces allow a unitary extension. ~ Όχι. Συνδέονται με ισομετρία σε κατάλληλους βοηθητικούς χώρους ή με μερική ισομετρία στα στηρίγματά τους. Σε ισοδιάστατους βοηθητικούς χώρους υπάρχει μοναδιαία επέκταση.
Purification is a mathematical extension; it does not prepare a known pure state from an arbitrary unknown mixed state without extra resources. ~ Η καθαροποίηση είναι μαθηματική επέκταση. Δεν παρασκευάζει γνωστή καθαρή κατάσταση από αυθαίρετη άγνωστη μεικτή χωρίς επιπλέον πόρους.

@observables|measurements|measurement|hermitian,spectral,density-matrices
Observables and expectation ~ Παρατηρήσιμα μεγέθη και μέση τιμή
An observable is a Hermitian operator. Its eigenvalues are possible projective-measurement outcomes, and its expectation is $\operatorname{tr}(\rho O)$. ~ Ένα παρατηρήσιμο μέγεθος είναι ερμιτιανός τελεστής. Οι ιδιοτιμές του είναι δυνατά αποτελέσματα προβολικής μέτρησης και η μέση τιμή είναι $\operatorname{tr}(\rho O)$.
An expectation is a weighted average over many identically prepared trials, not necessarily a possible individual result. ~ Η μέση τιμή είναι σταθμισμένος μέσος πολλών όμοιων παρασκευών, όχι αναγκαστικά δυνατό μεμονωμένο αποτέλεσμα.
O=\sum_x xP_x,\qquad\mathbb E[O]=\sum_x x\operatorname{tr}(\rho P_x)
Measure Z in $|+\rangle$. ~ Μέτρησε Z στο $|+\rangle$.
Outcomes are $+1$ and $-1$, each with probability $1/2$. ~ Τα αποτελέσματα είναι $+1$ και $-1$, καθένα με πιθανότητα $1/2$.
The expectation is zero even though zero is not a Z eigenvalue. ~ Η μέση τιμή είναι μηδέν, παρότι το μηδέν δεν είναι ιδιοτιμή του Z.
If Z gives $+1$ with probability 0.8, what is its expectation? ~ Αν το Z δίνει $+1$ με πιθανότητα 0.8, ποια είναι η μέση τιμή του;
0.6
$0.8-0.2=0.6$. ~ $0.8-0.2=0.6$.
Why must observables be Hermitian? ~ Γιατί τα παρατηρήσιμα μεγέθη είναι ερμιτιανά;
Their spectral values are real and their spectral projectors define an orthogonal measurement. ~ Οι φασματικές τιμές τους είναι πραγματικές και οι φασματικοί προβολείς τους ορίζουν ορθογώνια μέτρηση.
Changing the measurement basis changes the probabilities, even for the same state. ~ Η αλλαγή βάσης μέτρησης αλλάζει τις πιθανότητες, ακόμη και για την ίδια κατάσταση.

@born-rule|measurements|measurement|projectors,pure-states
Born rule and state update ~ Κανόνας Born και ενημέρωση κατάστασης
The probability of a projective outcome is the trace against its projector. Conditional on that outcome, use the normalized projected state. ~ Η πιθανότητα προβολικού αποτελέσματος είναι το ίχνος με τον προβολέα του. Υπό τη συνθήκη αυτού του αποτελέσματος, χρησιμοποιούμε την κανονικοποιημένη προβαλλόμενη κατάσταση.
p is the fraction expected over repetitions. The conditional state describes the subensemble where that outcome was observed. ~ Το p είναι η αναμενόμενη συχνότητα σε επαναλήψεις. Η υπό συνθήκη κατάσταση περιγράφει το υποσύνολο όπου παρατηρήθηκε το αποτέλεσμα.
p_x=\operatorname{tr}(P_x\rho),\qquad\rho_x=\frac{P_x\rho P_x}{p_x}\quad(p_x>0)
Measure $\sqrt{0.3}|0\rangle+\sqrt{0.7}|1\rangle$ in Z. ~ Μέτρησε το $\sqrt{0.3}|0\rangle+\sqrt{0.7}|1\rangle$ στη βάση Z.
The squared amplitudes give probabilities $0.3,0.7$. ~ Τα τετράγωνα μέτρων των πλατών δίνουν πιθανότητες $0.3,0.7$.
If outcome 1 occurs, the conditional state is $|1\rangle$. ~ Αν προκύψει αποτέλεσμα 1, η υπό συνθήκη κατάσταση είναι το $|1\rangle$.
What is the probability of outcome 0 for $|+\rangle$ measured in Z? ~ Ποια είναι η πιθανότητα αποτελέσματος 0 για το $|+\rangle$ σε μέτρηση Z;
0.5
$|\langle0|+\rangle|^2=1/2$. ~ $|\langle0|+\rangle|^2=1/2$.
What if the outcome probability is zero? ~ Τι γίνεται αν η πιθανότητα αποτελέσματος είναι μηδέν;
That outcome never occurs for the state, so its normalized conditional state is undefined. ~ Αυτό το αποτέλεσμα δεν συμβαίνει για τη συγκεκριμένη κατάσταση, άρα η κανονικοποιημένη υπό συνθήκη κατάσταση δεν ορίζεται.
The update shown is the Lüders rule for a projective measurement. General measurement instruments need additional operators. ~ Η ενημέρωση είναι ο κανόνας Lüders για προβολική μέτρηση. Τα γενικά όργανα μέτρησης απαιτούν επιπλέον τελεστές.

@povm|measurements|measurement|positive,born-rule
POVMs and effects ~ POVM και τελεστές αποτελεσμάτων
A finite POVM is a collection of positive effects summing to identity. Each effect gives the probability of its associated outcome. ~ Ένα πεπερασμένο POVM είναι συλλογή θετικών τελεστών αποτελεσμάτων με άθροισμα τον ταυτοτικό. Κάθε τελεστής δίνει την πιθανότητα του αντίστοιχου αποτελέσματος.
An unsharp measurement interpolates between a sharp basis measurement and an uninformative random outcome. ~ Μια μη οξεία μέτρηση παρεμβάλλεται ανάμεσα σε οξεία μέτρηση βάσης και τυχαίο αποτέλεσμα χωρίς πληροφορία.
E_x\succeq0,\quad\sum_xE_x=I,\quad p_x=\operatorname{tr}(E_x\rho)
Use $E_0=(I+\eta Z)/2$ and $E_1=I-E_0$. ~ Χρησιμοποίησε $E_0=(I+\eta Z)/2$ και $E_1=I-E_0$.
For $\eta=0.6$, $E_0=\operatorname{diag}(0.8,0.2)$ is positive and bounded by identity. ~ Για $\eta=0.6$, ο $E_0=\operatorname{diag}(0.8,0.2)$ είναι θετικός και φραγμένος από τον ταυτοτικό.
For input $|0\rangle$, outcome 0 has probability 0.8. ~ Για είσοδο $|0\rangle$, το αποτέλεσμα 0 έχει πιθανότητα 0.8.
For $\eta=0$, what is $p_0$ for any qubit state? ~ Για $\eta=0$, ποιο είναι το $p_0$ για κάθε κατάσταση qubit;
0.5
$E_0=I/2$, so $p_0=\operatorname{tr}(\rho)/2=1/2$. ~ $E_0=I/2$, άρα $p_0=\operatorname{tr}(\rho)/2=1/2$.
Do effects alone determine the state after measurement? ~ Καθορίζουν οι τελεστές αποτελεσμάτων μόνοι τους την κατάσταση μετά τη μέτρηση;
No. They determine probabilities. A measurement instrument or Kraus operators are needed for the state update. ~ Όχι. Καθορίζουν πιθανότητες. Χρειάζεται όργανο μέτρησης ή τελεστές Kraus για την ενημέρωση της κατάστασης.
Continuous-outcome POVMs replace sums by operator-valued measures and integrals. The lab uses a finite two-outcome case. ~ Τα POVM συνεχών αποτελεσμάτων αντικαθιστούν αθροίσματα με τελεστοτιμή μέτρα και ολοκληρώματα. Το εργαστήριο δείχνει πεπερασμένη περίπτωση δύο αποτελεσμάτων.

@unitary-evolution|channels|gates|unitary,density-matrices,matrix-functions
Unitary evolution and Hamiltonians ~ Μοναδιαία εξέλιξη και χαμιλτονιανοί
A closed system evolves by unitary conjugation. A time-independent Hermitian Hamiltonian generates this unitary. ~ Ένα κλειστό σύστημα εξελίσσεται με μοναδιαία συζυγία. Ένας χρονικά ανεξάρτητος ερμιτιανός χαμιλτονιανός παράγει τον μοναδιαίο τελεστή.
On the Bloch sphere, one-qubit unitary evolution rotates the state without changing its purity. ~ Στη σφαίρα Bloch, η μοναδιαία εξέλιξη ενός qubit περιστρέφει την κατάσταση χωρίς να αλλάζει την καθαρότητά της.
U_t=e^{-iHt/\hbar},\qquad\rho(t)=U_t\rho(0)U_t^\dagger
Apply X to $|0\rangle\langle0|$. ~ Εφάρμοσε X στο $|0\rangle\langle0|$.
$X|0\rangle=|1\rangle$. ~ $X|0\rangle=|1\rangle$.
Thus $X\rho X^\dagger=|1\rangle\langle1|$, with the same eigenvalues and purity. ~ Άρα $X\rho X^\dagger=|1\rangle\langle1|$, με ίδιες ιδιοτιμές και καθαρότητα.
What is the purity after unitary evolution of $I/2$? ~ Ποια είναι η καθαρότητα μετά από μοναδιαία εξέλιξη του $I/2$;
0.5
Unitary conjugation preserves eigenvalues, so it remains $I/2$. ~ Η μοναδιαία συζυγία διατηρεί ιδιοτιμές, οπότε παραμένει $I/2$.
Can a closed unitary evolution turn a mixed state into a pure state? ~ Μπορεί κλειστή μοναδιαία εξέλιξη να μετατρέψει μεικτή κατάσταση σε καθαρή;
No. Its spectrum and entropy are unchanged. Purification needs a larger system description. ~ Όχι. Το φάσμα και η εντροπία της δεν αλλάζουν. Η καθαροποίηση απαιτεί περιγραφή μεγαλύτερου συστήματος.
Time-dependent Hamiltonians generally require time ordering; the displayed exponential assumes time independence. ~ Οι χρονικά εξαρτώμενοι χαμιλτονιανοί γενικά απαιτούν χρονική διάταξη. Η εκθετική μορφή εδώ υποθέτει χρονική ανεξαρτησία.

@channels|channels|channel|density-matrices,unitary-evolution
Quantum channels and noise ~ Κβαντικά κανάλια και θόρυβος
A quantum channel is a completely positive, trace-preserving linear map between operator spaces. ~ Ένα κβαντικό κανάλι είναι πλήρως θετική γραμμική απεικόνιση μεταξύ χώρων τελεστών που διατηρεί το ίχνος.
A channel acts on density matrices, not just kets. Noise often contracts the Bloch ball or shifts it toward a preferred state. ~ Ένα κανάλι δρα σε πίνακες πυκνότητας, όχι μόνο σε ket. Ο θόρυβος συχνά συστέλλει την μπάλα Bloch ή τη μετατοπίζει προς προτιμώμενη κατάσταση.
\mathcal E:L(\mathcal H_A)\to L(\mathcal H_B),\qquad\rho\mapsto\mathcal E(\rho)
Apply a bit-flip channel to $|0\rangle$. ~ Εφάρμοσε κανάλι αντιστροφής bit στο $|0\rangle$.
$\mathcal E_p(\rho)=(1-p)\rho+pX\rho X$. ~ $\mathcal E_p(\rho)=(1-p)\rho+pX\rho X$.
For $p=0.2$ the output is $\operatorname{diag}(0.8,0.2)$. ~ Για $p=0.2$ η έξοδος είναι $\operatorname{diag}(0.8,0.2)$.
What is the output probability of 1 in this example? ~ Ποια είναι η πιθανότητα εξόδου 1 σε αυτό το παράδειγμα;
0.2
A flip occurs with probability $p=0.2$. ~ Αντιστροφή συμβαίνει με πιθανότητα $p=0.2$.
Must every channel reduce purity for every input? ~ Πρέπει κάθε κανάλι να μειώνει την καθαρότητα για κάθε είσοδο;
No. Amplitude damping can map the maximally mixed state toward a pure ground state. Unitality and input matter. ~ Όχι. Η απόσβεση πλάτους μπορεί να οδηγήσει τη μέγιστα μεικτή κατάσταση προς καθαρή βασική κατάσταση. Έχουν σημασία η μοναδιακή διατήρηση και η είσοδος.
The lab uses precisely specified one-qubit noise models. Noise probabilities from different parameter conventions are not interchangeable. ~ Το εργαστήριο χρησιμοποιεί σαφώς ορισμένα μοντέλα θορύβου ενός qubit. Πιθανότητες διαφορετικών συμβάσεων δεν είναι εναλλάξιμες.

@complete-positivity|channels|channel|positive,channels,tensor-product
Complete positivity and trace preservation ~ Πλήρης θετικότητα και διατήρηση ίχνους
Complete positivity requires positivity even when the map acts on one part of a larger entangled system. Trace preservation retains total probability. ~ Η πλήρης θετικότητα απαιτεί θετικότητα ακόμη και όταν η απεικόνιση δρα σε μέρος μεγαλύτερου διεμπλεγμένου συστήματος. Η διατήρηση ίχνους κρατά τη συνολική πιθανότητα.
A map can look valid on isolated states and fail on an entangled input. Transposition is the standard counterexample. ~ Μια απεικόνιση μπορεί να φαίνεται έγκυρη σε μεμονωμένες καταστάσεις και να αποτυγχάνει σε διεμπλεγμένη είσοδο. Η αναστροφή είναι το βασικό αντιπαράδειγμα.
(\mathcal E\otimes\mathrm{id}_R)(\rho_{AR})\succeq0,\qquad\operatorname{tr}\mathcal E(X)=\operatorname{tr}X
Partially transpose a normalized Bell state. ~ Πάρε τη μερική αναστροφή κανονικοποιημένης κατάστασης Bell.
The ordinary transpose preserves the spectrum of an isolated density matrix. ~ Η απλή αναστροφή διατηρεί το φάσμα μεμονωμένου πίνακα πυκνότητας.
On one half of Bell, eigenvalues become $1/2,1/2,1/2,-1/2$. The negative eigenvalue rules out complete positivity. ~ Στο μισό ζεύγους Bell οι ιδιοτιμές γίνονται $1/2,1/2,1/2,-1/2$. Η αρνητική ιδιοτιμή αποκλείει την πλήρη θετικότητα.
What is that negative eigenvalue? ~ Ποια είναι αυτή η αρνητική ιδιοτιμή;
-0.5
It is $-1/2$, despite trace one. ~ Είναι $-1/2$, παρότι το ίχνος είναι ένα.
Is positivity alone enough for a physical channel? ~ Αρκεί η θετικότητα για φυσικό κανάλι;
No. Physical channels must remain positive with arbitrary reference systems, which requires complete positivity. ~ Όχι. Τα φυσικά κανάλια πρέπει να μένουν θετικά με αυθαίρετα συστήματα αναφοράς, άρα απαιτείται πλήρης θετικότητα.
Trace preservation alone does not ensure positivity or complete positivity. ~ Η διατήρηση ίχνους μόνη δεν εξασφαλίζει θετικότητα ή πλήρη θετικότητα.

@kraus|channels|channel|channels,adjoint
Kraus representation ~ Αναπαράσταση Kraus
A completely positive map admits an operator-sum representation. It is trace-preserving exactly when the adjoint-products of its Kraus operators sum to identity. ~ Μια πλήρως θετική απεικόνιση έχει αναπαράσταση αθροίσματος τελεστών. Διατηρεί το ίχνος ακριβώς όταν τα γινόμενα των συζυγών ανάστροφων με τους τελεστές Kraus αθροίζονται στον ταυτοτικό.
Each term contributes a positive output. Sum all branches when no environmental result is observed. ~ Κάθε όρος συνεισφέρει θετική έξοδο. Αθροίζουμε όλους τους κλάδους όταν δεν παρατηρείται περιβαλλοντικό αποτέλεσμα.
\mathcal E(\rho)=\sum_kK_k\rho K_k^\dagger,\qquad\sum_kK_k^\dagger K_k=I
Represent bit flip with $K_0=\sqrt{1-p}I$, $K_1=\sqrt pX$. ~ Παράστησε την αντιστροφή bit με $K_0=\sqrt{1-p}I$, $K_1=\sqrt pX$.
$K_0^\dagger K_0=(1-p)I$ and $K_1^\dagger K_1=pI$. ~ $K_0^\dagger K_0=(1-p)I$ και $K_1^\dagger K_1=pI$.
Their sum is identity for every $p\in[0,1]$. ~ Το άθροισμά τους είναι ο ταυτοτικός για κάθε $p\in[0,1]$.
What is the trace of $\sum K_k^\dagger K_k$ for a trace-preserving qubit channel? ~ Ποιο είναι το ίχνος του $\sum K_k^\dagger K_k$ για κανάλι qubit που διατηρεί το ίχνος;
2
The sum is $I_2$, whose trace is 2. ~ Το άθροισμα είναι $I_2$, με ίχνος 2.
Are Kraus operators unique? ~ Είναι μοναδικοί οι τελεστές Kraus;
No. Different collections related by suitable isometric mixing can describe the same channel. ~ Όχι. Διαφορετικές συλλογές που συνδέονται με κατάλληλη ισομετρική ανάμειξη μπορούν να περιγράφουν το ίδιο κανάλι.
Individual Kraus operators need not be unitary or trace-preserving. ~ Οι επιμέρους τελεστές Kraus δεν είναι αναγκαστικά μοναδιαίοι ούτε διατηρούν το ίχνος.

@adjoint-channel|channels|channel|kraus,hilbert-schmidt
Adjoint map and Heisenberg picture ~ Συζυγής απεικόνιση και εικόνα Heisenberg
The adjoint channel moves observables backward so their expectation equals the expectation computed using the forward-evolved state. ~ Η συζυγής απεικόνιση μεταφέρει τα παρατηρήσιμα προς τα πίσω, ώστε η μέση τιμή να ισούται με εκείνη της προς τα εμπρός εξελιγμένης κατάστασης.
Schrödinger picture changes the state. Heisenberg picture changes the observable. Both predict the same statistics. ~ Η εικόνα Schrödinger αλλάζει την κατάσταση. Η εικόνα Heisenberg αλλάζει το παρατηρήσιμο. Και οι δύο προβλέπουν ίδιες στατιστικές.
\mathcal E^\dagger(O)=\sum_kK_k^\dagger OK_k,\qquad\operatorname{tr}[O\mathcal E(\rho)]=\operatorname{tr}[\mathcal E^\dagger(O)\rho]
Apply the bit-flip adjoint to Z. ~ Εφάρμοσε τη συζυγή του καναλιού bit flip στο Z.
$XZX=-Z$, so $\mathcal E_p^\dagger(Z)=(1-2p)Z$. ~ $XZX=-Z$, άρα $\mathcal E_p^\dagger(Z)=(1-2p)Z$.
For $p=0.2$ and input $|0\rangle$, the expectation is 0.6 in either picture. ~ Για $p=0.2$ και είσοδο $|0\rangle$, η μέση τιμή είναι 0.6 και στις δύο εικόνες.
For $p=0.25$, what is the coefficient multiplying Z? ~ Για $p=0.25$, ποιος συντελεστής πολλαπλασιάζει το Z;
0.5
$1-2p=0.5$. ~ $1-2p=0.5$.
What is the adjoint condition for trace preservation? ~ Ποια συνθήκη στη συζυγή ισοδυναμεί με διατήρηση ίχνους;
$\mathcal E^\dagger(I_B)=I_A$. The adjoint of a trace-preserving channel is unital, but need not itself be trace-preserving. ~ $\mathcal E^\dagger(I_B)=I_A$. Η συζυγής καναλιού που διατηρεί το ίχνος διατηρεί τον ταυτοτικό, αλλά δεν διατηρεί αναγκαστικά η ίδια το ίχνος.
For arbitrary linear maps the Hilbert–Schmidt adjoint is defined with daggers in the inner product; the displayed trace identity holds for Hermiticity-preserving maps. ~ Για αυθαίρετες γραμμικές απεικονίσεις η συζυγής Hilbert–Schmidt ορίζεται με dagger στο εσωτερικό γινόμενο. Η εμφανιζόμενη ταυτότητα ίχνους ισχύει για απεικονίσεις που διατηρούν την ερμιτιανότητα.

@stinespring|channels|channel|kraus,isometries,partial-trace
Stinespring dilation ~ Διαστολή Stinespring
Every quantum channel can be realized by an isometry into output plus environment, followed by tracing out the environment. ~ Κάθε κβαντικό κανάλι υλοποιείται με ισομετρία προς έξοδο μαζί με περιβάλλον και κατόπιν μερικό ίχνος του περιβάλλοντος.
Noise is compatible with reversible evolution of a larger system when the environment is no longer accessible. ~ Ο θόρυβος είναι συμβατός με αντιστρέψιμη εξέλιξη μεγαλύτερου συστήματος όταν το περιβάλλον παύει να είναι προσβάσιμο.
V|\psi\rangle=\sum_kK_k|\psi\rangle\otimes|k\rangle_E,\qquad\mathcal E(\rho)=\operatorname{tr}_E(V\rho V^\dagger)
Dilate the bit-flip channel on $|0\rangle$. ~ Διέστειλε το κανάλι bit flip στο $|0\rangle$.
$V|0\rangle=\sqrt{1-p}|0\rangle|0\rangle_E+\sqrt p|1\rangle|1\rangle_E$. ~ $V|0\rangle=\sqrt{1-p}|0\rangle|0\rangle_E+\sqrt p|1\rangle|1\rangle_E$.
Trace E to get $\operatorname{diag}(1-p,p)$, matching the Kraus calculation. ~ Πάρε μερικό ίχνος ως προς E για $\operatorname{diag}(1-p,p)$, όπως στον υπολογισμό Kraus.
What environment dimension suffices for this two-Kraus construction? ~ Ποια διάσταση περιβάλλοντος αρκεί για αυτή την κατασκευή με δύο τελεστές Kraus;
2
Two orthogonal environment labels represent the two branches. ~ Δύο ορθογώνιοι δείκτες περιβάλλοντος παριστάνουν τους δύο κλάδους.
Does the environment have to be physically measured? ~ Πρέπει το περιβάλλον να μετρηθεί φυσικά;
No. Tracing it out describes simply not having access to it. ~ Όχι. Το μερικό ίχνος περιγράφει απλώς ότι δεν έχουμε πρόσβαση σε αυτό.
Minimal dilations are unique up to an environment isometry. Arbitrary dilations need support and dimension qualifications. ~ Οι ελάχιστες διαστολές είναι μοναδικές έως ισομετρία περιβάλλοντος. Οι αυθαίρετες απαιτούν διευκρινίσεις στηρίγματος και διαστάσεων.

@choi|channels|channel|tensor-product,complete-positivity
Choi matrix and vectorization ~ Πίνακας Choi και διανυσματοποίηση
Apply the channel to one half of an unnormalized maximally entangled operator to obtain its Choi matrix, encoding its action on all matrix units. ~ Εφάρμοσε το κανάλι στο μισό μη κανονικοποιημένου μέγιστα διεμπλεγμένου τελεστή για τον πίνακα Choi, που κωδικοποιεί τη δράση του σε όλες τις στοιχειώδεις μήτρες.
The Choi matrix turns channel questions into matrix questions: positivity tests complete positivity, and a partial trace tests trace preservation. ~ Ο πίνακας Choi μετατρέπει ερωτήματα καναλιών σε ερωτήματα πινάκων: η θετικότητα ελέγχει την πλήρη θετικότητα και ένα μερικό ίχνος τη διατήρηση ίχνους.
J_{BR}=(\mathcal E_{A\to B}\otimes\mathrm{id}_R)(|\Omega\rangle\langle\Omega|),\quad|\Omega\rangle=\sum_i|i\rangle_A|i\rangle_R
Find the Choi matrix of the identity qubit channel. ~ Βρες τον πίνακα Choi του ταυτοτικού καναλιού qubit.
$J=|\Omega\rangle\langle\Omega|$ with $|\Omega\rangle=|00\rangle+|11\rangle$. ~ $J=|\Omega\rangle\langle\Omega|$ με $|\Omega\rangle=|00\rangle+|11\rangle$.
Its eigenvalues are $2,0,0,0$; $\operatorname{tr}_B J=I_R$. ~ Οι ιδιοτιμές του είναι $2,0,0,0$ και $\operatorname{tr}_B J=I_R$.
What is the trace of an unnormalized Choi matrix of a trace-preserving qubit channel? ~ Ποιο είναι το ίχνος μη κανονικοποιημένου πίνακα Choi καναλιού qubit που διατηρεί το ίχνος;
2
It equals the input dimension. A normalized Choi state instead has trace one. ~ Ισούται με τη διάσταση εισόδου. Η κανονικοποιημένη κατάσταση Choi έχει αντίθετα ίχνος ένα.
Why does a transpose appear in the maximally entangled ket identity? ~ Γιατί εμφανίζεται ανάστροφος στην ταυτότητα του μέγιστα διεμπλεγμένου ket;
$(O\otimes I)|\Omega\rangle=(I\otimes O^T)|\Omega\rangle$, by exchanging the two basis indices in the sum. The transpose depends on that basis. ~ $(O\otimes I)|\Omega\rangle=(I\otimes O^T)|\Omega\rangle$, με ανταλλαγή των δεικτών βάσης στο άθροισμα. Η αναστροφή εξαρτάται από τη βάση.
All learning labs use the unnormalized Choi convention and output–reference ordering. ~ Όλα τα εργαστήρια χρησιμοποιούν μη κανονικοποιημένο Choi και σειρά έξοδος–αναφορά.
`);
