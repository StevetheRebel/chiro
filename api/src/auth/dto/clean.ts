import { Transform } from 'class-transformer';

// Runs before the checks. "  Amina@Example.com " becomes "amina@example.com",
// so one person can't hold two accounts that differ only in capitals.
export const CleanEmail = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  );

// A name made only of spaces becomes empty, and is then refused.
export const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );
