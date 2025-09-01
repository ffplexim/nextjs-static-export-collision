export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return [{ slug: ["test"] }];
}

export default async function FallbackPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const p = await params;
  return <div>This is the catch-all for {JSON.stringify(p.slug)}.</div>;
}
