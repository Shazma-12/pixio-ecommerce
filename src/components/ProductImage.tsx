import Image from "next/image";
import ProductSwatch from "./ProductSwatch";

type ProductImageProps = {
  image?: string;
  color: string;
  accent: string;
  label: string;
  className?: string;
};

export default function ProductImage({
  image,
  color,
  accent,
  label,
  className = "",
}: ProductImageProps) {
  if (!image) {
    return (
      <ProductSwatch
        color={color}
        accent={accent}
        label={label}
        className={className}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-sm ${className}`}>
      <Image
        src={image}
        alt={label}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover"
      />
    </div>
  );
}