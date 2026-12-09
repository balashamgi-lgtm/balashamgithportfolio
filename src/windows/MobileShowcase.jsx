import React from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import { dockApps, blogPosts } from "#constants";

const MobileFrame = ({ children, title }) => (
  <div className="relative mx-4 my-4 flex-shrink-0">
    {/* Device Frame */}
    <div className="relative h-[600px] w-[300px] rounded-[3rem] border-[8px] border-gray-900 bg-black shadow-2xl overflow-hidden">
      {/* Dynamic Island / Notch */}
      <div className="absolute top-0 left-1/2 z-20 h-7 w-28 -translate-x-1/2 rounded-b-2xl bg-black"></div>

      {/* Screen Content */}
      <div className="h-full w-full bg-white overflow-hidden flex flex-col relative">
        {/* Status Bar */}
        <div className="flex justify-between px-6 pt-3 pb-2 text-[10px] font-semibold text-black z-10 select-none">
          <span>9:41</span>
          <div className="flex gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            <div className="w-4 h-3 bg-black rounded-sm relative">
              <div className="absolute right-0 top-1 bottom-1 w-0.5 bg-white"></div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          {children}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1 left-1/2 h-1 w-32 -translate-x-1/2 rounded-full bg-black/20 z-20"></div>
      </div>
    </div>
    <p className="text-center mt-4 font-semibold text-gray-400">{title}</p>
  </div>
);

