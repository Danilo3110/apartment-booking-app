import { Star } from 'lucide-react';

type Props = {
  rating: number;
  label: string;
  size?: number;
};

export default function Stars({ rating, label, size = 16 }: Props) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          aria-hidden="true"
          className={index < Math.round(rating) ? 'fill-gold text-gold' : 'fill-line text-line'}
        />
      ))}
    </span>
  );
}
