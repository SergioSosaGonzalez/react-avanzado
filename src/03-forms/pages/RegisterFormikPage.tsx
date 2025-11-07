import { Formik, Form } from 'formik';
import '../styles/styles.css';
import * as Yup from 'yup';
import { MyTextInput } from '../components';

interface FormValues {
  name: string;
  email: string;
  password1: string;
  password2: string;
}

export const RegisterFormikPage = () => {
  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <div>
      <h1>Register Formik Page</h1>
      <Formik
        initialValues={{
          name: '',
          email: '',
          password1: '',
          password2: '',
        }}
        onSubmit={onSubmit}
        validationSchema={Yup.object({
          name: Yup.string()
            .required('Required')
            .max(15, 'First name must be less than 15 characters'),
          email: Yup.string().required('Required').email('Invalid email'),
          password1: Yup.string().required('Required').min(6, 'Too Short!'),
          password2: Yup.string()
            .required('Required')
            .oneOf([Yup.ref('password1')], 'Passwords must match'),
        })}>
        {({ resetForm }) => (
          <Form>
            <MyTextInput label='name' name='name' type='text' />
            <MyTextInput label='Email' name='email' type='email' />
            <MyTextInput label='Password' name='password1' type='password' />
            <MyTextInput
              label='Repeat Password'
              name='password2'
              type='password'
            />
            <button type='submit'>Register</button>
            <button type='button' onClick={() => resetForm()}>
              Reset
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
