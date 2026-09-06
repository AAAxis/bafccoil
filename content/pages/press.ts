import type { ImageRef, PageSeo, PressItem } from "../types";

/**
 * "מדברים עלינו ברשת" page. Cards on the original used an Elementor
 * placeholder image, so no `image` is set on the items. The third card on the
 * original showed a truncated ynet URL as its caption but actually linked to
 * the same Walla article as card 2 (same url + headline), so it is deduped.
 */
export const pressPage: { seo: PageSeo; title: string; items: PressItem[]; gallery: ImageRef[] } = {
  seo: {
    title: "מדברים עלינו ברשת - בויארין אמסלם ושות רו\"ח",
    description:
      "מדברים עלינו ברשת ובחדשות https://www.israelhayom.co.il/business/article/13569793 הקלות מס כך זה ישפיע על המשכורת שלכם בויארין אמסלם ושות' רו\"ח ישראל היום https://cars.walla.co.il/item/3477170 הקלות מס כך זה ישפיע על המשכורת שלכם בויארין אמסלם ושות' רו\"ח ישראל היום",
  },
  title: "מדברים עלינו ברשת ובחדשות",
  items: [
    {
      url: "https://www.israelhayom.co.il/business/article/13569793",
      title: "הקלות מס כך זה ישפיע על המשכורת שלכם",
      source: "בויארין אמסלם ושות' רו\"ח ישראל היום",
    },
    {
      url: "https://cars.walla.co.il/item/3477170",
      title: "הקלות מס כך זה ישפיע על המשכורת שלכם",
      source: "בויארין אמסלם ושות' רו\"ח ישראל היום",
    },
    {
      url: "https://finance.walla.co.il/item/3539802",
      title: "אחת ולתמיד כמה מרוויח שליח של WOLT ?",
      source: "בויארין אמסלם ושות' רו\"ח Walla Finance",
    },
    {
      url: "https://www.facebook.com/1526312207/videos/622643265566085/",
      title: "אחת ולתמיד כמה מרוויח שליח של WOLT ?",
      source: "בויארין אמסלם ושות' רו\"ח Walla Finance",
    },
    {
      url: "https://www.mako.co.il/news-money/2023_q1/Article-49b531409a90681027.htm?sCh=31750a2610f26110&pId=1082126421",
      title: "זאת לא טעות החל ממשכורת חודש ינואר השכר גדל N12",
      source: "בויארין אמסלם ושות' רו\"ח N12",
    },
    {
      url: "https://www.mako.co.il/finances-magazine/Article-1d82bde4b408a71027.htm&utm_source=Whatsapp&utm_medium=Share?fbclid=IwAR0p-B8QnaTQsJvb6wBKJDi9hbBymnVrf96AjMCxu70fv7AXl1ujl8VzkKM",
      title: "זאת לא טעות החל ממשכורת חודש ינואר השכר גדל N12",
      source: "בויארין אמסלם ושות' רו\"ח N12",
    },
    {
      url: "https://skyventures.us/sky-group/?fbclid=IwAR1ZJgyPoQV202IBUYjoNj5WZyxT1AxM_YgqzNVVdLMgJA_bCUUEptBUwCc",
      title: "Felix boiarin @cfo services",
      source: "https://skyventures.us/sky-group/",
    },
  ],
  /** Photo strip shown under the press cards on the original page. */
  gallery: [
    { src: "/images/M_Y06535.jpg", alt: "", width: 4092, height: 2733 },
    { src: "/images/278118720_10227240777315011_2471887001989925139_n.jpg", alt: "", width: 1600, height: 1200 },
    { src: "/images/277801531_10227240712193383_8646794069648278886_n.jpg", alt: "", width: 960, height: 720 },
    { src: "/images/278105953_10227240777115006_8667105628559935801_n.jpg", alt: "", width: 1600, height: 1200 },
    { src: "/images/M_Y06399.jpg", alt: "", width: 3963, height: 2647 },
  ],
};
