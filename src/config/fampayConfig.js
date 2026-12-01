// FamPay & UPI Payment Configuration
// OWNER: Rashmi Ranjan pati (Rahul Pati Play)
// FAMPAY UPI ID: rashmipati@fam

export const DEFAULT_CONFIG = {
  fampayId: 'rashmipati@fam',
  receiverName: 'Rahul Pati Play',
  currency: 'INR',
  exchangeRateUsdToInr: 83.5,
  testMode: false,
};

export const GAMES_CATALOG = [
  {
    id: 'cyber-racer',
    title: 'Cyber Highway Racer',
    category: '⭐ ₹2 Trial Special',
    description: 'High-speed synthwave highway racer! Dodge neon traffic, collect coins, and blast Nitro to 500m.',
    priceInr: 2,
    priceUsd: 0.02,
    winRewardCoins: 20,
    accentColor: '#ffe600',
    icon: '🏎️',
    badge: '⭐ ₹2 FLAGSHIP',
  },
  {
    id: 'sticky-run',
    title: 'Sticky Ninja Runner',
    category: '1D / Stick Game',
    description: 'Classic 1D stickman runner! Jump over toxic spikes, dodge obstacles, and collect coins.',
    priceInr: 10,
    priceUsd: 0.12,
    winRewardCoins: 20,
    accentColor: '#00ff66',
    icon: '🏃‍♂️',
    badge: 'Stick Game',
  },
  {
    id: 'snakes-ladders',
    title: 'Retro Snakes & Ladders',
    category: 'Classic Board Game',
    description: 'Authentic 100-cell retro board! Roll the dice, slide down snakes, climb ladders to cell 100.',
    priceInr: 25,
    priceUsd: 0.30,
    winRewardCoins: 50,
    accentColor: '#ff007f',
    icon: '🎲',
    badge: 'Big Reward (+50)',
  },
  {
    id: 'classic-snake',
    title: 'Nokia 3310 Snake',
    category: 'Retro Arcade',
    description: 'The legendary mobile game. Feed the pixel snake without crashing into walls.',
    priceInr: 10,
    priceUsd: 0.12,
    winRewardCoins: 20,
    accentColor: '#00f0ff',
    icon: '🐍',
    badge: 'Nostalgia',
  },
  {
    id: 'pong-1d',
    title: '1D Retro Pong Duel',
    category: '1D Arcade',
    description: 'The original 1972 duel! Defend your goal and score 5 points against the AI paddle.',
    priceInr: 15,
    priceUsd: 0.18,
    winRewardCoins: 20,
    accentColor: '#ffe600',
    icon: '🏓',
    badge: '1D Classic',
  },
  {
    id: 'brick-breaker',
    title: 'Neon Brick Breaker',
    category: 'Retro Arcade',
    description: 'Smash through glowing brick matrices using your bouncing ball and laser paddle.',
    priceInr: 20,
    priceUsd: 0.25,
    winRewardCoins: 50,
    accentColor: '#b026ff',
    icon: '🧱',
    badge: 'Big Reward (+50)',
  },
  {
    id: 'space-invaders',
    title: 'Pixel Space Defender',
    category: 'Retro Shoot-em-up',
    description: 'Defend Earth from marching alien invaders! Shoot cannons, dodge bombs, survive waves.',
    priceInr: 25,
    priceUsd: 0.30,
    winRewardCoins: 50,
    accentColor: '#ff6600',
    icon: '👾',
    badge: 'Big Reward (+50)',
  },
  {
    id: 'flappy-stick',
    title: 'Flappy Stick Copter',
    category: '1D Flight Runner',
    description: 'One-touch physics game. Keep the stick helicopter flying between high-voltage pillars.',
    priceInr: 15,
    priceUsd: 0.18,
    winRewardCoins: 20,
    accentColor: '#00f0ff',
    icon: '🚁',
    badge: 'Challenging',
  },
  {
    id: 'memory-match',
    title: 'Retro Pixel Memory',
    category: 'Brain & Puzzle',
    description: 'Flip retro cartridges, ghosts, and controllers to find all matching pairs before time ends.',
    priceInr: 10,
    priceUsd: 0.12,
    winRewardCoins: 20,
    accentColor: '#00ff66',
    icon: '🃏',
    badge: 'Brain Game',
  },
  {
    id: 'minesweeper',
    title: 'Classic Minesweeper',
    category: 'Retro Windows 95',
    description: 'Detect hidden landmines with mathematical precision. Flag bombs, clear safe cells.',
    priceInr: 20,
    priceUsd: 0.25,
    winRewardCoins: 50,
    accentColor: '#ff007f',
    icon: '💣',
    badge: 'Big Reward (+50)',
  },
  {
    id: 'tic-tac-toe',
    title: 'Neon Tic-Tac-Toe',
    category: '2-Player / AI Duel',
    description: 'Speedy classic Xs and Os. Beat the AI or challenge a friend in hotseat.',
    priceInr: 0,
    priceUsd: 0,
    winRewardCoins: 20,
    accentColor: '#ffe600',
    icon: '⭕',
    badge: 'FREE DEMO',
    isFreeDemo: true,
  },
];

