/* eslint-disable @typescript-eslint/no-explicit-any */
import { useField, ErrorMessage } from 'formik';

interface Props {
  label: string;
  name: string;
  [x: string]: any;
}
export const MySelect = ({ label, ...props }: Props) => {
  const [field] = useField(props);
  const htmlForText = props.id || props.name;
  return (
    <>
      <label htmlFor={htmlForText}>{label}</label>
      <select {...field} {...props} />
      <ErrorMessage name={props.name} component='span' />
    </>
  );
};
