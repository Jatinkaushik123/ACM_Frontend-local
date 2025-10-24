import { useState, useEffect, useRef } from 'react';

export default function AnimatedParagraph({ text }) {
    const words = text.split(' ');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isVisible, setIsVisible] = useState(false);
    const paragraphRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (paragraphRef.current) {
                        observer.unobserve(paragraphRef.current);
                    }
                }
            },
            {
                rootMargin: '0px 0px -20% 0px', // Trigger when the element is 20% from the bottom of the viewport
                threshold: 0.1
            }
        );

        if (paragraphRef.current) {
            observer.observe(paragraphRef.current);
        }

        return () => {
            if (paragraphRef.current) {
                observer.unobserve(paragraphRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (isVisible) {
            const interval = setInterval(() => {
                setHighlightedIndex(prevIndex => {
                    if (prevIndex < words.length - 1) {
                        return prevIndex + 1;
                    } else {
                        clearInterval(interval);
                        return prevIndex;
                    }
                });
            }, 100); // Speed of highlighting, lower is faster

            return () => clearInterval(interval);
        }
    }, [isVisible, words.length]);

    return (
        <p className='text-justify text-lg' ref={paragraphRef}>
            {words.map((word, index) => (
                <span key={index} style={{ 
                    opacity: index <= highlightedIndex ? 1 : 0.5, 
                    transition: 'opacity 0.3s ease-in-out' 
                }}>
                    {word}{' '}
                </span>
            ))}
        </p>
    );
}
