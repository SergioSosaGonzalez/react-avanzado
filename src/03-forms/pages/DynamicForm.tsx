/* eslint-disable @typescript-eslint/no-explicit-any */
import { Formik, Form } from 'formik';
import formJson from '../data/custom-form.json';
import { MySelect, MyTextInput } from '../components';
import * as Yup from 'yup';

const initialValues: { [key: string]: any } = {};

const requiredFields: { [key: string]: any } = {};

for (const input of formJson) {
  initialValues[input.name] = input.value;
  if (!input.validations) continue;
  let schema = Yup.string().trim();
  for (const rule of input.validations) {
    if (rule.type === 'required') {
      schema = schema.required(rule.message || 'Field is required');
    }
    if (rule.type === 'min') {
      schema = schema.min(
        (rule as any).value,
        rule.message || 'Field is required'
      );
    }
    if (rule.type === 'email') {
      schema = schema.email(rule.message || 'Invalid email address');
    }
  }
  requiredFields[input.name] = schema;
}
export const DynamicForm = () => {
  return (
    <div>
      <h1>DynamicForm</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={Yup.object({ ...requiredFields })}
        onSubmit={(values) => {
          console.log(values);
        }}>
        {() => (
          <Form>
            {formJson.map(
              ({ type, name, placeholder, label, options = [] }) => {
                if (type === 'select') {
                  return (
                    <MySelect key={name} label={label} name={name} options={[]}>
                      <option value=''>Select an option</option>
                      {options.map(({ id, value }) => (
                        <option key={id} value={id}>
                          {value}
                        </option>
                      ))}
                    </MySelect>
                  );
                }
                return (
                  <MyTextInput
                    key={name}
                    label={label}
                    name={name}
                    type={type as any}
                    placeholder={placeholder}
                  />
                );
              }
            )}
            <button type='submit'>Send</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
