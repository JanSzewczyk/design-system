import {
  differenceInCalendarDays,
  eachDayOfInterval,
  formatISO,
  getDay,
  getMonth,
  nextDay,
  parseISO,
  subWeeks,
  type Day as WeekDay
} from "date-fns";

import { DEFAULT_MONTH_LABELS } from "./contribution-graph.constants";
import { type ContributionGraphActivity } from "./contribution-graph.types";

export type Week = Array<ContributionGraphActivity | undefined>;

export type MonthLabel = {
  weekIndex: number;
  label: string;
  /** Month of the year from 0, since two months can share a label. */
  monthIndex: number;
};

export function fillHoles(activities: Array<ContributionGraphActivity>): Array<ContributionGraphActivity> {
  if (activities.length === 0) {
    return [];
  }

  // Sort activities by date to ensure correct date range
  const sortedActivities = [...activities].sort((a, b) => a.date.localeCompare(b.date));

  const calendar = new Map<string, ContributionGraphActivity>(activities.map((a) => [a.date, a]));

  const firstActivity = sortedActivities[0] as ContributionGraphActivity;
  const lastActivity = sortedActivities[sortedActivities.length - 1];

  if (!lastActivity) {
    return [];
  }

  return eachDayOfInterval({
    end: parseISO(lastActivity.date),
    start: parseISO(firstActivity.date)
  }).map((day) => {
    const date = formatISO(day, { representation: "date" });

    if (calendar.has(date)) {
      return calendar.get(date) as ContributionGraphActivity;
    }

    return {
      count: 0,
      date,
      level: 0
    };
  });
}

export function groupByWeeks(activities: Array<ContributionGraphActivity>, weekStart: WeekDay = 0): Array<Week> {
  if (activities.length === 0) {
    return [];
  }

  const normalizedActivities = fillHoles(activities);
  const firstActivity = normalizedActivities[0] as ContributionGraphActivity;
  const firstDate = parseISO(firstActivity.date);
  const firstCalendarDate = getDay(firstDate) === weekStart ? firstDate : subWeeks(nextDay(firstDate, weekStart), 1);

  const paddedActivities = [
    ...(new Array(differenceInCalendarDays(firstDate, firstCalendarDate)).fill(
      undefined
    ) as Array<ContributionGraphActivity>),
    ...normalizedActivities
  ];

  const numberOfWeeks = Math.ceil(paddedActivities.length / 7);

  return new Array(numberOfWeeks)
    .fill(undefined)
    .map((_, weekIndex) => paddedActivities.slice(weekIndex * 7, weekIndex * 7 + 7));
}

export function getMonthLabels(
  weeks: Array<Week>,
  monthNames: Array<string> = DEFAULT_MONTH_LABELS
): Array<MonthLabel> {
  return weeks
    .reduce<Array<MonthLabel>>((labels, week, weekIndex) => {
      const firstActivity = week.find((activity) => activity !== undefined);

      if (!firstActivity) {
        throw new Error(`Unexpected error: Week ${weekIndex + 1} is empty: [${week}].`);
      }

      const firstDate = parseISO(firstActivity.date);
      const monthIndex = getMonth(firstDate);
      const month = monthNames[monthIndex];

      if (!month) {
        const monthName = firstDate.toLocaleString("en-US", {
          month: "short"
        });
        throw new Error(`Unexpected error: undefined month label for ${monthName}.`);
      }

      const prevLabel = labels[labels.length - 1];

      if (weekIndex === 0 || !prevLabel || prevLabel.monthIndex !== monthIndex) {
        return labels.concat({ label: month, monthIndex, weekIndex });
      }

      return labels;
    }, [])
    .filter(({ weekIndex }, index, labels) => {
      const minWeeks = 3;

      if (index === 0) {
        const nextWeekIndex = labels[1]?.weekIndex ?? weeks.length;

        return nextWeekIndex - weekIndex >= minWeeks;
      }

      if (index === labels.length - 1) {
        return weeks.slice(weekIndex).length >= minWeeks;
      }

      return true;
    });
}
