import type { Metadata } from "next";
import { settings } from "@content/site-settings";
import { getCollections } from "@/lib/catalogue";
import { CONTACT_PAGE, whatsappDirectLink, whatsappNumber } from "@/lib/contact";
import { CartView, type CartProduct } from "./CartView";

export const metadata: Metadata = {
  title: settings.cart.title,
  robots: { index: false },
};

export default function CartPage() {
  // Every piece that has a price, by its cart id
  const products: Record<string, CartProduct> = {};
  for (const c of getCollections()) {
    for (const a of c.artworks) {
      if (a.price === null) continue;
      products[a.cartId] = { title: a.title, price: a.price, href: a.href, image: a.image, makingTime: a.makingTime, collection: c.name };
    }
  }
  return (
    <CartView
      products={products}
      text={settings.cart}
      whatsappNumber={whatsappNumber()}
      whatsappDirect={whatsappDirectLink()}
      contactPage={CONTACT_PAGE}
    />
  );
}
