const getPreviousDate = (dateString) => {
  const date = new Date(`${dateString}T00:00:00.000Z`);

  date.setUTCDate(date.getUTCDate() - 1);

  return date.toISOString().slice(0, 10);
};

export const calculateStreak = (checkIns, today) => {
  const dates = [...new Set(checkIns)].sort();

  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  const dateSet = new Set(dates);

  let currentDate = dateSet.has(today)
    ? today
    : getPreviousDate(today);

  while (dateSet.has(currentDate)) {
    currentStreak++;
    currentDate = getPreviousDate(currentDate);
  }

  for (let i = 0; i < dates.length; i++) {
    if (i === 0) {
      tempStreak = 1;
    } else {
      const expectedDate = getPreviousDate(dates[i]);

      if (expectedDate === dates[i - 1]) {
        tempStreak++;
      } else {
        tempStreak = 1;
      }
    }

    bestStreak = Math.max(bestStreak, tempStreak);
  }

  return {
    currentStreak,
    bestStreak,
    totalCheckIns: dates.length,
  };
};