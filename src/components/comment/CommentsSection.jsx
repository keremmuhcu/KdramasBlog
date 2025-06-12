import React, { useState, useEffect } from 'react';
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useParams } from "react-router";

// API URL'leri
const API_BASE = 'http://localhost/projects/comments-api/api';

// Tarih formatlama fonksiyonu
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Yorum formu bileşeni
const CommentForm = ({ onCommentSubmitted }) => {
  const { slug } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (values, { resetForm }) => {
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const formData = new FormData();
      formData.append('contentID', slug);
      formData.append('name', values.name);
      formData.append('email', values.email);
      formData.append('comment_text', values.comment);

      const response = await fetch(`${API_BASE}/submit_user_comment.php`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage('Yorumunuz başarıyla gönderildi ve onay bekliyor.');
        resetForm();
        // Yorumlar listesini yenile (eğer callback varsa)
        if (onCommentSubmitted) {
          onCommentSubmitted();
        }
      } else {
        setSubmitMessage(result.message || 'Bir hata oluştu.');
      }
    } catch (error) {
      setSubmitMessage('Yorum gönderilirken bir hata oluştu.');
      console.error('Comment submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
        comment: Yup.string()
          .min(10, "Yorum çok kısa! En az 10 karakter giriniz.")
          .required("Zorunlu"),
      })}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, values, resetForm }) => (
        <Form className="bg-white rounded-sm">
          <div className="flex flex-col gap-y-5 py-2">
            <h1 className="font-semibold text-xl lg:text-2xl px-4">
              Yorum bırakın
            </h1>
            
            {submitMessage && (
              <div className={`px-4 py-2 mx-4 rounded-md ${
                submitMessage.includes('başarıyla') 
                  ? 'bg-green-100 text-green-700 border border-green-300' 
                  : 'bg-red-100 text-red-700 border border-red-300'
              }`}>
                {submitMessage}
              </div>
            )}

            <div className="px-4">
              <Field
                name="name"
                placeholder="İsim"
                className="border border-gray-300 w-full py-2 rounded-md px-4 md:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {errors.name && touched.name && (
                <div className="text-red-500 text-sm md:text-base mt-1">
                  {errors.name}
                </div>
              )}
            </div>

            <div className="px-4">
              <Field
                name="email"
                type="email"
                placeholder="E-Mail (Yayımlanmayacak)"
                className="border border-gray-300 py-2 px-4 w-full rounded-md md:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {errors.email && touched.email && (
                <div className="text-red-500 text-sm md:text-base mt-1">
                  {errors.email}
                </div>
              )}
            </div>

            <div className="px-4">
              <Field
                name="comment"
                placeholder="Yorumunuz..."
                as="textarea"
                rows="5"
                className="border border-gray-300 py-2 px-4 rounded-md md:text-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
                disabled={isSubmitting}
              />
              {errors.comment && touched.comment && (
                <div className="text-red-500 text-sm md:text-base mt-1">
                  {errors.comment}
                </div>
              )}
            </div>

            <div className="flex">
              <div className="flex-1"></div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`mr-4 px-6 py-2 text-white rounded-lg transition-all duration-200 ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gray-800 hover:bg-gray-700 cursor-pointer'
                }`}
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
              </button>
              </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

// Yorumlar listesi bileşeni
const CommentsList = ({ comments, loading, error }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-700 p-4 rounded-md border border-red-300">
        Yorumlar yüklenirken bir hata oluştu: {error}
      </div>
    );
  }

  if (!comments || comments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-lg">Henüz yorum yapılmamış.</p>
        <p className="text-sm mt-2">İlk yorumu siz yapın!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Yorumlar ({comments.length})
      </h2>
      <div className="space-y-6">
        {comments.map((item, index) => (
          <div
            key={index}
            className="bg-white/50 p-4 rounded-md border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="font-bold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">{formatDate(item.date)}</p>
            </div>
            <p className="text-gray-700 mb-4 leading-relaxed">{item.comment}</p>

            {/* Yanıtlar */}
            {item.replies && item.replies.length > 0 && (
              <div className="ml-4 mt-4 space-y-3 border-l-2 border-blue-200 pl-4">
                <p className="text-sm font-medium text-blue-600 mb-2">
                  Yanıtlar ({item.replies.length})
                </p>
                {item.replies.map((reply, i) => (
                  <div key={i} className="bg-blue-50/70 p-3 rounded-md border border-blue-100">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-blue-800">{reply.name}</p>
                      <p className="text-xs text-gray-500">
                        {formatDate(reply.date)}
                      </p>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{reply.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Ana yorumlar bileşeni
const CommentsSection = () => {
  const { slug } = useParams();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Yorumları yükle
  const loadComments = async () => {
    if (!slug) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_BASE}/get_comments.php?contentID=${slug}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setComments(data);
    } catch (err) {
      setError(err.message);
      console.error('Error loading comments:', err);
    } finally {
      setLoading(false);
    }
  };

  // Sayfa yüklendiğinde yorumları getir
  useEffect(() => {
    loadComments();
  }, [slug]);

  // Yeni yorum gönderildiğinde yorumları yenile
  const handleCommentSubmitted = () => {
    // Kısa bir gecikme sonrasında yorumları yenile
    // (Onay bekleyen yorumlar görünmeyecek ama kullanıcı feedback alacak)
    setTimeout(() => {
      loadComments();
    }, 1000);
  };

  return (
    <div className="px-4 w-full lg:w-2/3 mt-10 pb-5 space-y-10 bg-gray-50/20">
      <hr className="border-gray-300" />
      
      <CommentForm onCommentSubmitted={handleCommentSubmitted} />
      
      <hr className="border-gray-300" />
      
      <CommentsList 
        comments={comments} 
        loading={loading} 
        error={error} 
      />
    </div>
  );
};

export default CommentsSection;