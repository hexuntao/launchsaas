type PlannedApiResponseOptions = {
  methods: readonly string[];
  surface: string;
};

export function plannedApiResponse({ methods, surface }: PlannedApiResponseOptions) {
  return Response.json(
    {
      status: "planned",
      surface,
      message: `${surface} is reserved for a later LaunchSaaS v0.1 TASK and is not implemented in TASK-003.`,
    },
    {
      status: 501,
      headers: {
        Allow: methods.join(", "),
      },
    }
  );
}
