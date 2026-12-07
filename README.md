# Homelab Tech Stack

Diagram of my homelab, one page per year. Part of [these repositories](https://github.com/hilmoo/homelab).

## Add a new year

```sh
cp years/2025.yaml years/2026.yaml
pnpm dev   # then open /2026
```

Edit the new file. That is all: the newest year becomes the home page, and the header gets a year switcher.

### The year file

```yaml
nodes:
  vps: # key, used in paths
    name: VPS Server # label
    icon: biznet-giocloud-logo
    color: green
    position: [-580, 180]
    size: [600, 510] # required for groups
    info: vps # card shown on click
    nodes: # children make this a group
      caddy:
        name: Caddy
        icon: caddy
        color: red
        position: [250, 200] # relative to the group
        info: caddy
        connects:
          - { to: vps.gatus, from: top, into: bottom }
      gatus:
        name: Gatus
        icon: gatus
        color: amber
        position: [250, 45]

info:
  vps:
    title: Biznet Gio
    description: VPS provider based in Indonesia
  caddy:
    title: Caddy
    description: Web server with automatic HTTPS
    story: Supports [links](https://caddyserver.com/).
    details:
      Use: Reverse Proxy
    repo: https://github.com/caddyserver/caddy
    website: https://caddyserver.com/
```

- **Colors:** `gray`, `blue`, `red`, `amber`, `green`, `teal`, `purple`, `pink`.
- **Lines:** take the node's color unless the connection sets `color`. Connection dots appear automatically.
- **Positions:** in `pnpm dev`, unlock the diagram, drag a node and read its position from the inspector (**I** button).
- **Mistakes:** unknown nodes, icons, info keys or fields fail the build. Editors with a YAML language server also autocomplete from `years/year.schema.json`.

### Icons

- Put `name.svg` in `icons/` and use `icon: name`. Add `name.dark.svg` if dark theme needs a different one.
- Or use an [Iconify](https://icon-sets.iconify.design/) name such as `mdi:cloud` (`mdi`, `carbon`, `line-md` and `material-symbols` are installed).

## Commands

| Command       | Does                                                        |
| ------------- | ----------------------------------------------------------- |
| `pnpm dev`    | Dev server                                                  |
| `pnpm build`  | Type check and build to `dist/`                             |
| `pnpm lint`   | Oxlint, type-aware                                          |
| `pnpm format` | Oxfmt                                                       |
| `pnpm schema` | Regenerate the YAML schema after edits to `build/schema.ts` |

## Deploy (Cloudflare Pages)

| Setting          | Value        |
| ---------------- | ------------ |
| Build command    | `pnpm build` |
| Output directory | `dist`       |
| Root directory   | `/`          |

The Node version comes from `.node-version`. If Pages picks an old pnpm, set the `PNPM_VERSION` variable to the version in `package.json`.
