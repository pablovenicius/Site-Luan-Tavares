/** Dados estruturados (schema.org) para o Google. Só fatos que também estão escritos na página. */
export function JsonLd({ data }: { data: object }) {
  // eslint-disable-next-line react/no-danger
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
