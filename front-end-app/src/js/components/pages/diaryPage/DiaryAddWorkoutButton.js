import React from "react";

const DiaryAddWorkoutButton = (props) => {
    return (
        <div
            className="diary-exercise-summary"
            onClick={props.handleClick}>
            Add workout...
        </div>
    );
};

export default DiaryAddWorkoutButton;
