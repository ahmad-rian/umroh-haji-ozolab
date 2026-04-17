import { ImageOff, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type ImageGalleryProps = {
    images: string[];
    pathPrefix?: string;
    className?: string;
};

export function ImageGallery({
    images,
    pathPrefix = '/storage/',
    className,
}: ImageGalleryProps) {
    const [active, setActive] = useState<string | null>(null);

    if (images.length === 0) {
        return (
            <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground">
                <ImageOff className="size-6" />
            </div>
        );
    }

    return (
        <>
            <div
                className={cn(
                    'grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4',
                    className,
                )}
            >
                {images.map((src) => {
                    const url = `${pathPrefix}${src}`;

                    return (
                        <button
                            key={src}
                            type="button"
                            onClick={() => setActive(url)}
                            className="group aspect-square overflow-hidden rounded-md border border-border"
                        >
                            <img
                                src={url}
                                alt=""
                                className="h-full w-full object-cover transition group-hover:scale-105"
                            />
                        </button>
                    );
                })}
            </div>

            {active && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setActive(null)}
                >
                    <button
                        type="button"
                        aria-label="Tutup"
                        className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                        onClick={() => setActive(null)}
                    >
                        <X className="size-5" />
                    </button>
                    <img
                        src={active}
                        alt=""
                        className="max-h-full max-w-full rounded-lg object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </>
    );
}
