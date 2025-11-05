import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';
import { MyTextInput, MySelect, MyCheckbox } from '../components';
export const FormikAbstraction = () => {
  return (
    <div>
      <h1>FormikAbstraction Tutorial</h1>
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
            <MyTextInput label='First name' name='firstName' type='text' />
            <MyTextInput label='Last name' name='lastName' type='text' />
            <MyTextInput label='Email' name='email' type='email' />
            <MySelect label='Job Type' name='jobType'>
              <option value=''>Select a job</option>
              <option value='developer'>Developer</option>
              <option value='designer'>Designer</option>
            </MySelect>
            <MyCheckbox label='Terms and conditions' name='terms' />
            <button type='submit'>Send</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
