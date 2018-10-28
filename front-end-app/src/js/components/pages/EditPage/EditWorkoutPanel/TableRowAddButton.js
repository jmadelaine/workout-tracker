import React from 'react';
// TODO

const TableRowAddButton = (props) => {
    return (
        <div className="table-row-button" onClick={props.handleClick}>
                <Svg
                className="table-row-add-button-svg"
                src="src/img/icons/add.svg" />
        </div>
    );
};

export default TableRowAddButton;
