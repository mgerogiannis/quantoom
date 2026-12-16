import { bi, type Lab, type Lesson } from './learning-types';

// Original bilingual teaching material. Every block has the same validated schema.
const content = String.raw`
@complex-numbers|complex|complex|
Complex plane ~ Μιγαδικό επίπεδο
A complex number has a real and an imaginary coordinate: $z=a+ib$, with $i^2=-1$. ~ Ένας μιγαδικός έχει πραγματική και φανταστική συντεταγμένη: $z=a+ib$, με $i^2=-1$.
Treat $z$ as a point or an arrow in a plane. Its imaginary part is a real number. ~ Δες τον $z$ ως σημείο ή βέλος στο επίπεδο. Το φανταστικό του μέρος είναι πραγματικός αριθμός.
z=a+ib\quad\longleftrightarrow\quad(a,b)\in\mathbb R^2
Locate $z=3+2i$. ~ Τοποθέτησε τον $z=3+2i$.
Move 3 units along the real axis. ~ Μετακινήσου 3 μονάδες στον πραγματικό άξονα.
Move 2 units along the imaginary axis; the point is $(3,2)$. ~ Μετακινήσου 2 μονάδες στον φανταστικό άξονα. Το σημείο είναι $(3,2)$.
What is the imaginary part of $4-3i$? ~ Ποιο είναι το φανταστικό μέρος του $4-3i$;
-3
In $a+ib$, the imaginary part is $b$, so here it is $-3$. ~ Στη μορφή $a+ib$, το φανταστικό μέρος είναι το $b$, άρα εδώ είναι $-3$.
Can a real number also be a complex number? ~ Μπορεί ένας πραγματικός να είναι και μιγαδικός;
Yes. Set the imaginary coordinate to zero: $a=a+0i$. ~ Ναι. Θέσε τη φανταστική συντεταγμένη ίση με μηδέν: $a=a+0i$.
The imaginary part of $a+ib$ is $b$, not $ib$. ~ Το φανταστικό μέρος του $a+ib$ είναι $b$, όχι $ib$.

@conjugation|complex|complex|complex-numbers
Complex conjugate ~ Συζυγής μιγαδικού
Conjugation keeps the real part and reverses the imaginary part. ~ Η συζυγία διατηρεί το πραγματικό μέρος και αντιστρέφει το φανταστικό.
Reflect the point across the real axis. In an inner product, conjugation makes squared lengths nonnegative. ~ Καθρέφτισε το σημείο ως προς τον πραγματικό άξονα. Στο εσωτερικό γινόμενο, η συζυγία κάνει τα τετράγωνα των μηκών μη αρνητικά.
\overline{a+ib}=a-ib,\qquad z\bar z=a^2+b^2
Find the conjugate of $2+3i$ and multiply. ~ Βρες τον συζυγή του $2+3i$ και πολλαπλασίασε.
The conjugate is $2-3i$. ~ Ο συζυγής είναι $2-3i$.
$(2+3i)(2-3i)=4-9i^2=13$. ~ $(2+3i)(2-3i)=4-9i^2=13$.
For $z=1+2i$, what is $z\bar z$? ~ Για $z=1+2i$, πόσο είναι το $z\bar z$;
5
$1^2+2^2=5$. The cross terms cancel. ~ $1^2+2^2=5$. Οι μικτοί όροι απαλείφονται.
Why is $z^2$ different from $z\bar z$? ~ Γιατί διαφέρει το $z^2$ από το $z\bar z$;
Squaring does not reflect the second factor. For $z=i$, $z^2=-1$ but $z\bar z=1$. ~ Το τετράγωνο δεν καθρεφτίζει τον δεύτερο παράγοντα. Για $z=i$, $z^2=-1$ αλλά $z\bar z=1$.
Conjugate every factor: $\overline{zw}=\bar z\bar w$. ~ Πάρε τον συζυγή κάθε παράγοντα: $\overline{zw}=\bar z\bar w$.

@modulus|complex|complex|conjugation
Modulus and phase ~ Μέτρο και φάση
The modulus is distance from zero; the argument is the angle from the positive real axis. ~ Το μέτρο είναι η απόσταση από το μηδέν. Το όρισμα είναι η γωνία από τον θετικό πραγματικό ημιάξονα.
A quantum amplitude has a size and a phase. Its squared size gives a probability in a chosen basis. ~ Ένα κβαντικό πλάτος έχει μέτρο και φάση. Το τετράγωνο του μέτρου δίνει πιθανότητα σε επιλεγμένη βάση.
|z|=\sqrt{a^2+b^2},\quad\arg z=\operatorname{atan2}(b,a)
Compute the modulus of $3+4i$. ~ Υπολόγισε το μέτρο του $3+4i$.
The squared modulus is $9+16=25$. ~ Το τετράγωνο του μέτρου είναι $9+16=25$.
Taking the positive square root gives $|z|=5$. ~ Η θετική τετραγωνική ρίζα δίνει $|z|=5$.
What is $|1-i|^2$? ~ Πόσο είναι το $|1-i|^2$;
2
$1^2+(-1)^2=2$. ~ $1^2+(-1)^2=2$.
Does a probability determine an amplitude? ~ Καθορίζει μια πιθανότητα το πλάτος;
No. $1/\sqrt2$ and $i/\sqrt2$ both have squared modulus $1/2$ but different phases. ~ Όχι. Τα $1/\sqrt2$ και $i/\sqrt2$ έχουν τετράγωνο μέτρου $1/2$, αλλά διαφορετικές φάσεις.
The argument of zero is undefined. ~ Το όρισμα του μηδενός δεν ορίζεται.

@euler|complex|complex|modulus
Euler formula and rotations ~ Τύπος Euler και περιστροφές
Multiplication by $e^{i\theta}$ rotates a complex number without changing its modulus. ~ Ο πολλαπλασιασμός με $e^{i\theta}$ περιστρέφει έναν μιγαδικό χωρίς να αλλάζει το μέτρο του.
Points on the unit circle encode phase. Multiplication adds angles. ~ Τα σημεία του μοναδιαίου κύκλου κωδικοποιούν φάση. Ο πολλαπλασιασμός προσθέτει γωνίες.
e^{i\theta}=\cos\theta+i\sin\theta,\qquad z=re^{i\theta}
Rotate $1$ by $\pi/2$. ~ Περίστρεψε το $1$ κατά $\pi/2$.
$e^{i\pi/2}=i$. ~ $e^{i\pi/2}=i$.
A second quarter turn gives $i^2=-1$. ~ Μια δεύτερη περιστροφή κατά ορθή γωνία δίνει $i^2=-1$.
What is the real part of $e^{i\pi}$? ~ Ποιο είναι το πραγματικό μέρος του $e^{i\pi}$;
-1
$\cos\pi=-1$ and $\sin\pi=0$. ~ $\cos\pi=-1$ και $\sin\pi=0$.
Does a global phase change a pure quantum state physically? ~ Αλλάζει μια καθολική φάση τη φυσική καθαρή κατάσταση;
No. Multiplying the whole ket by $e^{i\theta}$ leaves $|\psi\rangle\langle\psi|$ unchanged. Relative phases can change measurement outcomes. ~ Όχι. Ο πολλαπλασιασμός όλου του ket με $e^{i\theta}$ αφήνει το $|\psi\rangle\langle\psi|$ ίδιο. Οι σχετικές φάσεις μπορούν να αλλάξουν τις μετρήσεις.
Angles in formulas and controls are in radians unless degrees are explicitly shown. ~ Οι γωνίες στους τύπους και στα πεδία είναι σε ακτίνια, εκτός αν αναφέρονται μοίρες.

@vectors|linear|vector|complex-numbers
Vectors and linear combinations ~ Διανύσματα και γραμμικοί συνδυασμοί
A vector is an element of a vector space. Coordinates describe it relative to a basis. ~ Ένα διάνυσμα είναι στοιχείο διανυσματικού χώρου. Οι συντεταγμένες το περιγράφουν ως προς μια βάση.
Addition places arrows head to tail. Scalar multiplication changes length and possibly direction. ~ Στην πρόσθεση τοποθετούμε τα βέλη διαδοχικά. Ο βαθμωτός πολλαπλασιασμός αλλάζει μήκος και ενδεχομένως κατεύθυνση.
v=\begin{pmatrix}v_1\\v_2\end{pmatrix},\qquad av+bw\in V
Add $v=(1,2)$ and $w=(2,-1)$. ~ Πρόσθεσε τα $v=(1,2)$ και $w=(2,-1)$.
Add corresponding coordinates: $v+w=(1+2,2-1)$. ~ Πρόσθεσε τις αντίστοιχες συντεταγμένες: $v+w=(1+2,2-1)$.
The endpoint is $(3,1)$. ~ Το άκρο είναι το $(3,1)$.
What is the first coordinate of $2(1,3)+(4,0)$? ~ Ποια είναι η πρώτη συντεταγμένη του $2(1,3)+(4,0)$;
6
$2\cdot1+4=6$. ~ $2\cdot1+4=6$.
Is a vector the same as its coordinate list? ~ Είναι το διάνυσμα ίδιο με τη λίστα συντεταγμένων του;
Coordinates depend on the chosen basis; the underlying vector does not. ~ Οι συντεταγμένες εξαρτώνται από την επιλεγμένη βάση. Το ίδιο το διάνυσμα δεν εξαρτάται.
The drawing shows a real two-dimensional slice. Quantum vectors generally have complex coordinates. ~ Το σχήμα δείχνει μια πραγματική δισδιάστατη τομή. Τα κβαντικά διανύσματα έχουν γενικά μιγαδικές συντεταγμένες.

@basis|linear|vector|vectors
Span, independence and basis ~ Παραγόμενος χώρος, ανεξαρτησία και βάση
The span contains all linear combinations. A basis is a linearly independent spanning set. ~ Ο παραγόμενος χώρος περιέχει όλους τους γραμμικούς συνδυασμούς. Μια βάση είναι γραμμικά ανεξάρτητο σύνολο που παράγει τον χώρο.
Two nonparallel arrows reach every point in a plane. Parallel arrows only reach a line. ~ Δύο μη παράλληλα βέλη φτάνουν σε κάθε σημείο του επιπέδου. Τα παράλληλα φτάνουν μόνο σε μια ευθεία.
\operatorname{span}\{v_j\}=\left\{\sum_j a_jv_j\right\}
Test $(1,0)$ and $(1,1)$. ~ Έλεγξε τα $(1,0)$ και $(1,1)$.
$a(1,0)+b(1,1)=(a+b,b)$. ~ $a(1,0)+b(1,1)=(a+b,b)$.
For any $(x,y)$ choose $b=y$, $a=x-y$. Coordinates are unique, so this is a basis. ~ Για κάθε $(x,y)$ διάλεξε $b=y$, $a=x-y$. Οι συντεταγμένες είναι μοναδικές, άρα έχουμε βάση.
What is the dimension of the span of $(1,2)$ and $(2,4)$? ~ Ποια είναι η διάσταση του χώρου που παράγουν τα $(1,2)$ και $(2,4)$;
1
The second vector is twice the first, so only one independent direction remains. ~ Το δεύτερο είναι διπλάσιο του πρώτου, άρα απομένει μία ανεξάρτητη κατεύθυνση.
Must a basis be orthogonal? ~ Πρέπει μια βάση να είναι ορθογώνια;
No. Independence and spanning are sufficient. Orthonormal bases add useful geometric properties. ~ Όχι. Αρκούν η ανεξαρτησία και η παραγωγή του χώρου. Οι ορθοκανονικές βάσεις έχουν επιπλέον χρήσιμες γεωμετρικές ιδιότητες.
Dimension counts independent directions, not the number of vectors listed. ~ Η διάσταση μετρά ανεξάρτητες κατευθύνσεις, όχι πόσα διανύσματα γράψαμε.

@inner-product|linear|vector|vectors,conjugation
Inner product ~ Εσωτερικό γινόμενο
In $\mathbb C^d$, the standard inner product conjugates the first vector and sums coordinate products. ~ Στο $\mathbb C^d$, το συνηθισμένο εσωτερικό γινόμενο συζυγεί το πρώτο διάνυσμα και αθροίζει τα γινόμενα των συντεταγμένων.
For real arrows it measures alignment. For complex vectors the result can itself be complex. ~ Για πραγματικά βέλη μετρά την ευθυγράμμιση. Για μιγαδικά διανύσματα το αποτέλεσμα μπορεί να είναι μιγαδικό.
\langle v,w\rangle=v^\dagger w=\sum_j\overline{v_j}w_j
Use $v=(1,i)$ and $w=(i,1)$. ~ Χρησιμοποίησε $v=(1,i)$ και $w=(i,1)$.
Conjugate $v$ to obtain the row $(1,-i)$. ~ Πάρε τον συζυγή του $v$, ώστε να προκύψει η γραμμή $(1,-i)$.
$\langle v,w\rangle=i-i=0$: the vectors are orthogonal. ~ $\langle v,w\rangle=i-i=0$: τα διανύσματα είναι ορθογώνια.
What is $\langle(1,i),(1,i)\rangle$? ~ Πόσο είναι το $\langle(1,i),(1,i)\rangle$;
2
$1+(-i)i=2$. ~ $1+(-i)i=2$.
What happens when the two arguments are exchanged? ~ Τι συμβαίνει αν ανταλλάξουμε τα δύο ορίσματα;
$\langle w,v\rangle=\overline{\langle v,w\rangle}$. This is conjugate symmetry. ~ $\langle w,v\rangle=\overline{\langle v,w\rangle}$. Αυτή είναι η συζυγής συμμετρία.
The convention here is conjugate-linear in the first argument and linear in the second. ~ Η σύμβαση εδώ είναι συζυγής γραμμικότητα στο πρώτο όρισμα και γραμμικότητα στο δεύτερο.

@normalization|linear|vector|inner-product
Norm and normalization ~ Νόρμα και κανονικοποίηση
The Euclidean norm is the square root of the inner product with oneself. A nonzero vector is normalized by dividing by its norm. ~ Η ευκλείδεια νόρμα είναι η ρίζα του εσωτερικού γινομένου με τον εαυτό μας. Κανονικοποιούμε μη μηδενικό διάνυσμα διαιρώντας με τη νόρμα του.
Keep the direction and make the length one. ~ Κράτησε την κατεύθυνση και κάνε το μήκος ίσο με ένα.
\|v\|=\sqrt{v^\dagger v},\qquad \hat v=\frac v{\|v\|}
Normalize $(3,4)$. ~ Κανονικοποίησε το $(3,4)$.
Its norm is $\sqrt{9+16}=5$. ~ Η νόρμα του είναι $\sqrt{9+16}=5$.
The unit vector is $(3/5,4/5)$, with squared norm $9/25+16/25=1$. ~ Το μοναδιαίο διάνυσμα είναι $(3/5,4/5)$, με τετράγωνο νόρμας $9/25+16/25=1$.
What is the norm of $(0,0,2i)$? ~ Ποια είναι η νόρμα του $(0,0,2i)$;
2
Only one coordinate contributes: $\sqrt{|2i|^2}=2$. ~ Συνεισφέρει μόνο μία συντεταγμένη: $\sqrt{|2i|^2}=2$.
Can the zero vector be normalized? ~ Μπορεί να κανονικοποιηθεί το μηδενικό διάνυσμα;
No. Its norm is zero, so division by its norm is undefined. ~ Όχι. Η νόρμα του είναι μηδέν, οπότε η διαίρεση δεν ορίζεται.
Amplitudes sum in squared modulus to one; their ordinary sum need not be one. ~ Τα τετράγωνα των μέτρων των πλατών αθροίζονται σε ένα. Το απλό άθροισμα των πλατών δεν χρειάζεται να είναι ένα.

@orthogonality|linear|vector|inner-product,normalization
Orthogonal and orthonormal vectors ~ Ορθογώνια και ορθοκανονικά διανύσματα
Orthogonal vectors have zero inner product. An orthonormal family also has unit norm for every vector. ~ Τα ορθογώνια διανύσματα έχουν μηδενικό εσωτερικό γινόμενο. Σε ορθοκανονική οικογένεια κάθε διάνυσμα έχει επιπλέον μοναδιαία νόρμα.
Perpendicular directions do not overlap. Normalization fixes their scale. ~ Οι κάθετες κατευθύνσεις δεν επικαλύπτονται. Η κανονικοποίηση καθορίζει την κλίμακά τους.
\langle e_j,e_k\rangle=\delta_{jk}
Check $(1,1)$ and $(1,-1)$. ~ Έλεγξε τα $(1,1)$ και $(1,-1)$.
Their inner product is $1-1=0$. ~ Το εσωτερικό τους γινόμενο είναι $1-1=0$.
Each has norm $\sqrt2$. Divide both by $\sqrt2$ to obtain an orthonormal pair. ~ Καθένα έχει νόρμα $\sqrt2$. Διαίρεσε και τα δύο με $\sqrt2$ για ορθοκανονικό ζεύγος.
What is the inner product of distinct vectors in an orthonormal basis? ~ Ποιο είναι το εσωτερικό γινόμενο διαφορετικών διανυσμάτων ορθοκανονικής βάσης;
0
The Kronecker delta is zero for different indices. ~ Το δέλτα του Kronecker είναι μηδέν για διαφορετικούς δείκτες.
Can orthogonal nonzero vectors be dependent? ~ Μπορούν μη μηδενικά ορθογώνια διανύσματα να είναι εξαρτημένα;
No. Taking inner products with each vector forces every coefficient in a zero linear combination to vanish. ~ Όχι. Παίρνοντας εσωτερικό γινόμενο με κάθε διάνυσμα αναγκάζουμε κάθε συντελεστή μηδενικού γραμμικού συνδυασμού να μηδενιστεί.
Orthogonal does not imply normalized. ~ Ορθογώνιο δεν σημαίνει και κανονικοποιημένο.

@gram-schmidt|linear|vector|orthogonality,basis
Projection and Gram–Schmidt ~ Προβολή και Gram–Schmidt
Subtract projections onto earlier orthonormal vectors, then normalize the residual. ~ Αφαίρεσε τις προβολές στα προηγούμενα ορθοκανονικά διανύσματα και κανονικοποίησε το υπόλοιπο.
Remove the part already explained by earlier directions. The remainder supplies a new perpendicular direction. ~ Αφαίρεσε το μέρος που εξηγείται ήδη από τις προηγούμενες κατευθύνσεις. Το υπόλοιπο δίνει μια νέα κάθετη κατεύθυνση.
u_k=v_k-\sum_{j<k}\langle e_j,v_k\rangle e_j,\qquad e_k=u_k/\|u_k\|
Start with $v_1=(1,0)$ and $v_2=(1,1)$. ~ Ξεκίνα με $v_1=(1,0)$ και $v_2=(1,1)$.
$e_1=(1,0)$ and $\langle e_1,v_2\rangle=1$. ~ $e_1=(1,0)$ και $\langle e_1,v_2\rangle=1$.
$u_2=(1,1)-(1,0)=(0,1)$ already has unit norm. ~ Το $u_2=(1,1)-(1,0)=(0,1)$ έχει ήδη μοναδιαία νόρμα.
What is the second coordinate of the projection of $(2,3)$ onto $(1,0)$? ~ Ποια είναι η δεύτερη συντεταγμένη της προβολής του $(2,3)$ στο $(1,0)$;
0
The projection is $(2,0)$. ~ Η προβολή είναι $(2,0)$.
What does a zero residual mean? ~ Τι σημαίνει μηδενικό υπόλοιπο;
The vector lies in the span of earlier vectors. Skip it rather than divide by zero. ~ Το διάνυσμα ανήκει στον χώρο των προηγούμενων. Το παραλείπουμε αντί να διαιρέσουμε με μηδέν.
The simple projection formula assumes a unit vector. Otherwise divide by its squared norm. ~ Ο απλός τύπος προβολής προϋποθέτει μοναδιαίο διάνυσμα. Διαφορετικά διαιρούμε με το τετράγωνο της νόρμας του.

@matrices|linear|matrix|vectors,basis
Matrices and linear maps ~ Πίνακες και γραμμικές απεικονίσεις
An $m\times n$ matrix represents a linear map from $\mathbb C^n$ to $\mathbb C^m$ in chosen bases. ~ Ένας πίνακας $m\times n$ παριστάνει γραμμική απεικόνιση από το $\mathbb C^n$ στο $\mathbb C^m$ σε επιλεγμένες βάσεις.
Its columns show where the input basis vectors go. Moving a column changes the image of one basis direction. ~ Οι στήλες του δείχνουν πού πηγαίνουν τα διανύσματα της βάσης εισόδου. Αλλάζοντας στήλη αλλάζεις την εικόνα μιας κατεύθυνσης βάσης.
Av=\sum_j v_j A_{:j}
Apply $A=\operatorname{diag}(2,1)$ to $(1,2)$. ~ Εφάρμοσε το $A=\operatorname{diag}(2,1)$ στο $(1,2)$.
The first coordinate is stretched by two. ~ Η πρώτη συντεταγμένη διπλασιάζεται.
$Av=(2,2)$. The transformation is linear but does not preserve every length. ~ $Av=(2,2)$. Ο μετασχηματισμός είναι γραμμικός, αλλά δεν διατηρεί κάθε μήκος.
How many rows does a matrix mapping $\mathbb C^3$ to $\mathbb C^2$ have? ~ Πόσες γραμμές έχει πίνακας απεικόνισης από $\mathbb C^3$ στο $\mathbb C^2$;
2
The output dimension is the number of rows. The matrix is $2\times3$. ~ Η διάσταση εξόδου είναι ο αριθμός γραμμών. Ο πίνακας είναι $2\times3$.
Is every matrix a quantum gate? ~ Είναι κάθε πίνακας κβαντική πύλη;
No. A closed-system gate must be unitary; an arbitrary linear map need not preserve normalization. ~ Όχι. Μια πύλη κλειστού συστήματος πρέπει να είναι μοναδιαία. Μια αυθαίρετη γραμμική απεικόνιση δεν διατηρεί αναγκαστικά την κανονικοποίηση.
The visualization uses real $2\times2$ matrices, a subset of complex linear maps. ~ Η οπτικοποίηση χρησιμοποιεί πραγματικούς πίνακες $2\times2$, υποσύνολο των μιγαδικών γραμμικών απεικονίσεων.

@matrix-product|linear|matrix|matrices
Matrix multiplication and composition ~ Πολλαπλασιασμός πινάκων και σύνθεση
The product $AB$ applies $B$ first, then $A$. Its entries pair rows of $A$ with columns of $B$. ~ Το γινόμενο $AB$ εφαρμόζει πρώτα τον $B$ και μετά τον $A$. Τα στοιχεία του συνδυάζουν γραμμές του $A$ με στήλες του $B$.
Follow a vector through two transformations. Reversing their order can give a different endpoint. ~ Παρακολούθησε ένα διάνυσμα σε δύο μετασχηματισμούς. Η αντίστροφη σειρά μπορεί να δώσει διαφορετικό τελικό σημείο.
(AB)_{ij}=\sum_k A_{ik}B_{kj}
Let $A=\operatorname{diag}(2,1)$ and $B=X$. ~ Έστω $A=\operatorname{diag}(2,1)$ και $B=X$.
For $v=(1,0)$, $Bv=(0,1)$, so $ABv=(0,1)$. ~ Για $v=(1,0)$, $Bv=(0,1)$, άρα $ABv=(0,1)$.
But $Av=(2,0)$, so $BAv=(0,2)$. Thus $AB\ne BA$. ~ Όμως $Av=(2,0)$, άρα $BAv=(0,2)$. Επομένως $AB\ne BA$.
What is the $(1,1)$ entry of $\begin{pmatrix}1&2\\0&1\end{pmatrix}^2$? ~ Ποιο είναι το στοιχείο $(1,1)$ του $\begin{pmatrix}1&2\\0&1\end{pmatrix}^2$;
1
Multiply the first row by the first column: $1\cdot1+2\cdot0=1$. ~ Πολλαπλασίασε την πρώτη γραμμή με την πρώτη στήλη: $1\cdot1+2\cdot0=1$.
When is a product defined? ~ Πότε ορίζεται ένα γινόμενο;
The number of columns of the left matrix must equal the number of rows of the right matrix. ~ Οι στήλες του αριστερού πίνακα πρέπει να είναι όσες οι γραμμές του δεξιού.
Matrix multiplication generally does not commute. ~ Ο πολλαπλασιασμός πινάκων γενικά δεν είναι αντιμεταθετικός.

@adjoint|linear|matrix|matrices,conjugation
Transpose and adjoint ~ Ανάστροφος και συζυγής ανάστροφος
The transpose swaps rows and columns. The adjoint also conjugates every entry. ~ Ο ανάστροφος ανταλλάσσει γραμμές και στήλες. Ο συζυγής ανάστροφος παίρνει επιπλέον τον συζυγή κάθε στοιχείου.
The dagger combines two operations. For real matrices it reduces to the transpose. ~ Το σύμβολο dagger συνδυάζει δύο πράξεις. Για πραγματικούς πίνακες ισούται με τον ανάστροφο.
(A^T)_{ij}=A_{ji},\qquad(A^\dagger)_{ij}=\overline{A_{ji}}
Take $A=\begin{pmatrix}1&i\\2&0\end{pmatrix}$. ~ Πάρε $A=\begin{pmatrix}1&i\\2&0\end{pmatrix}$.
Swap rows and columns: $A^T=\begin{pmatrix}1&2\\i&0\end{pmatrix}$. ~ Αντάλλαξε γραμμές και στήλες: $A^T=\begin{pmatrix}1&2\\i&0\end{pmatrix}$.
Conjugate: $A^\dagger=\begin{pmatrix}1&2\\-i&0\end{pmatrix}$. ~ Πάρε συζυγείς: $A^\dagger=\begin{pmatrix}1&2\\-i&0\end{pmatrix}$.
What is the imaginary part of the $(2,1)$ entry of this $A^\dagger$? ~ Ποιο είναι το φανταστικό μέρος του στοιχείου $(2,1)$ αυτού του $A^\dagger$;
-1
The entry is $-i$. ~ Το στοιχείο είναι $-i$.
What is the adjoint of a product? ~ Ποιος είναι ο συζυγής ανάστροφος γινομένου;
$(AB)^\dagger=B^\dagger A^\dagger$: reverse the order as well as taking adjoints. ~ $(AB)^\dagger=B^\dagger A^\dagger$: αντιστρέφουμε και τη σειρά.
The transpose is not the inverse. The Greek names are distinct: ανάστροφος and αντίστροφος. ~ Ο ανάστροφος δεν είναι ο αντίστροφος. Τα $A^T$ και $A^{-1}$ είναι διαφορετικές έννοιες.

@trace|linear|matrix|matrices
Trace ~ Ίχνος
The trace of a square matrix is the sum of its diagonal entries. It is unchanged by a change of basis. ~ Το ίχνος τετραγωνικού πίνακα είναι το άθροισμα των διαγώνιων στοιχείων του. Δεν αλλάζει με αλλαγή βάσης.
Highlight only the diagonal cells. Off-diagonal entries can change the transformation without changing its trace. ~ Φώτισε μόνο τα διαγώνια κελιά. Τα υπόλοιπα στοιχεία μπορούν να αλλάξουν τον μετασχηματισμό χωρίς να αλλάξουν το ίχνος.
\operatorname{tr}A=\sum_i A_{ii},\qquad\operatorname{tr}(AB)=\operatorname{tr}(BA)
Find the trace of $A=\begin{pmatrix}2&7\\-1&3\end{pmatrix}$. ~ Βρες το ίχνος του $A=\begin{pmatrix}2&7\\-1&3\end{pmatrix}$.
Select diagonal entries $2$ and $3$. ~ Επίλεξε τα διαγώνια στοιχεία $2$ και $3$.
$\operatorname{tr}A=2+3=5$. The other two entries do not enter this sum. ~ $\operatorname{tr}A=2+3=5$. Τα άλλα δύο στοιχεία δεν μπαίνουν στο άθροισμα.
What is $\operatorname{tr}\operatorname{diag}(1,2,-4)$? ~ Πόσο είναι το $\operatorname{tr}\operatorname{diag}(1,2,-4)$;
-1
$1+2-4=-1$. ~ $1+2-4=-1$.
Does trace one suffice for a density matrix? ~ Αρκεί ίχνος ένα για πίνακα πυκνότητας;
No. It must also be positive semidefinite. For example $\operatorname{diag}(2,-1)$ has trace one but a negative eigenvalue. ~ Όχι. Πρέπει να είναι και θετικά ημιορισμένος. Ο $\operatorname{diag}(2,-1)$ έχει ίχνος ένα αλλά αρνητική ιδιοτιμή.
Cyclicity permits cyclic rotations of a product, not arbitrary reordering of its factors. ~ Η κυκλικότητα επιτρέπει κυκλικές μεταθέσεις γινομένου, όχι αυθαίρετη αναδιάταξη παραγόντων.

@determinant|linear|matrix|matrices
Determinant ~ Ορίζουσα
The determinant measures oriented volume scaling for a square linear transformation. ~ Η ορίζουσα μετρά την αλλαγή προσανατολισμένου όγκου ενός τετραγωνικού γραμμικού μετασχηματισμού.
In two real dimensions, watch the unit square become a parallelogram. Zero area means a collapsed direction. ~ Σε δύο πραγματικές διαστάσεις, δες το μοναδιαίο τετράγωνο να γίνεται παραλληλόγραμμο. Μηδενικό εμβαδόν σημαίνει κατάρρευση κατεύθυνσης.
\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc
Compute $\det\begin{pmatrix}2&1\\0&3\end{pmatrix}$. ~ Υπολόγισε την $\det\begin{pmatrix}2&1\\0&3\end{pmatrix}$.
Multiply along the diagonals: $2\cdot3$ and $1\cdot0$. ~ Πολλαπλασίασε διαγώνια: $2\cdot3$ και $1\cdot0$.
Subtract to get $6$. Areas are multiplied by six. ~ Αφαίρεσε για να πάρεις $6$. Τα εμβαδά εξαπλασιάζονται.
What is the determinant of $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$? ~ Ποια είναι η ορίζουσα του $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$;
-1
$0-1=-1$. The map reverses orientation. ~ $0-1=-1$. Η απεικόνιση αντιστρέφει τον προσανατολισμό.
Does determinant one imply a unitary matrix? ~ Συνεπάγεται η ορίζουσα ένα ότι ο πίνακας είναι μοναδιαίος;
No. $\operatorname{diag}(2,1/2)$ has determinant one but changes lengths. ~ Όχι. Ο $\operatorname{diag}(2,1/2)$ έχει ορίζουσα ένα αλλά αλλάζει τα μήκη.
For complex matrices the determinant may be complex. The area drawing applies to the real slice. ~ Για μιγαδικούς πίνακες η ορίζουσα μπορεί να είναι μιγαδική. Το σχήμα εμβαδού αφορά την πραγματική τομή.

@rank|linear|matrix|basis,matrices
Rank, kernel and support ~ Βαθμός, πυρήνας και στήριγμα
Rank is the dimension of the image. The kernel consists of inputs mapped to zero. A positive operator's support is the span of eigenvectors with nonzero eigenvalues. ~ Ο βαθμός είναι η διάσταση της εικόνας. Ο πυρήνας αποτελείται από τις εισόδους που απεικονίζονται στο μηδέν. Το στήριγμα θετικού τελεστή παράγεται από ιδιοδιανύσματα μη μηδενικών ιδιοτιμών.
Count directions that survive the transformation. The lost directions form the kernel. ~ Μέτρησε ποιες κατευθύνσεις επιβιώνουν από τον μετασχηματισμό. Οι χαμένες κατευθύνσεις αποτελούν τον πυρήνα.
\operatorname{rank}A+\dim\ker A=n\quad(A:\mathbb C^n\to\mathbb C^m)
Study $A=\operatorname{diag}(1,0)$. ~ Μελέτησε τον $A=\operatorname{diag}(1,0)$.
$A(x,y)=(x,0)$: the image is the horizontal line, so rank is one. ~ $A(x,y)=(x,0)$: η εικόνα είναι η οριζόντια ευθεία, άρα ο βαθμός είναι ένα.
All $(0,y)$ map to zero. The kernel has dimension one. ~ Όλα τα $(0,y)$ πηγαίνουν στο μηδέν. Ο πυρήνας έχει διάσταση ένα.
What is the rank of the $3\times3$ identity? ~ Ποιος είναι ο βαθμός του μοναδιαίου πίνακα $3\times3$;
3
All three columns are independent. ~ Και οι τρεις στήλες είναι ανεξάρτητες.
Why does a pure density matrix have rank one? ~ Γιατί ένας καθαρός πίνακας πυκνότητας έχει βαθμό ένα;
$|\psi\rangle\langle\psi|$ sends every input into the one-dimensional span of $|\psi\rangle$. ~ Ο $|\psi\rangle\langle\psi|$ στέλνει κάθε είσοδο στον μονοδιάστατο χώρο του $|\psi\rangle$.
Numerical rank depends on a tolerance. Very small singular values can be mistaken for exact zeros. ~ Ο αριθμητικός βαθμός εξαρτάται από ανοχή. Πολύ μικρές ιδιάζουσες τιμές μπορεί να θεωρηθούν ακριβή μηδενικά.

@inverse|linear|matrix|determinant,rank
Inverse matrix ~ Αντίστροφος πίνακας
An invertible square matrix has a unique two-sided inverse that undoes its action. ~ Ένας αντιστρέψιμος τετραγωνικός πίνακας έχει μοναδικό αντίστροφο δύο όψεων που αναιρεί τη δράση του.
A collapsed plane cannot be reconstructed uniquely. A nonsingular transformation can be reversed. ~ Ένα επίπεδο που κατέρρευσε δεν ανακατασκευάζεται μοναδικά. Ένας μη ιδιάζων μετασχηματισμός μπορεί να αντιστραφεί.
A^{-1}A=AA^{-1}=I,\qquad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
Invert $A=\operatorname{diag}(2,4)$. ~ Αντίστρεψε τον $A=\operatorname{diag}(2,4)$.
Undo each nonzero scale: $A^{-1}=\operatorname{diag}(1/2,1/4)$. ~ Αναίρεσε κάθε μη μηδενική κλίμακα: $A^{-1}=\operatorname{diag}(1/2,1/4)$.
Multiplication gives $\operatorname{diag}(1,1)=I$. ~ Ο πολλαπλασιασμός δίνει $\operatorname{diag}(1,1)=I$.
What is the first diagonal entry of $\operatorname{diag}(5,2)^{-1}$? ~ Ποιο είναι το πρώτο διαγώνιο στοιχείο του $\operatorname{diag}(5,2)^{-1}$;
0.2
It is $1/5=0.2$. ~ Είναι $1/5=0.2$.
When does the inverse equal the adjoint? ~ Πότε ο αντίστροφος ισούται με τον συζυγή ανάστροφο;
Exactly for unitary square matrices. ~ Ακριβώς για τους μοναδιαίους τετραγωνικούς πίνακες.
Entrywise reciprocals do not produce the inverse of a general matrix. ~ Οι αντίστροφοι των επιμέρους στοιχείων δεν δίνουν τον αντίστροφο γενικού πίνακα.

@hermitian|linear|matrix|adjoint
Hermitian operators ~ Ερμιτιανοί τελεστές
A Hermitian operator equals its adjoint. Its eigenvalues are real and its eigenvectors can form an orthonormal basis. ~ Ένας ερμιτιανός τελεστής ισούται με τον συζυγή ανάστροφό του. Οι ιδιοτιμές του είναι πραγματικές και τα ιδιοδιανύσματά του μπορούν να σχηματίσουν ορθοκανονική βάση.
Opposite off-diagonal entries must be conjugates. Diagonal entries must be real. ~ Τα αντικριστά εξωδιαγώνια στοιχεία πρέπει να είναι συζυγή. Τα διαγώνια πρέπει να είναι πραγματικά.
A^\dagger=A,\qquad\langle v,Av\rangle\in\mathbb R
Check $Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$. ~ Έλεγξε τον $Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$.
Transposing exchanges $i$ and $-i$. ~ Η αναστροφή ανταλλάσσει τα $i$ και $-i$.
Conjugation restores the original matrix: $Y^\dagger=Y$. ~ Η συζυγία επαναφέρει τον αρχικό πίνακα: $Y^\dagger=Y$.
What is the imaginary part of any diagonal entry of a Hermitian matrix? ~ Ποιο είναι το φανταστικό μέρος κάθε διαγώνιου στοιχείου ερμιτιανού πίνακα;
0
A diagonal entry must equal its own conjugate, so it is real. ~ Ένα διαγώνιο στοιχείο ισούται με τον συζυγή του, άρα είναι πραγματικό.
Is every Hermitian operator positive? ~ Είναι κάθε ερμιτιανός τελεστής θετικός;
No. $Z$ is Hermitian and has eigenvalues $1,-1$. ~ Όχι. Ο $Z$ είναι ερμιτιανός και έχει ιδιοτιμές $1,-1$.
Complex Hermitian matrices need not be symmetric under ordinary transpose. ~ Οι μιγαδικοί ερμιτιανοί πίνακες δεν είναι αναγκαστικά συμμετρικοί ως προς την απλή αναστροφή.

@unitary|linear|matrix|adjoint,orthogonality
Unitary and orthogonal matrices ~ Μοναδιαίοι και ορθογώνιοι πίνακες
A square matrix is unitary when its columns are orthonormal. A real unitary matrix is called orthogonal. ~ Ένας τετραγωνικός πίνακας είναι μοναδιαίος όταν οι στήλες του είναι ορθοκανονικές. Ένας πραγματικός μοναδιαίος πίνακας λέγεται ορθογώνιος.
Rotations and reflections preserve inner products and lengths. Complex unitaries preserve the same geometry in complex space. ~ Περιστροφές και ανακλάσεις διατηρούν εσωτερικά γινόμενα και μήκη. Οι μιγαδικοί μοναδιαίοι διατηρούν την αντίστοιχη γεωμετρία στον μιγαδικό χώρο.
U^\dagger U=UU^\dagger=I,\qquad\|Uv\|=\|v\|
Check the Hadamard matrix $H$. ~ Έλεγξε τον πίνακα Hadamard $H$.
Its columns $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ have norm one and inner product zero. ~ Οι στήλες $(1,1)/\sqrt2$ και $(1,-1)/\sqrt2$ έχουν νόρμα ένα και εσωτερικό γινόμενο μηδέν.
Thus $H^\dagger H=I$ and $H^{-1}=H$. ~ Άρα $H^\dagger H=I$ και $H^{-1}=H$.
If $v$ has norm 2, what is $\|Uv\|$ for unitary $U$? ~ Αν το $v$ έχει νόρμα 2, πόσο είναι το $\|Uv\|$ για μοναδιαίο $U$;
2
Unitaries preserve the norm. ~ Οι μοναδιαίοι τελεστές διατηρούν τη νόρμα.
Does unitary mean that all entries have modulus one? ~ Σημαίνει μοναδιαίος ότι όλα τα στοιχεία έχουν μέτρο ένα;
No. The columns must have unit norm and be mutually orthogonal. Hadamard entries have modulus $1/\sqrt2$. ~ Όχι. Οι στήλες πρέπει να έχουν μοναδιαία νόρμα και να είναι ανά δύο ορθογώνιες. Τα στοιχεία του Hadamard έχουν μέτρο $1/\sqrt2$.
For square matrices, one of $U^\dagger U=I$ and $UU^\dagger=I$ implies the other. Rectangular isometries require care. ~ Για τετραγωνικούς πίνακες η μία από τις σχέσεις $U^\dagger U=I$ και $UU^\dagger=I$ συνεπάγεται την άλλη. Οι ορθογώνιοι παραλληλόγραμμοι πίνακες χρειάζονται προσοχή.

@projectors|linear|matrix|hermitian,orthogonality
Orthogonal projectors ~ Ορθογώνιοι προβολείς
An orthogonal projector is Hermitian and idempotent. It keeps components in a subspace and removes the perpendicular components. ~ Ένας ορθογώνιος προβολέας είναι ερμιτιανός και ταυτοδύναμος. Κρατά τις συνιστώσες σε έναν υπόχωρο και αφαιρεί τις κάθετες.
Applying the same projection twice changes nothing after the first application. ~ Η δεύτερη εφαρμογή της ίδιας προβολής δεν αλλάζει το αποτέλεσμα της πρώτης.
P=P^\dagger=P^2,\qquad P_v=|v\rangle\langle v|\quad(\|v\|=1)
Project $(2,3)$ onto the first coordinate axis. ~ Πρόβαλε το $(2,3)$ στον πρώτο άξονα.
Use $P=\operatorname{diag}(1,0)$. ~ Χρησιμοποίησε $P=\operatorname{diag}(1,0)$.
$P(2,3)=(2,0)$ and $P(2,0)=(2,0)$. ~ $P(2,3)=(2,0)$ και $P(2,0)=(2,0)$.
What is the trace of a rank-2 orthogonal projector? ~ Ποιο είναι το ίχνος ορθογώνιου προβολέα βαθμού 2;
2
Its eigenvalues are zeros and ones; exactly two are one. ~ Οι ιδιοτιμές του είναι μηδέν ή ένα. Ακριβώς δύο είναι ένα.
Is an arbitrary idempotent matrix an orthogonal projector? ~ Είναι κάθε ταυτοδύναμος πίνακας ορθογώνιος προβολέας;
No. Idempotence alone allows oblique projections. Orthogonality additionally requires Hermiticity. ~ Όχι. Η ταυτοδυναμία μόνη επιτρέπει πλάγιες προβολές. Η ορθογωνιότητα απαιτεί επιπλέον ερμιτιανότητα.
A projected ket is generally unnormalized; divide by the square root of the outcome probability when conditioning on a measurement. ~ Ένα προβαλλόμενο ket γενικά δεν είναι κανονικοποιημένο. Διαιρούμε με τη ρίζα της πιθανότητας όταν επιλέγουμε αποτέλεσμα μέτρησης.

@positive|linear|matrix|hermitian
Positive operators and order ~ Θετικοί τελεστές και διάταξη
A Hermitian operator is positive semidefinite when every quadratic form $v^\dagger Av$ is nonnegative. Operator order compares their difference. ~ Ένας ερμιτιανός τελεστής είναι θετικά ημιορισμένος όταν κάθε τετραγωνική μορφή $v^\dagger Av$ είναι μη αρνητική. Η διάταξη τελεστών συγκρίνει τη διαφορά τους.
All eigenvalues must be nonnegative. Positive does not mean every matrix entry is positive. ~ Όλες οι ιδιοτιμές πρέπει να είναι μη αρνητικές. Θετικός δεν σημαίνει ότι κάθε στοιχείο του πίνακα είναι θετικό.
A\succeq0\iff\lambda_i(A)\ge0,\qquad X\preceq Y\iff Y-X\succeq0
Check $A=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$. ~ Έλεγξε τον $A=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
Its eigenvectors $(1,1)$ and $(1,-1)$ have eigenvalues 0 and 2. ~ Τα ιδιοδιανύσματα $(1,1)$ και $(1,-1)$ έχουν ιδιοτιμές 0 και 2.
Both are nonnegative, so $A\succeq0$ despite negative off-diagonal entries. ~ Και οι δύο είναι μη αρνητικές, άρα $A\succeq0$ παρά τα αρνητικά εξωδιαγώνια στοιχεία.
What is the smallest eigenvalue of $\operatorname{diag}(0,3)$? ~ Ποια είναι η μικρότερη ιδιοτιμή του $\operatorname{diag}(0,3)$;
0
The diagonal entries are its eigenvalues; zero is allowed for positive semidefiniteness. ~ Τα διαγώνια στοιχεία είναι οι ιδιοτιμές του. Το μηδέν επιτρέπεται στη θετική ημιοριστικότητα.
How do positive definite and positive semidefinite differ? ~ Πώς διαφέρουν θετικά ορισμένος και θετικά ημιορισμένος;
Positive definite requires strictly positive eigenvalues. Positive semidefinite allows zero eigenvalues. ~ Ο θετικά ορισμένος απαιτεί αυστηρά θετικές ιδιοτιμές. Ο θετικά ημιορισμένος επιτρέπει μηδενικές.
An entrywise inequality is different from the positive semidefinite operator order. ~ Η ανισότητα ανά στοιχείο διαφέρει από τη διάταξη θετικής ημιοριστικότητας.

@eigenvalues|linear|matrix|matrices
Eigenvalues and eigenvectors ~ Ιδιοτιμές και ιδιοδιανύσματα
An eigenvector is a nonzero vector whose image is a scalar multiple of itself. The scalar is its eigenvalue. ~ Ένα ιδιοδιάνυσμα είναι μη μηδενικό διάνυσμα που απεικονίζεται σε βαθμωτό πολλαπλάσιο του εαυτού του. Ο συντελεστής είναι η ιδιοτιμή του.
Look for directions that remain on their own line after the transformation. ~ Αναζήτησε κατευθύνσεις που παραμένουν στην ίδια ευθεία μετά τον μετασχηματισμό.
Av=\lambda v,\quad v\ne0,\qquad\det(A-\lambda I)=0
Use $A=\operatorname{diag}(2,-1)$. ~ Χρησιμοποίησε τον $A=\operatorname{diag}(2,-1)$.
$A(1,0)=2(1,0)$: the first basis vector has eigenvalue 2. ~ $A(1,0)=2(1,0)$: το πρώτο διάνυσμα βάσης έχει ιδιοτιμή 2.
$A(0,1)=-(0,1)$: the second direction is reversed with eigenvalue $-1$. ~ $A(0,1)=-(0,1)$: η δεύτερη κατεύθυνση αντιστρέφεται με ιδιοτιμή $-1$.
What is the eigenvalue of $3I$ for any nonzero vector? ~ Ποια είναι η ιδιοτιμή του $3I$ για κάθε μη μηδενικό διάνυσμα;
3
$3Iv=3v$. ~ $3Iv=3v$.
Can an eigenvector have eigenvalue zero? ~ Μπορεί ένα ιδιοδιάνυσμα να έχει ιδιοτιμή μηδέν;
Yes. The eigenvector itself must be nonzero; its image may be zero. Such vectors lie in the kernel. ~ Ναι. Το ίδιο το ιδιοδιάνυσμα πρέπει να είναι μη μηδενικό, αλλά η εικόνα του μπορεί να είναι μηδέν. Τότε ανήκει στον πυρήνα.
Real nonsymmetric matrices can have complex eigenvalues. ~ Πραγματικοί μη συμμετρικοί πίνακες μπορούν να έχουν μιγαδικές ιδιοτιμές.

@spectral|linear|matrix|eigenvalues,hermitian,projectors
Spectral decomposition ~ Φασματική ανάλυση
A Hermitian matrix is a sum of real eigenvalues times orthogonal projectors onto their eigenspaces. ~ Ένας ερμιτιανός πίνακας γράφεται ως άθροισμα πραγματικών ιδιοτιμών επί ορθογώνιους προβολείς στους ιδιοχώρους τους.
Choose the eigenbasis and the transformation becomes independent scaling along perpendicular directions. ~ Στην ιδιοβάση ο μετασχηματισμός γίνεται ανεξάρτητη αλλαγή κλίμακας σε κάθετες κατευθύνσεις.
A=\sum_a aP_a=U\operatorname{diag}(\lambda_i)U^\dagger
Decompose $Z=\operatorname{diag}(1,-1)$. ~ Ανάλυσε τον $Z=\operatorname{diag}(1,-1)$.
Its projectors are $P_0=|0\rangle\langle0|$ and $P_1=|1\rangle\langle1|$. ~ Οι προβολείς του είναι $P_0=|0\rangle\langle0|$ και $P_1=|1\rangle\langle1|$.
$Z=P_0-P_1$ and $P_0+P_1=I$. ~ $Z=P_0-P_1$ και $P_0+P_1=I$.
What is the sum of eigenvalues of $\operatorname{diag}(2,3)$? ~ Ποιο είναι το άθροισμα ιδιοτιμών του $\operatorname{diag}(2,3)$;
5
It equals the trace: $2+3=5$. ~ Ισούται με το ίχνος: $2+3=5$.
What changes when an eigenvalue is degenerate? ~ Τι αλλάζει όταν μια ιδιοτιμή είναι εκφυλισμένη;
The eigenspace can have dimension greater than one. Its projector is fixed even though its orthonormal basis is not unique. ~ Ο ιδιοχώρος μπορεί να έχει διάσταση μεγαλύτερη του ένα. Ο προβολέας του είναι καθορισμένος, αν και η ορθοκανονική βάση του δεν είναι μοναδική.
The Hermitian spectral theorem does not assert that every matrix is unitarily diagonalizable. ~ Το φασματικό θεώρημα ερμιτιανών δεν λέει ότι κάθε πίνακας διαγωνιοποιείται μοναδιαία.

@matrix-functions|linear|matrix|spectral,positive
Functions of operators ~ Συναρτήσεις τελεστών
For a Hermitian matrix, apply a scalar function to each eigenvalue and keep the spectral projectors. ~ Για ερμιτιανό πίνακα εφαρμόζουμε τη βαθμωτή συνάρτηση σε κάθε ιδιοτιμή και κρατάμε τους φασματικούς προβολείς.
A matrix square root is a new transformation whose composition with itself gives the original matrix. ~ Η τετραγωνική ρίζα πίνακα είναι νέος μετασχηματισμός που, συντιθέμενος με τον εαυτό του, δίνει τον αρχικό.
f(A)=\sum_a f(a)P_a,\qquad\sqrt A=\sum_a\sqrt a\,P_a\quad(A\succeq0)
Find $\sqrt{\operatorname{diag}(4,9)}$. ~ Βρες το $\sqrt{\operatorname{diag}(4,9)}$.
The eigenvalues are 4 and 9. ~ Οι ιδιοτιμές είναι 4 και 9.
Their positive square roots give $\operatorname{diag}(2,3)$; squaring returns the original matrix. ~ Οι θετικές ρίζες τους δίνουν $\operatorname{diag}(2,3)$. Το τετράγωνο επιστρέφει τον αρχικό πίνακα.
What is the first diagonal entry of $\log_2\operatorname{diag}(4,8)$? ~ Ποιο είναι το πρώτο διαγώνιο στοιχείο του $\log_2\operatorname{diag}(4,8)$;
2
Apply $\log_2$ to the eigenvalue 4. ~ Εφάρμοσε το $\log_2$ στην ιδιοτιμή 4.
Can the square root be taken entry by entry? ~ Μπορούμε να πάρουμε τη ρίζα ανά στοιχείο;
Only in special cases such as a diagonal positive matrix in that basis. Generally use spectral decomposition. ~ Μόνο σε ειδικές περιπτώσεις, όπως θετικό διαγώνιο πίνακα στη συγκεκριμένη βάση. Γενικά χρησιμοποιούμε φασματική ανάλυση.
A logarithm at eigenvalue zero is singular. Entropy uses the limit $0\log0=0$; relative entropy needs a support condition. ~ Ο λογάριθμος στη μηδενική ιδιοτιμή είναι ιδιάζων. Η εντροπία χρησιμοποιεί το όριο $0\log0=0$. Η σχετική εντροπία απαιτεί συνθήκη στηρίγματος.

@hilbert-schmidt|linear|matrix|adjoint,trace,inner-product
Hilbert–Schmidt inner product ~ Εσωτερικό γινόμενο Hilbert–Schmidt
Operators themselves form an inner-product space with inner product $\operatorname{tr}(A^\dagger B)$. ~ Οι ίδιοι οι τελεστές σχηματίζουν χώρο εσωτερικού γινομένου με γινόμενο $\operatorname{tr}(A^\dagger B)$.
Flatten the entries into a vector and compare corresponding entries, conjugating the first matrix. ~ Δες τα στοιχεία ως ένα διάνυσμα και σύγκρινε τα αντίστοιχα στοιχεία, συζυγώντας τον πρώτο πίνακα.
\langle A,B\rangle_{\rm HS}=\operatorname{tr}(A^\dagger B)=\sum_{ij}\overline{A_{ij}}B_{ij}
Compare Pauli $X$ and $Z$. ~ Σύγκρινε τους Pauli $X$ και $Z$.
$XZ$ has zero diagonal entries. ~ Ο $XZ$ έχει μηδενικά διαγώνια στοιχεία.
$\operatorname{tr}(X^\dagger Z)=0$. These operators are orthogonal in operator space. ~ $\operatorname{tr}(X^\dagger Z)=0$. Οι τελεστές είναι ορθογώνιοι στον χώρο τελεστών.
What is $\langle I_2,I_2\rangle_{\rm HS}$? ~ Πόσο είναι το $\langle I_2,I_2\rangle_{\rm HS}$;
2
$\operatorname{tr}(I_2)=2$. ~ $\operatorname{tr}(I_2)=2$.
Are the Pauli matrices normalized in this inner product? ~ Είναι οι πίνακες Pauli κανονικοποιημένοι σε αυτό το γινόμενο;
Their squared norm is 2. Divide each by $\sqrt2$ to obtain a normalized operator basis, including $I/\sqrt2$. ~ Το τετράγωνο της νόρμας τους είναι 2. Διαιρούμε καθέναν με $\sqrt2$, μαζί με τον $I$, για κανονικοποιημένη βάση τελεστών.
Orthogonality of operators is different from orthogonality of their eigenvectors. ~ Η ορθογωνιότητα τελεστών διαφέρει από την ορθογωνιότητα των ιδιοδιανυσμάτων τους.

@isometries|linear|matrix|unitary,projectors
Isometries and partial isometries ~ Ισομετρίες και μερικές ισομετρίες
An isometry preserves every input inner product: $V^\dagger V=I$. A partial isometry has $W^\dagger W$ equal to an orthogonal projector. ~ Μια ισομετρία διατηρεί κάθε εσωτερικό γινόμενο εισόδου: $V^\dagger V=I$. Μια μερική ισομετρία έχει $W^\dagger W$ ίσο με ορθογώνιο προβολέα.
An isometry can embed a smaller space into a larger one. A partial isometry preserves lengths only on its initial support and kills its orthogonal complement. ~ Μια ισομετρία μπορεί να εμβαπτίσει μικρότερο χώρο σε μεγαλύτερο. Μια μερική ισομετρία διατηρεί μήκη μόνο στο αρχικό της στήριγμα και μηδενίζει το ορθογώνιο συμπλήρωμα.
V^\dagger V=I_A,\qquad W^\dagger W=P,\quad P^2=P=P^\dagger
Embed $(x,y)$ as $(x,y,0)$. ~ Εμβάπτισε το $(x,y)$ ως $(x,y,0)$.
Use $V=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$. Then $V^\dagger V=I_2$. ~ Χρησιμοποίησε $V=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$. Τότε $V^\dagger V=I_2$.
$VV^\dagger=\operatorname{diag}(1,1,0)$ is a projector, not $I_3$. ~ Ο $VV^\dagger=\operatorname{diag}(1,1,0)$ είναι προβολέας, όχι ο $I_3$.
What is the rank of $VV^\dagger$ in this example? ~ Ποιος είναι ο βαθμός του $VV^\dagger$ σε αυτό το παράδειγμα;
2
Its image has two independent directions. ~ Η εικόνα του έχει δύο ανεξάρτητες κατευθύνσεις.
Is every isometry unitary? ~ Είναι κάθε ισομετρία μοναδιαία;
Only when input and output dimensions agree. Rectangular isometries need not be surjective. ~ Μόνο όταν οι διαστάσεις εισόδου και εξόδου συμφωνούν. Οι παραλληλόγραμμες ισομετρίες δεν είναι αναγκαστικά επί.
A partial isometry need not preserve norms of vectors outside its initial support. ~ Μια μερική ισομετρία δεν διατηρεί αναγκαστικά τη νόρμα διανυσμάτων έξω από το αρχικό της στήριγμα.
`;

function pair(line: string) {
  const parts = line.split(' ~ ');
  if (parts.length !== 2) throw new Error('Missing translation: ' + line);
  return bi(parts[0], parts[1]);
}
export function parseLessons(raw: string): Lesson[] {
  return raw.trim().split(/\n\s*\n/).map(block => {
    const lines = block.split('\n').map(l => l.trim());
    if (lines.length !== 14) throw new Error(`Invalid lesson block (${lines.length} lines): ${lines[0]}`);
    const [id, group, lab, prerequisites] = lines[0].slice(1).split('|');
    return { id, group, lab: lab as Lab, prerequisites: prerequisites ? prerequisites.split(',') : [],
      title: pair(lines[1]), definition: pair(lines[2]), intuition: pair(lines[3]), formula: lines[4],
      example: pair(lines[5]), steps: [pair(lines[6]), pair(lines[7])],
      exercise: { question: pair(lines[8]), answer: Number(lines[9]), explanation: pair(lines[10]) },
      reflection: pair(lines[11]), solution: pair(lines[12]), caution: pair(lines[13]),
    };
  });
}

export const foundationLessons = parseLessons(content);
