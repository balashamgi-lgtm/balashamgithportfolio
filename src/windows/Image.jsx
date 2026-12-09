import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/Window";

const Image = () => {
  const { windows } = useWindowStore();
  const data = windows.imgfile.data;

  if (!data) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="imgfile" />
        <p className="font-medium">{data.name}</p>
      </div>

      <div className="w-full h-full bg-black flex items-center justify-center overflow-hidden">
        <img
          src={data.imageUrl}
          alt={data.name}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    </>
  );
};

const ImageWindow = WindowWrapper(Image, "imgfile");

export default ImageWindow;
