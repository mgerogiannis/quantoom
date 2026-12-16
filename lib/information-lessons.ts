import { parseLessons } from './lessons';
export const informationLessons = parseLessons(String.raw`
@singular-values|distances|matrix|adjoint,positive,spectral
Singular values and SVD ~ Ιδιάζουσες τιμές και SVD
Singular values are the nonnegative square roots of the eigenvalues of $A^\dagger A$. Every matrix admits a singular value decomposition. ~ Οι ιδιάζουσες τιμές είναι οι μη αρνητικές ρίζες των ιδιοτιμών του $A^\dagger A$. Κάθε πίνακας έχει ανάλυση ιδιαζουσών τιμών.
A real matrix sends the unit circle to an ellipse. Its semiaxis lengths are the singular values. ~ Ένας πραγματικός πίνακας στέλνει τον μοναδιαίο κύκλο σε έλλειψη. Τα μήκη των ημιαξόνων της είναι οι ιδιάζουσες τιμές.
A=U\Sigma V^\dagger,\qquad s_i(A)=\sqrt{\lambda_i(A^\dagger A)}
Use $A=\operatorname{diag}(3,-2)$. ~ Χρησιμοποίησε τον $A=\operatorname{diag}(3,-2)$.
$A^\dagger A=\operatorname{diag}(9,4)$. ~ $A^\dagger A=\operatorname{diag}(9,4)$.
Its singular values are 3 and 2, although an eigenvalue of A is negative. ~ Οι ιδιάζουσες τιμές είναι 3 και 2, παρότι μια ιδιοτιμή του A είναι αρνητική.
What is the largest singular value of $\operatorname{diag}(1,-4)$? ~ Ποια είναι η μεγαλύτερη ιδιάζουσα τιμή του $\operatorname{diag}(1,-4)$;
4
Singular values are nonnegative: 1 and 4. ~ Οι ιδιάζουσες τιμές είναι μη αρνητικές: 1 και 4.
Does SVD require Hermiticity? ~ Απαιτεί η SVD ερμιτιανότητα;
No. It applies to rectangular and non-Hermitian matrices as well. ~ Όχι. Εφαρμόζεται και σε παραλληλόγραμμους ή μη ερμιτιανούς πίνακες.
Singular values and eigenvalues coincide only under additional conditions, such as positivity. ~ Οι ιδιάζουσες τιμές και οι ιδιοτιμές συμπίπτουν μόνο με επιπλέον συνθήκες, όπως η θετικότητα.

@trace-norm|distances|matrix|singular-values,trace
Trace norm ~ Νόρμα ίχνους
The trace norm is the sum of singular values. For Hermitian matrices it is the sum of absolute eigenvalues. ~ Η νόρμα ίχνους είναι το άθροισμα ιδιαζουσών τιμών. Για ερμιτιανούς πίνακες είναι το άθροισμα απόλυτων ιδιοτιμών.
Count all stretching magnitudes, without canceling positive and negative directions. ~ Πρόσθεσε όλα τα μέτρα παραμόρφωσης χωρίς απαλοιφή θετικών και αρνητικών κατευθύνσεων.
\|A\|_1=\operatorname{tr}\sqrt{A^\dagger A}=\sum_i s_i(A)
Compare trace and trace norm of $\operatorname{diag}(1,-1)$. ~ Σύγκρινε ίχνος και νόρμα ίχνους του $\operatorname{diag}(1,-1)$.
Its trace is $1-1=0$. ~ Το ίχνος του είναι $1-1=0$.
Its trace norm is $|1|+|-1|=2$. ~ Η νόρμα ίχνους του είναι $|1|+|-1|=2$.
What is the trace norm of a normalized density matrix? ~ Ποια είναι η νόρμα ίχνους κανονικοποιημένου πίνακα πυκνότητας;
1
All its eigenvalues are nonnegative and sum to one. ~ Όλες οι ιδιοτιμές του είναι μη αρνητικές και αθροίζονται σε ένα.
Is trace norm the sum of entry magnitudes? ~ Είναι η νόρμα ίχνους το άθροισμα των μέτρων των στοιχείων;
No. It sums singular values, not entries. These give different quantities in general. ~ Όχι. Αθροίζει ιδιάζουσες τιμές, όχι στοιχεία. Γενικά πρόκειται για διαφορετικές ποσότητες.
The subscript 1 here denotes a Schatten norm, not the induced matrix column-sum norm. ~ Ο δείκτης 1 εδώ δηλώνει νόρμα Schatten, όχι την επαγόμενη νόρμα αθροίσματος στηλών.

@operator-norm|distances|matrix|singular-values
Operator norm ~ Τελεστική νόρμα
The operator norm is the largest singular value, equal to the maximum output length for unit-length inputs. ~ Η τελεστική νόρμα είναι η μεγαλύτερη ιδιάζουσα τιμή, ίση με το μέγιστο μήκος εξόδου για μοναδιαίες εισόδους.
Rotate an input arrow around the unit circle. The longest output reveals this norm. ~ Περίστρεψε το βέλος εισόδου στον μοναδιαίο κύκλο. Η μακρύτερη έξοδος αποκαλύπτει αυτή τη νόρμα.
\|A\|_\infty=\max_{\|v\|=1}\|Av\|=s_{\max}(A)
Use $A=\operatorname{diag}(2,5)$. ~ Χρησιμοποίησε τον $A=\operatorname{diag}(2,5)$.
The unit coordinate directions stretch to lengths 2 and 5. ~ Οι μοναδιαίες κατευθύνσεις συντεταγμένων αποκτούν μήκη 2 και 5.
No unit vector stretches more than 5, so the operator norm is 5. ~ Κανένα μοναδιαίο διάνυσμα δεν επιμηκύνεται πάνω από 5, άρα η τελεστική νόρμα είναι 5.
What is the operator norm of a unitary matrix? ~ Ποια είναι η τελεστική νόρμα μοναδιαίου πίνακα;
1
Every unit input stays unit length. ~ Κάθε μοναδιαία είσοδος διατηρεί μοναδιαίο μήκος.
For Hermitian A, which eigenvalue determines this norm? ~ Για ερμιτιανό A, ποια ιδιοτιμή καθορίζει αυτή τη νόρμα;
The largest in absolute value, not necessarily the most positive one. ~ Η μεγαλύτερη κατά απόλυτη τιμή, όχι αναγκαστικά η πιο θετική.
The infinity subscript denotes the largest Schatten singular value, not an entrywise maximum. ~ Ο δείκτης άπειρο δηλώνει τη μεγαλύτερη ιδιάζουσα τιμή Schatten, όχι μέγιστο ανά στοιχείο.

@trace-distance|distances|distance|trace-norm,density-matrices
Trace distance ~ Απόσταση ίχνους
Half the trace norm of the state difference quantifies optimal single-copy distinguishability. ~ Η μισή νόρμα ίχνους της διαφοράς καταστάσεων ποσοτικοποιεί τη βέλτιστη διακρισιμότητα ενός αντιγράφου.
For equal priors, optimal guessing succeeds with probability $(1+D)/2$. For qubits, D is half the Euclidean separation of Bloch vectors. ~ Για ίσες εκ των προτέρων πιθανότητες, η βέλτιστη αναγνώριση επιτυγχάνει με πιθανότητα $(1+D)/2$. Για qubits, το D είναι η μισή ευκλείδεια απόσταση διανυσμάτων Bloch.
D(\rho,\sigma)=\frac12\|\rho-\sigma\|_1=\frac12|r-s|\quad\text{(qubits)}
Compare $\rho=|0\rangle\langle0|$ and $\sigma=I/2$. ~ Σύγκρινε τα $\rho=|0\rangle\langle0|$ και $\sigma=I/2$.
Their difference is $\operatorname{diag}(1/2,-1/2)$, with trace norm 1. ~ Η διαφορά τους είναι $\operatorname{diag}(1/2,-1/2)$, με νόρμα ίχνους 1.
$D=1/2$, so optimal equal-prior guessing succeeds with probability $3/4$. ~ $D=1/2$, άρα η βέλτιστη αναγνώριση με ίσες πιθανότητες επιτυγχάνει με πιθανότητα $3/4$.
What is the trace distance between $|0\rangle$ and $|1\rangle$? ~ Ποια είναι η απόσταση ίχνους μεταξύ $|0\rangle$ και $|1\rangle$;
1
They are orthogonal and perfectly distinguishable. ~ Είναι ορθογώνιες και διακρίνονται τέλεια.
Can applying the same channel increase trace distance? ~ Μπορεί η εφαρμογή ίδιου καναλιού να αυξήσει την απόσταση ίχνους;
No. Quantum channels contract trace distance between states. ~ Όχι. Τα κβαντικά κανάλια συστέλλουν την απόσταση ίχνους μεταξύ καταστάσεων.
A distance of zero means identical density matrices, even if their preparation ensembles differ. ~ Μηδενική απόσταση σημαίνει ίδιους πίνακες πυκνότητας, ακόμη και αν διαφέρουν τα σύνολα παρασκευών.

@fidelity|distances|distance|matrix-functions,trace-norm
Fidelity ~ Πιστότητα
Root fidelity measures state overlap, from zero for orthogonal supports to one for equal states. ~ Η ριζική πιστότητα μετρά την επικάλυψη καταστάσεων, από μηδέν για ορθογώνια στηρίγματα έως ένα για ίδιες καταστάσεις.
For pure states it is the absolute inner product. The lab compares arbitrary one-qubit states through an exact Bloch-vector formula. ~ Για καθαρές καταστάσεις είναι το μέτρο του εσωτερικού γινομένου. Το εργαστήριο συγκρίνει αυθαίρετες καταστάσεις ενός qubit με ακριβή τύπο διανυσμάτων Bloch.
F(\rho,\sigma)=\operatorname{tr}\sqrt{\sqrt\rho\sigma\sqrt\rho}=\|\sqrt\rho\sqrt\sigma\|_1
Compare $|0\rangle$ and $|+\rangle$. ~ Σύγκρινε τα $|0\rangle$ και $|+\rangle$.
Their inner product is $1/\sqrt2$. ~ Το εσωτερικό τους γινόμενο είναι $1/\sqrt2$.
Root fidelity is $1/\sqrt2$; squared fidelity is $1/2$. ~ Η ριζική πιστότητα είναι $1/\sqrt2$. Το τετράγωνό της είναι $1/2$.
What is root fidelity between a state and itself? ~ Ποια είναι η ριζική πιστότητα μιας κατάστασης με τον εαυτό της;
1
$F(\rho,\rho)=\operatorname{tr}\rho=1$. ~ $F(\rho,\rho)=\operatorname{tr}\rho=1$.
Why must a paper state its fidelity convention? ~ Γιατί ένα paper πρέπει να δηλώνει τη σύμβαση πιστότητας;
Some authors call $F^2$ fidelity. This application uses the root convention from your notes and labels $F^2$ separately. ~ Ορισμένοι συγγραφείς ονομάζουν πιστότητα το $F^2$. Η εφαρμογή χρησιμοποιεί τη ριζική σύμβαση των σημειώσεών σου και σημειώνει χωριστά το $F^2$.
Fidelity is a similarity, so larger means closer. It is not itself a distance metric. ~ Η πιστότητα είναι ομοιότητα, άρα μεγαλύτερη τιμή σημαίνει εγγύτερες καταστάσεις. Δεν είναι η ίδια μετρική απόστασης.

@purified-distance|distances|distance|fidelity,trace-distance
Purified distance and bounds ~ Καθαροποιημένη απόσταση και φράγματα
For normalized states, purified distance is $\sqrt{1-F^2}$. It is a metric related to trace distance by the Fuchs–van de Graaf inequalities. ~ Για κανονικοποιημένες καταστάσεις, η καθαροποιημένη απόσταση είναι $\sqrt{1-F^2}$. Είναι μετρική που συνδέεται με την απόσταση ίχνους μέσω των ανισοτήτων Fuchs–van de Graaf.
Compare the distances while changing overlap and mixedness. For two pure states, trace distance and purified distance coincide. ~ Σύγκρινε τις αποστάσεις αλλάζοντας επικάλυψη και ανάμειξη. Για δύο καθαρές καταστάσεις, απόσταση ίχνους και καθαροποιημένη απόσταση συμπίπτουν.
P=\sqrt{1-F^2},\qquad1-F\le D\le P\le\sqrt{2D}
Use states with root fidelity $F=0.8$. ~ Χρησιμοποίησε καταστάσεις με ριζική πιστότητα $F=0.8$.
Square it: $F^2=0.64$. ~ Ύψωσε στο τετράγωνο: $F^2=0.64$.
$P=\sqrt{0.36}=0.6$. ~ $P=\sqrt{0.36}=0.6$.
What is P for orthogonal normalized states? ~ Πόσο είναι το P για ορθογώνιες κανονικοποιημένες καταστάσεις;
1
Orthogonal supports give $F=0$, hence $P=1$. ~ Τα ορθογώνια στηρίγματα δίνουν $F=0$, άρα $P=1$.
Does $D=P$ always hold? ~ Ισχύει πάντα $D=P$;
No. Equality holds for pure-state pairs, but can fail for mixed states. ~ Όχι. Η ισότητα ισχύει για ζεύγη καθαρών καταστάσεων, αλλά μπορεί να αποτυγχάνει για μεικτές.
Subnormalized states require generalized fidelity; the displayed formula is for normalized states. ~ Οι υποκανονικοποιημένες καταστάσεις απαιτούν γενικευμένη πιστότητα. Ο τύπος εδώ αφορά κανονικοποιημένες καταστάσεις.

@diamond-distance|distances|diamond|channels,trace-distance,entanglement
Diamond distance ~ Διαμαντική απόσταση
Half the diamond norm of a channel difference is the optimal output trace distance when a reference system is allowed. ~ Η μισή διαμαντική νόρμα της διαφοράς καναλιών είναι η βέλτιστη απόσταση ίχνους εξόδου όταν επιτρέπεται σύστημα αναφοράς.
Probe a process with a possibly entangled input. For Pauli channels, a Bell probe reveals the error label and gives an exact closed-form distance. ~ Έλεγξε μια διεργασία με ενδεχομένως διεμπλεγμένη είσοδο. Για κανάλια Pauli, ένας ανιχνευτής Bell αποκαλύπτει τον δείκτη σφάλματος και δίνει ακριβή κλειστό τύπο απόστασης.
\tfrac12\|\mathcal E-\mathcal F\|_\diamond=\max_{\rho_{AR}}D((\mathcal E\otimes\mathrm{id})(\rho_{AR}),(\mathcal F\otimes\mathrm{id})(\rho_{AR}))
Compare bit-flip probabilities p and q. ~ Σύγκρινε πιθανότητες αντιστροφής bit p και q.
The Pauli distributions are $(1-p,p,0,0)$ and $(1-q,q,0,0)$. ~ Οι κατανομές Pauli είναι $(1-p,p,0,0)$ και $(1-q,q,0,0)$.
Half their $\ell_1$ difference is $|p-q|$, the exact half-diamond distance for these channels. ~ Η μισή διαφορά $\ell_1$ είναι $|p-q|$, η ακριβής μισή διαμαντική απόσταση αυτών των καναλιών.
What is the half-diamond distance between bit flips with $p=0.1$ and $q=0.4$? ~ Ποια είναι η μισή διαμαντική απόσταση καναλιών bit flip με $p=0.1$ και $q=0.4$;
0.3
$|0.1-0.4|=0.3$. ~ $|0.1-0.4|=0.3$.
Does a single arbitrary input certify the diamond distance? ~ Πιστοποιεί μια αυθαίρετη μεμονωμένη είσοδος τη διαμαντική απόσταση;
No. It only supplies a lower bound unless optimality is proved. The lab uses the exact Pauli-channel formula, not a general optimizer. ~ Όχι. Δίνει μόνο κάτω φράγμα αν δεν αποδειχθεί βελτιστότητα. Το εργαστήριο χρησιμοποιεί τον ακριβή τύπο καναλιών Pauli, όχι γενικό βελτιστοποιητή.
The identity on the reference must be present in the definition. The factor $1/2$ is included consistently. ~ Η ταυτοτική στο σύστημα αναφοράς πρέπει να υπάρχει στον ορισμό. Ο συντελεστής $1/2$ περιλαμβάνεται με συνέπεια.

@probability|entropy|entropy|modulus
Probability and Shannon entropy ~ Πιθανότητες και εντροπία Shannon
A probability distribution is nonnegative and sums to one. Shannon entropy measures its average uncertainty. ~ Μια κατανομή πιθανότητας είναι μη αρνητική και αθροίζεται σε ένα. Η εντροπία Shannon μετρά τη μέση αβεβαιότητά της.
A certain outcome has zero uncertainty. A fair binary outcome has one bit of uncertainty. ~ Ένα βέβαιο αποτέλεσμα έχει μηδενική αβεβαιότητα. Ένα ισοπίθανο δυαδικό αποτέλεσμα έχει ένα bit αβεβαιότητας.
H(p)=-\sum_xp_x\log_2p_x,\qquad0\log_20:=0
Compare distributions $(1,0)$ and $(1/2,1/2)$. ~ Σύγκρινε τις κατανομές $(1,0)$ και $(1/2,1/2)$.
For $(1,0)$ all terms contribute zero. ~ Για την $(1,0)$ όλοι οι όροι συνεισφέρουν μηδέν.
For the fair distribution, two terms of $1/2$ give one bit. ~ Για την ισοπίθανη κατανομή, δύο όροι $1/2$ δίνουν ένα bit.
How many bits of Shannon entropy does a uniform distribution on 4 outcomes have? ~ Πόσα bits εντροπίας Shannon έχει ομοιόμορφη κατανομή 4 αποτελεσμάτων;
2
$\log_24=2$. ~ $\log_24=2$.
Is entropy the probability of making an error? ~ Είναι η εντροπία η πιθανότητα σφάλματος;
No. Entropy is an average information quantity; an error probability depends on a specific decision task. ~ Όχι. Η εντροπία είναι μέση πληροφοριακή ποσότητα. Η πιθανότητα σφάλματος εξαρτάται από συγκεκριμένο πρόβλημα απόφασης.
All logarithms in the learning labs are base 2; information is measured in bits. ~ Όλοι οι λογάριθμοι στα εργαστήρια έχουν βάση 2. Η πληροφορία μετριέται σε bits.

@von-neumann|entropy|entropy|density-matrices,matrix-functions,probability
Von Neumann entropy ~ Εντροπία von Neumann
Quantum entropy is the Shannon entropy of the density matrix eigenvalues. ~ Η κβαντική εντροπία είναι η εντροπία Shannon των ιδιοτιμών του πίνακα πυκνότητας.
Diagonalize the state first. Basis probabilities alone can include uncertainty caused by the measurement choice rather than mixedness. ~ Διαγωνιοποίησε πρώτα την κατάσταση. Οι πιθανότητες βάσης μπορεί να περιλαμβάνουν αβεβαιότητα από την επιλογή μέτρησης και όχι από την ανάμειξη.
S(\rho)=-\operatorname{tr}(\rho\log_2\rho)=-\sum_i\lambda_i\log_2\lambda_i
Compare $|+\rangle\langle+|$ and $I/2$. ~ Σύγκρινε τα $|+\rangle\langle+|$ και $I/2$.
Both have equal computational-basis diagonal entries. ~ Και οι δύο έχουν ίσα διαγώνια στοιχεία στην υπολογιστική βάση.
The pure state's spectrum is $(1,0)$, so entropy is 0; $I/2$ has entropy 1. ~ Το φάσμα της καθαρής είναι $(1,0)$, άρα η εντροπία είναι 0. Το $I/2$ έχει εντροπία 1.
What is the entropy of a pure state in any dimension? ~ Ποια είναι η εντροπία καθαρής κατάστασης σε οποιαδήποτε διάσταση;
0
Its only nonzero eigenvalue is one. ~ Η μόνη μη μηδενική ιδιοτιμή της είναι ένα.
Can a unitary change the entropy? ~ Μπορεί μοναδιαίος τελεστής να αλλάξει την εντροπία;
No. Unitary conjugation preserves the spectrum. ~ Όχι. Η μοναδιαία συζυγία διατηρεί το φάσμα.
For a d-dimensional normalized state, $0\le S\le\log_2d$. ~ Για κανονικοποιημένη κατάσταση διάστασης d, $0\le S\le\log_2d$.

@conditional-entropy|entropy|entropy|von-neumann,partial-trace,entanglement
Conditional quantum entropy ~ Υπό συνθήκη κβαντική εντροπία
Conditional entropy is joint entropy minus the entropy of the conditioning subsystem. Unlike classical conditional entropy, it can be negative. ~ Η υπό συνθήκη εντροπία είναι η σύνθετη εντροπία μείον την εντροπία του συστήματος συνθήκευσης. Σε αντίθεση με την κλασική, μπορεί να είναι αρνητική.
A pure Bell pair is perfectly specified jointly while either local state is maximally uncertain. ~ Ένα καθαρό ζεύγος Bell είναι πλήρως καθορισμένο συνολικά, ενώ κάθε τοπική κατάσταση έχει μέγιστη αβεβαιότητα.
S(A|B)=S(AB)-S(B)
Evaluate a Bell pair. ~ Υπολόγισε για ζεύγος Bell.
The joint pure state has $S(AB)=0$. ~ Η σύνθετη καθαρή κατάσταση έχει $S(AB)=0$.
The local state is $I/2$, so $S(B)=1$ and $S(A|B)=-1$. ~ Η τοπική κατάσταση είναι $I/2$, άρα $S(B)=1$ και $S(A|B)=-1$.
What is $S(A|B)$ for a pure Bell pair? ~ Πόσο είναι το $S(A|B)$ για καθαρό ζεύγος Bell;
-1
$0-1=-1$ bit. ~ $0-1=-1$ bit.
Does a negative conditional entropy mean a negative ordinary entropy? ~ Σημαίνει αρνητική υπό συνθήκη εντροπία ότι έχουμε αρνητική συνηθισμένη εντροπία;
No. Each ordinary entropy remains nonnegative. Their difference can be negative because of quantum correlations. ~ Όχι. Κάθε συνηθισμένη εντροπία παραμένει μη αρνητική. Η διαφορά τους μπορεί να είναι αρνητική λόγω κβαντικών συσχετίσεων.
Classical conditioning intuition does not transfer unchanged to entangled quantum systems. ~ Η κλασική διαίσθηση συνθήκευσης δεν μεταφέρεται αυτούσια σε διεμπλεγμένα κβαντικά συστήματα.

@relative-entropy|entropy|distance|von-neumann,rank,matrix-functions
Quantum relative entropy ~ Κβαντική σχετική εντροπία
Relative entropy compares a state with a reference through their operator logarithms, provided the first support lies inside the second. Otherwise it is infinite. ~ Η σχετική εντροπία συγκρίνει κατάσταση με αναφορά μέσω λογαρίθμων τελεστών, εφόσον το πρώτο στήριγμα περιέχεται στο δεύτερο. Διαφορετικά είναι άπειρη.
For commuting states it becomes the classical Kullback–Leibler divergence of their eigenvalue distributions. The order of the states matters. ~ Για αντιμεταθετικές καταστάσεις γίνεται η κλασική απόκλιση Kullback–Leibler των κατανομών ιδιοτιμών. Η σειρά των καταστάσεων έχει σημασία.
D_{\rm rel}(\rho\|\sigma)=\operatorname{tr}[\rho(\log_2\rho-\log_2\sigma)]
Compare $|0\rangle\langle0|$ with $I/2$. ~ Σύγκρινε το $|0\rangle\langle0|$ με το $I/2$.
On the support of $\rho$, $\log_2\rho=0$ and $\log_2(I/2)=-I$. ~ Στο στήριγμα του $\rho$, $\log_2\rho=0$ και $\log_2(I/2)=-I$.
The relative entropy is one bit. Reversing the states gives infinity because of the support condition. ~ Η σχετική εντροπία είναι ένα bit. Αντιστρέφοντας τις καταστάσεις προκύπτει άπειρο λόγω της συνθήκης στηρίγματος.
What is $D_{\rm rel}(\rho\|\rho)$? ~ Πόσο είναι το $D_{\rm rel}(\rho\|\rho)$;
0
The logarithms cancel on the support. ~ Οι λογάριθμοι απαλείφονται στο στήριγμα.
Is relative entropy a metric distance? ~ Είναι η σχετική εντροπία μετρική απόσταση;
No. It is generally asymmetric and does not obey the triangle inequality. ~ Όχι. Είναι γενικά ασύμμετρη και δεν ικανοποιεί την τριγωνική ανισότητα.
Zero reference probability on a direction populated by the first state gives infinite relative entropy, not a finite numerical cutoff. ~ Μηδενική πιθανότητα αναφοράς σε κατεύθυνση που καταλαμβάνει η πρώτη κατάσταση δίνει άπειρη σχετική εντροπία, όχι πεπερασμένο αριθμητικό όριο.

@mutual-information|entropy|entropy|conditional-entropy,relative-entropy
Quantum mutual information ~ Κβαντική αμοιβαία πληροφορία
Mutual information measures total correlations between subsystems, including both classical and quantum correlations. ~ Η αμοιβαία πληροφορία μετρά τις συνολικές συσχετίσεις μεταξύ υποσυστημάτων, τόσο κλασικές όσο και κβαντικές.
Compare the sum of local uncertainties with the uncertainty of the joint system. Product states have no correlation. ~ Σύγκρινε το άθροισμα των τοπικών αβεβαιοτήτων με την αβεβαιότητα του σύνθετου συστήματος. Τα γινόμενα καταστάσεων δεν έχουν συσχέτιση.
I(A:B)=S(A)+S(B)-S(AB)=D_{\rm rel}(\rho_{AB}\|\rho_A\otimes\rho_B)
Compare Bell and the equal mixture of $00$ and $11$. ~ Σύγκρινε Bell και ισόποσο μείγμα των $00$ και $11$.
Both local entropies equal one in both cases. ~ Και στις δύο περιπτώσεις κάθε τοπική εντροπία ισούται με ένα.
Bell has joint entropy 0, so I=2; the classical mixture has joint entropy 1, so I=1. ~ Η Bell έχει σύνθετη εντροπία 0, άρα I=2. Το κλασικό μείγμα έχει σύνθετη εντροπία 1, άρα I=1.
What is mutual information for $\rho_A\otimes\rho_B$? ~ Ποια είναι η αμοιβαία πληροφορία για $\rho_A\otimes\rho_B$;
0
Entropy is additive on product states. ~ Η εντροπία είναι προσθετική στα γινόμενα καταστάσεων.
Does positive mutual information imply entanglement? ~ Συνεπάγεται θετική αμοιβαία πληροφορία διεμπλοκή;
No. Classical correlated mixtures can have positive mutual information while being separable. ~ Όχι. Κλασικά συσχετισμένα μείγματα μπορούν να έχουν θετική αμοιβαία πληροφορία ενώ είναι διαχωρίσιμα.
Mutual information counts total correlations, not an entanglement measure for arbitrary mixed states. ~ Η αμοιβαία πληροφορία μετρά συνολικές συσχετίσεις. Δεν είναι μέτρο διεμπλοκής για αυθαίρετες μεικτές καταστάσεις.

@pauli|computing|gates|unitary,hermitian,bloch
Pauli operators ~ Τελεστές Pauli
X, Y and Z are Hermitian unitary matrices with eigenvalues $+1,-1$. Together with identity they span qubit operator space. ~ Οι X, Y και Z είναι ερμιτιανοί μοναδιαίοι πίνακες με ιδιοτιμές $+1,-1$. Μαζί με τον ταυτοτικό παράγουν τον χώρο τελεστών qubit.
Each Pauli gate rotates the Bloch vector by a half turn about its own axis. ~ Κάθε πύλη Pauli περιστρέφει το διάνυσμα Bloch κατά μισή στροφή γύρω από τον άξονά της.
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}
Apply Z to $|+\rangle$. ~ Εφάρμοσε Z στο $|+\rangle$.
The $|0\rangle$ amplitude stays fixed, and the $|1\rangle$ amplitude changes sign. ~ Το πλάτος του $|0\rangle$ μένει ίδιο και το πλάτος του $|1\rangle$ αλλάζει πρόσημο.
The result is $|-\rangle$: Bloch $+x$ moves to $-x$. ~ Το αποτέλεσμα είναι $|-\rangle$: το Bloch $+x$ πηγαίνει στο $-x$.
What is $\operatorname{tr}X$? ~ Πόσο είναι το $\operatorname{tr}X$;
0
Both diagonal entries of X are zero. ~ Και τα δύο διαγώνια στοιχεία του X είναι μηδέν.
Do X and Z commute? ~ Αντιμετατίθενται τα X και Z;
No. $XZ=-ZX$; this anticommutation is central to stabilizer error correction. ~ Όχι. $XZ=-ZX$. Αυτή η αντιμετάθεση με αρνητικό πρόσημο είναι βασική στη διόρθωση σφαλμάτων με σταθεροποιητές.
A Pauli gate and a Pauli measurement use the same matrix in different roles: transformation versus observable. ~ Μια πύλη Pauli και μια μέτρηση Pauli χρησιμοποιούν τον ίδιο πίνακα με διαφορετικό ρόλο: μετασχηματισμό ή παρατηρήσιμο.

@gates|computing|gates|pauli,tensor-product
Single and controlled gates ~ Μονοκβαντικές και ελεγχόμενες πύλες
A quantum gate is a unitary acting on one or more qubits. Controlled gates apply a target operation conditional on control basis states. ~ Μια κβαντική πύλη είναι μοναδιαίος τελεστής σε ένα ή περισσότερα qubits. Οι ελεγχόμενες πύλες εφαρμόζουν πράξη στον στόχο υπό συνθήκη καταστάσεων βάσης των ελέγχων.
H changes between Z and X bases; S and T add relative phase. CNOT correlates a target with its control and can create entanglement. ~ Η H αλλάζει μεταξύ βάσεων Z και X. Οι S και T προσθέτουν σχετική φάση. Η CNOT συσχετίζει στόχο και έλεγχο και μπορεί να δημιουργήσει διεμπλοκή.
\mathrm{CNOT}=|0\rangle\langle0|\otimes I+|1\rangle\langle1|\otimes X
Prepare a Bell pair from $|00\rangle$. ~ Παρασκεύασε ζεύγος Bell από το $|00\rangle$.
Apply H to the first qubit to obtain $(|00\rangle+|10\rangle)/\sqrt2$. ~ Εφάρμοσε H στο πρώτο qubit για $(|00\rangle+|10\rangle)/\sqrt2$.
Apply CNOT with first-qubit control to get $(|00\rangle+|11\rangle)/\sqrt2$. ~ Εφάρμοσε CNOT με έλεγχο το πρώτο qubit για $(|00\rangle+|11\rangle)/\sqrt2$.
What is the probability of outcome 11 for this Bell pair in Z? ~ Ποια είναι η πιθανότητα αποτελέσματος 11 για αυτό το ζεύγος Bell στη βάση Z;
0.5
The amplitude is $1/\sqrt2$, so its squared modulus is $1/2$. ~ Το πλάτος είναι $1/\sqrt2$, άρα το τετράγωνο του μέτρου είναι $1/2$.
What do CZ, SWAP and Toffoli do? ~ Τι κάνουν οι CZ, SWAP και Toffoli;
CZ changes the sign of $|11\rangle$. SWAP exchanges two qubits. Toffoli flips a target when both controls are 1. Explore their full circuits in Simulator. ~ Η CZ αλλάζει το πρόσημο του $|11\rangle$. Η SWAP ανταλλάσσει δύο qubits. Η Toffoli αντιστρέφει τον στόχο όταν και οι δύο έλεγχοι είναι 1. Δες τα πλήρη κυκλώματα στον Προσομοιωτή.
A controlled gate does not entangle every input. For example CNOT leaves $|00\rangle$ a product state. ~ Μια ελεγχόμενη πύλη δεν διεμπλέκει κάθε είσοδο. Για παράδειγμα η CNOT αφήνει το $|00\rangle$ γινόμενο καταστάσεων.

@error-correction|computing|qec|pauli,tensor-product,measurements-stabilizers
Repetition code and syndromes ~ Κώδικας επανάληψης και σύνδρομα
The three-qubit bit-flip code encodes $\alpha|0\rangle+\beta|1\rangle$ as $\alpha|000\rangle+\beta|111\rangle$ and detects a single X error through parity checks. ~ Ο κώδικας αντιστροφής bit τριών qubits κωδικοποιεί το $\alpha|0\rangle+\beta|1\rangle$ ως $\alpha|000\rangle+\beta|111\rangle$ και ανιχνεύει ένα σφάλμα X με ελέγχους ισοτιμίας.
Parity measurements reveal which neighboring qubits disagree without revealing the logical amplitudes. ~ Οι μετρήσεις ισοτιμίας δείχνουν ποια γειτονικά qubits διαφωνούν χωρίς να αποκαλύπτουν τα λογικά πλάτη.
S_1=Z_0Z_1,\quad S_2=Z_1Z_2,\qquad s_j=\frac{1-\langle S_j\rangle}{2}\quad\text{(eigenstates)}
Apply X to the middle qubit of the code. ~ Εφάρμοσε X στο μεσαίο qubit του κώδικα.
$000\to010$ and $111\to101$, preserving the logical superposition coefficients. ~ $000\to010$ και $111\to101$, με διατήρηση των συντελεστών λογικής υπέρθεσης.
Both parity checks give $-1$, or syndrome bits $(1,1)$. A second middle-qubit X corrects the error. ~ Και οι δύο έλεγχοι ισοτιμίας δίνουν $-1$, δηλαδή bits συνδρόμου $(1,1)$. Ένα δεύτερο X στο μεσαίο qubit διορθώνει το σφάλμα.
How many single-qubit X error locations can this code distinguish? ~ Πόσες θέσεις μεμονωμένου σφάλματος X διακρίνει αυτός ο κώδικας;
3
The three nonzero syndromes label the three possible single-X locations. ~ Τα τρία μη μηδενικά σύνδρομα προσδιορίζουν τις τρεις δυνατές θέσεις μεμονωμένου X.
Does this code correct arbitrary single-qubit noise? ~ Διορθώνει αυτός ο κώδικας αυθαίρετο θόρυβο ενός qubit;
No. It protects against single bit flips, not arbitrary phase errors. Two flips can imitate a single error syndrome and cause a logical failure. ~ Όχι. Προστατεύει από μεμονωμένες αντιστροφές bit, όχι αυθαίρετα σφάλματα φάσης. Δύο αντιστροφές μπορούν να μιμηθούν σύνδρομο ενός σφάλματος και να προκαλέσουν λογική αποτυχία.
This is a conceptual repetition-code lab, not a circuit-level qLDPC decoder benchmark. ~ Πρόκειται για εργαστήριο εννοιών κώδικα επανάληψης, όχι benchmark αποκωδικοποιητή qLDPC σε επίπεδο κυκλώματος.

@measurements-stabilizers|computing|qec|observables,pauli
Commutators and stabilizers ~ Μεταθέτες και σταθεροποιητές
The commutator tests whether two operators commute. Stabilizer codes use commuting Pauli checks whose common +1 eigenspace is the code space. ~ Ο μεταθέτης ελέγχει αν δύο τελεστές αντιμετατίθενται. Οι κώδικες σταθεροποιητών χρησιμοποιούν αντιμεταθετικούς ελέγχους Pauli με κοινό ιδιοχώρο +1 τον χώρο κώδικα.
Checks compare parities. Errors that anticommute with a check change its sign and produce a syndrome. ~ Οι έλεγχοι συγκρίνουν ισοτιμίες. Σφάλματα που αντιμετατίθενται με αρνητικό πρόσημο με έναν έλεγχο αλλάζουν το πρόσημό του και παράγουν σύνδρομο.
[A,B]=AB-BA,\qquad S|\psi_L\rangle=|\psi_L\rangle
Check $Z_0Z_1$ and $Z_1Z_2$. ~ Έλεγξε τα $Z_0Z_1$ και $Z_1Z_2$.
They commute because they contain only Z or identity factors. ~ Αντιμετατίθενται επειδή περιέχουν μόνο παράγοντες Z ή ταυτοτικούς.
$X_1$ anticommutes with both, so it flips both check signs. ~ Το $X_1$ αντιμετατίθεται με αρνητικό πρόσημο και με τους δύο, άρα αντιστρέφει και τα δύο πρόσημα ελέγχου.
What is the commutator $[Z,Z]$ as a scalar multiple of identity? ~ Ποιος είναι ο μεταθέτης $[Z,Z]$ ως βαθμωτό πολλαπλάσιο του ταυτοτικού;
0
$ZZ-ZZ=0$. ~ $ZZ-ZZ=0$.
Do syndrome measurements reveal the encoded logical bit? ~ Αποκαλύπτουν οι μετρήσεις συνδρόμου το κωδικοποιημένο λογικό bit;
The intended stabilizer checks do not distinguish logical basis states within the code space; they reveal error parity instead. ~ Οι προβλεπόμενοι έλεγχοι σταθεροποιητών δεν διακρίνουν τις λογικές καταστάσεις βάσης μέσα στον χώρο κώδικα. Αποκαλύπτουν την ισοτιμία σφάλματος.
Having a zero syndrome does not always mean no error: logical operators can commute with every check. ~ Μηδενικό σύνδρομο δεν σημαίνει πάντα απουσία σφάλματος: λογικοί τελεστές μπορούν να αντιμετατίθενται με κάθε έλεγχο.

@bosonic|computing|bosonic|hilbert,probability
Infinite dimensions and truncation ~ Άπειρες διαστάσεις και αποκοπή
A bosonic mode has infinitely many Fock basis states $|n\rangle$. Numerical simulations retain a finite number and must account for the omitted tail. ~ Ένας μποζονικός τρόπος έχει άπειρες καταστάσεις βάσης Fock $|n\rangle$. Οι αριθμητικές προσομοιώσεις κρατούν πεπερασμένο αριθμό και πρέπει να υπολογίζουν την παραλειπόμενη ουρά.
Increase the cutoff and watch how much probability remains outside the simulation. A normalized truncated state is an approximation, not the original state. ~ Αύξησε το όριο αποκοπής και δες πόση πιθανότητα μένει εκτός προσομοίωσης. Μια κανονικοποιημένη αποκομμένη κατάσταση είναι προσέγγιση, όχι η αρχική.
|\alpha\rangle=e^{-|\alpha|^2/2}\sum_{n=0}^\infty\frac{\alpha^n}{\sqrt{n!}}|n\rangle,\quad\epsilon_N=1-\sum_{n=0}^{N-1}p_n
Truncate the vacuum to the first Fock level. ~ Απόκοψε το κενό στο πρώτο επίπεδο Fock.
For $\alpha=0$, the only nonzero probability is $p_0=1$. ~ Για $\alpha=0$, η μόνη μη μηδενική πιθανότητα είναι $p_0=1$.
A cutoff $N=1$ retains the full state and has zero tail. ~ Η αποκοπή $N=1$ κρατά όλη την κατάσταση και έχει μηδενική ουρά.
How many basis states are retained with cutoff $N=8$? ~ Πόσες καταστάσεις βάσης κρατά αποκοπή $N=8$;
8
The retained labels are $n=0,\ldots,7$. ~ Οι δείκτες που κρατάμε είναι $n=0,\ldots,7$.
Why does renormalization alone not certify accuracy? ~ Γιατί η επανακανονικοποίηση μόνη δεν πιστοποιεί ακρίβεια;
It forces the retained probabilities to sum to one but hides the omitted weight. Check the tail and convergence of the observables you need. ~ Αναγκάζει τις διατηρούμενες πιθανότητες να αθροιστούν σε ένα, αλλά κρύβει το παραλειπόμενο βάρος. Έλεγξε την ουρά και τη σύγκλιση των παρατηρήσιμων που χρειάζεσαι.
This lab illustrates coherent-state Fock truncation. Unbounded operators and rigorous infinite-dimensional channel theory require extra domain conditions. ~ Το εργαστήριο δείχνει αποκοπή Fock σύμφωνης κατάστασης. Οι μη φραγμένοι τελεστές και η αυστηρή θεωρία καναλιών άπειρης διάστασης απαιτούν επιπλέον συνθήκες πεδίου ορισμού.
`);
