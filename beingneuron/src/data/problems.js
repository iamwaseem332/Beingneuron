// Prototype problem bank for BeingNeuron — LeetCode-style ML practice.
// Each problem: id, title, difficulty, topic, tags, statement (markdown-ish),
// starterCode (Python), hints, solution, and optional quiz questions.

export const TOPICS = [
  'Foundations',
  'Linear Models',
  'Optimization',
  'Tree Ensembles',
  'Neural Networks',
  'CNNs',
  'RNNs & Sequences',
  'Transformers',
  'Regularization',
  'Evaluation',
  'Data Pipeline',
  'NLP',
]

export const PROBLEMS = [
  {
    id: 'bn-001',
    slug: 'sigmoid-output-range',
    title: 'Sigmoid Output Range',
    difficulty: 'Easy',
    topic: 'Foundations',
    acceptance: 91,
    solved: true,
    tags: ['activation', 'logistics'],
    statement: `Implement the sigmoid activation function **without** using any framework.

\`\`\`
sigma(x) = 1 / (1 + e^-x)
\`\`\`

Your function must be numerically stable: it should not overflow for large negative inputs.

**Example:**
\`\`\`
sigmoid(0)   -> 0.5
sigmoid(2)   -> 0.8808
sigmoid(-2)  -> 0.1192
\`\`\``,
    starterCode: `import math

def sigmoid(x: float) -> float:
    # your code here
    pass`,
    hints: [
      'For very negative x, e^-x explodes. Branch on the sign of x.',
      'If x >= 0: 1/(1+exp(-x)). If x < 0: exp(x)/(1+exp(x)).',
    ],
    solution: `import math

def sigmoid(x: float) -> float:
    if x >= 0:
        return 1.0 / (1.0 + math.exp(-x))
    z = math.exp(x)
    return z / (1.0 + z)`,
    quiz: [
      {
        q: 'What happens to a vanilla sigmoid implementation when x = -1000?',
        options: ['Returns 0 cleanly', 'OverflowError on exp(1000)', 'Returns NaN silently', 'Underflows to -1'],
        answer: 1,
        explain: 'e^-x becomes e^1000 which overflows float64; branch on sign to avoid it.',
      },
    ],
  },
  {
    id: 'bn-002',
    slug: 'batch-gradient-descent-linear-regression',
    title: 'Batch Gradient Descent for Linear Regression',
    difficulty: 'Medium',
    topic: 'Optimization',
    acceptance: 63,
    solved: false,
    tags: ['gradient-descent', 'regression'],
    statement: `Fit \`y = w*x + b\` with batch gradient descent.

Given arrays \`X\`, \`y\` (length n), learning rate \`lr\` and number of \`epochs\`, return the learned \`(w, b)\`.

Update rule (MSE loss):
\`\`\`
w -= lr * (2/n) * sum((pred - y) * x)
b -= lr * (2/n) * sum(pred - y)
\`\`\`

**Test:** X=[1,2,3], y=[2,4,6], lr=0.01, epochs=1000 → w≈2.0, b≈0.0 (within 0.05).`,
    starterCode: `def fit_line(X, y, lr: float, epochs: int):
    w, b = 0.0, 0.0
    # your training loop here
    return w, b`,
    hints: [
      'Compute predictions for the whole batch first, then one update per epoch.',
      'Don\'t forget the 2/n factor from d/dw of mean squared error.',
    ],
    solution: `def fit_line(X, y, lr: float, epochs: int):
    w, b = 0.0, 0.0
    n = len(X)
    for _ in range(epochs):
        preds = [w * x + b for x in X]
        errs = [p - t for p, t in zip(preds, y)]
        gw = (2 / n) * sum(e * x for e, x in zip(errs, X))
        gb = (2 / n) * sum(errs)
        w -= lr * gw
        b -= lr * gb
    return w, b`,
    quiz: [
      {
        q: 'If the loss oscillates and diverges, the most likely cause is:',
        options: ['Learning rate too small', 'Learning rate too large', 'Too many epochs', 'Batch size too large'],
        answer: 1,
        explain: 'Steps overshoot the minimum when lr is larger than roughly 2/L (L = smoothness of the loss).',
      },
    ],
  },
  {
    id: 'bn-003',
    slug: 'softmax-stability',
    title: 'Numerically Stable Softmax',
    difficulty: 'Medium',
    topic: 'Neural Networks',
    acceptance: 58,
    solved: false,
    tags: ['softmax', 'classification'],
    statement: `Implement softmax on a list of logits.

\`\`\`
softmax(z)_i = exp(z_i) / sum(exp(z_j))
\`\`\`

Must handle logits up to ±1000 without overflow, and must output probabilities that sum to 1.

**Example:** softmax([1, 2, 3]) ≈ [0.0900, 0.2447, 0.6652]`,
    starterCode: `import math

def softmax(logits):
    # your code here
    pass`,
    hints: [
      'Subtract max(logits) before exponentiating — softmax is shift-invariant.',
      'Proof: exp(z-c)/sum(exp(z-c)) = exp(-c)exp(z) / exp(-c)sum(exp(z)).',
    ],
    solution: `import math

def softmax(logits):
    m = max(logits)
    exps = [math.exp(z - m) for z in logits]
    s = sum(exps)
    return [e / s for e in exps]`,
    quiz: [],
  },
  {
    id: 'bn-004',
    slug: 'cross-entropy-from-scratch',
    title: 'Binary Cross-Entropy Loss',
    difficulty: 'Easy',
    topic: 'Evaluation',
    acceptance: 84,
    solved: true,
    tags: ['loss', 'classification'],
    statement: `Compute mean binary cross-entropy given predicted probabilities \`p\` and labels \`y ∈ {0,1}\`.

Clamp probabilities to \`[eps, 1-eps]\` with \`eps = 1e-12\` before taking logs.

**Example:** p=[0.9, 0.1], y=[1, 0] → ≈ 0.1054`,
    starterCode: `import math

def bce(p, y, eps: float = 1e-12) -> float:
    # your code here
    pass`,
    hints: ['Average of -(y*log(p) + (1-y)*log(1-p)).'],
    solution: `import math

def bce(p, y, eps: float = 1e-12) -> float:
    total = 0.0
    for pi, yi in zip(p, y):
        pi = min(max(pi, eps), 1 - eps)
        total += yi * math.log(pi) + (1 - yi) * math.log(1 - pi)
    return -total / len(p)`,
    quiz: [
      {
        q: 'Why clamp probabilities before taking the log?',
        options: ['To speed up computation', 'log(0) = -inf destroys the loss', 'To make loss positive', 'It regularizes the model'],
        answer: 1,
        explain: 'A perfectly confident wrong prediction gives log(0) → -∞; clamping keeps gradients finite.',
      },
    ],
  },
  {
    id: 'bn-005',
    slug: 'iou-box-overlap',
    title: 'Intersection over Union (IoU)',
    difficulty: 'Medium',
    topic: 'CNNs',
    acceptance: 66,
    solved: false,
    tags: ['object-detection', 'bounding-box'],
    statement: `Given two boxes as \`(x1, y1, x2, y2)\`, compute IoU = intersection area / union area.

Return 0.0 for non-overlapping boxes.

**Example:** A=(0,0,2,2), B=(1,1,3,3) → intersection 1, union 7 → IoU ≈ 0.1429`,
    starterCode: `def iou(a, b) -> float:
    # your code here
    pass`,
    hints: [
      'inter_w = max(0, min(ax2,bx2) - max(ax1,bx1)); same for height.',
      'union = area_a + area_b - intersection.',
    ],
    solution: `def iou(a, b) -> float:
    ix1, iy1 = max(a[0], b[0]), max(a[1], b[1])
    ix2, iy2 = min(a[2], b[2]), min(a[3], b[3])
    iw, ih = max(0.0, ix2 - ix1), max(0.0, iy2 - iy1)
    inter = iw * ih
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    union = area_a + area_b - inter
    return inter / union if union > 0 else 0.0`,
    quiz: [
      {
        q: 'In NMS, if two detections have IoU above the threshold you typically:',
        options: ['Keep both', 'Keep the higher-scoring one only', 'Average the boxes', 'Discard both'],
        answer: 1,
        explain: 'Non-Max Suppression suppresses lower-score overlapping duplicates.',
      },
    ],
  },
  {
    id: 'bn-006',
    slug: 'conv-out-dimensions',
    title: 'Conv Layer Output Shape',
    difficulty: 'Easy',
    topic: 'CNNs',
    acceptance: 78,
    solved: false,
    tags: ['cnn', 'shapes'],
    statement: `Compute the spatial output size of a conv layer:

\`\`\`
out = floor((in + 2*pad - kernel) / stride) + 1
\`\`\`

Write \`conv_out(in_size, kernel, stride, pad)\`.

**Example:** conv_out(32, 3, 1, 1) → 32 ; conv_out(32, 3, 2, 1) → 16`,
    starterCode: `def conv_out(in_size: int, kernel: int, stride: int, pad: int) -> int:
    # your code here
    pass`,
    hints: ['Just apply the formula — watch integer division.'],
    solution: `def conv_out(in_size, kernel, stride, pad):
    return (in_size + 2 * pad - kernel) // stride + 1`,
    quiz: [
      {
        q: 'A 3x3 conv, stride 1, padding 1 preserves spatial size because:',
        options: ['Kernel is odd', 'pad adds back exactly what the kernel consumes', 'Stride is 1', 'Channels stay constant'],
        answer: 1,
        explain: '(n + 2*1 - 3)/1 + 1 = n.',
      },
    ],
  },
  {
    id: 'bn-007',
    slug: 'attention-scores',
    title: 'Scaled Dot-Product Attention',
    difficulty: 'Hard',
    topic: 'Transformers',
    acceptance: 39,
    solved: false,
    tags: ['transformer', 'attention'],
    statement: `Implement single-head attention with numpy-free pure Python lists.

\`\`\`
Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) V
\`\`\`

Inputs: Q (n×d), K (m×d), V (m×d). Return an n×m weight matrix AND the n×d_v context vector. Reuse your stable softmax.

**Sanity check:** if all rows of K are identical, attention weights must be uniform.`,
    starterCode: `import math

def scaled_attention(Q, K, V):
    # return (weights, context)
    pass`,
    hints: [
      'Dot product each query row against each key row; scale by sqrt(d_k).',
      'Softmax each row independently, then multiply by V.',
    ],
    solution: `import math

def _softmax_row(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    s = sum(e)
    return [v / s for v in e]

def scaled_attention(Q, K, V):
    dk = len(Q[0])
    weights = []
    for q in Q:
        scores = [sum(a * b for a, b in zip(q, k)) / math.sqrt(dk) for k in K]
        weights.append(_softmax_row(scores))
    context = [[sum(w * v[j] for w, v in zip(row, V)) for j in range(len(V[0]))] for row in weights]
    return weights, context`,
    quiz: [
      {
        q: 'Why divide by sqrt(d_k)?',
        options: ['To save memory', 'Keeps dot-product variance ~1 so softmax doesn\'t saturate', 'It centers the data', 'Required for causality'],
        answer: 1,
        explain: 'With unit-variance q,k entries, q·k has variance d_k; scaling stabilizes gradients.',
      },
      {
        q: 'Causal masking is implemented by:',
        options: ['Zeroing future positions\' scores to -inf before softmax', 'Reversing the sequence', 'Doubling d_k', 'Removing the softmax'],
        answer: 0,
        explain: '-inf → probability 0 after softmax, so tokens can\'t attend to the future.',
      },
    ],
  },
  {
    id: 'bn-008',
    slug: 'train-test-leakage',
    title: 'Spot the Data Leakage',
    difficulty: 'Medium',
    topic: 'Data Pipeline',
    acceptance: 55,
    solved: false,
    tags: ['preprocessing', 'validation'],
    statement: `The following pipeline produces 99% validation accuracy but 71% in production. Fix it.

\`\`\`python
X = StandardScaler().fit_transform(full_X)
X_train, X_val = train_test_split(X, test_size=0.2)
model.fit(X_train, y_train)
\`\`\`

Rewrite \`run_pipeline\` so statistics are computed **only** on training data.`,
    starterCode: `def run_pipeline(X, y, split_fn, scaler_cls, model_cls):
    # fix the leakage here
    pass`,
    hints: [
      'fit_transform on the full dataset leaks val statistics into training features.',
      'Split FIRST, then fit the scaler on train only, transform both.',
    ],
    solution: `def run_pipeline(X, y, split_fn, scaler_cls, model_cls):
    X_train, X_val, y_train, y_val = split_fn(X, y, test_size=0.2)
    scaler = scaler_cls()
    X_train = scaler.fit_transform(X_train)   # fit on train ONLY
    X_val = scaler.transform(X_val)           # reuse train stats
    model = model_cls()
    model.fit(X_train, y_train)
    return model, scaler, X_val, y_val`,
    quiz: [
      {
        q: 'Which of these ALSO causes leakage?',
        options: [
          'Target encoding fit on the full dataset',
          'Oversampling SMOTE applied before splitting',
          'Dropping duplicate rows found in both splits',
          'All of the above',
        ],
        answer: 3,
        explain: 'Any transform that sees validation labels/rows before the split leaks information.',
      },
    ],
  },
  {
    id: 'bn-009',
    slug: 'precision-recall-f1',
    title: 'Precision, Recall & F1',
    difficulty: 'Easy',
    topic: 'Evaluation',
    acceptance: 87,
    solved: true,
    tags: ['metrics', 'classification'],
    statement: `Given \`y_true\` and \`y_pred\` (binary lists), return \`(precision, recall, f1)\`. Handle zero denominators by returning 0.0.

**Example:** TP=3, FP=1, FN=2 → P=0.75, R=0.6, F1≈0.6667`,
    starterCode: `def prf1(y_true, y_pred):
    # your code here
    pass`,
    hints: ['Count TP, FP, FN directly from the paired lists.'],
    solution: `def prf1(y_true, y_pred):
    tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
    fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
    fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
    prec = tp / (tp + fp) if tp + fp else 0.0
    rec = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * prec * rec / (prec + rec) if prec + rec else 0.0
    return prec, rec, f1`,
    quiz: [
      {
        q: 'Fraud detection needs to catch almost every fraud case. Optimize for:',
        options: ['Precision', 'Recall', 'Accuracy', 'Specificity'],
        answer: 1,
        explain: 'High recall minimizes false negatives (missed fraud), at the cost of more false alarms.',
      },
    ],
  },
  {
    id: 'bn-010',
    slug: 'overfitting-diagnosis',
    title: 'Diagnose Overfitting',
    difficulty: 'Medium',
    topic: 'Regularization',
    acceptance: 61,
    solved: false,
    tags: ['regularization', 'debugging'],
    statement: `Training loss → 0.01, validation loss → 2.3 and rising after epoch 5.

1. Name the phenomenon.
2. Implement L2 penalty added to MSE: \`loss = mse + lambda * sum(w^2)\`.
3. Which fixes help? (quiz)`,
    starterCode: `def l2_loss(y_true, y_pred, w, lam: float) -> float:
    # mse + lam * ||w||^2
    pass`,
    hints: ['MSE first, then add lam times squared weight norm.'],
    solution: `def l2_loss(y_true, y_pred, w, lam: float) -> float:
    n = len(y_true)
    mse = sum((p - t) ** 2 for p, t in zip(y_pred, y_true)) / n
    pen = lam * sum(xi * xi for xi in w)
    return mse + pen`,
    quiz: [
      {
        q: 'Which does NOT reduce overfitting?',
        options: ['Dropout', 'More training data', 'Increasing model capacity', 'Early stopping'],
        answer: 2,
        explain: 'A bigger model memorizes noise harder; the other three constrain or diversify learning.',
      },
      {
        q: 'Rising validation loss while training loss falls means:',
        options: ['Underfitting', 'Overfitting', 'Learning rate too small', 'Gradient explosion'],
        answer: 1,
        explain: 'Classic overfitting signature — stop at the valley (early stopping).',
      },
    ],
  },
  {
    id: 'bn-011',
    slug: 'backprop-two-layer',
    title: 'Backprop Through a Two-Layer Net',
    difficulty: 'Hard',
    topic: 'Neural Networks',
    acceptance: 31,
    solved: false,
    tags: ['backprop', 'autograd'],
    statement: `Network: \`x → W1 → ReLU → W2 → ŷ\`, loss = (ŷ - y)^2.

Given scalars for simplicity, implement \`backward(x, y, w1, w2)\` returning \`(dw1, dw2)\`.

**Check:** with x=2, y=1, w1=0.5, w2=-1 → h=1, ŷ=-1, dL/dw2 = 2(ŷ-y)h = -4, dL/dw1 = -4 * x = -8 (ReLU\' gate is 1 since h>0).`,
    starterCode: `def backward(x, y, w1, w2):
    # forward, then chain rule
    return dw1, dw2`,
    hints: [
      'dL/dyhat = 2(yhat - y); dL/dw2 = dL/dyhat * h.',
      'ReLU derivative is 1 when pre-activation > 0 else 0.',
    ],
    solution: `def backward(x, y, w1, w2):
    z1 = w1 * x
    h = max(0.0, z1)
    yhat = w2 * h
    dL_dyhat = 2 * (yhat - y)
    dw2 = dL_dyhat * h
    dh = dL_dyhat * w2
    dz1 = dh * (1.0 if z1 > 0 else 0.0)
    dw1 = dz1 * x
    return dw1, dw2`,
    quiz: [
      {
        q: 'If the ReLU pre-activation is negative, its local gradient is:',
        options: ['1', '0', '-1', 'undefined'],
        answer: 1,
        explain: 'Dead ReLU passes no gradient downstream — a cause of "dying" units.',
      },
    ],
  },
  {
    id: 'bn-012',
    slug: 'bagging-vs-boosting',
    title: 'Bagging vs Boosting',
    difficulty: 'Easy',
    topic: 'Tree Ensembles',
    acceptance: 80,
    solved: false,
    tags: ['random-forest', 'gbm'],
    statement: `Fill in the classifier that matches each description (quiz format), then implement weighted majority vote:

\`vote(labels, weights)\` → label with max summed weight (tie → smaller label).`,
    starterCode: `def vote(labels, weights):
    # your code here
    pass`,
    hints: ['Accumulate into a dict keyed by label.'],
    solution: `def vote(labels, weights):
    scores = {}
    for l, w in zip(labels, weights):
        scores[l] = scores.get(l, 0.0) + w
    best = min(scores, key=lambda k: (-scores[k], k))
    return best`,
    quiz: [
      {
        q: 'Random Forest is ___; Gradient Boosting is ___.',
        options: ['bagging, bagging', 'boosting, bagging', 'bagging, boosting', 'boosting, boosting'],
        answer: 2,
        explain: 'RF trains independent trees in parallel (bagging); GB fits trees sequentially to residuals (boosting).',
      },
      {
        q: 'Bagging primarily reduces:',
        options: ['Bias', 'Variance', 'Both equally', 'Neither'],
        answer: 1,
        explain: 'Averaging decorrelated models shrinks variance; boosting mostly attacks bias.',
      },
    ],
  },
  {
    id: 'bn-013',
    slug: 'tfidf-from-scratch',
    title: 'TF-IDF From Scratch',
    difficulty: 'Medium',
    topic: 'NLP',
    acceptance: 57,
    solved: false,
    tags: ['nlp', 'features'],
    statement: `Given a list of documents (strings, whitespace-tokenized, lowercased), return TF-IDF vectors per doc.

\`\`\`
tf    = count(term in doc) / len(doc)
idf   = ln(N / df)          # df = docs containing term
score = tf * idf
\`\`\`

Terms appearing in every document get idf 0.`,
    starterCode: `import math
from collections import Counter

def tfidf(docs):
    # return list of dicts {term: score}
    pass`,
    hints: ['First pass: build df counts. Second pass: compute tf*idf per doc.'],
    solution: `import math
from collections import Counter

def tfidf(docs):
    N = len(docs)
    tokenized = [d.lower().split() for d in docs]
    df = Counter()
    for toks in tokenized:
        df.update(set(toks))
    out = []
    for toks in tokenized:
        c = Counter(toks)
        vec = {}
        for t, cnt in c.items():
            tf = cnt / len(toks)
            idf = math.log(N / df[t])
            if idf != 0:
                vec[t] = tf * idf
        out.append(vec)
    return out`,
    quiz: [
      {
        q: 'Why down-weight terms with high document frequency?',
        options: ['They are typos', 'Common words carry little discriminative signal', 'They break tokenizers', 'IDF prevents overflow'],
        answer: 1,
        explain: '"the" appears everywhere — it separates nothing. IDF ≈ log(N/df) penalizes exactly that.',
      },
    ],
  },
  {
    id: 'bn-014',
    slug: 'vanishing-gradients-lstm',
    title: 'Vanishing Gradients & Gating',
    difficulty: 'Hard',
    topic: 'RNNs & Sequences',
    acceptance: 34,
    solved: false,
    tags: ['rnn', 'lstm'],
    statement: `A plain RNN with tanh fails on length-200 sequences.

1. Explain why repeated multiplication of \`diag(tanh\'(h)) · W^T\` vanishes.
2. Implement the LSTM cell forward pass for one timestep:

\`\`\`
i = sigma(Wi [h,x] + bi)   f = sigma(Wf [h,x] + bf)
g = tanh(Wg [h,x] + bg)    o = sigma(Wo [h,x] + bo)
c\' = f*c + i*g             h\' = o*tanh(c\')
\`\`\`
(Use scalar weights for the prototype.)`,
    starterCode: `import math

def lstm_cell(h, c, x, Wi, Wf, Wg, Wo, bi, bf, bg, bo):
    sig = lambda z: 1 / (1 + math.exp(-z))
    # your code here
    return h_new, c_new`,
    hints: ['The forget gate is what lets the cell preserve gradient across long horizons (f≈1 path).'],
    solution: `import math

def lstm_cell(h, c, x, Wi, Wf, Wg, Wo, bi, bf, bg, bo):
    sig = lambda z: 1 / (1 + math.exp(-z))
    hx = h + x
    i = sig(Wi * hx + bi)
    f = sig(Wf * hx + bf)
    g = math.tanh(Wg * hx + bg)
    o = sig(Wo * hx + bo)
    c_new = f * c + i * g
    h_new = o * math.tanh(c_new)
    return h_new, c_new`,
    quiz: [
      {
        q: 'Setting the forget gate bias bf initially to ~2 helps because:',
        options: ['It makes f≈1 so memory persists early in training', 'It speeds up sigmoid', 'It prevents exploding gradients', 'It initializes weights'],
        answer: 0,
        explain: 'Jozefowicz et al.: biased-to-forget-nothing cells learn long dependencies much faster.',
      },
    ],
  },
  {
    id: 'bn-015',
    slug: 'bias-variance-tradeoff',
    title: 'Bias–Variance Trade-off',
    difficulty: 'Easy',
    topic: 'Foundations',
    acceptance: 82,
    solved: false,
    tags: ['theory'],
    statement: `Decompose expected test error:

\`\`\`
E[(f - y)^2] = Bias[f]^2 + Var[f] + sigma^2
\`\`\`

Implement \`mse_decomposition(preds_per_model, target, noise_var)\` where \`preds_per_model[i][j]\` is model i\'s prediction on example j. Return (bias_sq, variance, total) averaged over examples.`,
    starterCode: `def mse_decomposition(preds_per_model, target, noise_var):
    # preds_per_model: list of lists (models x examples)
    pass`,
    hints: ['For each example: mean over models; bias = mean - target; var = mean of squared deviations from that mean.'],
    solution: `def mse_decomposition(preds_per_model, target, noise_var):
    n = len(target)
    m = len(preds_per_model)
    bias_sq = var = 0.0
    for j in range(n):
        pj = [preds_per_model[i][j] for i in range(m)]
        mean = sum(pj) / m
        bias_sq += (mean - target[j]) ** 2
        var += sum((p - mean) ** 2 for p in pj) / m
    return bias_sq / n, var / n, bias_sq / n + var / n + noise_var`,
    quiz: [
      {
        q: 'A k-nearest-neighbors classifier with k=1 has:',
        options: ['High bias, low variance', 'Low bias, high variance', 'Low both', 'High both'],
        answer: 1,
        explain: 'It memorizes the training set (no bias) but flips wildly with small data changes (huge variance).',
      },
    ],
  },
]
