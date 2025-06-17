import { Image as IKImage} from '@imagekit/react';

const Image = ({ src, className, alt, w, h }) => {
  return (
    <IKImage
      className={`w-full ${className}`}
      urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT}
      src={src}
      loading="lazy"
      lqip={{ active: true, quality: 20 }}
      alt={alt}
      width={w}
      height={h}
      transformation={[
        {
          width: w,
          height: h,
        },
      ]}
    />
  );
};

export default Image;
