import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router";

const CommentForm = () => {
  const queryClient = useQueryClient();
  const { slug } = useParams();

  const mutation = useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();
      formData.append("contentID", slug);
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("comment_text", values.comment);
      const res = await axios.post(
        "http://localhost/projects/comments-api/api/submit_user_comment.php",
        formData
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", slug]);
    },
  });

  return (
    <Formik
      initialValues={{ name: "", email: "", comment: "" }}
      validationSchema={Yup.object({
        name: Yup.string()
          .min(3, "İsim çok kısa! En az 3 karakter giriniz.")
          .max(40, "En fazla 40 karakter olabilir")
          .required("Zorunlu"),
        email: Yup.string()
          .email("Geçersiz email formatı")
          .required("Zorunlu (Yayımlanmayacak)"),
        comment: Yup.string().required("Yorum alanı boş bırakılamaz."),
      })}
      onSubmit={(values, { resetForm }) => {
        mutation.mutate(values, {
          onSuccess: () => {
            resetForm();
            alert("Yorum başarıyla gönderildi, onaylandıktan sonra görünecek.");
          },
          onError: () => {
            alert("Yorum gönderilirken bir hata oluştu.");
          },
        });
      }}
    >
      {({ errors, touched }) => (
        <Form className="bg-white p-4 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-bold">Yorum Yap</h2>
          <div>
            <label htmlFor="name" className="font-semibold block mb-1">
              İsim
            </label>
            <Field
              name="name"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Adınız"
            />
            {touched.name && errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="font-semibold block mb-1">
              E-posta
            </label>
            <Field
              name="email"
              type="email"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="E-posta adresiniz (yayınlanmaz)"
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label htmlFor="comment" className="font-semibold block mb-1">
              Yorum
            </label>
            <Field
              as="textarea"
              name="comment"
              rows="4"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Yorumunuzu buraya yazın..."
            />
            {touched.comment && errors.comment && (
              <p className="text-red-500 text-sm mt-1">{errors.comment}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={mutation.isLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {mutation.isLoading ? "Gönderiliyor..." : "Yorum Yap"}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default CommentForm;
