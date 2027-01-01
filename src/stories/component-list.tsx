import { Item, ItemContent, ItemDescription, ItemTitle } from "~/components/item";

export type ComponentListProps = {
  /** The source of every component's MDX page, by its path. */
  pages: Record<string, string>;
};

function getTagText(page: string, tag: string) {
  const text = page.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1];
  return text?.replace(/`/g, "").replace(/\s+/g, " ").trim();
}

/** The components of the library with links to their pages. Names and descriptions come from the pages themselves. */
export function ComponentList({ pages }: ComponentListProps) {
  const components = Object.values(pages)
    .map((page) => ({ description: getTagText(page, "Subtitle"), name: getTagText(page, "Title") ?? "" }))
    .filter(({ name }) => name !== "")
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {components.map(({ description, name }) => (
        <li className="flex" key={name}>
          <Item asChild className="items-start" size="sm" variant="outline">
            {/* The page runs in an iframe, so the link has to open in the whole window. */}
            <a href={`./?path=/docs/components-${name.toLowerCase().replace(/ /g, "-")}--docs`} target="_top">
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription className="line-clamp-none">{description}</ItemDescription>
              </ItemContent>
            </a>
          </Item>
        </li>
      ))}
    </ul>
  );
}
