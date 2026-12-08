import { useEffect } from "react";

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | World of Wellness`
      : "World of Wellness";

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);

  return null;
}

export default PageMeta;