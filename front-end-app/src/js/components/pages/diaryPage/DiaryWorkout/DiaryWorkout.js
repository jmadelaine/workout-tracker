import React from "react"
import DiaryWorkoutHeading from './DiaryWorkoutHeading'
import DiaryWorkoutExercise from './DiaryWorkoutExercise'

class DiaryWorkout extends React.Component {

    getExercisesJsx = () => {
        const exercisesJsx = (this.props.workout.exercises.length > 0)
            ?
            props.exercises.map((e) =>
                <DiaryWorkoutExercise
                    key={e.id}
                    name={e.name} />)
            :
            false

        return exercisesJsx
    }

    render = () => {
        const exercisesJsx = this.getExercisesJsx()

        return (
            <div className="diary-workout">
                <DiaryWorkoutHeading
                    text={this.props.workout.name}
                    handleClickMore="TODO" />
                {exercisesJsx}
            </div>
        )
    }
}

export default DiaryWorkout