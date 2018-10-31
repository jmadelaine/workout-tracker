import React from 'react';

const IconBase = (props) => {
    return (
        <div className={props.className}>
            <svg viewBox="0 0 24 24">
                <path d={props.icon} />
            </svg>
        </div >
    );
};

export default IconBase;