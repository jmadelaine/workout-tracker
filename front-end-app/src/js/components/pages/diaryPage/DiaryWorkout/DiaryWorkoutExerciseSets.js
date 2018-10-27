import React from "react";

const DiaryWorkoutExerciseSets = (props) => {
    return (
        <div
            className="diary-exercise-sets">
            <div
                className="diary-exercise-sets-set">
                {props.set}
            </div>
            <div
                className="diary-exercise-sets-reps">
                {props.reps}
            </div>
            <div
                className="diary-exercise-sets-weight">
                {props.weight}
            </div>
        </div>
    );
};

export default DiaryWorkoutExerciseSets;