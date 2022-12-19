import React from 'react';
import { useForm } from 'react-hook-form';

const SimpleForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p>{errors.name.message}</p>}
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    {...register('email', { required: 'Email is required' })}
                />
                {errors.email && <p>{errors.email.message}</p>}
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default SimpleForm;