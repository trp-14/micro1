# Design system

The shared parts of the Arus site: one token file and eleven components. To see them all, run `npm run dev` and open http://localhost:3000/styleguide. In production that address returns a 404.

## Tokens

All tokens are in `src/styles/tokens.css`. Tailwind turns each one into utilities, so `--color-ink` gives `bg-ink`, `text-ink` and `border-ink`.

- **Use tokens for every color.** Tailwind's default colors are switched off, so an off-palette class has no effect.
- **Magenta (`route`) means "the payment" or "what is active".** Do not use it as decoration.
- **Secondary colors each have one job**, written next to the token. Do not reuse them elsewhere.
- **There is one breakpoint.** Write phone styles first, then add `desktop:` for 761px and wider.

## Components

They are in `src/components/ui/`.

| Component              | Use it for                                        | Do not use it for                                    |
| ---------------------- | ------------------------------------------------- | ---------------------------------------------------- |
| `Button`               | The main action in a section. Add `href` to link. | Links inside text or secondary links: use `TextLink` |
| `TextLink`             | A secondary link that stands alone                | Links inside a sentence: use a plain `Link`          |
| `Container`            | Centering content and setting the side padding    | Limiting the width of text: set `max-w-[..em]` on it |
| `Columns`              | Two columns that become one on phones             | Three or more items: write a grid                    |
| `Section`              | A full-width band of color                        | Boxes inside a section: use `Panel`                  |
| `Heading`              | Every heading                                     | Large numbers, because they are not headings         |
| `Panel`                | A white surface on a colored section              | White sections, where it would not be visible        |
| `DataList` + `DataRow` | Pairs of a label and a value                      | Three or more columns: use `DataTable`               |
| `DataTable`            | Rows compared across columns                      | Layout                                               |
| `RangeField`           | Choosing an approximate number                    | Exact numbers: use a text field                      |
| `Faq`                  | Questions that open one at a time                 | Content everyone needs to read                       |

### Things to know

- **`Heading` separates `level` from `size`.** Pick `level` from the page outline and `size` from the design. Never skip a level to get a smaller heading.
- **`Section` sets the focus ring color.** The ring is magenta on light tones and white on `ink` and `route`, where magenta would be hard or impossible to see. `Panel` switches it back to magenta.
- **`RangeField` runs in the browser**, and its parent keeps the value. The other components work as Server Components.
- **`Faq` needs a `name` that is unique on the page.** The browser uses it to close one answer when another opens.

## Add a component

1. Check that no existing component or variant already does the job.
2. Create `src/components/ui/YourComponent.tsx`. Keep it a Server Component unless it needs state or events.
3. Offer named variants instead of accepting any class. Accept `className` only for spacing and width.
4. If it needs a new color or size, add a token first and write down what it is for.
5. Add an example to `src/app/styleguide/page.tsx`.
6. Check it at 390 and 1440px, with the keyboard, and with reduced motion on.
7. Add a row to the table above.
