import React from 'react'

import { FormControl, Input, withStyles } from '@material-ui/core'

const styles = theme => ({
    input: {
        textAlign: 'center',
    },
})

const WeightInput = props => {
    const { classes, weight, setWeight } = props

    return (
        <FormControl error={false} margin="normal" fullWidth>
            <Input
                classes={{
                    input: classes.input,
                }}
                value={weight}
                onChange={setWeight}
            />
        </FormControl>
    )
}

export default withStyles(styles)(WeightInput)
