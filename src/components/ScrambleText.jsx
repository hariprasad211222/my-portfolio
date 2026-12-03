import React from 'react';

// Clean pass-through component (jumble/scramble removed for crisp readability)
export default function ScrambleText({ text, className = '', as: Component = 'span', ...rest }) {
    return (
        <Component className={className} {...rest}>
            {text}
        </Component>
    );
}
