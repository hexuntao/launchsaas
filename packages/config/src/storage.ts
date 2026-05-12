export const storageConfig = {
  enabled: false,
  provider: "r2",
  maxUploadSizeMb: 10,
} as const;

export type StorageConfig = typeof storageConfig;
