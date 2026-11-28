import lume from "@lumeland/lume";
import slugifyUrls from "@lumeland/plugin-slugify-urls";
import inline from "@lumeland/plugin-inline";
import nunjucks from "@lumeland/plugin-nunjucks";
import pagefind from "@lumeland/plugin-pagefind";
import lumeCms from "@lumeland/plugin-cms";
import cms from "./_cms.ts"

const site = lume({
  src: ".",
  dest: "_site",
  location: new URL("https://laurarubio.net/"),
});

site.ignore("README.md")
  .use(slugifyUrls({
    extensions: [".html"],
  }))
  .use(inline())
  .use(nunjucks())
  .use(pagefind())
  .use(lumeCms({ cms }))
  .copy("favicon.ico")
  .copy("css")
  .copy("img")
  .copy("js");

export default site;
