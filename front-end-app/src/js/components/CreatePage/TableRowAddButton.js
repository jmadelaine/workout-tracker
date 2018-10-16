import React from 'react';
import Svg from './../../utils/Svg.js';

const TableRowAddButton = (props) => {
    return (
        <div className="table-row-button" onClick={props.handleClick}>
                <Svg
                className="table-row-add-button-svg"
                src="src/img/add.svg" />
        </div>
    );
};

export default TableRowAddButton;
