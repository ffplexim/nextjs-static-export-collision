export async function generateStaticParams(): Promise<{ a: string }[]> {
  return [{ a: "test" }];
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ a: string }>;
}) {
  const p = await params;
  return <div>This is the test page for {p.a}.</div>;
}
