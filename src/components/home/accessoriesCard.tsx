import Image from "next/image";
import Link from "next/link";

export interface Product {
  _id: string;
  productName: string;
  category: string;
  imageUrl?: string;
  imagePublicId?: string;
  boxPrice?: number | string;
  piecePrice?: number | string;
  packageQuantity?: number | string;
  pieceQuantity?: number | string;
  unit?: string;
  supplierName?: string;
  supplierPhone?: string;
  invoiceNumber?: string;
  purchaseDate?: string;
}


interface ProductsType {
  products: Product[];
}


function ProCard({ product }: { product: ProductsType }) {
  const packageQuantity = Number(product.packageQuantity) || 0;
  const pieceQuantity = Number(product.pieceQuantity) || 0;
  const totalPieces = packageQuantity * pieceQuantity;

  return (
    <article className="group w-[260px] shrink-0 overflow-hidden rounded-xl border border-[#E7E2DC] bg-white snap-start transition-shadow hover:shadow-md sm:w-[280px]">
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F5F1]">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.productName}
              fill
              unoptimized
              sizes="280px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ShoppingBag className="h-12 w-12 text-[#B8ADA3]" />
            </div>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-[#79543A]">
            {categoryNames[product.category?.toLowerCase()] ||
              product.category ||
              "Other"}
          </p>

          <Link
            href={`/products/${product._id}`}
            className="line-clamp-1 font-semibold text-[#111111] hover:text-[#79543A]"
          >
            {product.productName}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-[#77736E]">Box Price</span>
          <span className="font-semibold text-[#111111]">
            {formatPrice(product.boxPrice)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-[#77736E]">Piece Price</span>
          <span className="font-semibold text-[#111111]">
            {formatPrice(product.piecePrice)}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-[#E7E2DC] pt-3 text-xs">
          <span className="flex items-center gap-1 text-[#77736E]">
            <Package className="h-4 w-4" />
            Stock
          </span>

          <span className="font-medium text-[#79543A]">
            {packageQuantity} {product.unit || "Packages"}
          </span>
        </div>

        <p className="text-xs text-[#77736E]">Total pieces: {totalPieces}</p>
      </div>
      <div>
        {/* Order Button */}
        <Button
          type="button"
          className="flex items-center justify-center gap-2 mt-5 h-11 w-full bg-[#79543A] font-semibold text-white transition-colors hover:bg-[#5F402D]"
        >
          <ShoppingCart size={17} />
          Add To Order List
        </Button>
        {/*  */}
      </div>
    </article>
  );
}