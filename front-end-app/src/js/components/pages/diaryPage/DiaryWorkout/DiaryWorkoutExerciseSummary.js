import React from "react";

const DiaryWorkoutExerciseSummary = (props) => {
    return (
        <div className="diary-exercise-summary">
            <div className="diary-exercise-summary-name">
                {props.name}
            </div>
            <div className="diary-exercise-summary-sets">
                {props.sets}
            </div>
        </div>
    );
};

export default DiaryWorkoutExerciseSummary;
