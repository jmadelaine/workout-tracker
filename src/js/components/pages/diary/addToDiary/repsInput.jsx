import React from 'react'

import { FormControl, Input, withStyles } from '@material-ui/core'

const styles = theme => ({
    input: {
        textAlign: 'center',
    },
})

const RepsInput = props => {
    const { classes, reps, setReps } = props

    return (
        <FormControl error={false} margin="normal" fullWidth>
            <Input
                classes={{
                    input: classes.input,
                }}
                value={reps}
                onChange={setReps}
            />
        </FormControl>
    )
}

export default withStyles(styles)(RepsInput)
