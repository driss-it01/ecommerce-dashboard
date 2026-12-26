import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M10 15H30L28 33H12L10 15Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
            />

            <path
                d="M15 16V12C15 9.2 17.2 7 20 7C22.8 7 25 9.2 25 12V16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
            />

            <path
                d="M16 22H24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}
