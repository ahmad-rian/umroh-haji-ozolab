import { Head } from '@inertiajs/react';

type SeoHeadProps = {
    title: string;
    description: string;
    url?: string;
    image?: string | null;
    type?: 'website' | 'article' | 'product';
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
    noindex?: boolean;
};

export default function SeoHead({
    title,
    description,
    url,
    image,
    type = 'website',
    jsonLd,
    noindex = false,
}: SeoHeadProps) {
    const desc = description.slice(0, 160);

    return (
        <Head title={title}>
            <meta name="description" content={desc} />

            {url && <link rel="canonical" href={url} />}

            {noindex && <meta name="robots" content="noindex, nofollow" />}

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:type" content={type} />
            {url && <meta property="og:url" content={url} />}
            {image && <meta property="og:image" content={image} />}
            <meta property="og:locale" content="id_ID" />

            {/* Twitter Card */}
            <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={desc} />
            {image && <meta name="twitter:image" content={image} />}

            {/* JSON-LD Structured Data */}
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(
                            Array.isArray(jsonLd) ? jsonLd : jsonLd,
                        ),
                    }}
                />
            )}
        </Head>
    );
}
