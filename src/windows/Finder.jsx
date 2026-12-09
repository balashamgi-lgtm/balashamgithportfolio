import { WindowControls } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/Window";
import clsx from "clsx";
import { Search } from "lucide-react";

const Finder = () => {
  const { activeLocation, setActiveLocation } = useLocationStore();

  const renderList = (name, items) => (
    <div className="max-sm:flex max-sm:items-center max-sm:gap-2">
      <h3 className="max-sm:hidden">{name}</h3>
      <ul className="max-sm:flex max-sm:gap-2">
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              "whitespace-nowrap",
              item.id === activeLocation.id ? "active" : "not-active",
            )}
          >
            <img src={item.icon} className="w-4" alt={item.name} />
            <p className="text-sm font-medium truncate max-sm:w-auto">
              {item.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );

  const { openWindow } = useWindowStore();

  const openItem = (item) => {
    if (item.fileType === "pdf") return openWindow("resume");
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.fileType) && item.href)
      return window.open(item.href, "_blank");

    openWindow(`${item.fileType}${item.kind}`, item);
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search className="icon" />
      </div>

      <div className="bg-white flex h-full overflow-hidden max-sm:flex-col">
        <div className="sidebar max-sm:w-full max-sm:h-auto max-sm:border-r-0 max-sm:border-b max-sm:flex-row max-sm:overflow-x-auto max-sm:p-2 max-sm:gap-4 max-sm:space-y-0">
          {renderList("Favorites", Object.values(locations))}
        </div>

        <ul className="content max-sm:p-4 max-sm:grid max-sm:grid-cols-3 max-sm:gap-4 max-sm:relative">
          {activeLocation?.children.map((item) => (
            <li
              key={item.id}
              className={clsx(
                item.position,
                "max-sm:static max-sm:flex max-sm:flex-col max-sm:items-center",
              )}
              onClick={() => openItem(item)}
            >
              <img src={item.icon} alt={item.name} className="max-sm:size-12" />
              <p className="max-sm:text-xs max-sm:w-20">{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
