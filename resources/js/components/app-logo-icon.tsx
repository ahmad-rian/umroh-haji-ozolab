import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
        >
            <path
                d="M16 2 L26 8 V22 L16 30 L6 22 V8 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="currentColor"
                fillOpacity="0.15"
            />
            <rect
                x="11"
                y="12"
                width="10"
                height="10"
                rx="1"
                fill="currentColor"
            />
            <path
                d="M13 14 h6 M13 16 h6"
                stroke="white"
                strokeWidth="0.6"
                opacity="0.6"
            />
        </svg>
    );
}
