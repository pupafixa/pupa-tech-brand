import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products | Pupafixa Technologies",
  description: "Directory of Pupafixa Technologies products with clearly stated release status.",
};

export default function ProductsPage() {
  return (
    <PageShell eyebrow="Product directory" title="Independent products. Shared purpose." description="This directory names the products associated with Pupafixa Technologies. Public product capabilities and release stages are pending confirmation.">
      <div className="page-wrap product-directory">
        {products.map((product, index) => (
          <article className="directory-product" key={product.name}>
            <span className="directory-product__index">0{index + 1}</span>
            <div><h2>{product.name}</h2><p>{product.description}</p></div>
            <span className="status-pill"><i aria-hidden="true" />{product.status}</span>
          </article>
        ))}
      </div>
      <p className="page-note page-wrap">Products remain independent. This directory does not provide access to product accounts or data.</p>
    </PageShell>
  );
}
