import React from "react";

const DiaryWorkoutHeading = (props) => {
    return (
        <div
            className="diary-workout-heading">
            <div
                className="diary-workout-heading-text">
                {props.text}
            </div>
            <div
                className="diary-workout-more-button"
                onClick={props.handleClickMore} />
        </div>
    );
};

export default DiaryWorkoutHeading;
