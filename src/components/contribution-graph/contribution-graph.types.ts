export type ContributionGraphActivity = {
  /** Day of the activity as an ISO date, such as `2026-01-15`. */
  date: string;
  /** Number of activities on that day. */
  count: number;
  /** Intensity of the day, from `0` (none) to `maxLevel`. It sets the color of the block. */
  level: number;
};

export type ContributionGraphLabels = {
  /** Month names from January to December. */
  months?: Array<string>;
  /** Weekday names from Sunday to Saturday. The graph does not show them yet. */
  weekdays?: Array<string>;
  /** Text of the total. `{{count}}` and `{{year}}` are replaced with the values. */
  totalCount?: string;
  /** Texts at both ends of the legend. */
  legend?: {
    less?: string;
    more?: string;
  };
};
