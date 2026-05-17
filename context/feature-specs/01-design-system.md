Read `AGENTS.md` before starting.

We're adding the design system and UI primitive components.

Install and configure `shadcn/ui`.

Add these shadcn components:

- Button
- Card
- Dialog
- Input
- Tabs
- Textarea
- ScrollArea

Do not modify `components/ui/*` files after installation.

ALSO INSTALL `lucide-react`.

create `lib/utils.ts` with a resuable `cn()` helper for merging tailwind classes.

Ensure all components match the existing dark theme in `app/globals.css`.

### check when done

- all components improt without error
- `cn()` works properly
- no default light styling appears
