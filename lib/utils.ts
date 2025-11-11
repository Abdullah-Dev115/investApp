import { clsx, type ClassValue } from 'clsx';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateWithTime(isoString: string, locale: string): string {
  const date = parseISO(isoString);

  const readableDateTime = format(date, 'd MMM, yyyy - hh:mma', {
    locale: locale === 'ar' ? ar : enUS,
  });

  return readableDateTime;
}
export function formatMonthYear(isoString: string, locale: string): string {
  const date = parseISO(isoString);

  const readableDateTime = format(date, 'MMM, yyyy', {
    locale: locale === 'ar' ? ar : enUS,
  });

  return readableDateTime;
}

export function formatDate(isoString: string): string {
  const date = parseISO(isoString);

  const readableDate = format(date, 'yyyy-MM-dd');

  return readableDate;
}

export function formatTime(isoString: string): string {
  const date = parseISO(isoString);

  const readableTime = format(date, 'hh:mma');

  return readableTime;
}

export const progressPercentage = (
  currentAmount: number,
  totalAmount: number,
) => {
  return Math.round((currentAmount / totalAmount) * 100);
};
