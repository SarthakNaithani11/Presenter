import React from "react";

const Slide = ({ slide }) => {
  const {
    title,
    type,
    layout,
    content,
    image,
    background,
    text,
    accent,
    font,
    "image-orientation": imageOrientation
  } = slide;

  const getBulletItems = () => {
    if (Array.isArray(content)) return content;
    if (typeof content === "string") return content.split("\n");
    return [];
  };

  const renderBullets = () => {
    return getBulletItems().map((item, index) => (
      <div
        key={index}
        className="flex items-start gap-3 text-xl"
        style={{ color: text }}
      >
        <span
          className="mt-2 w-3 h-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: accent }}
        />
        <span className="leading-relaxed">{item}</span>
      </div>
    ));
  };

  const renderText = () => (
    <p
      className="text-xl max-w-3xl leading-relaxed"
      style={{ color: text }}
    >
      {content}
    </p>
  );

  return (
    <div
      className="aspect-video w-full rounded shadow-xl overflow-hidden"
      style={{
        backgroundColor: background,
        fontFamily: `${font}, Helvetica, sans-serif`
      }}
    >
      {/* CENTERED LAYOUT */}
      {layout === "centered" && (
        <div className="w-full h-full flex flex-col items-center justify-center text-center px-16 relative">
          {image && (
            <img
              src={image}
              alt="slide visual"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
          )}

          <div className="relative z-10">
            <h1
              className="text-5xl font-bold mb-10"
              style={{ color: text }}
            >
              {title}
            </h1>
            {type === "bullets" ? renderBullets() : renderText()}
          </div>
        </div>
      )}

      {/* SPLIT LAYOUT */}
      {layout === "split" && (
        <div className="w-full h-full flex">
          <div className="w-1/2 flex flex-col justify-center px-16">
            <h1
              className="text-5xl font-bold mb-8"
              style={{ color: text }}
            >
              {title}
            </h1>
            {type === "bullets" ? renderBullets() : renderText()}
          </div>

          {image && (
            <div className="w-1/2">
              <img
                src={image}
                alt="slide visual"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* TWO COLUMN BULLETS FIXED */}
      {layout === "two-column" && type === "bullets" && (
        <div className="w-full h-full flex flex-col relative">
            
            {/* TITLE */}
            <div className="text-center pt-10 pb-6">
            <h1
                className="text-5xl font-bold"
                style={{ color: text }}
            >
                {title}
            </h1>
            </div>

            {/* BODY */}
            <div className="flex flex-1 items-center px-20 pb-16 gap-16">
            
            {/* LEFT - BULLETS (60%) */}
            <div className="w-3/5 grid grid-cols-2 gap-y-10 gap-x-12">
                {getBulletItems().map((item, index) => (
                <div
                    key={index}
                    className="flex items-start gap-3 text-xl"
                    style={{ color: text }}
                >
                    <span
                    className="mt-2 w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: accent }}
                    />
                    <span className="leading-relaxed">
                    {item}
                    </span>
                </div>
                ))}
            </div>

            {/* RIGHT - IMAGE (40%) */}
            {image && (
                <div className="w-2/5 h-4/5 right-0 bottom-0 absolute">
                    <img
                    src={image}
                    alt="slide visual"
                    className="w-full h-full object-cover"
                    />
                </div>
            )}
            </div>
        </div>
        )}

      {/* FULL IMAGE LAYOUT */}
      {layout === "full-image" && image && (
        <div className="relative w-full h-full">
          <img
            src={image}
            alt="slide visual"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-16">
            <h1
              className="text-5xl font-bold mb-8"
              style={{ color: text }}
            >
              {title}
            </h1>
            {type === "bullets" ? renderBullets() : renderText()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Slide;