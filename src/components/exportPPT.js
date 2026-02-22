import PptxGenJS from "pptxgenjs";

export const exportSlidesToPPT = async (slides) => {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";

  slides.forEach((slide) => {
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

    const s = pptx.addSlide();

    /* -------------------- COLORS & FONT -------------------- */

    if (background) {
      s.background = { fill: background.replace("#", "") };
    }

    const textColor = text?.replace("#", "") || "000000";
    const fontFace = font || "Arial";

    /* -------------------- BULLET NORMALIZATION -------------------- */

    const bulletItems = Array.isArray(content)
      ? content
      : typeof content === "string"
      ? content.split("\n")
      : [];

    const formattedBullets = bulletItems.map((item) => ({
      text: item
    }));

    /* ============================================================ */
    /* ====================== CENTERED ============================ */
    /* ============================================================ */

    if (layout === "centered") {
      s.addText(title, {
        x: 1,
        y: 1,
        w: 8,
        h: 1,
        align: "center",
        fontSize: 32,
        bold: true,
        color: textColor,
        fontFace,
      });

      if (type === "text") {
        s.addText(content, {
          x: 2,
          y: 2.2,
          w: 6,
          h: 3,
          align: "center",
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (type === "bullets") {
        s.addText(formattedBullets, {
          x: 2,
          y: 2.2,
          w: 6,
          h: 4,
          bullet: true,
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (image) {
        s.addImage({
          path: image,
          x: 0,
          y: 0,
          w: 10,
          h: 5.63,
          transparency: 70,
        });
      }
    }

    /* ============================================================ */
    /* ========================= SPLIT ============================ */
    /* ============================================================ */

    if (layout === "split") {
      s.addText(title, {
        x: 0.7,
        y: 0.8,
        w: 4.5,
        h: 1,
        fontSize: 30,
        bold: true,
        color: textColor,
        fontFace,
      });

      if (type === "text") {
        s.addText(content, {
          x: 0.7,
          y: 1.8,
          w: 4.5,
          h: 3,
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (type === "bullets") {
        s.addText(formattedBullets, {
          x: 0.7,
          y: 1.8,
          w: 4.5,
          h: 3.5,
          bullet: true,
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (image) {
        s.addImage({
          path: image,
          x: 5.5,
          y: 0,
          w: 4.5,
          h: 5.63,
        });
      }
    }

    /* ============================================================ */
    /* ====================== TWO COLUMN ========================== */
    /* ============================================================ */

    if (layout === "two-column") {
      s.addText(title, {
        x: 1,
        y: 0.6,
        w: 8,
        h: 1,
        align: "center",
        fontSize: 30,
        bold: true,
        color: textColor,
        fontFace,
      });

      if (type === "bullets") {
        const half = Math.ceil(formattedBullets.length / 2);
        const col1 = formattedBullets.slice(0, half);
        const col2 = formattedBullets.slice(half);

        s.addText(col1, {
          x: 0.8,
          y: 1.8,
          w: 3.5,
          h: 3.5,
          bullet: true,
          fontSize: 18,
          color: textColor,
          fontFace,
        });

        s.addText(col2, {
          x: 4.5,
          y: 1.8,
          w: 3.5,
          h: 3.5,
          bullet: true,
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (image) {
        s.addImage({
          path: image,
          x: 7.8,
          y: 1.5,
          w: imageOrientation === "portrait" ? 2 : 3,
          h: imageOrientation === "portrait" ? 3.5 : 3,
        });
      }
    }

    /* ============================================================ */
    /* ====================== FULL IMAGE ========================== */
    /* ============================================================ */

    if (layout === "full-image" && image) {
      s.addImage({
        path: image,
        x: 0,
        y: 0,
        w: 10,
        h: 5.63,
      });

      s.addText(title, {
        x: 1,
        y: 1,
        w: 8,
        h: 1,
        align: "center",
        fontSize: 32,
        bold: true,
        color: textColor,
        fontFace,
      });

      if (type === "text") {
        s.addText(content, {
          x: 2,
          y: 2.2,
          w: 6,
          h: 2,
          align: "center",
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }

      if (type === "bullets") {
        s.addText(formattedBullets, {
          x: 2,
          y: 2.2,
          w: 6,
          h: 3,
          bullet: true,
          fontSize: 18,
          color: textColor,
          fontFace,
        });
      }
    }
  });

  await pptx.writeFile({ fileName: "presentation.pptx" });
};