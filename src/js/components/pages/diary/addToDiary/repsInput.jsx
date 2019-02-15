import React from 'react'

import { FormControl, Input, withStyles } from '@material-ui/core'

const styles = theme => ({})

// TODO text align center

const RepsInput = props => {
    const { classes, id, reps, setReps } = props

    return (
        <FormControl error={false} margin="normal" fullWidth>
            <Input value={reps} onChange={setReps} />
        </FormControl>
    )
}

export default withStyles(styles)(RepsInput)
