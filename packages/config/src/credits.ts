export const creditsConfig = {
  enabled: false,
  unitLabel: "credit",
  packages: [
    {
      id: "small",
      name: "Small",
      credits: 1000,
      price: 10,
    },
    {
      id: "growth",
      name: "Growth",
      credits: 5000,
      price: 40,
    },
  ],
} as const;

export type CreditsConfig = typeof creditsConfig;
