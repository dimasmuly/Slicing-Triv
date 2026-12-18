export interface Link {
  label: string;
  href: string;
}

const triv = (path: string) => `https://triv.co.id${path}`;

export const homeUrl = triv('/id');
export const loginUrl = triv('/login');
export const registerUrl = triv('/id/register');
export const leaderboardUrl = triv('/id/tradingfest/leaderboard');
export const sideQuestUrl = 'https://bit.ly/sidequestsubmission';
export const blogUrl = 'https://blog.triv.co.id';

export const languages = [
  { code: 'id', label: 'ID', href: triv('/id/tradingfest') },
  { code: 'en', label: 'EN', href: triv('/en/tradingfest') },
];

const products: Link[] = [
  { label: 'Pulsa', href: triv('/id/home/product-pulsa') },
  { label: 'Token Listrik', href: triv('/id/home/product-token-listrik') },
  { label: 'Bayar Tagihan', href: triv('/id/home/product-tagihan') },
];

export const serviceMenu: Link[] = [{ label: 'E-currency', href: triv('/id/home/bitcoin') }, ...products];

export const menu: Link[] = [
  { label: 'Staking', href: triv('/id/staking') },
  { label: 'Market', href: triv('/id/markets/BTC_IDR') },
  { label: 'Tokenized Saham AS', href: triv('/id/stocks') },
  { label: 'Affiliate', href: triv('/id/home/affiliate') },
  { label: 'About Us', href: triv('/id/about') },
  { label: 'Blog', href: blogUrl },
  { label: 'Contact Us', href: triv('/id/home/contact-us') },
];

export const liveRate: Link = { label: 'Harga (Jual Beli)', href: triv('/id/home/liverate') };

export const footerMenus: { title: string; links: Link[] }[] = [
  { title: 'Market Price', links: [{ label: 'Live Rate', href: liveRate.href }] },
  {
    title: 'Triv Feature',
    links: [
      { label: 'Staking', href: triv('/id/staking') },
      { label: 'Market', href: triv('/id/markets/BTC_IDR') },
      { label: 'Affiliate', href: triv('/id/home/affiliate') },
      { label: 'Gift Cards', href: triv('/id/home/gift-card') },
      { label: 'Futures', href: triv('/id/futures/BTCUSDT-PERP') },
    ],
  },
  { title: 'Product', links: products },
  {
    title: 'Company',
    links: [
      { label: 'Contact Us', href: triv('/id/home/contact-us') },
      { label: 'About Us', href: triv('/id/about') },
    ],
  },
];

/** Daftar aset di footer, dibagi per kolom. */
export const footerAssets: Link[][] = [
  [
    { label: 'Paypal', href: triv('/id/home/paypal') },
    { label: 'Solana', href: triv('/id/home/solana') },
  ],
  [
    { label: 'Bitcoin', href: triv('/id/home/bitcoin') },
    { label: 'Ethereum', href: triv('/id/home/ethereum') },
    { label: 'Stellar', href: triv('/id/home/stellar') },
    { label: 'Ripple', href: triv('/id/home/ripple') },
    { label: 'Cardano', href: triv('/id/home/cardano') },
  ],
  [
    { label: 'Eos', href: triv('/id/home/eos') },
    { label: 'Dash', href: triv('/id/home/dash') },
    { label: 'Tether', href: triv('/id/home/tether') },
    { label: 'Litecoin', href: triv('/id/home/litecoin') },
    { label: 'Polkadot', href: triv('/id/home/polkadot') },
  ],
  [
    { label: 'BNB', href: triv('/id/home/bnb') },
    { label: 'DogeCoin', href: triv('/id/home/dogecoin') },
    { label: 'Chainlink', href: triv('/id/home/link') },
    { label: 'MaticPolygon', href: triv('/id/home/matic-polygon') },
  ],
  [
    { label: 'SHIBAINU', href: triv('/id/home/shibainu') },
    { label: 'AxieInfinity', href: triv('/id/home/axieinfinity') },
    { label: 'Tokenized Saham AS', href: triv('/id/stocks') },
    { label: 'Tesla Tokenized', href: triv('/id/home/tesla') },
    { label: 'SpaceX Tokenized', href: triv('/id/home/spacex') },
  ],
];

export const socials = {
  youtube: triv('/youtube'),
  facebook: 'https://www.facebook.com/Trivcoid-Triv-Indonesia-830427083739607',
  tiktok: triv('/tiktok'),
  x: triv('/twitter'),
  instagram: triv('/instagram'),
  telegram: triv('/grouptelegram'),
};
