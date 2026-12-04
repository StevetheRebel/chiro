import { BadRequestException, ConflictException } from '@nestjs/common';
import { VendorStatus } from '../generated/prisma/enums';

// May an admin move a vendor from "current" to "next"?
// Return quietly to allow it. Throw to refuse it:
//   ConflictException   (409): this change isn't allowed from the current status
//   BadRequestException (400): something is missing from the request
// "next" is always APPROVED or REJECTED. "reviewNote" is already trimmed.

export function assertReviewAllowed(
  current: VendorStatus,
  next: VendorStatus,
  reviewNote?: string,
): void {
  if (current === VendorStatus.PENDING && next === VendorStatus.APPROVED) {
    return; // no review note is required for approval
  } else if (
    current === VendorStatus.PENDING &&
    next === VendorStatus.REJECTED
  ) {
    if (!reviewNote) {
      throw new BadRequestException('Missing review note for rejection');
    }
  } else {
    throw new ConflictException(
      `Cannot change vendor status from ${current} to ${next}`,
    );
  }
}
