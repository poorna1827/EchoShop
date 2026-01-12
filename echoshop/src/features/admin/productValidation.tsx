import * as yup from 'yup';

export const validationSchema = yup.object({
    name: yup.string().required(),
    brand: yup.string().required(),
    category: yup.string().required(),
    price: yup.number().required().moreThan(1),
    stock: yup.number().required().min(0),
    description: yup.string().required(),
    image: yup.string().required()
})