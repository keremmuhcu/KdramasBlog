const NoDatasPlaceholder = ({ title, message, Icon }) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="text-center">
      <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center">
        {<Icon className="w-12 h-12 text-darky" />}
      </div>
      <h3 className="text-xl font-bold text-darky mb-2">{title}</h3>
      <p className="text-darky/75">{message}</p>
    </div>
  </div>
);

export default NoDatasPlaceholder;
