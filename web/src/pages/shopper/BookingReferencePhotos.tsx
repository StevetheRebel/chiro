import { ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type BookingPhoto = {
  id: string;
  name: string;
  url: string;
  file: File;
};

export function BookingReferencePhotos({
  photos,
  onFiles,
  onRemove,
  readOnly = false,
}: {
  photos: readonly BookingPhoto[];
  onFiles?: (files: File[]) => void;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}) {
  return (
    <section aria-label="Reference photos" className="space-y-3">
      {!readOnly && (
        <>
          <label
            htmlFor="booking-photos"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <ImagePlus aria-hidden="true" className="size-4" />
            Reference photos (optional)
          </label>
          <input
            id="booking-photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            aria-describedby="booking-photos-help"
            className="block w-full min-w-0 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:font-semibold file:text-secondary-foreground"
            onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              if (files.length) onFiles?.(files);
            }}
          />
          <p id="booking-photos-help" className="text-xs text-muted-foreground">
            Up to 3 JPG, PNG or WebP photos, 5 MB each. Photos stay in this tab;
            reattach them after reopening a saved draft.
          </p>
        </>
      )}
      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-3">
          {photos.map((photo) => (
            <li key={photo.id} className="relative min-w-0">
              <img
                src={photo.url}
                alt={photo.name}
                className="aspect-square w-full rounded-lg border object-cover"
              />
              <p className="mt-1 truncate text-xs text-muted-foreground">
                {photo.name}
              </p>
              {!readOnly && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="absolute top-1 right-1 rounded-full bg-card"
                  onClick={() => onRemove?.(photo.id)}
                  aria-label={`Remove ${photo.name}`}
                >
                  <X aria-hidden="true" />
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
