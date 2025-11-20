import React from "react";
import { useAuth } from "../context/AuthContext";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

const schema = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "Min 6 chars"),
});

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  if (!currentUser) return <div className="container mx-auto p-6">Not logged in.</div>;

  return (
    <div className="container mx-auto py-8">
      <div className="glass card max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Profile</h2>

        <Formik enableReinitialize initialValues={{ name: currentUser.name, email: currentUser.email, password: "" }} validationSchema={schema} onSubmit={(values) => {
          updateProfile({ id: currentUser.id, name: values.name, email: values.email, password: values.password || undefined });
        }}>
          {({ errors, touched }) => (
            <Form className="space-y-4">
              <div><Field name="name" className="w-full p-2 rounded-lg border focus:ring-2 focus:ring-indigo-400" /></div>
              <div><Field name="email" className="w-full p-2 rounded-lg border focus:ring-2 focus:ring-indigo-400" /></div>
              <div><Field type="password" name="password" placeholder="New password (leave blank to keep)" className="w-full p-2 rounded-lg border focus:ring-2 focus:ring-indigo-400" /></div>
              <button type="submit" className="btn bg-indigo-600 text-white w-full">Update Profile</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
