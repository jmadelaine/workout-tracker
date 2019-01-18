import React from 'react'
import ExerciseSummary from './DiaryWorkoutExerciseSummary'
import DiaryWorkoutExerciseSets from './DiaryWorkoutExerciseSets'

class DiaryWorkoutExercise extends React.Component {
    getSetsJsx = () => {
        const setsJsx =
            this.props.exercise.sets.length > 0
                ? this.props.exercise.sets.map(s => (
                      <DiaryWorkoutExerciseSets
                          key={s.number}
                          set={s.number}
                          reps={s.reps}
                          weight={s.weight}
                      />
                  ))
                : false

        return setsJsx
    }

    render = () => {
        const setsJsx = this.getSetsJsx()

        return (
            <div className="diary-workout-exercise">
                <ExerciseSummary
                    name={this.props.exercise.name}
                    sets={this.props.exercise.sets.length}
                />
                {setsJsx}
            </div>
        )
    }
}

export default DiaryWorkoutExercise
