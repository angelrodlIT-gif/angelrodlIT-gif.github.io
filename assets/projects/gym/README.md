# Gym screenshots

Optimized WebP copies of the real UI captures in the public repository:

https://github.com/angelrodlIT-gif/gym-management-system-biometric

Source folder: `Docs/Images/`. That repository has screenshots and no GIFs.

| File here | Original | Screen |
| --- | --- | --- |
| `01-dashboard.webp` | `CapInicio.png` | Home / dashboard |
| `02-members.webp` | `CapMiembros.png` | Members directory |
| `03-register-member.webp` | `CapRegistrarMiembro.png` | Register a member |
| `04-fingerprint-enrollment.webp` | `CapRegistrarMiembro2.png` | Fingerprint enrollment |
| `05-memberships.webp` | `CapMembresias.png` | Membership plans |
| `06-payments.webp` | `CapPagos.png` | Payments |
| `07-register-payment.webp` | `CapRegPago.png` | Register a payment |
| `08-visits.webp` | `CapVisitas.png` | Visits |

To replace a shot, export a new image with the same filename and update the `width` and `height` attributes on the matching `<img>` in `index.html` (search for `DEMO MEDIA: gym`).

To add a GIF or another image, drop the file in this folder and add another `<li>` in that gallery.

## Interactive demo

The portfolio no longer leads with these screenshots. The Gym project now embeds the browser simulation in `demo/gym/`, and these screenshots sit in a collapsed “Screenshots of the real app” section below it as evidence of the real WPF app.