export const SHOP_ITEMS = [
  {
    id: 'char-stick',
    name: 'Classic Stick Ninja',
    category: 'Characters',
    cost: 0,
    icon: '🏃‍♂️',
    description: 'The original iconic stick runner.',
    unlockedByDefault: true,
  },
  {
    id: 'char-cyber',
    name: 'Cyber Samurai Stick',
    category: 'Characters',
    cost: 40,
    icon: '🥷',
    description: 'Neon blade equipped stick hero with cyber glowing effects.',
    unlockedByDefault: false,
  },
  {
    id: 'char-golden',
    name: 'Golden Champion Stick',
    category: 'Characters',
    cost: 80,
    icon: '👑',
    description: 'Exclusive gold aura stick runner for elite arcade winners.',
    unlockedByDefault: false,
  },
  {
    id: 'char-astro',
    name: 'Pixel Astro Walker',
    category: 'Characters',
    cost: 120,
    icon: '🧑‍🚀',
    description: 'Space suit explorer with anti-gravity jump boost.',
    unlockedByDefault: false,
  },
  {
    id: 'sound-classic',
    name: '8-Bit Arcade Synth',
    category: 'Instruments',
    cost: 0,
    icon: '🎹',
    description: 'Original authentic 1980s coin-op synthesizers.',
    unlockedByDefault: true,
  },
  {
    id: 'sound-chiptune',
    name: 'GameBoy Chiptune FX',
    category: 'Instruments',
    cost: 30,
    icon: '📻',
    description: 'Nostalgic 4-channel handheld console bleeps & basslines.',
    unlockedByDefault: false,
  },
  {
    id: 'sound-laser',
    name: 'Electro Laser FX',
    category: 'Instruments',
    cost: 60,
    icon: '⚡',
    description: 'Futuristic hyper-charged laser audio sound pack.',
    unlockedByDefault: false,
  },
  {
    id: 'badge-rookie',
    name: 'Rahul Pati Rookie',
    category: 'Labels',
    cost: 0,
    icon: '🥉',
    description: 'Starting rank badge for new challenger players.',
    unlockedByDefault: true,
  },
  {
    id: 'badge-pro',
    name: 'Pro Gamer Label',
    category: 'Labels',
    cost: 40,
    icon: '🥈',
    description: 'Showcase your skills with the silver Pro Gamer crown.',
    unlockedByDefault: false,
  },
  {
    id: 'badge-master',
    name: 'Rahul Pati Play Champion',
    category: 'Labels',
    cost: 100,
    icon: '🥇',
    description: 'Elite prestige label displayed across all game leaderboards.',
    unlockedByDefault: false,
  },
  {
    id: 'badge-god',
    name: 'Arcade God Sovereign',
    category: 'Labels',
    cost: 200,
    icon: '💎',
    description: 'The highest tier title achievable by coin conquerors.',
    unlockedByDefault: false,
  },
];

// Official NPCI P2P & App-Specific Deep Links for PhonePe, Google Pay, FamPay, Paytm, Razorpay
export function generateUpiUrl(amountInr, gameTitle = 'Retro Arcade') {
  const cleanId = 'rashmipati@fam';
  const cleanName = encodeURIComponent('Rashmi Ranjan pati');
  const cleanNote = encodeURIComponent((gameTitle || 'Retro Arcade').replace(/[^a-zA-Z0-9]/g, '').slice(0, 16) || 'RetroArcade');
  const txnRef = `RPP${Date.now().toString().slice(-8)}`;
  const formattedAmount = Number(amountInr || 2).toFixed(2);

  // Pure NPCI P2P specification (no mc or mode=02) to guarantee zero "request type not supported" errors across all banks
  return `upi://pay?pa=${cleanId}&pn=${cleanName}&am=${formattedAmount}&cu=INR&tn=${cleanNote}&tr=${txnRef}`;
}

// Dedicated App Launchers for PhonePe, Google Pay, FamPay, Paytm, and Razorpay
export function getAppUpiUrls(amountInr, gameTitle = 'Retro Arcade') {
  const cleanId = 'rashmipati@fam';
  const cleanName = encodeURIComponent('Rashmi Ranjan pati');
  const cleanNote = encodeURIComponent((gameTitle || 'Retro Arcade').replace(/[^a-zA-Z0-9]/g, '').slice(0, 16) || 'RetroArcade');
  const txnRef = `RPP${Date.now().toString().slice(-8)}`;
  const formattedAmount = Number(amountInr || 2).toFixed(2);
  const baseParams = `pa=${cleanId}&pn=${cleanName}&am=${formattedAmount}&cu=INR&tn=${cleanNote}&tr=${txnRef}`;

  const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);

  return {
    // PhonePe: Android Intent package launcher, fallback to custom scheme
    phonepe: isAndroid
      ? `intent://pay?${baseParams}#Intent;scheme=upi;package=com.phonepe.app;end`
      : `phonepe://pay?${baseParams}`,

    // Google Pay: Android Intent package launcher for GPay India, fallback to Tez scheme
    gpay: isAndroid
      ? `intent://pay?${baseParams}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`
      : `tez://upi/pay?${baseParams}`,

    // FamPay: Android Intent package launcher for FamPay India, fallback to custom scheme
    fampay: isAndroid
      ? `intent://pay?${baseParams}#Intent;scheme=upi;package=com.fampay.in;end`
      : `fampay://pay?${baseParams}`,

    // Paytm: Android Intent package launcher for Paytm, fallback to paytmmp
    paytm: isAndroid
      ? `intent://pay?${baseParams}#Intent;scheme=upi;package=net.one97.paytm;end`
      : `paytmmp://pay?${baseParams}`,

    // Razorpay & Universal NPCI Intent: invokes system UPI chooser with all installed apps
    razorpay: `upi://pay?${baseParams}`,
    universal: `upi://pay?${baseParams}`,
  };
}
