import React from 'react'
import { FormControl, Input, InputLabel } from '@material-ui/core'
import STRING_TABLE from '../../../stringTable'

const EmailFormControl = props => {
    const { email, isError, onValueChange } = props
    return (
        <FormControl error={isError} margin="normal" required fullWidth>
            <InputLabel htmlFor="email">{STRING_TABLE.FORMS.FIELDS.EMAIL.LABEL}</InputLabel>
            <Input
                id="email"
                name="email"
                placeholder={STRING_TABLE.FORMS.FIELDS.EMAIL.PLACEHOLDER}
                value={email}
                onChange={onValueChange}
                autoComplete="email"
                autoFocus
            />
        </FormControl>
    )
}

export default EmailFormControl
