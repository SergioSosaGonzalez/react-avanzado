import { useFormik } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';

export const FormikYupPage = () => {
  const { handleSubmit, errors, touched, getFieldProps } = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
    },
    onSubmit: (values) => {
      console.log(values);
    },
    validationSchema: Yup.object({
      firstName: Yup.string()
        .required('Required')
        .max(15, 'First name must be less than 15 characters'),
      lastName: Yup.string()
        .required('Required')
        .max(15, 'Last name must be less than 15 characters'),
      email: Yup.string().required('Required').email('Invalid email address'),
    }),
  });
  return (
    <div>
      <h1>Formik Yup Tutorial</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor='firstName'>First name</label>
        <input type='text' {...getFieldProps('firstName')} />
        {errors.firstName && touched.firstName && (
          <span>{errors.firstName}</span>
        )}
        <label htmlFor='lastName'>Last name</label>
        <input type='text' {...getFieldProps('lastName')} />
        {errors.lastName && touched.lastName && <span>{errors.lastName}</span>}
        <label htmlFor='email'>Email</label>
        <input type='email' {...getFieldProps('email')} />
        {errors.email && touched.email && <span>{errors.email}</span>}
        <button type='submit'>Send</button>
      </form>
    </div>
  );
};
