import React from 'react';
import Svg from './../../utils/Svg.js';

class TableRowExerciseItem extends React.Component {
    state = {};

    render() {

        const e = this.props.exercise;

        return (
            <div className="table-row-item">
                <div className="table-cell-50">{e.exercise.name}</div>
                <div className="table-cell-20">{e.sets}</div>
                <div className="table-cell-20">{e.reps}</div>
                <div className="table-cell-10">
                    <Svg
                        className="table-row-item-edit-svg"
                        onClick={() => { this.props.removeExercise(e.id) }}
                        src="src/img/edit.svg" />
                </div>
                <div className="table-cell-10">
                    <Svg
                        className="table-row-item-remove-svg"
                        onClick={() => { this.props.removeExercise(e.id) }}
                        src="src/img/remove.svg" />
                </div>

            </div>
        );
    }
}

export default TableRowExerciseItem;