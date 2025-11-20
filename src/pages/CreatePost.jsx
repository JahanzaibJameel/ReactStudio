import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

const schema = Yup.object({
  title: Yup.string().required("Title is required"),
  content: Yup.string().required("Content is required"),
});

export default function CreatePost() {
  const { currentUser, posts = [], createPost, updatePost } = useAuth();
  const [qs] = useSearchParams();
  const editId = qs.get("edit");
  const navigate = useNavigate();

  useEffect(() => { if (!currentUser) navigate("/login"); }, [currentUser]);

  const editing = posts.find((p) => p.id === editId);
  const initial = editing ? { title: editing.title, content: editing.content } : { title: "", content: "" };

  return (
    <div className="container mx-auto py-8">
      <div className="glass card max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100">{editing ? "Edit Post" : "Create Post"}</h2>

        <Formik initialValues={initial} validationSchema={schema} onSubmit={(values) => {
          if (editing) updatePost({ id: editing.id, title: values.title, content: values.content });
          else createPost({ title: values.title, content: values.content, authorId: currentUser.id });
          navigate("/");
        }}>
          {({ errors, touched }) => (
            <Form className="space-y-4">
              <div>
                <Field name="title" placeholder="Title" className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-transparent" />
                {errors.title && touched.title && <div className="text-sm text-red-500 mt-1">{errors.title}</div>}
              </div>

              <div>
                <Field as="textarea" name="content" rows="8" placeholder="Write your post..." className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-transparent" />
                {errors.content && touched.content && <div className="text-sm text-red-500 mt-1">{errors.content}</div>}
              </div>

              <div className="flex justify-end">
                <button type="submit" className="btn bg-indigo-600 text-white">{editing ? "Update" : "Publish"}</button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
