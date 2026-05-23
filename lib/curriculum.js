// lib/curriculum.js
// Single source of truth — used by the dashboard UI and the daily email API

export const TRACK_COLORS = {
  ai: '#7F77DD',
  eeg: '#1D9E75',
  circuits: '#BA7517',
};

export const TRACK_BG = {
  ai: 'rgba(127,119,221,0.12)',
  eeg: 'rgba(29,158,117,0.12)',
  circuits: 'rgba(186,117,23,0.12)',
};

export const curriculum = {
  ai: {
    label: 'AI · ML · Deep Learning',
    emoji: '🧠',
    phases: [
      {
        phase: 'Phase 1 — Foundations',
        weeks: 'Weeks 1–6',
        topics: [
          { title: 'What is Machine Learning?', desc: 'Supervised, unsupervised, reinforcement — the full map', resources: [{ l: 'StatQuest: Intro to ML', u: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI' }, { l: '3Blue1Brown: Neural Nets Ep.1', u: 'https://www.youtube.com/watch?v=aircAruvnKk' }, { l: 'Google ML Crash Course', u: 'https://developers.google.com/machine-learning/crash-course' }] },
          { title: 'Linear Algebra & Probability', desc: 'Vectors, matrices, eigenvalues; probability foundations', resources: [{ l: '3B1B: Essence of Linear Algebra', u: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' }, { l: 'Khan Academy: Statistics & Probability', u: 'https://www.khanacademy.org/math/statistics-probability' }] },
          { title: 'Gaussian / Normal Distribution', desc: 'PDF, CDF, standard normal, Z-score, properties', resources: [{ l: 'StatQuest: Normal Distribution', u: 'https://www.youtube.com/watch?v=rzFX5NWojp0' }, { l: '3B1B: Central Limit Theorem', u: 'https://www.youtube.com/watch?v=zeJD6dqJ5lo' }] },
          { title: 'Linear Regression & Cost Functions', desc: 'OLS, MSE, RSS, model assumptions, R²', resources: [{ l: 'StatQuest: Linear Regression', u: 'https://www.youtube.com/watch?v=7ArmBVF2dCs' }, { l: 'Andrew Ng: Linear Regression (Coursera)', u: 'https://www.coursera.org/learn/machine-learning' }] },
          { title: 'Gradient Descent', desc: 'Batch GD, SGD, mini-batch; learning rate; convergence', resources: [{ l: '3B1B: Gradient Descent', u: 'https://www.youtube.com/watch?v=IHZwWFHWa-w' }, { l: 'StatQuest: Gradient Descent step-by-step', u: 'https://www.youtube.com/watch?v=sDv4f4s2SB8' }] },
          { title: 'Logistic Regression & Classification', desc: 'Sigmoid, binary cross-entropy, decision boundary', resources: [{ l: 'StatQuest: Logistic Regression', u: 'https://www.youtube.com/watch?v=yIYKR4sgzI8' }, { l: 'Andrew Ng: Classification deep-dive', u: 'https://www.coursera.org/learn/machine-learning' }] },
        ],
      },
      {
        phase: 'Phase 2 — Core ML',
        weeks: 'Weeks 7–12',
        topics: [
          { title: 'Decision Trees & Random Forests', desc: 'Gini impurity, entropy, bagging, feature importance', resources: [{ l: 'StatQuest: Decision Trees', u: 'https://www.youtube.com/watch?v=_L39rN6gz7Y' }, { l: 'StatQuest: Random Forests', u: 'https://www.youtube.com/watch?v=J4Wdy0Wc_xQ' }] },
          { title: 'SVMs & Kernel Methods', desc: 'Margin, support vectors, kernel trick, soft-margin SVM', resources: [{ l: 'StatQuest: SVMs', u: 'https://www.youtube.com/watch?v=efR1C6CvhmE' }, { l: 'MIT 6.034: Kernel Methods', u: 'https://www.youtube.com/watch?v=_PwhiWxHK8o' }] },
          { title: 'k-NN & k-Means Clustering', desc: 'Distance metrics, elbow method, silhouette score', resources: [{ l: 'StatQuest: k-Means', u: 'https://www.youtube.com/watch?v=4b5d3muPQmA' }, { l: 'StatQuest: k-NN', u: 'https://www.youtube.com/watch?v=HVXime0nQeI' }] },
          { title: 'Bayesian Methods', desc: "Bayes theorem, prior/posterior, Naive Bayes classifier", resources: [{ l: '3B1B: Bayes Theorem', u: 'https://www.youtube.com/watch?v=HZGCoVF3YvM' }, { l: 'StatQuest: Naive Bayes', u: 'https://www.youtube.com/watch?v=O2L2Uv9pdDA' }] },
          { title: 'Regularization', desc: 'L1 (Lasso), L2 (Ridge), Elastic Net; overfitting control', resources: [{ l: 'StatQuest: Regularization', u: 'https://www.youtube.com/watch?v=Q81RR3yKn30' }, { l: 'Andrew Ng: Regularization deep dive', u: 'https://www.coursera.org/learn/machine-learning' }] },
          { title: 'Model Evaluation', desc: 'Cross-validation, bias-variance tradeoff, ROC-AUC, F1', resources: [{ l: 'StatQuest: Cross-validation', u: 'https://www.youtube.com/watch?v=fSytzGwwBVw' }, { l: 'StatQuest: Bias-variance tradeoff', u: 'https://www.youtube.com/watch?v=EuBBz3bI-aA' }] },
        ],
      },
      {
        phase: 'Phase 3 — Deep Learning',
        weeks: 'Weeks 13–18',
        topics: [
          { title: 'Neural Networks', desc: 'Perceptrons, activation functions (ReLU, tanh, sigmoid), forward pass', resources: [{ l: '3B1B: Neural Networks series', u: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi' }, { l: 'Karpathy: micrograd — backprop from zero', u: 'https://www.youtube.com/watch?v=VMj-3S1tku0' }] },
          { title: 'Backpropagation', desc: 'Chain rule, computing gradients, weight update algorithm', resources: [{ l: '3B1B: Backpropagation', u: 'https://www.youtube.com/watch?v=Ilg3gGewQ5U' }, { l: 'Karpathy: backprop ninja', u: 'https://www.youtube.com/watch?v=q8SA3rM6ckI' }] },
          { title: 'Convolutional Neural Networks', desc: 'Filters, pooling, receptive fields; AlexNet → ResNet', resources: [{ l: 'Karpathy: CNNs (cs231n)', u: 'https://cs231n.github.io/convolutional-networks/' }, { l: '3B1B: What is a convolution?', u: 'https://www.youtube.com/watch?v=KuXjwB4LzSA' }] },
          { title: 'RNNs & LSTMs', desc: 'Vanishing gradient, LSTM gates, GRU, sequence modeling', resources: [{ l: 'Karpathy: Unreasonable Effectiveness of RNNs', u: 'https://karpathy.github.io/2015/05/21/rnn-effectiveness/' }, { l: 'StatQuest: LSTM', u: 'https://www.youtube.com/watch?v=YCzL96nL7j0' }] },
          { title: 'Transformers & Attention', desc: 'Self-attention, multi-head attention, positional encoding', resources: [{ l: '3B1B: Attention mechanism', u: 'https://www.youtube.com/watch?v=eMlx5fFNoYc' }, { l: 'The Illustrated Transformer (Jay Alammar)', u: 'https://jalammar.github.io/illustrated-transformer/' }] },
          { title: 'Batch Norm, Dropout & Training Tricks', desc: 'Training stability, regularization in deep networks', resources: [{ l: 'Karpathy: Building makemore (BatchNorm)', u: 'https://www.youtube.com/watch?v=P6sfmUTpUmc' }, { l: 'Andrew Ng: Dropout regularization', u: 'https://www.coursera.org/learn/deep-neural-network' }] },
        ],
      },
      {
        phase: 'Phase 4 — Advanced Topics',
        weeks: 'Weeks 19–24',
        topics: [
          { title: 'GANs', desc: 'Generator vs discriminator, adversarial training, mode collapse', resources: [{ l: 'Computerphile: How GANs work', u: 'https://www.youtube.com/watch?v=Sw9r8CL98N0' }, { l: 'Original GAN paper (arXiv)', u: 'https://arxiv.org/abs/1406.2661' }] },
          { title: 'Gaussian Processes', desc: 'Kernel functions, Bayesian regression, uncertainty quantification', resources: [{ l: 'Richard Turner: GPs (Cambridge)', u: 'https://www.youtube.com/watch?v=92-98SYOdlY' }, { l: 'Distill.pub: Visual exploration of GPs', u: 'https://distill.pub/2019/visual-exploration-gaussian-processes/' }] },
          { title: 'Convergence Theory', desc: 'Convexity, loss landscapes, saddle points, learning rate schedules', resources: [{ l: 'Loss landscape paper (Li et al.)', u: 'https://arxiv.org/abs/1712.09913' }, { l: 'Deep Learning book: Optimization (Goodfellow)', u: 'https://www.deeplearningbook.org/contents/optimization.html' }] },
          { title: 'Reinforcement Learning', desc: 'MDPs, Q-learning, policy gradients, PPO', resources: [{ l: 'David Silver RL Course (DeepMind)', u: 'https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ' }, { l: 'Spinning Up in Deep RL (OpenAI)', u: 'https://spinningup.openai.com/' }] },
          { title: 'Variational Autoencoders', desc: 'Latent space, ELBO loss, reparameterization trick', resources: [{ l: 'Arxiv Insights: VAEs explained', u: 'https://www.youtube.com/watch?v=9zKuYvjFFS8' }, { l: 'Original VAE paper (Kingma & Welling)', u: 'https://arxiv.org/abs/1312.6114' }] },
          { title: 'Capstone: Build from Scratch', desc: 'Pure NumPy neural net → train on MNIST, document everything', resources: [{ l: 'Karpathy: makemore series (full)', u: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ' }, { l: 'Kaggle: MNIST competition', u: 'https://www.kaggle.com/c/digit-recognizer' }] },
        ],
      },
    ],
  },
  eeg: {
    label: 'EEG & Brain-Computer Interface',
    emoji: '〜',
    phases: [
      {
        phase: 'Phase 1 — Fundamentals',
        weeks: 'Weeks 1–6',
        topics: [
          { title: 'What is EEG?', desc: 'Neurophysiology basics, history, cortical generators, clinical vs research', resources: [{ l: 'NPTEL: EEG basics lecture', u: 'https://www.youtube.com/watch?v=XMizSSOejg0' }, { l: 'MIT OpenCourseWare: Neuroscience', u: 'https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/' }] },
          { title: 'Brain Waves', desc: 'Delta <4Hz · Theta 4-8Hz · Alpha 8-12Hz · Beta 12-30Hz · Gamma >30Hz', resources: [{ l: 'EEG Frequency Bands Explained', u: 'https://www.youtube.com/watch?v=tybOi4hjZFQ' }, { l: 'Neuroscience fundamentals overview', u: 'https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/' }] },
          { title: 'EEG Hardware', desc: 'Active vs passive electrodes, wet vs dry, amplifier specs & SNR', resources: [{ l: 'OpenBCI: complete documentation', u: 'https://docs.openbci.com/' }, { l: 'Brain Products: hardware guide', u: 'https://www.brainproducts.com/support-resources/' }] },
          { title: '10-20 Electrode System', desc: 'Placement, naming convention, referencing schemes (avg ref, linked mastoids)', resources: [{ l: '10-20 system tutorial (YouTube)', u: 'https://www.youtube.com/watch?v=4GaKSFkKHPw' }, { l: 'Biosemi electrode placement', u: 'https://www.biosemi.com/headcap.htm' }] },
          { title: 'Data Acquisition', desc: 'Sampling rate, Nyquist theorem, ADC, file formats (EDF, BDF, FIF)', resources: [{ l: 'MNE-Python: Raw data structures', u: 'https://mne.tools/stable/auto_tutorials/raw/10_raw_overview.html' }, { l: 'EEG data acquisition overview', u: 'https://www.youtube.com/watch?v=qEaVX98WMOE' }] },
          { title: 'Impedance, Grounding & SNR', desc: 'Skin-electrode interface, common-mode rejection, noise sources', resources: [{ l: 'EEGLAB: preprocessing intro', u: 'https://eeglab.org/tutorials/ConceptsGuide/Data_Structures.html' }, { l: 'Electrical noise in EEG recordings', u: 'https://www.youtube.com/watch?v=ENlo2s4BPOU' }] },
        ],
      },
      {
        phase: 'Phase 2 — Signal Processing',
        weeks: 'Weeks 7–12',
        topics: [
          { title: 'Filtering', desc: 'Bandpass, highpass, notch (50/60Hz); FIR vs IIR; zero-phase filtering', resources: [{ l: 'MNE-Python: Filtering tutorial', u: 'https://mne.tools/stable/auto_tutorials/preprocessing/25_background_filtering.html' }, { l: 'Mike X Cohen: EEG signal processing', u: 'https://www.youtube.com/@mikexcohen1' }] },
          { title: 'Artifact Removal', desc: 'Eye blink (EOG), muscle (EMG), electrode pop — detection & rejection', resources: [{ l: 'MNE: Artifact correction overview', u: 'https://mne.tools/stable/auto_tutorials/preprocessing/10_preprocessing_overview.html' }, { l: 'EEGLAB: Artifact rejection tutorial', u: 'https://eeglab.org/tutorials/06_RejectArtifacts/' }] },
          { title: 'ICA — Independent Component Analysis', desc: 'Decomposing mixed signals, identifying & removing artifact components', resources: [{ l: 'MNE: ICA for artifact removal', u: 'https://mne.tools/stable/auto_tutorials/preprocessing/40_artifact_correction_ica.html' }, { l: 'StatQuest: ICA explained', u: 'https://www.youtube.com/watch?v=2WY7wCghSVI' }] },
          { title: 'FFT & Power Spectral Density', desc: 'PSD, periodogram, Welch method, spectral leakage, windowing', resources: [{ l: '3B1B: Fourier Transform visual', u: 'https://www.youtube.com/watch?v=spUNpyF58BY' }, { l: 'Mike X Cohen: Spectral analysis for EEG', u: 'https://www.youtube.com/@mikexcohen1' }] },
          { title: 'Wavelet Transforms', desc: 'Time-frequency analysis, Morlet wavelet, scalograms', resources: [{ l: 'Wavelet Transform explained visually', u: 'https://www.youtube.com/watch?v=CnjId3KKl0I' }, { l: 'Mike X Cohen: Wavelets in EEG', u: 'https://www.youtube.com/@mikexcohen1' }] },
          { title: 'Event-Related Potentials (ERPs)', desc: 'P300, N200, N400; averaging, baseline correction, ERP components', resources: [{ l: 'MNE: ERP tutorial', u: 'https://mne.tools/stable/auto_tutorials/evoked/10_evoked_overview.html' }, { l: 'Steve Luck: ERP bootcamp', u: 'https://erpinfo.org/erp-bootcamp' }] },
        ],
      },
      {
        phase: 'Phase 3 — ML for EEG',
        weeks: 'Weeks 13–18',
        topics: [
          { title: 'Feature Extraction', desc: 'Band power, coherence, Hjorth parameters, CSP (common spatial patterns)', resources: [{ l: 'MNE: CSP for motor imagery', u: 'https://mne.tools/stable/auto_examples/decoding/decoding_csp_eeg.html' }, { l: 'MOABB: BCI benchmarking library', u: 'https://neurotechx.github.io/moabb/' }] },
          { title: 'Source Localization', desc: 'Dipole fitting, LORETA, beamforming, lead-field matrix', resources: [{ l: 'MNE: Source estimation tutorial', u: 'https://mne.tools/stable/auto_tutorials/inverse/30_mne_dspm_loreta.html' }, { l: 'Brainstorm: source localization', u: 'https://neuroimage.usc.edu/brainstorm/' }] },
          { title: 'ML Classification for EEG', desc: 'LDA, SVM, Random Forest for BCI; evaluation with MOABB', resources: [{ l: 'Braindecode: ML for EEG', u: 'https://braindecode.org/' }, { l: 'MOABB: reproducible BCI research', u: 'https://neurotechx.github.io/moabb/' }] },
          { title: 'Deep Learning for EEG', desc: 'EEGNet, ShallowConvNet, DeepConvNet; transfer learning across subjects', resources: [{ l: 'EEGNet paper (arXiv 1611.08024)', u: 'https://arxiv.org/abs/1611.08024' }, { l: 'Braindecode: DL model examples', u: 'https://braindecode.org/stable/auto_examples/index.html' }] },
          { title: 'BCI Paradigms', desc: 'Motor imagery, P300 speller, SSVEP, ERN-based BCI systems', resources: [{ l: 'BCI Competition IV datasets', u: 'https://www.bbci.de/competition/iv/' }, { l: 'OpenBCI: building a real BCI', u: 'https://docs.openbci.com/' }] },
          { title: 'Real-time EEG Pipelines', desc: 'LSL streaming, online classification, latency optimization', resources: [{ l: 'Lab Streaming Layer (LSL)', u: 'https://labstreaminglayer.org/' }, { l: 'MNE Realtime module', u: 'https://mne.tools/mne-realtime/' }] },
        ],
      },
      {
        phase: 'Phase 4 — EEG-to-Speech & Visualization',
        weeks: 'Weeks 19–24',
        topics: [
          { title: 'EEG-to-Speech: State of the Art', desc: 'Imagined speech, inner speech decoding, synthesis literature review', resources: [{ l: 'DeWave paper (arXiv 2309.14030)', u: 'https://arxiv.org/abs/2309.14030' }, { l: 'EEG-to-speech survey (arXiv)', u: 'https://arxiv.org/abs/2010.14012' }] },
          { title: 'EEG-to-Speech Models', desc: 'Encoder-decoder, seq2seq; diffusion-based speech synthesis from EEG', resources: [{ l: 'Brain2Char paper (arXiv 2011.02172)', u: 'https://arxiv.org/abs/2011.02172' }, { l: 'arXiv: EEG speech decoding', u: 'https://arxiv.org/search/?searchtype=all&query=EEG+speech+decoding' }] },
          { title: 'Topographic Maps', desc: 'Scalp interpolation, topoplot, animated topomaps in Python', resources: [{ l: 'MNE: Visualizing evoked data', u: 'https://mne.tools/stable/auto_tutorials/evoked/20_visualize_evoked.html' }, { l: 'EEGLAB: topoplot tutorial', u: 'https://eeglab.org/tutorials/04_Import/Channel_Locations.html' }] },
          { title: 'EEG Visualization Tools', desc: 'MNE-Python, EEGLAB, BrainStorm; building interactive dashboards', resources: [{ l: 'MNE-Python complete docs', u: 'https://mne.tools/stable/' }, { l: 'Brainstorm toolbox', u: 'https://neuroimage.usc.edu/brainstorm/' }] },
          { title: 'Open EEG Datasets', desc: 'PhysioNet, BCICIV, DREAMER, OpenNeuro — where to get real data', resources: [{ l: 'PhysioNet EEG database', u: 'https://physionet.org/about/database/' }, { l: 'OpenNeuro (BIDS datasets)', u: 'https://openneuro.org/' }] },
          { title: 'Capstone: End-to-End EEG Project', desc: 'Acquire → filter → classify → visualize → deploy', resources: [{ l: 'MNE: Full BCI decoding tutorial', u: 'https://mne.tools/stable/auto_tutorials/decoding/30_mne_decoding.html' }, { l: 'OpenBCI: getting started guide', u: 'https://docs.openbci.com/' }] },
        ],
      },
    ],
  },
  circuits: {
    label: 'Electric Circuits',
    emoji: '⚡',
    phases: [
      {
        phase: 'Phase 1 — Fundamentals',
        weeks: 'Weeks 1–6',
        topics: [
          { title: 'Charge, Current, Voltage & Power', desc: 'SI units, passive sign convention, energy W = Pt', resources: [{ l: 'Neso Academy: Introduction to circuits', u: 'https://www.youtube.com/watch?v=4g6rMw_Opm8' }, { l: 'All About Electronics: basics playlist', u: 'https://www.youtube.com/@AllAboutElectronics' }] },
          { title: "Ohm's Law & Conductance", desc: 'V = IR, G = 1/R, I-V characteristics, power dissipation P = I²R', resources: [{ l: "Organic Chemistry Tutor: Ohm's Law", u: 'https://www.youtube.com/watch?v=HsLLq6Rm5tU' }, { l: "Neso Academy: Ohm's Law", u: 'https://www.youtube.com/watch?v=LVBxUlYz1WU' }] },
          { title: 'Resistivity & Material Properties', desc: 'ρ, temperature coefficient α, conductors vs insulators vs semiconductors', resources: [{ l: 'Michel van Biezen: Resistivity lectures', u: 'https://www.youtube.com/@MichelvanBiezen' }, { l: 'Engineering Mindset: Resistivity', u: 'https://www.youtube.com/@theengineeringmindset' }] },
          { title: 'Series & Parallel Resistors', desc: 'Req, voltage divider rule, current divider rule', resources: [{ l: 'Organic Chemistry Tutor: Series & Parallel', u: 'https://www.youtube.com/watch?v=M_m6-WxWCAs' }, { l: 'Khan Academy: Circuit analysis', u: 'https://www.khanacademy.org/science/physics/circuits-topic' }] },
          { title: "KCL — Kirchhoff's Current Law", desc: 'Node equations, current conservation, supernode technique', resources: [{ l: 'Neso Academy: KCL', u: 'https://www.youtube.com/watch?v=xG6Tq_ENJKA' }, { l: 'Michel van Biezen: KCL problems', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: "KVL — Kirchhoff's Voltage Law", desc: 'Loop equations, polarity signs, dependent voltage/current sources', resources: [{ l: 'Neso Academy: KVL', u: 'https://www.youtube.com/watch?v=ysHMRFvDrNo' }, { l: 'Organic Chemistry Tutor: KVL examples', u: 'https://www.youtube.com/watch?v=9CPKV9FLMmI' }] },
        ],
      },
      {
        phase: 'Phase 2 — Circuit Analysis',
        weeks: 'Weeks 7–12',
        topics: [
          { title: 'Nodal Analysis', desc: 'Node voltages, reference node, supernode formulation', resources: [{ l: 'Neso Academy: Nodal Analysis', u: 'https://www.youtube.com/watch?v=HFQZ65MIheI' }, { l: 'Organic Chemistry Tutor: Node voltage method', u: 'https://www.youtube.com/watch?v=HbYiAfoPGgk' }] },
          { title: 'Mesh Analysis', desc: 'Mesh currents, supermesh, planar vs non-planar circuits', resources: [{ l: 'Neso Academy: Mesh Analysis', u: 'https://www.youtube.com/watch?v=8yl6HNbFleQ' }, { l: 'Michel van Biezen: Mesh current method', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: 'Superposition Theorem', desc: 'One source active at a time; deactivating voltage/current sources correctly', resources: [{ l: 'Neso Academy: Superposition Theorem', u: 'https://www.youtube.com/watch?v=RUB-Cp6r_04' }, { l: 'Organic Chemistry Tutor: Superposition', u: 'https://www.youtube.com/watch?v=7_QQ4E1FqsM' }] },
          { title: "Thevenin's Theorem", desc: 'Vth, Rth, open-circuit voltage, test source method', resources: [{ l: "Neso Academy: Thevenin's Theorem", u: 'https://www.youtube.com/watch?v=GILbWR4WDpA' }, { l: 'Organic Chemistry Tutor: Thevenin', u: 'https://www.youtube.com/watch?v=3k-XhD_DxXE' }] },
          { title: "Norton's Theorem", desc: 'IN, RN, Thevenin–Norton conversion, equivalence', resources: [{ l: "Neso Academy: Norton's Theorem", u: 'https://www.youtube.com/watch?v=Jdl1hJNS70A' }, { l: "All About Electronics: Norton's", u: 'https://www.youtube.com/@AllAboutElectronics' }] },
          { title: 'Maximum Power Transfer', desc: 'Load resistance matching, efficiency η vs power delivered', resources: [{ l: 'Neso Academy: Maximum Power Transfer', u: 'https://www.youtube.com/watch?v=q1OUBV3-NJ0' }, { l: 'Michel van Biezen: Max power problems', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
        ],
      },
      {
        phase: 'Phase 3 — Energy Storage & DC Transients',
        weeks: 'Weeks 13–18',
        topics: [
          { title: 'Capacitors', desc: 'C = Q/V, energy ½CV², series/parallel, dielectric effect', resources: [{ l: 'Neso Academy: Capacitors', u: 'https://www.youtube.com/watch?v=Gfmzih3cjt0' }, { l: 'Engineering Mindset: Capacitors explained', u: 'https://www.youtube.com/@theengineeringmindset' }] },
          { title: 'Inductors & Inductance', desc: "Faraday's law, L = NΦ/I, energy ½LI², mutual inductance", resources: [{ l: 'Neso Academy: Inductors', u: 'https://www.youtube.com/watch?v=5kEzTyxz1AU' }, { l: 'Engineering Mindset: Inductors explained', u: 'https://www.youtube.com/@theengineeringmindset' }] },
          { title: 'RC Circuits — Transient Response', desc: 'Time constant τ = RC, natural response, step response, charging curve', resources: [{ l: 'Neso Academy: RC transient response', u: 'https://www.youtube.com/watch?v=Lp_mBJ_eexk' }, { l: 'Michel van Biezen: RC circuits', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: 'RL Circuits — Transient Response', desc: 'Time constant τ = L/R, energy stored, switching transients', resources: [{ l: 'Neso Academy: RL transient response', u: 'https://www.youtube.com/watch?v=o3wQB0mFRio' }, { l: 'Organic Chemistry Tutor: RL circuits', u: 'https://www.youtube.com/watch?v=Z7MjvFdgHzU' }] },
          { title: 'RLC Circuits & Resonance', desc: 'ω₀ = 1/√LC, damping ratio ζ, underdamped/overdamped/critical response', resources: [{ l: 'Neso Academy: Series RLC circuits', u: 'https://www.youtube.com/watch?v=WX2tLigsWA8' }, { l: 'Michel van Biezen: RLC resonance', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: 'Second-Order Differential Equations', desc: 'Characteristic equation, homogeneous + particular solutions for circuits', resources: [{ l: 'Organic Chemistry Tutor: 2nd-order ODEs', u: 'https://www.youtube.com/watch?v=UFWAu8Ptth0' }, { l: 'Khan Academy: Differential Equations', u: 'https://www.khanacademy.org/math/differential-equations' }] },
        ],
      },
      {
        phase: 'Phase 4 — AC Circuits',
        weeks: 'Weeks 19–24',
        topics: [
          { title: 'AC Fundamentals & Sinusoids', desc: 'Amplitude, frequency, phase angle, RMS vs peak values', resources: [{ l: 'Neso Academy: AC fundamentals', u: 'https://www.youtube.com/watch?v=I1HiZItf-yo' }, { l: 'Organic Chemistry Tutor: AC circuits intro', u: 'https://www.youtube.com/watch?v=6gbPZMJwBo4' }] },
          { title: 'Phasors', desc: "Phasor representation, rotating vector, Euler's formula, phasor diagrams", resources: [{ l: 'Neso Academy: Phasors', u: 'https://www.youtube.com/watch?v=FCNHN7B9iDM' }, { l: 'Michel van Biezen: Phasor analysis', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: 'Impedance & Admittance', desc: 'Z = R + jX, XL = ωL, XC = 1/ωC, complex admittance Y = 1/Z', resources: [{ l: 'Neso Academy: Impedance', u: 'https://www.youtube.com/watch?v=AYTBSH-qfTk' }, { l: 'All About Electronics: Impedance', u: 'https://www.youtube.com/@AllAboutElectronics' }] },
          { title: 'AC Circuit Analysis', desc: 'Nodal & mesh analysis in phasor domain, AC Thevenin/Norton', resources: [{ l: 'Neso Academy: AC circuit analysis', u: 'https://www.youtube.com/watch?v=Y-1wg9fArBo' }, { l: 'Michel van Biezen: AC analysis problems', u: 'https://www.youtube.com/@MichelvanBiezen' }] },
          { title: 'AC Power Analysis', desc: 'Instantaneous, average (real P), reactive (Q), apparent (S); power triangle', resources: [{ l: 'Neso Academy: AC power analysis', u: 'https://www.youtube.com/watch?v=gJZCUCPVLDg' }, { l: 'Organic Chemistry Tutor: Power factor', u: 'https://www.youtube.com/watch?v=GVRcBjDVGiw' }] },
          { title: 'Power Factor Correction', desc: 'Capacitor banks, kVAR correction, three-phase circuits introduction', resources: [{ l: 'Engineering Mindset: Power factor correction', u: 'https://www.youtube.com/@theengineeringmindset' }, { l: 'Neso Academy: Three-phase circuits', u: 'https://www.youtube.com/watch?v=wbfVzMTOKXM' }] },
        ],
      },
    ],
  },
};

// Weekly schedule: 0 = Sunday
export const weeklySchedule = [
  { day: 'Sunday',    type: 'rest',     label: 'Rest & Light Review',           note: 'Reflect on the week. Light revision only.' },
  { day: 'Monday',   type: 'study',    track: 'ai',       label: 'AI · ML · Deep Learning',    note: 'Gradient descent, models, theory' },
  { day: 'Tuesday',  type: 'code',     label: 'Coding Challenge Day',          note: 'LeetCode / HackerRank — 1 focused hour' },
  { day: 'Wednesday',type: 'study',    track: 'eeg',      label: 'EEG & BCI Session',          note: 'Signals, filtering, BCI concepts' },
  { day: 'Thursday', type: 'code',     label: 'Coding Challenge Day',          note: 'LeetCode / project work — 1 focused hour' },
  { day: 'Friday',   type: 'study',    track: 'circuits', label: 'Electric Circuits Session',  note: 'KCL/KVL, Thevenin, AC analysis' },
  { day: 'Saturday', type: 'flex',     label: 'Flex / Deep Project Day',       note: 'Extend a session or build something real' },
];

export const codingChallenges = [
  { level: 'Foundation', color: '#1D9E75', items: [
    { label: 'HackerRank: Python track', desc: '30 Days of Code + Python domain challenges', url: 'https://www.hackerrank.com/domains/python' },
    { label: 'LeetCode Easy — Arrays & Strings', desc: 'Two Sum, Best Time to Buy, Valid Parentheses', url: 'https://leetcode.com/problemset/?difficulty=Easy&topicSlugs=array' },
  ]},
  { level: 'Intermediate', color: '#378ADD', items: [
    { label: 'LeetCode: Sliding Window', desc: 'Max subarray, minimum window substring', url: 'https://leetcode.com/tag/sliding-window/' },
    { label: 'LeetCode: Trees & Graphs', desc: 'BFS, DFS, binary trees, topological sort', url: 'https://leetcode.com/tag/tree/' },
    { label: 'LeetCode: Dynamic Programming', desc: 'Memoization, tabulation, classic DP problems', url: 'https://leetcode.com/tag/dynamic-programming/' },
  ]},
  { level: 'Advanced', color: '#D4537E', items: [
    { label: 'LeetCode: Blind 75', desc: 'The 75 most essential coding interview problems', url: 'https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions' },
    { label: 'HackerRank: Problem Solving (Hard)', desc: 'Hard algorithmic challenges — graph theory, data structures', url: 'https://www.hackerrank.com/domains/algorithms' },
  ]},
  { level: 'Projects', color: '#BA7517', items: [
    { label: 'Build: Neural Net from scratch', desc: 'Pure NumPy — implement, train on MNIST, document', url: 'https://www.kaggle.com/c/digit-recognizer' },
    { label: 'Build: EEG Motor Imagery Classifier', desc: 'MNE-Python → preprocess → CSP → SVM/EEGNet', url: 'https://mne.tools/stable/auto_tutorials/decoding/30_mne_decoding.html' },
    { label: 'Build: Circuit Transient Simulator', desc: 'Python simulation of RC/RL/RLC transient responses', url: 'https://www.scipy.org/' },
  ]},
];
