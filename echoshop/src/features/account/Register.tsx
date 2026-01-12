import { LockOutlined } from "@mui/icons-material";
import { Avatar, Box, Container, Grid, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import agent from "../../app/api/agent";
import { toast } from "react-toastify";
import { LoadingButton } from "@mui/lab";

export default function Register() {
    const navigate = useNavigate();
    const { register, handleSubmit, setError, formState: { isSubmitting, errors, isValid } } = useForm({
        mode: 'onChange'
    });

    function handleApiErrors(errors: any) {
        console.log(errors);
        if (errors) {
            errors.forEach((error: string) => {
                if (error.includes('Password')) {
                    setError('password', { message: error });
                } else if (error.includes('Email')) {
                    setError('email', { message: error });
                } else if (error.includes('First Name')) {
                    setError('firstName', { message: error });
                } else if (error.includes('Last Name')) {
                    setError('lastName', { message: error });
                }
            });
        }
    }

    return (
        <Container component={Paper} maxWidth='md' sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar sx={{ m: 1, bgcolor: '#003d60' }}>
                <LockOutlined />
            </Avatar>
            <Typography component="h1" variant="h5">
                Register
            </Typography>
            <Box component="form"
                onSubmit={handleSubmit(data => {
                    console.log(data)
                    agent.Account.register(data)
                    .then(() => {
                        toast.success('Registration successful - you can now login');
                        navigate('/login');
                    })
                    .catch(error => handleApiErrors(error))})}
                noValidate sx={{ mt: 3 }}
            >
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="First Name"
                            {...register('Name', { required: 'First Name is required' })}
                            error={!!errors.firstName}
                            helperText={errors?.firstName?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Last Name"
                            {...register('lastName', { required: 'Last Name is required' })}
                            error={!!errors.lastName}
                            helperText={errors?.lastName?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="DOB"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            {...register('dob', { required: 'Date of Birth is required' })}
                            error={!!errors.dob}
                            helperText={errors?.dob?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Mobile Number"
                            {...register('mobile', {
                                required: 'Mobile Number is required',
                                pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: 'Mobile Number must be 10 digits'
                                }
                            })}
                            error={!!errors.mobile}
                            helperText={errors?.mobile?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="City"
                            {...register('city', { required: 'City is required' })}
                            error={!!errors.city}
                            helperText={errors?.city?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="State"
                            {...register('state', { required: 'State is required' })}
                            error={!!errors.state}
                            helperText={errors?.state?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Zip Code"
                            {...register('zipCode', {
                                required: 'Zip Code is required',
                                pattern: {
                                    value: /^[0-9]{5}$/,
                                    message: 'Zip Code must be 5 digits'
                                }
                            })}
                            error={!!errors.zipCode}
                            helperText={errors?.zipCode?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/,
                                    message: 'Not a valid email address'
                                }
                            })}
                            error={!!errors.email}
                            helperText={errors?.email?.message as string}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            {...register('password', {
                                required: 'Password is required',
                                pattern: {
                                    value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/,
                                    message: 'Password does not meet complexity requirements'
                                }
                            })}
                            error={!!errors.password}
                            helperText={errors?.password?.message as string}
                        />
                    </Grid>
                </Grid>
                <LoadingButton
                    disabled={!isValid}
                    loading={isSubmitting}
                    type="submit"
                    fullWidth
                    variant="contained" sx={{ mt: 3, mb: 2 }}
                >
                    Register
                </LoadingButton>
                <Grid container justifyContent="flex-end">
                    <Grid item>
                        <Link to='/login' style={{ textDecoration: 'none' }}>
                            {"Already have an account? Sign In"}
                        </Link>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
}
