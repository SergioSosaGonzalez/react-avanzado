/* eslint-disable @typescript-eslint/no-explicit-any */
import { useField, ErrorMessage } from 'formik';

interface Props {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  [x: string]: any;
}
export const MyTextInput = ({ label, ...props }: Props) => {
  const [field] = useField(props);
  const htmlForText = props.id || props.name;
  return (
    <>
      <label htmlFor={htmlForText}>{label}</label>
      <input className='text-input' type={props.type} {...field} {...props} />
      <ErrorMessage name={props.name} component='span' />
    </>
  );
};
