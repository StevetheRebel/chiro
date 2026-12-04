import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { VendorStatus } from '../generated/prisma/enums';
import { assertCanManageProduct } from './product-rules';

const shop = (status: VendorStatus) => ({ id: 1, status });

describe('assertCanManageProduct', () => {
  it('allows an approved vendor to create or list', () => {
    expect(() =>
      assertCanManageProduct(shop(VendorStatus.APPROVED)),
    ).not.toThrow();
  });

  it('allows an approved vendor to change their own product', () => {
    expect(() =>
      assertCanManageProduct(shop(VendorStatus.APPROVED), { vendorId: 1 }),
    ).not.toThrow();
  });

  it.each([VendorStatus.PENDING, VendorStatus.REJECTED])(
    'refuses a %s vendor, even for their own product',
    (status) => {
      expect(() => assertCanManageProduct(shop(status))).toThrow(
        ForbiddenException,
      );
      expect(() =>
        assertCanManageProduct(shop(status), { vendorId: 1 }),
      ).toThrow(ForbiddenException);
    },
  );

  it("hides another vendor's product", () => {
    expect(() =>
      assertCanManageProduct(shop(VendorStatus.APPROVED), { vendorId: 2 }),
    ).toThrow(NotFoundException);
  });
});
