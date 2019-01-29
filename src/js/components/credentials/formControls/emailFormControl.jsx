import React from 'react'
import { FormControl, Input, InputLabel } from '@material-ui/core'

const EmailFormControl = props => {
    const { email, isError, onValueChange } = props
    return (
        <FormControl error={isError} margin="normal" required fullWidth>
            <InputLabel htmlFor="email">Email</InputLabel>
            <Input id="email" name="email" value={email} onChange={onValueChange} autoComplete="email" autoFocus />
        </FormControl>
    )
}

export default EmailFormControl
