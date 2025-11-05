import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';

export const FormikComponents = () => {
  return (
    <div>
      <h1>FormikComponents Tutorial</h1>
      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          email: '',
          terms: false,
          jobType: '',
        }}
        onSubmit={(values) => console.log(values)}
        validationSchema={Yup.object({
          firstName: Yup.string()
            .required('Required')
            .max(15, 'First name must be less than 15 characters'),
          lastName: Yup.string()
            .required('Required')
            .max(15, 'Last name must be less than 15 characters'),
          email: Yup.string()
            .required('Required')
            .email('Invalid email address'),
          terms: Yup.boolean().oneOf(
            [true],
            'You must accept the terms and conditions'
          ),
          jobType: Yup.string()
            .required('Required')
            .notOneOf(['developer'], 'Not a developer'),
        })}>
        {() => (
          <Form>
            <label htmlFor='firstName'>First name</label>
            <Field name='firstName' type='text' />
            <ErrorMessage name='firstName' component='span' />
            <label htmlFor='lastName'>Last name</label>
            <Field name='lastName' type='text' />
            <ErrorMessage name='lastName' component='span' />
            <label htmlFor='email'>Email</label>
            <Field name='email' type='email' />
            <ErrorMessage name='email' component='span' />

            <label htmlFor='jobType'>Job Type</label>
            <Field name='jobType' as='select'>
              <option value=''>Select a job</option>
              <option value='developer'>Developer</option>
              <option value='designer'>Designer</option>
            </Field>
            <ErrorMessage name='jobType' component='span' />
            <label>
              <Field name='terms' type='checkbox' />
              Terms and conditions
            </label>
            <ErrorMessage name='terms' component='span' />
            <button type='submit'>Send</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
