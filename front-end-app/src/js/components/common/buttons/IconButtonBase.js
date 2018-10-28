import React from 'react';

const IconButtonBase = (props) => {
    return (
        <div className={props.className} onClick={props.handleClick}>
            <svg viewBox="0 0 24 24">
                <path d={props.icon} />
            </svg>
        </div >
    );
};

export default IconButtonBase;