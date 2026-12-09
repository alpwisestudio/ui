---
"@alpwisestudio/ui": minor
---

Add `NavMenu`, a navbar item that also opens on mouse hover (a small chevron shows there is a menu and turns when open; a line draws under the open item) that opens a dropdown of links grouped in sections, each with a short description. `Navbar` renders it for any item with `dropdown` (`NavItem.dropdown`). The button has `aria-expanded`, Esc closes and returns focus, a click outside or on a link closes, arrow keys move between links. The panel is glass (translucent night, blur, light edge) like the compact navbar, and opens with a reveal and staggered items.
