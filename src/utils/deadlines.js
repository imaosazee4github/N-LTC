import { PHASES } from './constants';

export const getCurrentPhase = () => {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const totalMinutes = hours * 60 + minutes;

  // Thursday noon = 4 * 24 * 60 + 12 * 60 = 6480 minutes from Sunday midnight
  const thursdayNoon = 4 * 24 * 60 + 12 * 60;
  const thursdayMidnight = 5 * 24 * 60; // Friday 12am
  const saturday6am = 6 * 24 * 60 + 6 * 60;

  // Calculate current time in minutes from Sunday midnight
  const currentMinutes = day * 24 * 60 + totalMinutes;

  if (currentMinutes >= thursdayNoon && currentMinutes < thursdayMidnight) {
    return PHASES.VOTING;
  } else if (currentMinutes >= thursdayMidnight && currentMinutes < saturday6am) {
    return PHASES.CLOSED;
  } else {
    return PHASES.SUBMISSION;
  }
};

export const getTimeRemaining = () => {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentMinutes = day * 24 * 60 + hours * 60 + minutes;

  const thursdayNoon = 4 * 24 * 60 + 12 * 60;
  const thursdayMidnight = 5 * 24 * 60;

  let targetMinutes;
  let label;

  if (currentMinutes < thursdayNoon) {
    targetMinutes = thursdayNoon;
    label = 'until submissions close';
  } else if (currentMinutes < thursdayMidnight) {
    targetMinutes = thursdayMidnight;
    label = 'until voting closes';
  } else {
    targetMinutes = (6 * 24 * 60 + 6 * 60) + 7 * 24 * 60; // Next Saturday 6am
    label = 'until next cycle opens';
  }

  let diff = targetMinutes - currentMinutes;
  if (diff < 0) diff += 7 * 24 * 60; // Add a week

  const hoursLeft = Math.floor(diff / 60);
  const minutesLeft = Math.floor(diff % 60);

  return { hours: hoursLeft, minutes: minutesLeft, label };
};