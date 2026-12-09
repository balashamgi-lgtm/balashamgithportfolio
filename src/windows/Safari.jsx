import { WindowControls } from "#components";
import { blogPosts } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  MoveRight,
  PanelLeft,
  Plus,
  Search,
  Share,
  ShieldHalf,
} from "lucide-react";

const Safari = () => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div id="window-header">
        <WindowControls target="safari" />

        <PanelLeft className="ml-10 icon max-md:hidden" />

        <div className="flex items-center gap-1 ml-5 max-md:ml-0">
          <ChevronLeft className="icon" />
          <ChevronRight className="icon" />
        </div>

        <div className="flex-1 flex-center gap-3 max-md:gap-1">
          <ShieldHalf className="icon max-md:hidden" />

          <div className="search max-md:w-full">
            <Search className="icon size-4" />

            <input
              type="text"
              placeholder="Search or enter website name"
              className="flex-1 text-xs"
            />
          </div>
        </div>

        <div className="flex items-center gap-5 ml-2 max-md:gap-2">
          <Share className="icon max-md:hidden" />
          <Plus className="icon" />
          <Copy className="icon max-md:hidden" />
        </div>
      </div>
      <div className="blog">
        <h2>My Developer Blog</h2>

        <div className="space-y-8">
          {blogPosts.map(({ id, image, title, date, link }) => (
            <div key={id} className="blog-post">
              <div className="max-sm:aspect-video overflow-hidden rounded-md">
                <img
                  src={image}
                  alt={title}
                  className="size-full object-cover"
                />
              </div>

              <div className="content">
                <p>{date}</p>
                <h3>{title}</h3>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <span>Check out the full post</span>{" "}
                  <MoveRight className="icon-hover" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
