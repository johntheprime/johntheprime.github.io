import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyMetadata, getPageMetadata } from "../lib/seo";

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applyMetadata(getPageMetadata(pathname));
  }, [pathname]);

  return null;
}
