interface stats {
  id: string;
  label: string;
  value: string;
}

interface Appfeatures {
  icon: string;
  label: string;
}

interface UserReviews {
  brandname: string;
  companyname: string;
}

export const statsdata: stats[] = [
  {
    id: "1",
    label: "Company",
    value: "2000",
  },
  {
    id: "2",
    label: "Years Exp",
    value: "10",
  },
  {
    id: "3",
    label: "Hours of Digital",
    value: "800",
  },
  {
    id: "4",
    label: "In Tracked Revenue",
    value: "150",
  },
  {
    id: "5",
    label: "Company",
    value: "150M",
  },
];

export const appfeatures: Appfeatures[] = [
  { icon: "chart", label: "Lowest fees in the market" },
  { icon: "charge", label: "Fast and secure transaction" },
  { icon: "lock", label: "256-bit secure encryption " },
];

export const usersreviewlist: UserReviews[] = [
  {
    brandname: "CLAUDE",
    companyname: "ANTHROPIC",
  },
  {
    brandname: "PHANTOM",
    companyname: "WALLET APP",
  },
  {
    brandname: "METAMASK",
    companyname: "WEB3 APP",
  },
  {
    brandname: "AXOIM",
    companyname: "MEMECOIN APP",
  },
  {
    brandname: "SOLFLARE",
    companyname: "SOLANA APP",
  },
  {
    brandname: "BULLX",
    companyname: "TRADING APP",
  },
];

export const appguide: Appfeatures[] = [
  { icon: "chart", label: "Download App" },
  { icon: "charge", label: "Create a new Account" },
  { icon: "lock", label: "Start Trading" },
];
