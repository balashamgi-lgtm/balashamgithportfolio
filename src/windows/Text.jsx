import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/Window";

const Text = () => {
  const { windows } = useWindowStore();
  const data = windows.txtfile.data;

  if (!data) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <p className="font-medium">{data.name}</p>
      </div>

      <div className="p-4 overflow-y-auto h-full bg-white select-text">
        {data.image && (
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
        )}

        {data.subtitle && (
          <h2 className="text-xl font-bold mb-2">{data.subtitle}</h2>
        )}

        <div className="space-y-2">
          {data.description &&
            data.description.map((paragraph, index) => (
              <p key={index} className="text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
        </div>
      </div>
    </>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");

export default TextWindow;
