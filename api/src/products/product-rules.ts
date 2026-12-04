import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { VendorStatus } from '../generated/prisma/enums';

// May this vendor work with products?
// Return quietly to allow it. Throw to refuse it:
//   ForbiddenException (403): the shop is not allowed to manage products
//   NotFoundException  (404): this vendor has no such product
// "product" is left out when there is no existing product (create and list).
export function assertCanManageProduct(
  vendor: { id: number; status: VendorStatus },
  product?: { vendorId: number },
): void {
  // Check if the vendor is approved to manage products
  if (vendor.status !== VendorStatus.APPROVED) {
    throw new ForbiddenException('Vendor is not approved');
  }
  // Check if the product exists and belongs to the vendor
  if (product && product.vendorId !== vendor.id) {
    throw new NotFoundException('Product not found');
  }
}
