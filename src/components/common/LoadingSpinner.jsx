const LoadingSpinner = ({ fullPage = false, message = "Yükleniyor..." }) => {
  if (fullPage) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-darky border-t-transparent rounded-full animate-spin"></div>
          <p className="text-darky">{message}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="text-center py-8">
      <div className="w-8 h-8 mx-auto border-4 border-darky border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default LoadingSpinner;