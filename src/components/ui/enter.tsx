import { cn } from '../../lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export interface EnterProps {
    children: React.ReactNode;
    className?: string;
    duration?: number;
    delay?: gsap.TweenValue;
    blurAmount?: number;
    y?: number;
    scale?: number;
    ease?: string;
    start?: string;
}

export const Enter = ({
    children,
    className,
    duration = 1.2,
    delay = 0,
    blurAmount = 20,
    y = 0,
    scale = 1,
    ease = 'power3.out',
    start = 'top 80%',
}: EnterProps) => {
    const ref = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const fromVars: gsap.TweenVars = { opacity: 0 };
            const toVars: gsap.TweenVars = {
                opacity: 1,
                duration,
                delay,
                ease,
                scrollTrigger: {
                    trigger: ref.current,
                    once: true,
                    start,
                },
            };

            if (blurAmount > 0) {
                fromVars.filter = `blur(${blurAmount}px)`;
                toVars.filter = 'blur(0px)';
            }

            if (y !== 0) {
                fromVars.y = y;
                toVars.y = 0;
            }

            if (scale !== 1) {
                fromVars.scale = scale;
                toVars.scale = 1;
            }

            gsap.fromTo(ref.current, fromVars, toVars);
        },
        { scope: ref }
    );

    return (
        <div ref={ref} className={cn('opacity-0', className)}>
            {children}
        </div>
    );
};
