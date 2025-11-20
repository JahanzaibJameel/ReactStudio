import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';

const schema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Min 6 chars').required('Required')
});

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  return (
    <div className="max-w-md mx-auto p-6 mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Register</h2>

      <Formik initialValues={{ name: '', email: '', password: '' }} validationSchema={schema} onSubmit={(values) => {
        register(values.name, values.email, values.password);
        setTimeout(() => {
          const store = JSON.parse(localStorage.getItem('myAppData_v1'));
          if (store && store.currentUser) nav('/');
        }, 150);
      }}>
        {({ errors, touched }) => (
          <Form className="space-y-4">
            <div>
              <Field name="name" placeholder="Full name" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-400 outline-none bg-transparent" />
              {errors.name && touched.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
            </div>

            <div>
              <Field name="email" placeholder="Email" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-400 outline-none bg-transparent" />
              {errors.email && touched.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
            </div>

            <div>
              <Field type="password" name="password" placeholder="Password" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-400 outline-none bg-transparent" />
              {errors.password && touched.password && <div className="text-red-500 text-sm mt-1">{errors.password}</div>}
            </div>

            <button type="submit" className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-md">Register</button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