const HomeScreen = () => (
  <div className="h-full w-full relative">
    {/* Wallpaper */}
    <img
      src="/images/iphone.jpg"
      className="absolute inset-0 w-full h-full object-cover -z-10"
      alt="Wallpaper"
    />

    {/* Grid Icons */}
    <div className="grid grid-cols-4 gap-4 p-4 mt-8">
      {dockApps
        .filter((app) => app.id !== "trash" && app.id !== "folder")
        .slice(0, 16)
        .map((app) => (
          <div key={app.id} className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center overflow-hidden shadow-sm">
              <img
                src={`/images/${app.icon}`}
                alt={app.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[9px] text-white font-medium drop-shadow-md">
              {app.name}
            </span>
          </div>
        ))}
    </div>

    {/* Dock */}
    <div className="absolute bottom-4 left-2 right-2 h-20 bg-white/20 backdrop-blur-xl rounded-[2rem] flex items-center justify-evenly px-2 mb-2">
      {dockApps.slice(0, 4).map((app) => (
        <div
          key={`dock-${app.id}`}
          className="w-12 h-12 bg-white rounded-xl overflow-hidden shadow-lg"
        >
          <img
            src={`/images/${app.icon}`}
            alt={app.name}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  </div>
);

const FilesScreen = () => (
  <div className="h-full w-full bg-gray-50 flex flex-col">
    <div className="px-4 py-2">
      <h1 className="text-2xl font-bold text-black mb-2">Browse</h1>
      <div className="bg-gray-200 rounded-lg flex items-center px-3 py-2 gap-2">
        <svg
          className="w-4 h-4 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          ></path>
        </svg>
        <span className="text-gray-500 text-sm">Search</span>
      </div>
    </div>

    <div className="flex-1 overflow-y-auto px-4 pb-20">
      <h2 className="text-base font-semibold text-gray-900 mt-4 mb-2">
        Locations
      </h2>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm">
        {["iCloud Drive", "On My iPhone", "Recently Deleted", "Downloads"].map(
          (item, idx) => (
            <div
              key={item}
              className={`flex items-center justify-between p-3 active:bg-gray-50 ${idx !== 3 ? "border-b border-gray-100" : ""}`}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/images/folder.png"
                  className="w-8 h-8"
                  alt="folder"
                />
                <span className="text-sm font-medium text-black">{item}</span>
              </div>
              <span className="text-gray-400">›</span>
            </div>
          ),
        )}
      </div>

      <h2 className="text-base font-semibold text-gray-900 mt-6 mb-2">
        Favorites
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {["Project A", "Design", "Resume", "Budget"].map((item) => (
          <div
            key={item}
            className="bg-white p-3 rounded-xl shadow-sm flex flex-col items-center gap-2 aspect-square justify-center"
          >
            <img src="/images/folder.png" className="w-12 h-12" alt="file" />
            <span className="text-xs font-semibold text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="h-16 border-t bg-white/90 backdrop-blur flex justify-around items-center absolute bottom-0 w-full pb-4">
      <div className="flex flex-col items-center text-blue-500">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
        </svg>
        <span className="text-[10px]">Browse</span>
      </div>
      <div className="flex flex-col items-center text-gray-400">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
          <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
        </svg>
        <span className="text-[10px]">Recents</span>
      </div>
    </div>
  </div>
);

const SafariScreen = () => (
  <div className="h-full w-full bg-white flex flex-col">
    <div className="px-4 py-2 border-b flex justify-between items-center bg-gray-50/80 backdrop-blur">
      <span className="text-blue-500 text-sm">Cancel</span>
      <h3 className="font-semibold text-sm">Reading List</h3>
      <span className="text-blue-500 text-sm">Done</span>
    </div>
    <div className="flex-1 overflow-y-auto px-4 pt-2 pb-20">
      <div className="text-2xl font-bold mb-4 mt-2 text-black">Tech Blog</div>
      <div className="space-y-4">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="flex gap-3 items-start border-b pb-4 border-gray-100 last:border-0"
          >
            <img
              src={post.image}
              className="w-24 h-16 object-cover rounded-md bg-gray-100 flex-shrink-0"
              alt="blog thumb"
            />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-semibold">
                {post.date}
              </span>
              <h4 className="text-xs font-bold text-gray-900 leading-tight mt-1 line-clamp-2">
                {post.title}
              </h4>
              <a
                href={post.link}
                target="_blank"
                className="text-[10px] text-blue-500 mt-1"
              >
                Read more ›
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* Address Bar */}
    <div className="absolute bottom-5 left-4 right-4 h-12 bg-gray-100 rounded-xl flex items-center px-4 shadow-inner">
      <span className="text-xs text-gray-400">Bala Shamgith.dev</span>
      <div className="ml-auto flex gap-3 text-gray-600">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          ></path>
        </svg>
      </div>
    </div>
  </div>
);

const ContactScreen = () => (
  <div className="h-full w-full bg-white flex flex-col items-center pt-12 px-6 relative">
    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-xl mb-4 relative z-10">
      <img
        src="/images/about4.png"
        className="w-full h-full object-cover"
        alt="Portrait of Bala Shamgith"
      />
    </div>

    <h2 className="text-xl font-bold text-gray-900">Bala Shamgith</h2>
    <p className="text-sm text-gray-500 mt-1">Frontend Developer</p>

    <div className="w-full mt-8 space-y-3">
      <button className="w-full py-3 bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all text-white rounded-xl font-semibold shadow-md shadow-blue-200 flex items-center justify-center gap-2 text-sm">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          ></path>
        </svg>
        Schedule a call
      </button>
      <button className="w-full py-3 bg-gray-900 hover:bg-black active:scale-95 transition-all text-white rounded-xl font-semibold shadow-md flex items-center justify-center gap-2 text-sm">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          ></path>
        </svg>
        Send Email
      </button>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <a
          href="https://github.com/MrBala Shamgith"
          target="_blank"
          className="flex flex-col items-center justify-center py-4 bg-gray-50 hover:bg-gray-100 rounded-2xl active:scale-95 transition-all cursor-pointer"
        >
          <img src="/icons/github.svg" className="w-6 h-6 mb-1" alt="github" />
          <span className="text-xs font-medium">GitHub</span>
        </a>
        {/* <a
          href="https://www.linkedin.com/in/MrBala Shamgith/"
          target="_blank"
          className="flex flex-col items-center justify-center py-4 bg-blue-50 hover:bg-blue-100 rounded-2xl active:scale-95 transition-all cursor-pointer"
        >
          <img
            src="/icons/linkedin.svg"
            className="w-6 h-6 mb-1"
            alt="linkedin"
          />
          <span className="text-xs font-medium text-blue-700">LinkedIn</span>
        </a> */}
      </div>
    </div>
  </div>
);

const MobileShowcase = () => {
  return (
    <>
      <div id="window-header" className="pl-2 hidden md:block">
        <WindowControls target="showcase" />
        <span className="ml-4 font-semibold text-gray-700">
          Mobile Visibility Showcase
        </span>
      </div>

      <div className="w-full h-full bg-gradient-to-br from-orange-100 via-purple-100 to-pink-100 overflow-y-auto no-scrollbar scroll-smooth">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-10 p-10 md:overflow-x-auto md:overflow-y-hidden md:h-full md:w-full">
          <MobileFrame title="Home Screen">
            <HomeScreen />
          </MobileFrame>

          <MobileFrame title="My Files">
            <FilesScreen />
          </MobileFrame>

          <MobileFrame title="Blog / Safari">
            <SafariScreen />
          </MobileFrame>

          <MobileFrame title="Contact Me">
            <ContactScreen />
          </MobileFrame>
        </div>
      </div>
    </>
  );
};

export default WindowWrapper(MobileShowcase, "showcase");
