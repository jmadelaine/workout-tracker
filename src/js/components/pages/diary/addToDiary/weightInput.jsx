import React from 'react'

import { FormControl, Input, withStyles } from '@material-ui/core'

const styles = theme => ({})

// TODO text align center

const WeightInput = props => {
    const { classes, id, weight, setWeight } = props

    return (
        <FormControl error={false} margin="normal" fullWidth>
            <Input value={weight} onChange={setWeight} />
        </FormControl>
    )
}

export default withStyles(styles)(WeightInput)
