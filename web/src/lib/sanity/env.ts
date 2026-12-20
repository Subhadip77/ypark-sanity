function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export function sanityConfig() {
  return {
    projectId: required(
      "NEXT_PUBLIC_SANITY_PROJECT_ID",
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    ),
    dataset: required(
      "NEXT_PUBLIC_SANITY_DATASET",
      process.env.NEXT_PUBLIC_SANITY_DATASET,
    ),
    apiVersion: required(
      "NEXT_PUBLIC_SANITY_API_VERSION",
      process.env.NEXT_PUBLIC_SANITY_API_VERSION,
    ),
  };
}
