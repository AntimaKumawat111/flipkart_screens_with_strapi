import ProductDetail from "./ProductDetail";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return await (<ProductDetail documentId={id} />);
}

// export default function Page({ params }: { params: { id: string } }) {
//   return <ProductDetail documentId={params.id} />;
// }

// import ProductDetail from "./ProductDetail";

// export default async function Page({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   return <ProductDetail documentId={id} />;
// }
