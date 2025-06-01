// components/CommentForm.jsx
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";

const CommentForm = () => {
  return (
    <>
      <Formik
        initialValues={{
          name: "",
          email: "",
          comment: "",
        }}
        validationSchema={Yup.object({
          name: Yup.string()
            .min(3, "İsim çok kısa! En az 3 karakter giriniz.")
            .max(40, "En fazla 40 karakter olabilir")
            .required("Zorunlu"),
          email: Yup.string()
            .email("Geçersiz email formatı")
            .required("Zorunlu (Yayımlanmayacak)"),
          comment: Yup.string().required("Zorunlu"),
        })}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ errors, touched }) => (
          <Form className="bg-white rounded-sm">
            <div className=" flex flex-col gap-y-5 py-2">
              <h1 className="font-semibold text-xl lg:text-2xl px-4">
                Yorum bırakın
              </h1>
              <div className="px-4">
                <Field
                  name="name"
                  placeholder="İsim"
                  className="border border-darky w-full py-2 rounded-md px-4 md:text-lg"
                />
                {errors.name && touched.name ? (
                  <div className="text-red-500 text-sm md:text-base">
                    {errors.name}
                  </div>
                ) : null}
              </div>

              <div className="px-4">
                <Field
                  name="email"
                  type="email"
                  placeholder="E-Mail"
                  className="border border-darky py-2 px-4 w-full rounded-md md:text-lg "
                />
                {errors.email && touched.email ? (
                  <div className="text-red-500 text-sm md:text-base">
                    {errors.email}
                  </div>
                ) : null}
              </div>

              <div className="px-4">
                <Field
                  name="comment"
                  placeholder="Yorumunuz..."
                  as="textarea"
                  rows="5"
                  className="border border-darky py-2 px-4 rounded-md  md:text-lg w-full"
                />
                {errors.comment && touched.comment ? (
                  <div className="text-red-500 text-sm md:text-base">
                    {errors.comment}
                  </div>
                ) : null}
              </div>

              <div className="flex">
                <div className="flex-1"></div>
                <button
                  type="submit"
                  className="bg-darky mr-4 px-4 py-2 text-white rounded-lg hover:bg-darky/90 transition-all duration-200 cursor-pointer"
                >
                  Gönder {/* bastıktan sonra yorumunuz onay sürecinde şeklinde bir yazı gözükecek. ayrıca alanlar temizlenecek*/}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default CommentForm;
