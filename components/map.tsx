import { business } from "@/lib/data";

export function MapEmbed({
  className = "",
}: {
  className?: string;
}) {
  const query = encodeURIComponent(
    `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`
  );
  return (
    <div className={className}>
      <iframe
        title={`Map showing ${business.name} at ${business.address.street}, ${business.address.city}`}
        src={`https://www.google.com/maps?q=${query}&z=15&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}
