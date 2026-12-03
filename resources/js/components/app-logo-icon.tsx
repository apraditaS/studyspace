
import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 56 56"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <rect
                x="1"
                y="1"
                width="24"
                height="24"
                rx="7"
                className="fill-forest dark:fill-ivory"
            />
            <rect
                x="31"
                y="1"
                width="24"
                height="24"
                rx="7"
                className="fill-sage"
            />
            <rect
                x="1"
                y="31"
                width="24"
                height="24"
                rx="7"
                className="fill-sage"
            />
            <rect
                x="31"
                y="31"
                width="24"
                height="24"
                rx="7"
                className="fill-forest dark:fill-ivory"
            />
        </svg>
    );
}
