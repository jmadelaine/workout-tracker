import React from 'react';
import IconButton from '../../common/buttons/IconButtonBase';
// TODO:

class TableRowExerciseItem extends React.Component {
    state = {};

    render() {

        const e = this.props.exercise;

        return (
            <div className="table-row-item">
                <div className="table-cell-50">
                    <div className="table-cell-data-container">
                        <span className="table-cell-data">
                            {e.exercise.name}
                        </span>
                        <IconButton
                            onClick={() => { this.props.removeExercise(e.id) }}
                            src="src/img/icons/edit.svg" />
                    </div>
                </div>
                <div className="table-cell-20">
                    <div className="table-cell-data-container">
                        <span className="table-cell-data">
                            {e.sets}
                        </span>
                        <IconButton
                            onClick={() => { this.props.removeExercise(e.id) }}
                            src="src/img/icons/edit.svg" />
                    </div>
                </div>
                <div className="table-cell-20">
                    <div className="table-cell-data-container">
                        <span className="table-cell-data">
                            {e.reps}
                        </span>
                        <IconButton
                            onClick={() => { this.props.removeExercise(e.id) }}
                            src="src/img/icons/edit.svg" />
                    </div>
                </div>
                <div className="table-cell-10">
                    <IconButton
                        onClick={() => { this.props.removeExercise(e.id) }}
                        src="src/img/icons/edit.svg" />
                </div>
            </div>
        );
    }
}

export default TableRowExerciseItem;