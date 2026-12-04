import { BadRequestException } from '@nestjs/common';
import { VendorStatus } from '../generated/prisma/enums';
import { assertReviewAllowed } from './vendor-rules';

const { PENDING, APPROVED, REJECTED } = VendorStatus;

describe('assertReviewAllowed', () => {
  it('lets an admin approve a waiting application, with no note', () => {
    expect(() => assertReviewAllowed(PENDING, APPROVED)).not.toThrow();
  });

  it('lets an admin reject a waiting application with a reason', () => {
    expect(() =>
      assertReviewAllowed(PENDING, REJECTED, 'Phone number is wrong'),
    ).not.toThrow();
  });

  it('refuses a rejection with no reason', () => {
    expect(() => assertReviewAllowed(PENDING, REJECTED)).toThrow(
      BadRequestException,
    );
    expect(() => assertReviewAllowed(PENDING, REJECTED, '')).toThrow(
      BadRequestException,
    );
  });
});
