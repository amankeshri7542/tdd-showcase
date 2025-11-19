interface PriceTagProps {
  price: number;
  currency: string;
}

export default function PriceTag({ price, currency }: PriceTagProps) {
  // Logic derived from the test requirements
  const colorClass = price > 100 ? "text-red-500" : "text-green-500";

  return (
    <div className={`font-bold text-xl ${colorClass}`}>
      {currency}{price}
    </div>
  );
}