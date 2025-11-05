import { useFormik, type FormikErrors } from 'formik';
import '../styles/styles.css';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
}
export const FormikBasicPage = () => {
  const validate = ({ firstName, lastName, email }: FormValues) => {
    const errors: FormikErrors<FormValues> = {};
    if (!firstName) {
      errors.firstName = 'Required';
    } else if (firstName.length >= 15) {
      errors.firstName = 'First name must be less than 15 characters';
    }

    if (!lastName) {
      errors.lastName = 'Required';
    } else if (lastName.length > 15) {
      errors.lastName = 'Last name must be less than 15 characters';
    }
    if (!email) {
      errors.email = 'Required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(email)) {
      errors.email = 'Invalid email address';
    }
    return errors;
  };

  const { values, handleChange, handleSubmit, handleBlur, errors, touched } =
    useFormik({
      initialValues: {
        firstName: '',
        lastName: '',
        email: '',
      },
      onSubmit: (values) => {
        console.log(values);
      },
      validate,
    });
  return (
    <div>
      <h1>Formik basic Tutorial</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor='firstName'>First name</label>
        <input
          type='text'
          name='firstName'
          onBlur={handleBlur}
          onChange={handleChange}
          value={values.firstName}
        />
        {errors.firstName && touched.firstName && (
          <span>{errors.firstName}</span>
        )}
        <label htmlFor='lastName'>Last name</label>
        <input
          type='text'
          name='lastName'
          onBlur={handleBlur}
          onChange={handleChange}
          value={values.lastName}
        />
        {errors.lastName && touched.lastName && <span>{errors.lastName}</span>}
        <label htmlFor='email'>Email</label>
        <input
          type='email'
          name='email'
          onBlur={handleBlur}
          onChange={handleChange}
          value={values.email}
        />
        {errors.email && touched.email && <span>{errors.email}</span>}
        <button type='submit'>Send</button>
      </form>
    </div>
  );
};
