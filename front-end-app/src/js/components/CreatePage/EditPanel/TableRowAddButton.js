import React from 'react';
import Svg from '../../../utils/Svg';

const TableRowAddButton = (props) => {
    return (
        <div className="table-row-button" onClick={props.handleClick}>
                <Svg
                className="table-row-add-button-svg"
                src="src/img/svg/add.svg" />
        </div>
    );
};

export default TableRowAddButton;
