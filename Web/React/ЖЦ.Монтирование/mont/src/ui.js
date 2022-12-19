import { Controller , useForm, o} from 'react-hook-form';
import { TextField } from '@mui/material';

const MyForm = () => {
    const { control, handleSubmit } = useForm();

    return (
        <form onSubmit={handleSubmit(onSave)}>
            <Controller
                name="name"
                control={control}
                render={({ field }) => (
                    <TextField {...field} label="Name" variant="outlined" />
                )}
            />
            <button type="submit">Save</button>
        </form>
    );
};
export default MyForm;